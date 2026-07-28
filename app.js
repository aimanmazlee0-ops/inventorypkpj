// ============================================================
// PKPJ — Suis Mod Gelap / Mod Terang & Pemeriksaan Login
// ============================================================
import { auth } from "./firebase-init.js";
import { onAuthStateChanged, signOut } from "https://www.gstatic.com/firebasejs/11.6.1/firebase-auth.js";

(function () {
  function safeGet(k) { try { return localStorage.getItem(k); } catch (e) { return null; } }
  function safeSet(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function safeRemove(k) { try { localStorage.removeItem(k); } catch (e) {} }

  // ---- Tema Gelap / Terang (kod asal awak, tidak berubah) ----
  function applyTheme(mode) {
    document.body.setAttribute("data-theme", mode);
    const label = document.getElementById("themeToggleLabel");
    if (label) label.textContent = mode === "dark" ? "Mod Gelap" : "Mod Terang";
    safeSet("pkpj_theme", mode);
  }

  window.toggleTheme = function () {
    const cur = document.body.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(cur);
  };

  document.addEventListener("DOMContentLoaded", function () {
    applyTheme(safeGet("pkpj_theme") || "dark");
  });

  // ---- Pemeriksaan Login (kini disahkan terus dengan Firebase Auth) ----
  onAuthStateChanged(auth, function (user) {
    const currentPage = window.location.pathname.split("/").pop() || "index.html";
    const isHomePage = currentPage === "home.html" || currentPage === "";

    if (!user) {
      safeRemove("pkpj_user");
      safeRemove("pkpj_login_time");
      if (!isHomePage) window.location.href = "home.html";
      return;
    }

    const nama = user.displayName || user.email;
    safeSet("pkpj_user", nama);
    if (!isHomePage) showUserBadge(nama);
  });

  // ---- Papar nama pengguna log masuk + butang log keluar (dalam sidebar-foot,
  // di atas suis tema, supaya tak bertindih dengan kandungan halaman) ----
  function showUserBadge(nama) {
    const foot = document.querySelector(".sidebar-foot");
    if (!foot) return;

    let panel = document.getElementById("pkpjUserPanel");
    if (!panel) {
      panel = document.createElement("div");
      panel.id = "pkpjUserPanel";
      panel.style.cssText = [
        "display:flex", "align-items:center", "justify-content:space-between", "gap:8px",
        "background:var(--panel,#0D1E33)", "border:1px solid var(--panel-border,#1F3A5C)",
        "border-radius:13px", "padding:10px 12px", "margin-bottom:12px"
      ].join(";");

      const nameEl = document.createElement("span");
      nameEl.id = "pkpjUserPanelName";
      nameEl.style.cssText = [
        "font-size:12px", "font-weight:700", "color:var(--text,#EAF2FB)",
        "overflow:hidden", "text-overflow:ellipsis", "white-space:nowrap", "font-family:'Manrope',sans-serif"
      ].join(";");

      const logoutBtn = document.createElement("button");
      logoutBtn.type = "button";
      logoutBtn.textContent = "Log Keluar";
      logoutBtn.style.cssText = [
        "background:var(--err,#F0776A)", "color:#2b0e07", "border:none", "border-radius:9px",
        "padding:6px 10px", "font-size:11px", "font-weight:700", "cursor:pointer",
        "flex-shrink:0", "font-family:'Manrope',sans-serif"
      ].join(";");
      logoutBtn.addEventListener("click", function () { window.logout(); });

      panel.appendChild(nameEl);
      panel.appendChild(logoutBtn);
      foot.insertBefore(panel, foot.firstChild);
    }

    document.getElementById("pkpjUserPanelName").textContent = "👤 " + nama;
  }

  // ---- Logout (panggil logout() dari mana-mana halaman) ----
  window.logout = function () {
    signOut(auth).finally(function () {
      safeRemove("pkpj_user");
      safeRemove("pkpj_login_time");
      window.location.href = "home.html";
    });
  };

  // ---- Ambil nama user yang login ----
  window.getLoggedInUser = function () {
    return safeGet("pkpj_user") || null;
  };
})();