import { MdDarkMode } from "react-icons/md";
import { IoMdNotifications } from "react-icons/io";
import { useFinanceStore } from "../store/useStore";

const NavBar = () => {
  const { role, setRole } = useFinanceStore();
  return (
    <header className="w-full h-16 sticky z-40 top-0 bg-white/80 dark:bg-slate-950/80 backdrop-blur-md flex justify-between items-center px-6 shadow-sm shadow-slate-200/50 dark:shadow-none font-manrope text-base">
      <div className="hidden lg:flex gap-6">
        <button
          onClick={() => setRole("user")}
          className="text-blue-600 dark:text-blue-400 border-b-2 border-blue-600 font-medium"
        >
          User
        </button>
        <button
          onClick={() => setRole("admin")}
          className="text-slate-500 dark:text-slate-400 hover:text-blue-500 transition-all duration-200 ease-in-out"
        >
          Admin
        </button>
      </div>
      <div className="flex items-center gap-2">
        <div className="flex items-center gap-4">
          <MdDarkMode className="text-xl text-slate-500 cursor-pointer hover:text-blue-950 transition-all" />
          <IoMdNotifications className="text-xl text-slate-500 cursor-pointer hover:text-blue-950 transition-all" />
        </div>
        <div className="h-8 w-[1px] bg-slate-300 mx-2"></div>
        <div className="flex items-center gap-3">
          <div className="text-right hidden sm:block">
            <p className="text-lg text-center font-bold text-slate-800">
              Priyanshu
            </p>
            <p className="text-sm text-center font-medium text-slate-500">
              {role}
            </p>
          </div>
          <img
            className="w-10 h-10 rounded-full border-2 border-slate-300/80 object-cover"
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
