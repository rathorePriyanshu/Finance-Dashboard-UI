import SideBar from "./SideBar";
import NavBar from "./NavBar";
import { Outlet } from "react-router-dom";
import { useEffect } from "react";
import { useFinanceStore } from "../store/useStore";

const Layout = () => {
  const theme = useFinanceStore((s) => s.theme);

  useEffect(() => {
    const root = document.documentElement;

    if (theme === "dark") {
      root.classList.add("dark");
    } else {
      root.classList.remove("dark");
    }
  }, [theme]);

  return (
    <div className="flex h-screen bg-white dark:bg-slate-950 transition-colors">
      <SideBar />

      <div className="flex flex-col flex-1">
        <NavBar />

        <main
          className="flex-1 overflow-y-auto p-6 md:p-10 max-w-7xl mx-auto w-full 
      bg-white dark:bg-slate-950 
      text-slate-900 dark:text-slate-100 
      transition-colors"
        >
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default Layout;
