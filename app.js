(() => {
  const html = document.documentElement;
  const themeToggle = document.getElementById("themeToggle");
  const themeIcon = document.getElementById("themeIcon");
  const toastEl = document.getElementById("toast");
  const btnCheckApi = document.getElementById("btnCheckApi");
  const apiResult = document.getElementById("apiResult");

  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add("show");
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("show"), 2200);
  }

  function applyTheme(theme) {
    html.setAttribute("data-theme", theme);
    themeIcon.textContent = theme === "dark" ? "☀️" : "🌙";
    try {
      localStorage.setItem("site-theme", theme);
    } catch (_) {}
  }

  // Init theme from storage or system preference
  let savedTheme = null;
  try {
    savedTheme = localStorage.getItem("site-theme");
  } catch (_) {}
  if (savedTheme === "light" || savedTheme === "dark") {
    applyTheme(savedTheme);
  } else if (window.matchMedia && window.matchMedia("(prefers-color-scheme: light)").matches) {
    applyTheme("light");
  } else {
    applyTheme("dark");
  }

  themeToggle.addEventListener("click", () => {
    const next = html.getAttribute("data-theme") === "dark" ? "light" : "dark";
    applyTheme(next);
  });

  // One-click copy for endpoint items
  document.querySelectorAll("[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
      const value = btn.getAttribute("data-copy");
      try {
        if (navigator.clipboard && navigator.clipboard.writeText) {
          await navigator.clipboard.writeText(value);
        } else {
          const tmp = document.createElement("textarea");
          tmp.value = value;
          tmp.style.position = "fixed";
          tmp.style.opacity = "0";
          document.body.appendChild(tmp);
          tmp.select();
          document.execCommand("copy");
          document.body.removeChild(tmp);
        }
        showToast("Đã sao chép: " + value);
      } catch (_) {
        showToast("Không thể tự sao chép, vui lòng copy thủ công.");
      }
    });
  });

  // Optional live check for future API endpoint
  btnCheckApi.addEventListener("click", async () => {
    const url = "https://api.tungnh2-hpuni.id.vn/api/v1/health";
    apiResult.hidden = false;
    apiResult.textContent = "Đang kiểm tra " + url + " ...";
    const start = performance.now();
    try {
      const res = await fetch(url, { mode: "cors" });
      const ms = Math.round(performance.now() - start);
      apiResult.textContent = `HTTP ${res.status} · ${ms} ms (${url})`;
    } catch (_) {
      apiResult.textContent = "Chưa kết nối được API (bình thường nếu bạn chưa triển khai Bước 3 — Cloudflare Workers).";
    }
  });
})();
