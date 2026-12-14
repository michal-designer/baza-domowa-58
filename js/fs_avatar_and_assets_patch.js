/* FS_AVATAR_AND_ASSETS_PATCH.js
   Jednolita reguła dla plików z assets/ (małe litery, podkreślniki, .jpg/.jpeg/inne rozszerzenia,
   sprawdzanie wielkości liter i polskich znaków) + odblokowanie zmiany avatara z menu i kreatora.
*/
(function (global) {
  "use strict";

  const PL_MAP = {
    ą: "a", ć: "c", ę: "e", ł: "l", ń: "n", ó: "o", ś: "s", ź: "z", ż: "z",
    Ą: "a", Ć: "c", Ę: "e", Ł: "l", Ń: "n", Ó: "o", Ś: "s", Ź: "z", Ż: "z"
  };

  function stripPolish(str) {
    return String(str || "").replace(/[ąćęłńóśźżĄĆĘŁŃÓŚŹŻ]/g, (ch) => PL_MAP[ch] || ch);
  }

  function normalizeBaseName(name) {
    const clean = stripPolish(String(name || "").trim())
      .replace(/\\+/g, "/")
      .replace(/^assets\//i, "")
      .replace(/\s+/g, "_")
      .replace(/-+/g, "_");

    const dotIdx = clean.lastIndexOf(".");
    const stemRaw = dotIdx > 0 ? clean.slice(0, dotIdx) : clean;
    const extRaw = dotIdx > 0 ? clean.slice(dotIdx + 1).toLowerCase() : "jpg";
    const stemLower = stemRaw.toLowerCase();

    return { stemRaw, stemLower, extRaw };
  }

  function buildAssetCandidates(inputPath, extraFallbacks = []) {
    const rawList = [inputPath, ...(Array.isArray(extraFallbacks) ? extraFallbacks : [])]
      .filter(Boolean)
      .map((p) => String(p).trim());

    const out = [];
    const seen = new Set();

    function addCandidate(relPath) {
      const normalized = ("assets/" + String(relPath || "").replace(/^(\.\/|\/)+/, "").replace(/^assets\//i, ""))
        .replace(/\/+/g, "/");
      if (!seen.has(normalized)) {
        seen.add(normalized);
        out.push(normalized);
      }
    }

    const extsOrder = ["jpg", "jpeg", "png", "webp", "gif"];

    rawList.forEach((candidate) => {
      const { stemRaw, stemLower, extRaw } = normalizeBaseName(candidate);
      const stems = Array.from(new Set([stemLower, stemRaw].filter(Boolean)));
      const orderedExts = Array.from(new Set([extRaw, ...extsOrder].filter(Boolean)));

      stems.forEach((st) => {
        orderedExts.forEach((ext) => {
          addCandidate(`${st}.${ext}`);
        });
      });

      // Dodatkowa siatka na warianty z łącznikiem zamiast podkreślnika
      stems.forEach((st) => {
        const hyphenStem = st.replace(/_/g, "-");
        if (hyphenStem !== st) {
          orderedExts.forEach((ext) => addCandidate(`${hyphenStem}.${ext}`));
        }
      });
    });

    // Zawsze bezpieczny awaryjny wariant w assets/
    addCandidate("avatar_1.jpg");
    addCandidate("who.jpg");
    addCandidate("slepa_uliczka_2.jpg");

    return out;
  }

  function probeImage(src, timeoutMs = 1800) {
    return new Promise((resolve) => {
      const img = new Image();
      let settled = false;
      const timer = setTimeout(() => {
        if (!settled) {
          settled = true;
          img.src = "";
          resolve(false);
        }
      }, timeoutMs);

      img.onload = () => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(true);
        }
      };
      img.onerror = () => {
        if (!settled) {
          settled = true;
          clearTimeout(timer);
          resolve(false);
        }
      };
      img.src = src;
    });
  }

  async function resolveAssetInAssets(inputPath, extraFallbacks = []) {
    const candidates = buildAssetCandidates(inputPath, extraFallbacks);
    for (const cand of candidates) {
      // eslint-disable-next-line no-await-in-loop
      const ok = await probeImage(cand);
      if (ok) return cand;
    }
    return candidates[0] || "assets/avatar_1.jpg";
  }

  async function applyAvatarEverywhere(rawAvatar, opts = {}) {
    const resolved = await resolveAssetInAssets(rawAvatar, ["avatar_1.jpg", "who.jpg"]);

    // 1. Zapis do wspólnego stanu / localStorage (jeśli dostępny)
    try {
      const prev = JSON.parse(localStorage.getItem("fs_vault_session_v1") || "{}");
      const next = {
        ...prev,
        avatar: resolved,
        userAvatar: resolved,
        updatedAt: Date.now()
      };
      localStorage.setItem("fs_vault_session_v1", JSON.stringify(next));
      if (typeof global.fsSetVaultSession === "function") {
        global.fsSetVaultSession(next);
      }
    } catch (_) {
      // Ignoruj ograniczenia pamięci, jeśli środowisko je blokuje
    }

    // 2. Aktualizacja wszystkich elementów avatara na stronie
    const selectors = [
      "[data-role='avatar-preview']",
      "[data-avatar-target]",
      "#currentAvatarImg",
      "#avatarPreview",
      "#studioAvatarPreview",
      ".avatar-preview img",
      ".user-avatar img"
    ];

    document.querySelectorAll(selectors.join(",")).forEach((el) => {
      if (el.tagName === "IMG") {
        el.src = resolved;
        el.dataset.avatar = resolved;
      } else {
        el.style.backgroundImage = `url('${resolved}')`;
        el.dataset.avatar = resolved;
      }
    });

    // 3. Domknięcie otwartego menu wyboru avatara (jeśli istnieje)
    if (opts.closeMenu !== false) {
      document.querySelectorAll("[data-avatar-menu], #avatarMenu, .avatar-menu.is-open, .avatar-dropdown.open").forEach((menu) => {
        menu.classList.remove("is-open", "open", "show");
        menu.setAttribute("aria-hidden", "true");
        if (menu.tagName === "DIALOG" && typeof menu.close === "function") {
          try { menu.close(); } catch (_) {}
        }
      });
    }

    document.dispatchEvent(new CustomEvent("fs:avatar-changed", { detail: { avatar: resolved } }));
    return resolved;
  }

  // Delegacja kliknięcia dla elementów w menu wyboru avatara (bez błędów w inline onclick)
  document.addEventListener("click", (event) => {
    const optionEl = event.target.closest("[data-avatar-option], [data-avatar-src], .avatar-choice[data-src]");
    if (!optionEl) return;

    const chosen =
      optionEl.getAttribute("data-avatar-option") ||
      optionEl.getAttribute("data-avatar-src") ||
      optionEl.getAttribute("data-src") ||
      (optionEl.querySelector("img") && optionEl.querySelector("img").getAttribute("src"));

    if (chosen) {
      event.preventDefault();
      applyAvatarEverywhere(chosen, { closeMenu: true });
    }
  });

  // Bezpieczny handler błędu obrazka z assets/
  document.addEventListener(
    "error",
    async (event) => {
      const target = event.target;
      if (!target || target.tagName !== "IMG") return;
      if (target.dataset.fsAssetRetried === "1") return;
      target.dataset.fsAssetRetried = "1";

      const extra = (target.getAttribute("data-fallbacks") || "")
        .split(",")
        .map((s) => s.trim())
        .filter(Boolean);
      const currentSrc = target.getAttribute("src") || target.dataset.avatar || "assets/avatar_1.jpg";
      const resolved = await resolveAssetInAssets(currentSrc, extra);
      if (resolved && target.getAttribute("src") !== resolved) {
        target.src = resolved;
      }
    },
    true
  );

  global.fsResolveAssetInAssets = resolveAssetInAssets;
  global.fsApplyAvatarEverywhere = applyAvatarEverywhere;
})(window);
