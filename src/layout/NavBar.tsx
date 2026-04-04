import { MdDarkMode } from "react-icons/md";
import { IoMdNotifications } from "react-icons/io";
import { HiMenu } from "react-icons/hi";
import { useFinanceStore } from "../store/useStore";

const NavBar = ({ onMenuClick }: { onMenuClick: () => void }) => {
  const role = useFinanceStore((s) => s.role);
  const setRole = useFinanceStore((s) => s.setRole);
  const toggleTheme = useFinanceStore((s) => s.toggleTheme);

  return (
    <header className="w-full h-16 sticky z-40 top-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md flex justify-between items-center px-4 sm:px-6 shadow-sm shadow-slate-200/50 dark:shadow-none font-manrope text-base">
      <div className="flex items-center gap-3">
        <button
          onClick={onMenuClick}
          className="md:hidden text-xl text-slate-700 dark:text-white"
        >
          <HiMenu />
        </button>

        <div className="flex gap-2 sm:gap-4">
          <button
            onClick={() => setRole("user")}
            className={`text-sm sm:text-base px-2 sm:px-3 py-1 font-medium transition-colors ${role === "user" ? "text-blue-600  dark:text-blue-400" : "text-slate-600 dark:text-slate-400"}`}
          >
            User
          </button>
          <button
            onClick={() => setRole("admin")}
            className={`text-sm sm:text-base px-2 sm:px-3 py-1 font-medium transition-colors ${role === "admin" ? "text-blue-600  dark:text-blue-400" : "text-slate-600 dark:text-slate-400"}`}
          >
            Admin
          </button>
        </div>
      </div>

      <div className="flex items-center gap-2 sm:gap-4">
        <div className="flex items-center gap-3 sm:gap-4">
          <MdDarkMode
            onClick={toggleTheme}
            className="text-lg sm:text-xl text-slate-500 cursor-pointer hover:text-blue-950 dark:hover:text-blue-400 dark:text-blue-400 transition-all"
          />
          <IoMdNotifications className="text-lg sm:text-xl text-slate-500 dark:text-slate-400 cursor-pointer hover:text-blue-950 dark:hover:text-blue-400 transition-all" />
        </div>

        <div className="h-6 sm:h-8 w-[1px] bg-slate-300 dark:bg-slate-700 mx-2"></div>

        <div className="flex items-center gap-2 sm:gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-sm sm:text-base font-bold text-slate-800 dark:text-white">
              Priyanshu
            </p>
            <p className="text-xs sm:text-sm font-medium text-slate-500 dark:text-slate-400">
              {role}
            </p>
          </div>

          <img
            className="w-8 h-8 sm:w-10 sm:h-10 rounded-full border-2 border-slate-300/80 dark:border-slate-700 object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDdZssu8Owaw9mh4JS4zOBE-6-hc-qNO3jP6rF90rCEl8rwrS7CRnq21h9usiMkKI3ltRR1xS8GRPY6-DSS0RchmEnWsjbw1SFiJXsIPQvHjR4rL9D_8NfpGDDxM-ocYeJmGAOQOKwuP2clba5WtgqrXVvXgvT4XnmvYq0ElM_Ayo6AR0RO0LwN97TBawLKRoA-AL7acyT5oGOixmDkV2PJwFcxgH9grt_z4CVyy5K_VUbP23JmRo2dqcjOZegtnsxAKblXFHhudB0"
            alt="User Avatar"
            loading="lazy"
            decoding="async"
          />
        </div>
      </div>
    </header>
  );
};

export default NavBar;
