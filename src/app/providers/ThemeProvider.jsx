import React, { useEffect, useState } from "react";
import { ThemeContext } from "./theme-context";
// 30 Days of C++ - By bhanu partap - learn more about me at https://github.com/Bhanu-partap-13
export const ThemeProvider = ({ children }) => {
  const [theme, setTheme] = useState(() => {
    const storedTheme = localStorage.getItem("theme");
    // Default to dark mode if no preference is stored
    return storedTheme || "dark";
  });

  useEffect(() => {
    const root = window.document.documentElement;
    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
    localStorage.setItem("theme", theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme((prevTheme) => (prevTheme === "light" ? "dark" : "light"));
  };

  return <ThemeContext.Provider value={{ theme, toggleTheme }}>{children}</ThemeContext.Provider>;
};
// 30 Days of C++ - By bhanu partap - learn more about me at https://github.com/Bhanu-partap-13
