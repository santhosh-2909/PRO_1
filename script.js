(function () {
  const html = document.documentElement;
  const themeToggle = document.getElementById("theme-toggle");
  const themeIcon = document.getElementById("theme-icon");
  const copyBtn = document.getElementById("copy-url");
  const copyFeedback = document.getElementById("copy-feedback");
  const currentHost = document.getElementById("current-host");
  const liveClock = document.getElementById("live-clock");
  const liveDate = document.getElementById("live-date");

  const savedTheme = localStorage.getItem("pro1-theme");
  if (savedTheme === "light" || savedTheme === "dark") {
    html.setAttribute("data-theme", savedTheme);
  }

  function syncThemeIcon() {
    themeIcon.textContent = html.getAttribute("data-theme") === "light" ? "🌙" : "☀️";
  }
  syncThemeIcon();

  themeToggle.addEventListener("click", function () {
    const next = html.getAttribute("data-theme") === "light" ? "dark" : "light";
    html.setAttribute("data-theme", next);
    localStorage.setItem("pro1-theme", next);
    syncThemeIcon();
  });

  currentHost.textContent = window.location.host || "localhost";

  function updateClock() {
    const now = new Date();
    liveClock.textContent = now.toLocaleTimeString([], {
      hour: "2-digit",
      minute: "2-digit",
      second: "2-digit",
    });
    liveDate.textContent = now.toLocaleDateString([], {
      weekday: "short",
      year: "numeric",
      month: "short",
      day: "numeric",
    });
  }
  updateClock();
  setInterval(updateClock, 1000);

  copyBtn.addEventListener("click", async function () {
    const url = window.location.href;
    try {
      await navigator.clipboard.writeText(url);
      copyFeedback.textContent = "Copied: " + url;
    } catch {
      copyFeedback.textContent = url;
    }
    setTimeout(function () {
      copyFeedback.textContent = "";
    }, 3000);
  });
})();
