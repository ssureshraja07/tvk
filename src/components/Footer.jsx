
import { Link } from "react-router-dom";
import { useLanguage } from "../context/LanguageContext";

export default function Footer() {
  const { language } = useLanguage();
  const isTamil = language === "ta";

  const content = {
    brand: isTamil
      ? "தூத்துக்குடியின் வளர்ச்சிக்கும் மக்களின் நலனுக்கும் ஒன்றிணைந்து செயல்படுவோம்."
      : "Working together for the growth of Thoothukudi and the welfare of its people.",

    quickLinks: isTamil ? "விரைவு இணைப்புகள்" : "Quick Links",
    services: isTamil ? "மக்கள் சேவைகள்" : "Public Services",
    contact: isTamil ? "தொடர்பு கொள்ள" : "Contact Us",

    links: [
      { name: isTamil ? "முகப்பு" : "Home", path: "/" },
      { name: isTamil ? "எங்களைப் பற்றி" : "About Us", path: "/about" },
      { name: isTamil ? "புகைப்படங்கள்" : "Gallery", path: "/gallery" },
      { name: isTamil ? "வேலைவாய்ப்புகள்" : "Careers", path: "/careers" },
    ],

    servicesList: [
      { name: isTamil ? "குறைகளை தெரிவிக்க" : "Raise a Complaint", path: "/issues" },
      { name: isTamil ? "சாலை வசதிகள்" : "Road Issues", path: "/issues" },
      { name: isTamil ? "குடிநீர் பிரச்சினைகள்" : "Water Issues", path: "/issues" },
      { name: isTamil ? "மற்ற பிரச்சினைகள்" : "Other Issues", path: "/issues" },
    ],
  };

  return (
    <footer className="bg-[#570d19] text-white">
      <div className="max-w-7xl mx-auto px-6 md:px-10 pt-14 pb-10">

        {/* Four Columns */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">

          {/* Column 1 - Brand */}
          <div>
            <Link to="/" className="inline-block mb-5">
              <h2 className="text-3xl font-extrabold tracking-wide text-white">
                TVK <span className="text-yellow-400">TUTICORIN</span>
              </h2>
            </Link>

            <p className="text-white/75 text-sm leading-7 max-w-xs">
              {content.brand}
            </p>

            <div className="flex gap-3 mt-6">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-yellow-400 hover:text-[#570d19] flex items-center justify-center transition"
              >
                f
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-yellow-400 hover:text-[#570d19] flex items-center justify-center transition"
              >
                ◎
              </a>
              <a
                href="https://www.youtube.com/"
                target="_blank"
                rel="noreferrer"
                aria-label="YouTube"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-yellow-400 hover:text-[#570d19] flex items-center justify-center transition"
              >
                ▶
              </a>
            </div>
          </div>

          {/* Column 2 - Quick Links */}
          <div>
            <h3 className="text-lg font-bold text-yellow-400 mb-6">
              {content.quickLinks}
            </h3>

            <ul className="space-y-4">
              {content.links.map((item) => (
                <li key={item.path + item.name}>
                  <Link
                    to={item.path}
                    className="text-white/75 hover:text-yellow-400 hover:translate-x-1 inline-block transition-all text-sm"
                  >
                    → {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3 - Public Services */}
          <div>
            <h3 className="text-lg font-bold text-yellow-400 mb-6">
              {content.services}
            </h3>

            <ul className="space-y-4">
              {content.servicesList.map((item) => (
                <li key={item.name}>
                  <Link
                    to={item.path}
                    className="text-white/75 hover:text-yellow-400 hover:translate-x-1 inline-block transition-all text-sm"
                  >
                    → {item.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 4 - Contact */}
          <div>
            <h3 className="text-lg font-bold text-yellow-400 mb-6">
              {content.contact}
            </h3>

            <div className="space-y-5 text-sm text-white/75">
              <div className="flex items-start gap-3">
                <span className="text-yellow-400 text-lg">⌖</span>
                <p>
                  {isTamil
                    ? "தூத்துக்குடி, தமிழ்நாடு, இந்தியா"
                    : "Thoothukudi, Tamil Nadu, India"}
                </p>
              </div>

              <div className="flex items-start gap-3">
                <span className="text-yellow-400 text-lg">✉</span>
                <a
                  href="mailto:contact@example.com"
                  className="hover:text-yellow-400 transition"
                >
                  contact@example.com
                </a>
              </div>

              <p className="text-xs text-white/50 leading-6">
                {isTamil
                  ? "தொடர்புக்கான அதிகாரப்பூர்வ விவரங்கள் விரைவில் புதுப்பிக்கப்படும்."
                  : "Official contact details will be updated soon."}
              </p>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-white/15 mt-12 pt-6 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-white/60 text-xs text-center">
            © {new Date().getFullYear()} TVK Tuticorin.{" "}
            {isTamil ? "அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை." : "All Rights Reserved."}
          </p>

          <p className="text-white/60 text-xs">
            {isTamil ? "மக்களுக்காக • மக்களுடன்" : "For the People • With the People"}
          </p>
        </div>
      </div>
    </footer>
  );
}
