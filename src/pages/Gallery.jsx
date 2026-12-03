
import { useCallback, useEffect, useRef, useState } from "react";
import {
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  X,
  Play,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

// VIDEO
import eventsVideo from "../images/hero.mp4";

// GALLERY IMAGES
import e1 from "../images/e1.jpg";
import e2 from "../images/e2.jpg";
import e3 from "../images/e3.jpg";
import e4 from "../images/e4.jpg";
import e5 from "../images/e5.jpg";
import e6 from "../images/e6.jpg";
import e7 from "../images/e7.jpg";
import e8 from "../images/e8.jpg";
import e9 from "../images/e9.jpg";
import e10 from "../images/e10.jpg";
import e11 from "../images/e11.jpg";
import e13 from "../images/e13.jpg";
import e14 from "../images/e14.jpg";
import e15 from "../images/e15.jpg";
import e16 from "../images/e16.jpg";

const PHOTOS = [
  e1, e3, e2, e5, e6, e7, e8,
  e9, e10, e13, e14, e15, e16,
];

const CAPTIONS = {};

const P = {
  en: {
    kicker: "TVK Tuticorin",
    title: "Events and Programmes in Thoothukudi",
    text: "Explore moments from our meetings, public activities, campaigns and community programmes.",
    cta: "Explore Gallery",
    videoLabel: "TVK Event Video",
    galleryTitle: "Our Gallery",
    galleryHint: "Explore our events and activities. Click any photo to view it in full size.",
    photo: "Photo {n}",
    open: "Open photo {n}",
    close: "Close",
    prev: "Previous photo",
    next: "Next photo",
    count: "{n} of {total}",
  },

  ta: {
    kicker: "TVK தூத்துக்குடி",
    title: "தூத்துக்குடியின் நிகழ்வுகளும் செயல்பாடுகளும்",
    text: "நமது கூட்டங்கள், மக்கள் நலச் செயல்பாடுகள், பிரச்சாரங்கள் மற்றும் நிகழ்ச்சிகளின் நினைவுகளைப் பாருங்கள்.",
    cta: "படத்தொகுப்பைப் பார்க்க",
    videoLabel: "TVK நிகழ்வு வீடியோ",
    galleryTitle: "நமது புகைப்படத் தொகுப்பு",
    galleryHint: "நமது நிகழ்வுகள் மற்றும் செயல்பாடுகளைப் பாருங்கள். முழுமையாகப் பார்க்க புகைப்படத்தைத் தேர்ந்தெடுக்கவும்.",
    photo: "புகைப்படம் {n}",
    open: "புகைப்படம் {n}-ஐ திறக்க",
    close: "மூடு",
    prev: "முந்தைய புகைப்படம்",
    next: "அடுத்த புகைப்படம்",
    count: "{n} / {total}",
  },
};

// LIGHTBOX
function Lightbox({ index, language, p, onClose, onNav }) {
  const boxRef = useRef(null);
  const closeRef = useRef(null);
  const caption = CAPTIONS[index + 1]?.[language];

  useEffect(() => {
    closeRef.current?.focus();

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, []);

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === "Escape") onClose();
      else if (e.key === "ArrowLeft") onNav(-1);
      else if (e.key === "ArrowRight") onNav(1);
      else if (e.key === "Tab" && boxRef.current) {
        const buttons = boxRef.current.querySelectorAll("button");

        if (!buttons.length) return;

        const first = buttons[0];
        const last = buttons[buttons.length - 1];

        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose, onNav]);

  const buttonStyle =
    "flex h-11 w-11 items-center justify-center rounded-full bg-white/15 text-white hover:bg-white/30 transition";

  return (
    <div
      ref={boxRef}
      role="dialog"
      aria-modal="true"
      aria-label={p.photo.replace("{n}", index + 1)}
      className="fixed inset-0 z-[100] flex flex-col bg-black/95 p-4 sm:p-8"
      onClick={(e) =>
        e.target === e.currentTarget && onClose()
      }
    >
      <div className="flex items-center justify-between text-white">
        <p className="font-semibold" aria-live="polite">
          {p.count
            .replace("{n}", index + 1)
            .replace("{total}", PHOTOS.length)}
        </p>

        <button
          ref={closeRef}
          type="button"
          onClick={onClose}
          aria-label={p.close}
          className={buttonStyle}
        >
          <X size={24} />
        </button>
      </div>

      <div className="relative flex min-h-0 flex-1 items-center justify-center gap-2 py-5 sm:gap-6">

        <button
          type="button"
          onClick={() => onNav(-1)}
          aria-label={p.prev}
          className={`${buttonStyle} shrink-0`}
        >
          <ChevronLeft size={28} />
        </button>

        <figure className="flex min-h-0 min-w-0 flex-1 flex-col items-center gap-3">
          <img
            src={PHOTOS[index]}
            alt={caption || p.photo.replace("{n}", index + 1)}
            className="max-h-[78vh] max-w-full rounded-xl object-contain"
          />

          {caption && (
            <figcaption className="text-center text-white">
              {caption}
            </figcaption>
          )}
        </figure>

        <button
          type="button"
          onClick={() => onNav(1)}
          aria-label={p.next}
          className={`${buttonStyle} shrink-0`}
        >
          <ChevronRight size={28} />
        </button>

      </div>
    </div>
  );
}

