import { useEffect } from "react";
import NavBar from "../layout/NavBar";
import SideBar from "../layout/SideBar";
import Dashboard from "../pages/Dashboard";

function App() {
  useEffect(() => {
    document.documentElement.classList.remove("dark"); // force light mode
  }, []);

  return (
    <div className="flex h-screen">
      <SideBar />

      <div className="flex flex-col flex-1">
        <NavBar />
        <main className="flex-1 overflow-y-auto p-6 md:p-10 max-w-7xl mx-auto w-full bg-orange-50/20">
          <Dashboard />
        </main>
      </div>
    </div>
  );
}

export default App;
