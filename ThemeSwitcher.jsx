import { themes, applyTheme } from "../theme.js";

export default function ThemeSwitcher() {
  const saved = localStorage.getItem("theme") || "lux";

  return (
    <select
      className="form-select form-select-sm"
      style={{ width: 160 }}
      defaultValue={saved}
      onChange={(e) => applyTheme(e.target.value)}
      title="Select theme"
    >
      {Object.keys(themes).map((k) => (
        <option key={k} value={k}>
          {k}
        </option>
      ))}
    </select>
  );
}
