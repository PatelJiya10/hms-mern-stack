import {
  UserPlus,
  Pickaxe,
  ShieldAlert,
  Cog,
  LogOut,
  Moon,
  Sun
} from "lucide-react";
import { NavLink, useLocation, useNavigate } from "react-router-dom";
import { useContext, useEffect } from "react";
import { ThemeContext } from "../../context/theme/ThemeProvider";

const Sidebar = () => {
  const navigate = useNavigate();
  const location = useLocation();
  const { theme,setTheme } = useContext(ThemeContext);

  const admin = {
    name: "Kishan Patel",
    email: "kishan@gmail.com",
  };
  useEffect(() => {
    if (location.pathname.slice(1) === "admin") {
      navigate("/admin/addstudent")
    } else {
      return
    }
  }, [])
  document.title = admin.name + " | Hostel Admin";
  const links = [
    {
      name: "Add Student",
      path: "/admin/addstudent",
      icon: UserPlus,
    },
    {
      name: "Add Worker",
      path: "/admin/addworker",
      icon: Pickaxe,
    },
    {
      name: "Show Complaints",
      path: "/admin/showcomplain",
      icon: ShieldAlert,
    },
    {
      name: "Edit Complaints",
      path: "/admin/editcomplain",
      icon: Cog,
    },
  ];

  const logoutHandler = () => {
    navigate("/login");
  };

  return (
    <aside
      className={`
        w-[300px] h-screen
        flex flex-col justify-between
        p-5 transition-all duration-300
        border-r
        ${theme === "dark"
          ? "bg-[#101010] border-white/10"
          : "bg-[#fafafa] border-black/10"
        }
      `}
    >
      {/* TOP */}
      <div>
        {/* LOGO */}
        <div className="mb-9">
          <h1
            className={`
              text-3xl font-bold
              ${theme === "dark"
                ? "text-white"
                : "text-black"
              }
            `}
          >
            Hostel Admin
          </h1>
        </div>

        {/* LINKS */}
        <nav className="flex flex-col gap-3">
          {links.map((link) => {
            const Icon = link.icon;

            return (
              <NavLink
                key={link.name}
                to={link.path}
                className={({ isActive }) =>
                  `
                  flex items-center gap-3
                  px-4 py-3 rounded-2xl
                  transition-all duration-300

                  ${isActive
                    ? theme === "dark"
                      ? "bg-white text-black"
                      : "bg-black text-white"
                    : theme === "dark"
                      ? "text-gray-400 hover:bg-white/5 hover:text-white"
                      : "text-gray-600 hover:bg-black/5 hover:text-black"
                  }
                `
                }
              >
                <Icon size={22} />
                <span className="font-medium text-[16px]">
                  {link.name}
                </span>
              </NavLink>
            );
          })}
        </nav>
      </div>

      {/* BOTTOM */}
      <div
        className={`
          pt-5 border-t

          ${theme === "dark"
            ? "border-white/10"
            : "border-black/10"
          }
        `}
      >
        <div className="flex items-center justify-between mb-6">
          {/* Admin Profile */}
          <div className="flex items-center gap-4">
            <div
              className={`
        w-12 h-12 rounded-full
        flex items-center justify-center
        text-lg font-semibold
        ${theme === "dark"
                  ? "bg-white text-black"
                  : "bg-black text-white"
                }`}>
              {admin.name ? (admin.name.charAt(0)+admin.name.split(" ")[1].charAt(0)) : (<div></div>)}
            </div>

            <div>
              <h3
                className={`font-semibold ${theme === "dark"
                  ? "text-white"
                  : "text-black"
                  }`}
              >
                {admin.name}
              </h3>

              <p
                className={`text-sm ${theme === "dark"
                  ? "text-gray-400"
                  : "text-gray-500"
                  }`}
              >
                {admin.email}
              </p>
            </div>
          </div>

          {/* Theme Button */}
          <button
            onClick={() =>
              setTheme(theme === "dark" ? "light" : "dark")
            }
            className={`
      w-12 h-12 rounded-xl
      flex items-center justify-center
      transition-all duration-300

      ${theme === "dark"
                ? "bg-white/10 text-white hover:bg-white/20"
                : "bg-black/5 text-black hover:bg-black/10"
              }
    `}
          >
            {theme === "dark" ? (
              <Sun size={22} />
            ) : (
              <Moon size={22} />
            )}
          </button>
        </div>
        {/* LOGOUT */}
        <button
          onClick={logoutHandler}
          className={`
            w-full py-3 rounded-2xl
            flex items-center justify-center gap-3
            font-medium transition-all duration-300

            ${theme === "dark"
              ? "bg-[#ff4848] text-[#560000] hover:opacity-90"
              : "bg-black text-white hover:opacity-90"
            }
          `}
        >
          <LogOut size={20} />
          Sign Out
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;