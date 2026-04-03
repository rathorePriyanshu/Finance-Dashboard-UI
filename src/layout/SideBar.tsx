import { MdAccountBalanceWallet } from "react-icons/md";
import { MdDashboard } from "react-icons/md";
import { IoReceiptOutline } from "react-icons/io5";
import { MdInsights } from "react-icons/md";
import { IoMdSettings } from "react-icons/io";
import { MdLogout } from "react-icons/md";

const SideBar = () => {
  return (
    <aside className="hidden md:flex flex-col h-full w-64 bg-slate-50 dark:bg-slate-900 border-r border-transparent py-4 px-2 font-manrope text-sm font-medium">
      <div className="px-2 flex flex-col justify-between h-full gap-3">
        <div className="flex flex-col gap-4">
          <div className="bg-primary rounded gap-2 mt-1 mb-6 flex items-center justify-center text-on-primary">
            <MdAccountBalanceWallet className="text-3xl dark:text-white text-slate-900" />
            <span className="text-xl font-bold text-slate-900 dark:text-white">
              FinanceDashboard
            </span>
          </div>
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-3 px-3 py-2 text-blue-600 dark:text-blue-400 font-bold bg-white dark:bg-slate-800 shadow-sm rounded-lg transition-all scale-98 active:opacity-80">
              <MdDashboard className="text-lg" />
              <p>Dashboard</p>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-blue-600 dark:text-blue-400 font-bold bg-white dark:bg-slate-800 shadow-sm rounded-lg transition-all scale-98 active:opacity-80">
              <IoReceiptOutline className="text-lg" />
              <p>Transactions</p>
            </div>
            <div className="flex items-center gap-3 px-3 py-2 text-blue-600 dark:text-blue-400 font-bold bg-white dark:bg-slate-800 shadow-sm rounded-lg transition-all scale-98 active:opacity-80">
              <MdInsights className="text-lg" />
              <p>Insights</p>
            </div>
          </div>
        </div>
        <div className="flex flex-col mb-2">
          <div className="flex items-center gap-3 p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors">
            <IoMdSettings className="text-lg" />
            <p>settings</p>
          </div>
          <div className="flex items-center gap-3 p-2 text-slate-500 dark:text-slate-400 hover:text-slate-900 dark:hover:text-slate-200 hover:bg-slate-200/50 dark:hover:bg-slate-800 transition-colors">
            <MdLogout className="text-lg" />
            <p>Logout</p>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default SideBar;
