import { useContext, useEffect, useState } from "react";
import { Eye, EyeOff, Moon, Sun } from "lucide-react";
import { ThemeContext } from "../../context/theme/ThemeProvider";

const Auth = () => {
  const { theme, setTheme } = useContext(ThemeContext);

  const [active, setActive] = useState("student");
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [formType, setFormType] = useState("login");
  const [showPassword, setShowPassword] = useState(false);
  const [passwordFill, setPasswordFill] = useState(false);

  const adminHandle = async (e) => {
    e.preventDefault();
  };

  const studentHandle = async (e) => {
    e.preventDefault();
  };

  useEffect(() => {
    if (password.length > 0) {
      setPasswordFill(true);
    } else {
      setPasswordFill(false);
    }
  }, [password]);

  return (
    <div
      className={`min-h-screen w-full flex items-center justify-center relative transition-all duration-300 ${theme === "dark"
        ? "dark-background-image"
        : "light-background-image"
        }`}
    >
      {/* Theme Changer */}
      <h1
        onClick={() =>
          setTheme(theme === "dark" ? "light" : "dark")
        }
        className={`absolute border-2 top-5 right-5 w-10 h-10 flex items-center justify-center rounded-full cursor-pointer transition-all duration-300 ${theme === "dark"
          ? "border-white text-white hover:bg-white/10"
          : "border-black text-black hover:bg-black/10"
          }`}
      >
        {theme === "light" ? (
          <Moon />
        ) : (
          <Sun />
        )}
      </h1>

      {/* Form */}
      <form
        onSubmit={
          active === "admin"
            ? adminHandle
            : studentHandle
        }
        className={`flex flex-col items-center justify-center gap-2 w-[90%] ${theme === "dark"
          ? "text-white"
          : "text-black"
          }`}
      >
        {/* Role Switch */}
        <div
          className={`w-[90%] sm:w-[46vh] h-15 flex items-center justify-center relative border-3 p-[10px_10px] rounded-4xl overflow-hidden mb-5 transition-all duration-300 ${theme === "dark"
            ? "border-white bg-[#111111]/60"
            : "border-[#7d7d7d] bg-white/40"
            }`}
        >
          <span
            onClick={() => {
              setActive("admin");
              setFormType("login");
            }}
            className={`relative z-[100] text-2xl w-1/2 h-full flex items-center justify-center cursor-pointer transition-all duration-300 ${active === "admin"
              ? theme === "dark" ? "text-black" : "text-white"
              : theme === "dark"
                ? "text-gray-400"
                : "text-[#7d7d7d]"
              }`}
          >
            Admin
          </span>

          <span
            onClick={() => setActive("student")}
            className={`relative z-[100] text-2xl w-1/2 h-full flex items-center justify-center cursor-pointer transition-all duration-300 ${active === "student"
              ? theme === "dark" ? "text-black" : "text-white"
              : theme === "dark"
                ? "text-gray-400"
                : "text-[#7d7d7d]"
              }`}
          >
            Student
          </span>

          <div
            className={`w-1/2 h-full rounded-4xl absolute top-0 left-0 ${active === "student"
              ? "translate-x-[100%]"
              : "translate-x-[0%]"
              } transition-all duration-300 ${theme === "dark" ? "bg-white" : "bg-[#7d7d7d]"}`}
          />
        </div>

        {/* Full Name */}
        {formType === "signup" &&
          active === "student" && (
            <input
              type="text"
              value={fullName}
              onChange={(e) =>
                setFullName(e.target.value)
              }
              placeholder="Student Fullname"
              className={`rounded-lg border-2 outline-4 outline-transparent focus:border-transparent mt-2 p-[5px_25px] w-[90%] sm:w-[65vh] text-xl transition-all duration-200 ${theme === "dark"
                ? "bg-[#111212] border-white focus:outline-white text-white placeholder:text-gray-400"
                : "bg-white/60 border-[#7d7d7d] focus:outline-[#7d7d7d] text-black placeholder:text-[#7d7d7d]"
                }`}
              required
            />
          )}

        {/* Email */}
        <input
          type="email"
          value={email}
          onChange={(e) =>
            setEmail(e.target.value)
          }
          placeholder={
            active === "student"
              ? "Student Email"
              : "Admin Email"
          }
          className={`rounded-lg border-2 outline-4 outline-transparent focus:border-transparent mt-2 p-[5px_25px] w-[90%] sm:w-[65vh] text-xl transition-all duration-200 ${theme === "dark"
            ? "bg-[#111212] border-white focus:outline-white text-white placeholder:text-gray-400"
            : "bg-white/60 border-[#7d7d7d] focus:outline-[#7d7d7d] text-black placeholder:text-[#7d7d7d]"
            }`}
          required
        />

        {/* Password */}
        <div className="w-[90%] sm:w-[65vh] flex items-center relative">
          <input
            type={
              showPassword ? "text" : "password"
            }
            placeholder={
              active === "student"
                ? "Student Password"
                : "Admin Password"
            }
            value={password}
            onChange={(e) =>
              setPassword(e.target.value)
            }
            className={`rounded-lg border-2 outline-4 outline-transparent focus:border-transparent mt-2 p-[5px_25px] w-full sm:w-[65vh] text-xl transition-all duration-200 ${theme === "dark"
                ? " border-white bg-[#111212] focus:outline-white text-white placeholder:text-gray-400"
                : "bg-white/60 border-[#7d7d7d] focus:outline-[#7d7d7d] text-black placeholder:text-[#7d7d7d]"
              }`}
            required
          />

          <h1
            onClick={() =>
              setShowPassword(!showPassword)
            }
            className={`absolute top-[60%] -translate-y-[50%] right-[2%] flex items-center justify-center cursor-pointer transition-all duration-300 hover:text-[#4f4f4f] ${theme === "dark"
              ? "text-white"
              : "text-[#7d7d7d]"
              } ${passwordFill ? "" : "hidden"}`}
          >
            {showPassword ? (
              <EyeOff />
            ) : (
              <Eye />
            )}
          </h1>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          className={`w-[90%] sm:w-[65vh] rounded-lg text-xl mt-2 font-semibold p-[6px_25px] transition-all duration-300 ${theme === "dark"
            ? "bg-white text-black hover:bg-gray-200"
            : "bg-[#7d7d7d] text-white hover:bg-[#5f5f5f]"
            }`}
        >
          {formType === "login"
            ? "Login"
            : "Sign Up"}
        </button>

        {/* Login / Signup Switch */}
        <p
          className={`w-[90%] sm:w-[65vh] flex items-center gap-2 ${theme === "dark"
            ? "text-gray-300"
            : "text-[#7d7d7d]"
            } ${active === "admin" ? "hidden" : ""}`}
        >
          {formType === "login"
            ? "Don't have Account?"
            : "Already have Account?"}

          <span
            className={`cursor-pointer font-semibold ${theme === "dark"
              ? "text-white"
              : "text-[#595959]"
              }`}
            onClick={() =>
              setFormType(
                formType === "login"
                  ? "signup"
                  : "login"
              )
            }
          >
            Click
          </span>
        </p>
      </form>
    </div>
  );
};

export default Auth;