// GALLERY PAGE
export default function Gallery() {
  const { language } = useLanguage();

  const lang = language === "ta" ? "ta" : "en";
  const p = P[lang];

  const [openIndex, setOpenIndex] = useState(null);
  const lastFocus = useRef(null);

  const [reduceMotion] = useState(() =>
    typeof window !== "undefined" &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );

  const openAt = (index, element) => {
    lastFocus.current = element;
    setOpenIndex(index);
  };

  const close = useCallback(() => {
    setOpenIndex(null);
    lastFocus.current?.focus();
  }, []);

  const navigate = useCallback((direction) => {
    setOpenIndex((current) =>
      current === null
        ? current
        : (current + direction + PHOTOS.length) % PHOTOS.length
    );
  }, []);

  return (
    <main className="min-h-screen bg-[#FFFDF7] pb-16">

      {/* HERO SECTION */}
      <section className="max-w-7xl mx-auto px-4 pt-7 md:pt-10">

        <div className="grid overflow-hidden rounded-2xl md:grid-cols-2 shadow-xl border border-gray-200">

          {/* EVENT VIDEO */}
          <div className="relative min-h-[240px] md:min-h-[360px] bg-black">

            <video
              className="absolute inset-0 w-full h-full object-cover"
              src={eventsVideo}
              autoPlay={!reduceMotion}
              muted
              loop
              playsInline
              controls
              preload="metadata"
              aria-label={p.videoLabel}
            />

            <div className="absolute top-4 left-4 pointer-events-none">
              <span className="bg-[#A90016] text-white px-4 py-2 rounded-full text-xs font-bold flex items-center gap-2">
                <Play size={14} />
                {p.videoLabel}
              </span>
            </div>

          </div>

          {/* HERO TEXT */}
          <div className="flex flex-col justify-center gap-5 p-6 sm:p-10 bg-gradient-to-br from-white to-[#FFF5E5]">

            <p className="text-sm font-extrabold uppercase tracking-[2px] text-[#A90016]">
              {p.kicker}
            </p>

            <h1 className="text-3xl md:text-4xl lg:text-5xl font-black leading-tight text-gray-950">
              {p.title}
            </h1>

            <p className="text-base md:text-lg text-gray-600 leading-relaxed">
              {p.text}
            </p>

            <button
              type="button"
              onClick={() =>
                document.getElementById("gallery")?.scrollIntoView({
                  behavior: reduceMotion ? "auto" : "smooth",
                })
              }
              className="inline-flex w-fit items-center gap-3 rounded-xl bg-[#A90016] px-6 py-3 font-bold text-white hover:bg-red-900 transition shadow-md"
            >
              {p.cta}
              <ChevronDown size={21} />
            </button>

          </div>

        </div>
      </section>

      {/* PHOTO GALLERY */}
      <section
        id="gallery"
        aria-labelledby="gallery-title"
        className="max-w-7xl mx-auto px-4 mt-12 scroll-mt-28"
      >

        <div className="mb-7 border-l-4 border-[#FFD900] pl-4">
          <h2
            id="gallery-title"
            className="text-3xl md:text-4xl font-black text-[#A90016]"
          >
            {p.galleryTitle}
          </h2>

          <p className="mt-2 text-gray-600">
            {p.galleryHint}
          </p>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-3 sm:gap-5">

          {PHOTOS.map((src, index) => {
            const caption = CAPTIONS[index + 1]?.[lang];

            return (
              <div key={index}>
                <button
                  type="button"
                  onClick={(e) => openAt(index, e.currentTarget)}
                  aria-label={p.open.replace("{n}", index + 1)}
                  className="group relative block aspect-[4/3] w-full overflow-hidden rounded-xl bg-gray-200 shadow-md focus-visible:outline focus-visible:outline-4 focus-visible:outline-[#FFD900]"
                >
                  <img
                    src={src}
                    alt={caption || p.photo.replace("{n}", index + 1)}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-110 motion-reduce:transition-none"
                  />

                  <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  <span className="absolute bottom-3 right-3 bg-[#A90016] text-white rounded-full p-2 opacity-0 group-hover:opacity-100 transition-opacity">
                    <Play size={16} />
                  </span>

                  {caption && (
                    <span className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/85 to-transparent p-3 pt-8 text-left text-sm font-semibold text-white">
                      {caption}
                    </span>
                  )}

                </button>
              </div>
            );
          })}

        </div>
      </section>

      {/* LIGHTBOX */}
      {openIndex !== null && (
        <Lightbox
          index={openIndex}
          language={lang}
          p={p}
          onClose={close}
          onNav={navigate}
        />
      )}

    </main>
  );
}
