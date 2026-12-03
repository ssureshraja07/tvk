
import {
  Anchor,
  Factory,
  Waves,
  Zap,
  Monitor,
  Ship,
  Fish,
  Leaf,
  ArrowRight,
  Building2,
  GraduationCap,
  BriefcaseBusiness,
  MapPin,
  ChevronRight,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import tuty from "../images/tuty.jpg";

import tuticorin from "../images/about-tuticorin.jpg";
import port from "../images/about-port.jpg";
import salt from "../images/about-salt.jpg";
import energy from "../images/about-energy.jpg";
import beach from "../images/about-beach.jpg";
import industry from "../images/about-industry.jpg";
import technology from "../images/about-technology.jpg";
import fishing from "../images/about-fishing.jpg";

const About = () => {
  const { language } = useLanguage();
  const ta = language === "ta";

  const content = {
    en: {
      breadcrumb: "About Us",
      tag: "OUR CITY · OUR PRIDE",
      title: "Discover Thoothukudi",
      subtitle:
        "A city of opportunities, industries, culture and coastal heritage.",
      introTitle: "The Pearl City of Tamil Nadu",
      intro:
        "Thoothukudi, popularly known as the Pearl City, is an important coastal city in southern Tamil Nadu. With a rich maritime history, a major seaport, traditional industries and a vibrant fishing community, the city plays an important role in the region's economy.",
      intro2:
        "From the salt pans and fishing harbours to industrial development and emerging digital opportunities, Thoothukudi has the potential to grow into a stronger and more inclusive city.",
      explore: "Explore Our City",
      highlights: "The Strength of Thoothukudi",
      highlightsDesc:
        "Discover the industries, natural resources and opportunities that shape our city.",
      portTitle: "Port & Harbour",
      portDesc:
        "V.O. Chidambaranar Port connects southern Tamil Nadu with national and international trade. Container terminals, cargo facilities and port infrastructure support logistics and industrial development.",
      saltTitle: "Salt Industry",
      saltDesc:
        "Thoothukudi is one of India's important salt-producing regions. Its coastal salt pans support traditional livelihoods and supply salt for domestic and industrial uses.",
      energyTitle: "Power & Energy",
      energyDesc:
        "Tuticorin Thermal Power Station is an established part of the region's energy infrastructure, with an installed capacity of 1,050 MW across five units.",
      beachTitle: "Beaches & Tourism",
      beachDesc:
        "The coastline, parks, historic places and nearby destinations such as Manapad offer opportunities for tourism, recreation and local businesses.",
      industryTitle: "Industries & Manufacturing",
      industryDesc:
        "Chemicals, fertilizers, general engineering, fish processing, textiles and manufacturing contribute to the district's industrial base.",
      techTitle: "IT & Digital Opportunities",
      techDesc:
        "Digital skills, technology education, startups and IT-enabled services can create new career opportunities for the young people of Thoothukudi.",
      fishingTitle: "Fisheries & Marine Resources",
      fishingDesc:
        "Fishing communities, seafood processing and marine resources remain important to the coastal economy and local livelihoods.",
      futureTag: "LOOKING AHEAD",
      futureTitle: "Building a Better Thoothukudi",
      futureDesc:
        "A stronger future begins with better opportunities for every citizen. We envision a city with improved infrastructure, quality education, employment, sustainable industries and a cleaner coastline.",
      futureCards: [
        "Better Infrastructure",
        "Education & Skills",
        "Employment Opportunities",
        "Sustainable Development",
      ],
      visionButton: "Explore Our Vision",
      knowMore: "Know More",
      learn: "Learn More",
      ctaTitle: "Together, Let's Build Our City's Future",
      ctaDesc:
        "Every citizen, every community and every opportunity matters in the growth of Thoothukudi.",
      contact: "Get in Touch",
    },

    ta: {
      breadcrumb: "எங்களை பற்றி",
      tag: "நமது நகரம் · நமது பெருமை",
      title: "தூத்துக்குடியை அறிந்துகொள்வோம்",
      subtitle:
        "வாய்ப்புகள், தொழில்கள், கலாச்சாரம் மற்றும் கடல்சார் பாரம்பரியம் கொண்ட நகரம்.",
      introTitle: "தமிழகத்தின் முத்துநகரம்",
      intro:
        "முத்துநகரம் என்று அழைக்கப்படும் தூத்துக்குடி, தென் தமிழகத்தின் முக்கியமான கடலோர நகரமாகும். கடல்சார் வரலாறு, முக்கிய துறைமுகம், பாரம்பரிய தொழில்கள் மற்றும் மீனவ சமூகத்துடன் இந்த நகரம் பிராந்திய பொருளாதாரத்தில் முக்கிய பங்கு வகிக்கிறது.",
      intro2:
        "உப்பளங்கள் மற்றும் மீன்பிடித் துறைமுகங்கள் முதல் தொழில் வளர்ச்சி மற்றும் புதிய டிஜிட்டல் வாய்ப்புகள் வரை தூத்துக்குடி மேலும் வலிமையான, அனைவரையும் உள்ளடக்கிய நகரமாக வளர்வதற்கான ஆற்றலைக் கொண்டுள்ளது.",
      explore: "நமது நகரத்தைப் பார்ப்போம்",
      highlights: "தூத்துக்குடியின் பலம்",
      highlightsDesc:
        "நமது நகரத்தின் வளர்ச்சிக்கு துணை நிற்கும் தொழில்கள், இயற்கை வளங்கள் மற்றும் வாய்ப்புகளை அறிந்துகொள்வோம்.",
      portTitle: "துறைமுகம்",
      portDesc:
        "வ.உ. சிதம்பரனார் துறைமுகம் தென் தமிழகத்தை உள்நாட்டு மற்றும் சர்வதேச வர்த்தகத்துடன் இணைக்கிறது. சரக்குப் போக்குவரத்து மற்றும் துறைமுக உள்கட்டமைப்பு தொழில் வளர்ச்சிக்கு உதவுகின்றன.",
      saltTitle: "உப்புத் தொழில்",
      saltDesc:
        "தூத்துக்குடி இந்தியாவின் முக்கிய உப்பு உற்பத்திப் பகுதிகளில் ஒன்றாகும். இங்குள்ள உப்பளங்கள் பாரம்பரிய வாழ்வாதாரத்திற்கும் உள்நாட்டு மற்றும் தொழில்துறை தேவைகளுக்கும் உதவுகின்றன.",
      energyTitle: "மின்சாரம் மற்றும் ஆற்றல்",
      energyDesc:
        "ஐந்து அலகுகள் மூலம் மொத்தம் 1,050 மெகாவாட் நிறுவப்பட்ட திறன் கொண்ட தூத்துக்குடி அனல்மின் நிலையம் இப்பகுதியின் மின்சார உள்கட்டமைப்பில் முக்கிய இடம் வகிக்கிறது.",
      beachTitle: "கடற்கரைகள் மற்றும் சுற்றுலா",
      beachDesc:
        "கடற்கரை, பூங்காக்கள், வரலாற்றுச் சிறப்புமிக்க இடங்கள் மற்றும் மணப்பாடு போன்ற அருகிலுள்ள சுற்றுலாத் தலங்கள் சுற்றுலா மற்றும் உள்ளூர் வணிக வளர்ச்சிக்கு வாய்ப்பளிக்கின்றன.",
      industryTitle: "தொழில்கள் மற்றும் உற்பத்தி",
      industryDesc:
        "இரசாயனம், உரம், பொறியியல், மீன் பதப்படுத்துதல், ஜவுளி மற்றும் உற்பத்தித் தொழில்கள் மாவட்டத்தின் தொழில் வளர்ச்சிக்கு பங்களிக்கின்றன.",
      techTitle: "தகவல் தொழில்நுட்பம் மற்றும் டிஜிட்டல் வாய்ப்புகள்",
      techDesc:
        "டிஜிட்டல் திறன்கள், தொழில்நுட்பக் கல்வி, புத்தொழில் நிறுவனங்கள் மற்றும் IT சேவைகள் தூத்துக்குடி இளைஞர்களுக்கு புதிய வேலைவாய்ப்புகளை உருவாக்க முடியும்.",
      fishingTitle: "மீன்வளம் மற்றும் கடல் வளங்கள்",
      fishingDesc:
        "மீனவ சமூகங்கள், கடல் உணவு பதப்படுத்துதல் மற்றும் கடல் வளங்கள் கடலோரப் பொருளாதாரத்திலும் மக்களின் வாழ்வாதாரத்திலும் முக்கிய பங்கு வகிக்கின்றன.",
      futureTag: "எதிர்காலத்தை நோக்கி",
      futureTitle: "சிறந்த தூத்துக்குடியை உருவாக்குவோம்",
      futureDesc:
        "ஒவ்வொரு குடிமகனுக்கும் சிறந்த வாய்ப்புகள் கிடைப்பதே வலிமையான எதிர்காலத்தின் தொடக்கம். மேம்பட்ட உள்கட்டமைப்பு, தரமான கல்வி, வேலைவாய்ப்பு, நிலையான தொழில் வளர்ச்சி மற்றும் தூய்மையான கடற்கரையை கொண்ட நகரமே நமது இலக்கு.",
      futureCards: [
        "மேம்பட்ட உள்கட்டமைப்பு",
        "கல்வி மற்றும் திறன்கள்",
        "வேலைவாய்ப்புகள்",
        "நிலையான வளர்ச்சி",
      ],
      visionButton: "நமது தொலைநோக்கைப் பாருங்கள்",
      knowMore: "மேலும் அறிய",
      learn: "மேலும் அறிய",
      ctaTitle: "ஒன்றிணைந்து நமது நகரத்தின் எதிர்காலத்தை உருவாக்குவோம்",
      ctaDesc:
        "தூத்துக்குடியின் வளர்ச்சியில் ஒவ்வொரு குடிமகனும், ஒவ்வொரு சமூகமும், ஒவ்வொரு வாய்ப்பும் முக்கியமானது.",
      contact: "தொடர்பு கொள்ள",
    },
  };

  const t = content[ta ? "ta" : "en"];

  const highlights = [
    {
      title: t.portTitle,
      description: t.portDesc,
      image: port,
      icon: Anchor,
      color: "text-blue-700",
      bg: "bg-blue-50",
    },
    {
      title: t.saltTitle,
      description: t.saltDesc,
      image: salt,
      icon: Waves,
      color: "text-yellow-700",
      bg: "bg-yellow-50",
    },
    {
      title: t.energyTitle,
      description: t.energyDesc,
      image: energy,
      icon: Zap,
      color: "text-orange-600",
      bg: "bg-orange-50",
    },
    {
      title: t.beachTitle,
      description: t.beachDesc,
      image: beach,
      icon: MapPin,
      color: "text-cyan-700",
      bg: "bg-cyan-50",
    },
    {
      title: t.industryTitle,
      description: t.industryDesc,
      image: industry,
      icon: Factory,
      color: "text-red-700",
      bg: "bg-red-50",
    },
    {
      title: t.techTitle,
      description: t.techDesc,
      image: technology,
      icon: Monitor,
      color: "text-purple-700",
      bg: "bg-purple-50",
    },
    {
      title: t.fishingTitle,
      description: t.fishingDesc,
      image: fishing,
      icon: Fish,
      color: "text-teal-700",
      bg: "bg-teal-50",
    },
  ];

  const futureIcons = [
    Building2,
    GraduationCap,
    BriefcaseBusiness,
    Leaf,
  ];

  return (
    <main className="bg-[#FFFDF7] min-h-screen overflow-hidden">

      {/* HERO */}
      <section className="relative min-h-[390px] md:min-h-[490px] flex items-center bg-cover bg-center"
        style={{ backgroundImage: `url(${tuticorin})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-black/80 via-black/45 to-black/10" />

        <div className="relative max-w-7xl mx-auto w-full px-6 py-20 text-white">

          <div className="max-w-3xl">

            <span className="inline-block bg-[#FFD900] text-[#870014] px-4 py-2 rounded-full text-xs md:text-sm font-extrabold tracking-wider">
              {t.tag}
            </span>

            <h1 className="text-4xl sm:text-5xl md:text-7xl font-black mt-6 leading-tight">
              {t.title}
            </h1>

            <p className="mt-5 text-lg md:text-2xl text-white/90 max-w-2xl leading-relaxed">
              {t.subtitle}
            </p>

            <a
              href="#city-intro"
              className="inline-flex items-center gap-3 mt-8 bg-[#A90016] hover:bg-red-900 text-white px-7 py-3.5 rounded-xl font-bold transition shadow-lg"
            >
              {t.explore}
              <ArrowRight size={20} />
            </a>

          </div>
        </div>
      </section>

      {/* BREADCRUMB */}
      <div className="max-w-7xl mx-auto px-6 py-5">
        <div className="flex items-center gap-2 text-sm text-gray-500">
          <a href="/" className="hover:text-[#A90016]">
            {ta ? "முகப்பு" : "Home"}
          </a>
          <ChevronRight size={15} />
          <span className="text-[#A90016] font-semibold">
            {t.breadcrumb}
          </span>
        </div>
      </div>

      {/* ABOUT INTRO */}
      <section id="city-intro" className="max-w-7xl mx-auto px-6 py-8 md:py-14">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 lg:gap-16 items-center">

          <div className="relative">
            <img
              src={tuticorin}
              alt="Thoothukudi city"
              className="w-full h-[300px] md:h-[440px] object-cover rounded-3xl shadow-xl"
            />

            <div className="absolute -bottom-5 -right-3 md:-right-5 bg-[#A90016] text-white p-5 md:p-7 rounded-2xl shadow-xl">
              <p className="text-2xl md:text-4xl font-black">
                Pearl City
              </p>
              <p className="text-xs md:text-sm text-white/80 mt-1">
                Thoothukudi, Tamil Nadu
              </p>
            </div>
          </div>

          <div className="pt-5 lg:pt-0">

            <span className="text-[#A90016] font-extrabold text-sm tracking-widest uppercase">
              {t.tag}
            </span>

            <h2 className="text-3xl md:text-5xl font-black text-gray-950 mt-4 leading-tight">
              {t.introTitle}
            </h2>

            <p className="text-gray-700 text-base md:text-lg leading-relaxed mt-6">
              {t.intro}
            </p>

            <p className="text-gray-600 text-base md:text-lg leading-relaxed mt-4">
              {t.intro2}
            </p>

            <div className="mt-7 h-1.5 w-24 bg-[#FFD900] rounded-full" />

          </div>
        </div>
      </section>

      {/* HIGHLIGHTS */}
      <section className="bg-[#F5F1E9] py-16 md:py-20">

        <div className="max-w-7xl mx-auto px-6">

          <div className="max-w-3xl mb-10 md:mb-14">

            <span className="text-[#A90016] font-extrabold tracking-widest text-sm uppercase">
              {ta ? "நமது வளர்ச்சி" : "OUR DEVELOPMENT"}
            </span>

            <h2 className="text-3xl md:text-5xl font-black text-gray-950 mt-3">
              {t.highlights}
            </h2>

            <p className="text-gray-600 text-base md:text-lg mt-4 leading-relaxed">
              {t.highlightsDesc}
            </p>

          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

            {highlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <article
                  key={index}
                  className="group bg-white rounded-2xl overflow-hidden border border-gray-200 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2"
                >

                  <div className="relative h-56 overflow-hidden">

                    <img
                      src={item.image}
                      alt={item.title}
                      loading="lazy"
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/30 to-transparent" />

                    <div className={`absolute bottom-4 left-4 ${item.bg} ${item.color} p-3 rounded-xl shadow`}>
                      <Icon size={25} />
                    </div>

                  </div>

                  <div className="p-6">

                    <h3 className="text-xl font-extrabold text-gray-950">
                      {item.title}
                    </h3>

                    <p className="mt-3 text-gray-600 text-sm md:text-base leading-relaxed">
                      {item.description}
                    </p>

                    <div className="mt-5 flex items-center gap-2 text-[#A90016] text-sm font-bold">
                      {t.knowMore}
                      <ArrowRight size={17} />
                    </div>

                  </div>
                </article>
              );
            })}

          </div>
        </div>
      </section>

      {/* FUTURE VISION */}
      <section
  className="relative py-20 overflow-hidden bg-cover bg-center bg-no-repeat"
  style={{
    backgroundImage: `url(${tuty})`,
  }}
>
  {/* Dark maroon overlay */}
  {/* Decorative circles */}
  <div className="absolute -top-32 -right-20 w-96 h-96 rounded-full border-[50px] border-white/5" />
  <div className="absolute -bottom-40 -left-20 w-96 h-96 rounded-full border-[50px] border-[#FFD900]/10" />

  <div className="relative z-10 max-w-7xl mx-auto px-6">

    <div className="max-w-3xl">
      <span className="text-[#ff0000] text-sm font-extrabold tracking-widest">
        {t.futureTag}
      </span>

      <h2 className="text-3xl md:text-5xl font-black text-black/70 mt-4 leading-tight">
        {t.futureTitle}
      </h2>

      <p className="text-black/80 text-base md:text-lg mt-5 leading-relaxed">
        {t.futureDesc}
      </p>
    </div>

    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mt-12">
      {t.futureCards.map((label, index) => {
        const Icon = futureIcons[index];

        return (
          <div
            key={index}
            className="bg-red/90 backdrop-blur-md border border-red/20 rounded-2xl p-5 md:p-7 text-white hover:bg-white/20 transition-all duration-300"
          >
            <Icon size={34} className="text-[#FFD900]" />

            <h3 className="font-bold text-sm md:text-lg mt-5 leading-relaxed">
              {label}
            </h3>
          </div>
        );
      })}
    </div>

  </div>
</section>

      {/* CTA */}
      <section className="py-16 bg-[#FFFDF7]">

        <div className="max-w-5xl mx-auto px-6 text-center">

          <h2 className="text-3xl md:text-4xl font-black text-gray-950">
            {t.ctaTitle}
          </h2>

          <p className="text-gray-600 mt-4 text-base md:text-lg">
            {t.ctaDesc}
          </p>

          <a
            href="/issues"
            className="inline-flex items-center gap-3 mt-7 px-8 py-4 bg-[#A90016] text-white rounded-xl font-bold hover:bg-red-900 transition shadow-lg"
          >
            {t.contact}
            <ArrowRight size={20} />
          </a>

        </div>
      </section>

    </main>
  );
};

export default About;
