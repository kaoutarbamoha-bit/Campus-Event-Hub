export const themes = {
  lux: "https://cdn.jsdelivr.net/npm/bootswatch@5.3.3/dist/lux/bootstrap.min.css",
  darkly: "https://cdn.jsdelivr.net/npm/bootswatch@5.3.3/dist/darkly/bootstrap.min.css",
  cyborg: "https://cdn.jsdelivr.net/npm/bootswatch@5.3.3/dist/cyborg/bootstrap.min.css",
  flatly: "https://cdn.jsdelivr.net/npm/bootswatch@5.3.3/dist/flatly/bootstrap.min.css",
  pulse: "https://cdn.jsdelivr.net/npm/bootswatch@5.3.3/dist/pulse/bootstrap.min.css",
};

export function applyTheme(key) {
  const link = document.getElementById("themeStylesheet");
  if (link && themes[key]) link.href = themes[key];
  localStorage.setItem("theme", key);
}

export function initTheme() {
  const saved = localStorage.getItem("theme") || "lux";
  applyTheme(saved);
}
