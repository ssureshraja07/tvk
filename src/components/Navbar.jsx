
import { useState } from "react";
import { Menu, X } from "lucide-react";
import logo from "../images/tvk-logo.jpg";
import { useLanguage } from "../context/LanguageContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const { language, changeLanguage, t } = useLanguage();

  const navLinks = [
    { name: t("home"), href: "/" },
    { name: t("about"), href: "/about" },
    { name: t("issues"), href: "/issues" },
    { name: t("careers"), href: "/careers" },
    { name: t("gallery"), href: "/gallery" },
  ];

  const LanguageSwitcher = () => (
    <div className="flex items-center bg-white/15 border border-[#FFD900]/40 rounded-full p-1 gap-1">
      <button
        onClick={() => changeLanguage("ta")}
        className={`px-3 py-2 rounded-full text-sm font-bold transition-all ${
          language === "ta"
            ? "bg-[#FFD900] text-[#8B0012] shadow"
            : "text-white hover:bg-white/15"
        }`}
      >
        தமிழ்
      </button>

      <button
        onClick={() => changeLanguage("en")}
        className={`px-3 py-2 rounded-full text-sm font-bold transition-all ${
          language === "en"
            ? "bg-[#FFD900] text-[#8B0012] shadow"
            : "text-white hover:bg-white/15"
        }`}
      >
        EN
      </button>
    </div>
  );

  return (
    <nav className="sticky top-0 z-50 w-full bg-[#A90016] shadow-lg">
      <div className="max-w-7xl mx-auto px-5 lg:px-8">
        <div className="flex items-center justify-between min-h-20 gap-3">

          {/* LOGO & BRAND */}
          <a href="/" className="flex items-center gap-3 shrink-0">
            <div className="w-14 h-14 rounded-full bg-white border-[3px] border-[#FFD900] flex items-center justify-center overflow-hidden shadow-md">
              <img
                src={logo}
                alt="TVK Logo"
                className="w-full h-full object-contain p-1"
              />
            </div>

            <div>
              <h1 className="text-lg md:text-2xl font-black text-white tracking-wide leading-tight">
                TVK
              </h1>
              <p className="text-[10px] md:text-xs font-extrabold tracking-[2px] text-[#FFD900]">
                TUTICORIN
              </p>
            </div>
          </a>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden lg:flex items-center gap-5 xl:gap-7">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="relative text-sm font-bold text-white hover:text-[#FFD900] transition-colors duration-300 group whitespace-nowrap"
              >
                {link.name}
                <span className="absolute -bottom-2 left-0 w-0 h-[3px] bg-[#FFD900] rounded-full group-hover:w-full transition-all duration-300" />
              </a>
            ))}
          </div>

          {/* DESKTOP ACTIONS */}
          <div className="hidden lg:flex items-center gap-3">
            <LanguageSwitcher />

            {/* JOIN US */}
            <a
              href="/join-us"
              className="bg-white text-[#A90016] px-5 py-3 rounded-xl font-bold text-sm hover:bg-[#FFD900] transition-all shadow-md whitespace-nowrap"
            >
              {t("join")}
            </a>

            {/* LOGIN */}
            <a
              href="/login"
              className="border-2 border-[#FFD900] text-white px-5 py-[10px] rounded-xl font-bold text-sm hover:bg-[#FFD900] hover:text-[#A90016] transition-all whitespace-nowrap"
            >
              Login
            </a>
          </div>

          {/* MOBILE CONTROLS */}
          <div className="flex lg:hidden items-center gap-2">
            <LanguageSwitcher />

            <button
              onClick={() => setMenuOpen(!menuOpen)}
              className="text-white p-2 rounded-lg hover:bg-white/10 transition"
              aria-label="Toggle navigation"
              aria-expanded={menuOpen}
            >
              {menuOpen ? <X size={28} /> : <Menu size={28} />}
            </button>
          </div>
        </div>

        {/* MOBILE NAVIGATION */}
        <div
          className={`lg:hidden overflow-hidden transition-all duration-300 ${
            menuOpen ? "max-h-[500px] pb-5" : "max-h-0"
          }`}
        >
          <div className="bg-white rounded-2xl p-4 shadow-inner flex flex-col gap-1">
            {navLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="px-4 py-3 rounded-lg text-sm font-bold text-gray-800 hover:bg-[#FFD900] hover:text-[#A90016] transition-all"
              >
                {link.name}
              </a>
            ))}

            {/* MOBILE JOIN US */}
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 text-center bg-[#A90016] text-white py-3 rounded-xl font-bold hover:bg-red-900 transition"
            >
              {t("join")}
            </a>

            {/* MOBILE LOGIN */}
            <a
              href="/login"
              onClick={() => setMenuOpen(false)}
              className="text-center border-2 border-[#A90016] text-[#A90016] py-3 rounded-xl font-bold hover:bg-[#FFD900] hover:border-[#FFD900] transition"
            >
              Login
            </a>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
