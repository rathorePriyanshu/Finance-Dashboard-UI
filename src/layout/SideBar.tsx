import {
  MdAccountBalanceWallet,
  MdDashboard,
  MdInsights,
  MdLogout,
} from "react-icons/md";
import { IoReceiptOutline } from "react-icons/io5";
import { IoMdSettings } from "react-icons/io";
import { useLocation, useNavigate } from "react-router-dom";

const SideBar = ({
  isOpen,
  onClose,
}: {
  isOpen: boolean;
  onClose: () => void;
}) => {
  const navigate = useNavigate();
  const location = useLocation();

  const isActive = (path: string) => location.pathname === path;

  const baseItem =
    "flex items-center gap-3 px-3 py-2 rounded-lg transition-all cursor-pointer";

  const activeItem =
    "bg-white dark:bg-slate-800 text-blue-600 dark:text-blue-400 font-bold shadow-sm";

  const inactiveItem =
    "text-slate-500 dark:text-slate-400 hover:bg-slate-200/50 dark:hover:bg-slate-800 hover:text-slate-900 dark:hover:text-slate-200";

  const handleNav = (path: string) => {
    navigate(path);
    onClose();
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 bg-black/40 z-40 md:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`
          fixed md:sticky md:top-0 z-50 top-0 left-0 h-screen w-64 bg-slate-50 dark:bg-slate-900 border-r border-slate-200 dark:border-slate-800 py-4 px-2 font-manrope text-sm font-medium transform transition-transform duration-300 ease-in-out ${isOpen ? "translate-x-0" : "-translate-x-full"} md:translate-x-0`}
      >
        <div className="px-2 flex flex-col h-full gap-3">
          <div className="flex flex-col gap-4">
            <div className="flex items-center gap-2 px-2 mb-6">
              <MdAccountBalanceWallet className="text-2xl text-slate-900 dark:text-white" />
              <span className="text-lg font-bold text-slate-900 dark:text-white">
                FinanceDashboard
              </span>
            </div>

            <div className="flex flex-col gap-2">
              <div
                onClick={() => handleNav("/")}
                className={`${baseItem} ${
                  isActive("/") ? activeItem : inactiveItem
                }`}
              >
                <MdDashboard className="text-lg" />
                <p>Dashboard</p>
              </div>

              <div
                onClick={() => handleNav("/transactions")}
                className={`${baseItem} ${
                  isActive("/transactions") ? activeItem : inactiveItem
                }`}
              >
                <IoReceiptOutline className="text-lg" />
                <p>Transactions</p>
              </div>

              <div
                onClick={() => handleNav("/insights")}
                className={`${baseItem} ${
                  isActive("/insights") ? activeItem : inactiveItem
                }`}
              >
                <MdInsights className="text-lg" />
                <p>Insights</p>
              </div>
            </div>
          </div>

          <div className="flex flex-col mb-2 mt-auto">
            <div className={`${baseItem} ${inactiveItem}`}>
              <IoMdSettings className="text-lg" />
              <p>Settings</p>
            </div>

            <div className={`${baseItem} ${inactiveItem}`}>
              <MdLogout className="text-lg" />
              <p>Logout</p>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

export default SideBar;
