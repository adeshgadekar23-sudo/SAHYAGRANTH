/* ==========================================================================
   THE GRAND CINEMATIC 3D LIBRARY — CORE BOOTSTRAP (PHASE 1)
   Manages Reduce Motion & Low Graphics Mode preferences cleanly
   ========================================================================== */

(function initLibraryFoundation() {
  "use strict";

  const STORAGE_KEYS = {
    reduceMotion: "gcl_reduce_motion",
    lowGraphics: "gcl_low_graphics"
  };

  /**
   * Safely read a boolean preference from localStorage.
   */
  function getPreference(key, defaultValue = false) {
    try {
      const saved = localStorage.getItem(key);
      return saved === null ? defaultValue : saved === "true";
    } catch (error) {
      console.warn("localStorage unavailable, using default preference.", error);
      return defaultValue;
    }
  }

  /**
   * Safely save a boolean preference to localStorage.
   */
  function savePreference(key, value) {
    try {
      localStorage.setItem(key, String(value));
    } catch (error) {
      console.warn("Could not persist preference to localStorage.", error);
    }
  }

  /**
   * Apply current visual preference classes to <body> and sync button UI.
   */
  function applyPreferences() {
    const prefersSystemReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const reduceMotion = getPreference(STORAGE_KEYS.reduceMotion, prefersSystemReduced);
    const lowGraphics = getPreference(STORAGE_KEYS.lowGraphics, false);

    document.body.classList.toggle("reduce-motion", reduceMotion);
    document.body.classList.toggle("low-graphics", lowGraphics);

    const motionBtn = document.getElementById("toggle-reduce-motion");
    const graphicsBtn = document.getElementById("toggle-low-graphics");
    const statusEl = document.getElementById("system-status");

    if (motionBtn) {
      motionBtn.setAttribute("aria-pressed", String(reduceMotion));
      motionBtn.textContent = reduceMotion ? "Reduce Motion: ON" : "Reduce Motion: OFF";
    }

    if (graphicsBtn) {
      graphicsBtn.setAttribute("aria-pressed", String(lowGraphics));
      graphicsBtn.textContent = lowGraphics ? "Low Graphics Mode: ON" : "Low Graphics Mode: OFF";
    }

    if (statusEl) {
      const modeText = lowGraphics
        ? "Low Graphics Mode active (flat surfaces, zero blur)"
        : reduceMotion
        ? "Reduce Motion active (instant transitions)"
        : "Full Cinematic CSS 3D Mode active";
      statusEl.textContent = `System Status: ${modeText}`;
    }
  }

  /**
   * Attach click handlers once the DOM is ready.
   */
  document.addEventListener("DOMContentLoaded", () => {
    applyPreferences();

    const motionBtn = document.getElementById("toggle-reduce-motion");
    const graphicsBtn = document.getElementById("toggle-low-graphics");

    if (motionBtn) {
      motionBtn.addEventListener("click", () => {
        const nextState = !document.body.classList.contains("reduce-motion");
        savePreference(STORAGE_KEYS.reduceMotion, nextState);
        applyPreferences();
      });
    }

    if (graphicsBtn) {
      graphicsBtn.addEventListener("click", () => {
        const nextState = !document.body.classList.contains("low-graphics");
        savePreference(STORAGE_KEYS.lowGraphics, nextState);
        applyPreferences();
      });
    }

    console.info("The Grand Cinematic 3D Library — Phase 1 Foundation Loaded.");
  });
})();