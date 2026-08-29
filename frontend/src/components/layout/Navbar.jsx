import {
  Bell,
  User,
} from "lucide-react";

import { useAuth } from "../../context/AuthContext";


const Navbar = () => {
  const { user } = useAuth();

  return (
    <header className="h-16 bg-white border-b flex items-center justify-between px-8">

      <div>
        <h2 className="font-semibold text-slate-800">
          Project Collaboration Workspace
        </h2>
      </div>


      <div className="flex items-center gap-5">

        <button className="relative text-slate-600">
          <Bell size={20} />

          <span className="absolute -top-1 -right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>


        <div className="flex items-center gap-2">

          <div className="w-9 h-9 bg-blue-600 rounded-full flex items-center justify-center text-white">
            <User size={18} />
          </div>

          <div>
            <p className="text-sm font-medium">
              {user?.name}
            </p>

            <p className="text-xs text-slate-500 capitalize">
              {user?.role}
            </p>
          </div>

        </div>

      </div>

    </header>
  );
};


export default Navbar;