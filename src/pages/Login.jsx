
import { useState } from "react";
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";
import loginBg from "../images/login-bg.jpg";

export default function Login() {
  const { language } = useLanguage();
  const ta = language === "ta";

  const [role, setRole] = useState("User");
  const [mobile, setMobile] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [remember, setRemember] = useState(false);

  const roles = [
    { value: "MLA", label: "MLA" },
    { value: "Nagarse Seyalalar", label: ta ? "நகர செயலாளர்" : "Nagarse Seyalalar" },
    { value: "Vatta Seyalalar", label: ta ? "வட்ட செயலாளர்" : "Vatta Seyalalar" },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[6-9]\d{9}$/.test(mobile)) {
      alert(ta ? "சரியான மொபைல் எண்ணை உள்ளிடவும்" : "Enter a valid 10-digit mobile number");
      return;
    }

    if (!password.trim()) {
      alert(ta ? "கடவுச்சொல்லை உள்ளிடவும்" : "Please enter your password");
      return;
    }

    // Connect your login API here.
    console.log({ role, mobile, password, remember });
  };

  return (
    <main
      className="min-h-[calc(100vh-80px)] bg-cover bg-center bg-no-repeat flex items-center justify-center px-4 py-12"
      style={{ backgroundImage: `url(${loginBg})` }}
    >
      <div className="absolute inset-0 bg-black/10 pointer-events-none" />

      <div className="relative z-10 w-full max-w-[700px] bg-white/95 backdrop-blur-sm rounded-xl shadow-2xl px-5 sm:px-10 py-8 sm:py-9">

        <h1 className="text-2xl sm:text-3xl font-bold text-center text-gray-900 mb-7">
          {ta ? "உங்கள் கணக்கில் உள்நுழையவும்" : "Login to Your Account"}
        </h1>

        {/* Role Selection */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 mb-8">
          {roles.map((item) => (
            <button
              key={item.value}
              type="button"
              onClick={() => setRole(item.value)}
              className={`min-h-12 px-2 rounded-lg border text-sm font-semibold transition ${
                role === item.value
                  ? "bg-[#a60918] text-white border-[#a60918] shadow-md"
                  : "bg-gray-50 text-gray-700 border-gray-200 hover:border-[#a60918]"
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Mobile Number */}
          <div>
            <label className="block text-base font-semibold text-gray-800 mb-2">
              {ta ? "மொபைல் எண்" : "Mobile Number"}
            </label>
            <input
              type="tel"
              inputMode="numeric"
              maxLength={10}
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ""))}
              placeholder={ta ? "உங்கள் மொபைல் எண்ணை உள்ளிடவும்" : "Enter your mobile number"}
              className="w-full h-12 px-5 border border-gray-300 rounded-lg outline-none focus:border-[#a60918] focus:ring-2 focus:ring-red-100"
              required
            />
          </div>

          {/* Password */}
          <div>
            <label className="block text-base font-semibold text-gray-800 mb-2">
              {ta ? "கடவுச்சொல்" : "Password"}
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder={ta ? "கடவுச்சொல்லை உள்ளிடவும்" : "Enter your password"}
                className="w-full h-12 px-5 pr-14 border border-gray-300 rounded-lg outline-none focus:border-[#a60918] focus:ring-2 focus:ring-red-100"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-600 hover:text-[#a60918]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? "🙈" : "👁"}
              </button>
            </div>
          </div>

          {/* Remember & Forgot */}
          <div className="flex flex-wrap items-center justify-between gap-3 text-sm">
            <label className="flex items-center gap-2 text-gray-700 cursor-pointer">
              <input
                type="checkbox"
                checked={remember}
                onChange={(e) => setRemember(e.target.checked)}
                className="w-4 h-4 accent-[#a60918]"
              />
              {ta ? "என்னை நினைவில் கொள்" : "Remember me"}
            </label>

            <Link
              to="/login"
              className="font-semibold text-blue-700 hover:underline"
            >
              {ta ? "கடவுச்சொல் மறந்துவிட்டதா?" : "Forgot Password?"}
            </Link>
          </div>

          {/* Login Button */}
          <button
            type="submit"
            className="w-full h-13 py-3.5 rounded-lg bg-[#a60918] hover:bg-[#850713] text-white font-bold text-lg shadow-md transition"
          >
            {ta ? "உள்நுழை" : "Login"}
          </button>
        </form>

        {/* Register */}
        <p className="text-center text-gray-700 mt-8 text-sm sm:text-base">
          {ta ? "புதிய பயனரா?" : "New User?"}{" "}
          <Link
            to="/login"
            className="font-bold text-[#a60918] hover:underline"
          >
            {ta ? "இங்கே பதிவு செய்யவும்" : "Register here"}
          </Link>
        </p>
      </div>
    </main>
  );
}
