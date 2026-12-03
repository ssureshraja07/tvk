
import {
  Users,
  BriefcaseBusiness,
  MapPin,
  MessageSquare,
  ArrowRight,
  GraduationCap,
  HeartPulse,
  Building2,
  Waves,
  Anchor,
  Factory,
  Handshake,
  Lightbulb,
  ShieldCheck,
  Droplets,
  Fish,
  ChevronRight,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import homebg1 from "../images/homebg1.jpg";
import homebg2 from "../images/homebg2.jpg";

const Home = () => {
  const { t, language } = useLanguage();
  const ta = language === "ta";

  const quickLinks = [
    {
      title: t("complaint"),
      description: t("complaintDesc"),
      icon: MessageSquare,
      color: "text-yellow-600",
      bg: "bg-yellow-100",
      link: "/issues",
    },
    {
      title: t("jobs"),
      description: t("jobsDesc"),
      icon: BriefcaseBusiness,
      color: "text-red-700",
      bg: "bg-red-100",
      link: "/careers",
    },
    {
      title: t("wishes"),
      description: t("wishesDesc"),
      icon: MapPin,
      color: "text-red-700",
      bg: "bg-red-100",
      link: "/about",
    },
    {
      title: t("updates"),
      description: t("updatesDesc"),
      icon: MessageSquare,
      color: "text-blue-600",
      bg: "bg-blue-100",
      link: "/gallery",
    },
  ];

  const stats = [
    { number: "17", label: t("wardLeaders") },
    {
      number: "1",
      label: t("nagar"),
      sub: t("city"),
    },
    {
      number: "1",
      label: t("mla"),
      sub: t("mlaArea"),
    },
  ];

  const focusAreas = [
    {
      icon: GraduationCap,
      title: ta ? "கல்வி வளர்ச்சி" : "Education",
      description: ta
        ? "தரமான கல்வி மற்றும் இளைஞர்களுக்கான சிறந்த கற்றல் வாய்ப்புகள்."
        : "Encouraging quality education and better learning opportunities for young people.",
      color: "bg-blue-100 text-blue-700",
    },
    {
      icon: HeartPulse,
      title: ta ? "மக்கள் நலன்" : "Public Healthcare",
      description: ta
        ? "அனைவருக்கும் எளிதில் கிடைக்கக்கூடிய தரமான மருத்துவ வசதிகள்."
        : "Promoting accessible healthcare and better public health facilities.",
      color: "bg-red-100 text-red-700",
    },
    {
      icon: BriefcaseBusiness,
      title: ta ? "வேலைவாய்ப்பு" : "Employment",
      description: ta
        ? "இளைஞர்களின் திறமைக்கும் வளர்ச்சிக்கும் புதிய வாய்ப்புகள்."
        : "Creating awareness of career opportunities and supporting youth development.",
      color: "bg-yellow-100 text-yellow-700",
    },
    {
      icon: Droplets,
      title: ta ? "குடிநீர் வசதி" : "Water Facilities",
      description: ta
        ? "சுத்தமான குடிநீர் மற்றும் மேம்பட்ட அடிப்படை வசதிகளை ஊக்குவித்தல்."
        : "Supporting clean drinking water and improved essential infrastructure.",
      color: "bg-cyan-100 text-cyan-700",
    },
    {
      icon: Building2,
      title: ta ? "சாலை மற்றும் உள்கட்டமைப்பு" : "Infrastructure",
      description: ta
        ? "சிறந்த சாலைகள், தெருவிளக்குகள் மற்றும் பொதுமக்கள் வசதிகள்."
        : "Encouraging better roads, street lighting and public infrastructure.",
      color: "bg-orange-100 text-orange-700",
    },
    {
      icon: ShieldCheck,
      title: ta ? "மக்கள் பாதுகாப்பு" : "Public Safety",
      description: ta
        ? "பாதுகாப்பான மற்றும் அனைவரையும் உள்ளடக்கிய சமூகத்தை உருவாக்குதல்."
        : "Working towards a safer and more inclusive community.",
      color: "bg-green-100 text-green-700",
    },
  ];

  const cityHighlights = [
    {
      icon: Anchor,
      title: ta ? "தூத்துக்குடி துறைமுகம்" : "Thoothukudi Port",
      description: ta
        ? "தமிழ்நாட்டின் முக்கிய கடல் வணிக மையங்களில் ஒன்று."
        : "An important maritime and trade gateway for Tamil Nadu.",
      image: homebg1,
    },
    {
      icon: Waves,
      title: ta ? "அழகிய கடற்கரை" : "Coastal Beauty",
      description: ta
        ? "கடற்கரை சுற்றுலா மற்றும் உள்ளூர் வளர்ச்சிக்கான வாய்ப்புகள்."
        : "Opportunities for coastal tourism and local development.",
      image: homebg2,
    },
    {
      icon: Factory,
      title: ta ? "தொழில் வளர்ச்சி" : "Industrial Growth",
      description: ta
        ? "உள்ளூர் தொழில்கள் மற்றும் புதிய முதலீட்டு வாய்ப்புகளை ஊக்குவித்தல்."
        : "Encouraging local industries and future investment opportunities.",
      image: homebg1,
    },
    {
      icon: Fish,
      title: ta ? "மீனவர் நலன்" : "Fishing Community",
      description: ta
        ? "மீனவ மக்களின் வாழ்வாதாரம் மற்றும் நலனில் கவனம்."
        : "Supporting the livelihood and welfare of fishing communities.",
      image: homebg2,
    },
  ];

  const values = [
    {
      icon: Users,
      title: ta ? "மக்கள் முதன்மை" : "People First",
      description: ta
        ? "மக்களின் தேவைகளையும் கருத்துகளையும் மதித்தல்."
        : "Listening to people's needs, concerns and ideas.",
    },
    {
      icon: Handshake,
      title: ta ? "ஒற்றுமை" : "Unity",
      description: ta
        ? "அனைவரையும் ஒன்றிணைத்து சமூக முன்னேற்றத்தை உருவாக்குதல்."
        : "Bringing people together for community progress.",
    },
    {
      icon: Lightbulb,
      title: ta ? "எதிர்கால பார்வை" : "Future Vision",
      description: ta
        ? "அடுத்த தலைமுறைக்கான சிறந்த வாய்ப்புகளை உருவாக்குதல்."
        : "Building better opportunities for the next generation.",
    },
  ];

  return (
    <main className="w-full overflow-hidden bg-white">

      {/* HERO SECTION */}
      <section
        id="home"
        className="relative min-h-[580px] md:min-h-[650px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${homebg1})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-white/80 via-white/45 to-white/5" />

        <div className="relative max-w-7xl mx-auto px-6 py-24 md:py-28 lg:py-32">
          <div className="max-w-2xl">

            <span className="inline-flex items-center gap-2 bg-[#A90016] text-white px-5 py-2 rounded-full text-xs md:text-sm font-bold shadow-lg">
              <span className="w-2 h-2 bg-[#FFD900] rounded-full animate-pulse" />
              {ta ? "தமிழகம் வெல்லட்டும்" : "Tamil Nadu Will Triumph"}
            </span>

            <h1 className="mt-7 text-4xl sm:text-5xl md:text-6xl font-black text-gray-950 leading-[1.2]">
              {t("heroTitle1")}
              <br />
              <span className="text-[#A90016]">
                {t("heroTitle2")}
              </span>
            </h1>

            <p className="mt-6 text-base md:text-xl font-medium text-gray-900 leading-relaxed max-w-xl">
              {t("heroDescription")}
            </p>

            <div className="flex flex-wrap gap-4 mt-8">
              <a
                href="/about"
                className="inline-flex items-center gap-2 bg-[#A90016] text-white px-7 py-3.5 rounded-xl font-bold shadow-lg hover:bg-red-900 transition"
              >
                {ta ? "எங்களைப் பற்றி" : "Discover More"}
                <ArrowRight size={19} />
              </a>

              <a
                href="/issues"
                className="inline-flex items-center gap-2 bg-white text-[#A90016] border-2 border-[#A90016] px-7 py-3.5 rounded-xl font-bold hover:bg-[#FFD900] hover:border-[#FFD900] transition"
              >
                {ta ? "குறைகளை தெரிவிக்க" : "Raise an Issue"}
              </a>
            </div>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 w-full h-2 bg-gradient-to-r from-[#A90016] via-[#FFD900] to-[#A90016]" />
      </section>

      {/* QUICK ACTION CARDS */}
      <section className="relative z-10 max-w-7xl mx-auto px-5 -mt-12 md:-mt-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {quickLinks.map((item, index) => {
            const Icon = item.icon;

            return (
              <a
                href={item.link}
                key={index}
                className="group bg-white rounded-2xl p-6 shadow-lg hover:shadow-2xl border border-gray-100 flex items-center gap-5 transition-all duration-300 hover:-translate-y-2"
              >
                <div className={`${item.bg} ${item.color} w-14 h-14 shrink-0 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform`}>
                  <Icon size={29} strokeWidth={2.5} />
                </div>

                <div>
                  <h3 className="font-extrabold text-gray-900 text-base">
                    {item.title}
                  </h3>
                  <p className="text-gray-600 text-sm mt-2 leading-relaxed">
                    {item.description}
                  </p>
                </div>

                <ChevronRight className="ml-auto shrink-0 text-gray-300 group-hover:text-[#A90016] transition" size={20} />
              </a>
            );
          })}
        </div>
      </section>

      {/* INTRODUCTION SECTION */}
      <section className="max-w-7xl mx-auto px-6 py-20 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">

          <div className="relative">
            <div className="rounded-3xl overflow-hidden shadow-xl">
              <img
                src={homebg2}
                alt="Thoothukudi coastal landscape"
                className="w-full h-[320px] md:h-[440px] object-cover hover:scale-105 transition-transform duration-700"
              />
            </div>

            <div className="absolute -bottom-6 -right-3 md:-right-6 bg-[#A90016] text-white rounded-2xl p-5 md:p-7 shadow-xl max-w-[220px]">
              <p className="text-3xl md:text-4xl font-black text-[#FFD900]">
                {ta ? "தூத்துக்குடி" : "Tuticorin"}
              </p>
              <p className="text-sm mt-2 font-medium">
                {ta ? "வளர்ச்சியும் வாய்ப்புகளும் நிறைந்த நகரம்" : "A city of heritage, growth and opportunities"}
              </p>
            </div>
          </div>

          <div className="pt-5 lg:pt-0">
            <span className="text-[#A90016] font-extrabold uppercase tracking-[3px] text-sm">
              {ta ? "எங்கள் அறிமுகம்" : "Who We Are"}
            </span>

            <h2 className="mt-4 text-3xl md:text-5xl font-black text-gray-950 leading-tight">
              {ta
                ? "மக்களுடன் இணைந்து, மக்களுக்காக!"
                : "Together With People, For The People!"}
            </h2>

            <p className="mt-6 text-gray-600 text-base md:text-lg leading-8">
              {ta
                ? "தூத்துக்குடியின் முன்னேற்றம், இளைஞர்களின் வளர்ச்சி, மக்களின் நலன் மற்றும் சமூக ஒற்றுமை ஆகியவற்றை மையமாகக் கொண்டு செயல்படுவதே எங்கள் நோக்கம். மக்களின் குரலைக் கேட்டு, அவர்களின் தேவைகளுக்கு முக்கியத்துவம் அளிக்கும் முயற்சியில் ஒன்றிணைவோம்."
                : "Our focus is on the progress of Thoothukudi, youth development, public welfare and community unity. We believe in listening to people's voices, understanding their needs and encouraging positive change through collective participation."}
            </p>

            <div className="grid grid-cols-2 gap-4 mt-8">
              <div className="border-l-4 border-[#A90016] pl-4">
                <h3 className="font-extrabold text-gray-900">
                  {ta ? "மக்கள் நலன்" : "Public Welfare"}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {ta ? "மக்களின் தேவைகளுக்கு முன்னுரிமை" : "Prioritising people's needs"}
                </p>
              </div>

              <div className="border-l-4 border-[#FFD900] pl-4">
                <h3 className="font-extrabold text-gray-900">
                  {ta ? "நகர வளர்ச்சி" : "City Development"}
                </h3>
                <p className="text-sm text-gray-500 mt-1">
                  {ta ? "சிறந்த எதிர்காலத்திற்கான முயற்சி" : "Working towards a better future"}
                </p>
              </div>
            </div>

            <a
              href="/about"
              className="inline-flex items-center gap-2 mt-8 text-[#A90016] font-extrabold hover:gap-4 transition-all"
            >
              {ta ? "மேலும் அறிய" : "Know More About Us"}
              <ArrowRight size={19} />
            </a>
          </div>
        </div>
      </section>

      {/* VISION SECTION */}
      <section
        className="relative min-h-[390px] bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${homebg2})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-r from-[#fffdf5]/95 via-[#fffdf5]/90 to-white/60" />

        <div className="relative max-w-7xl mx-auto px-6 py-16 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">

            <div className="max-w-lg">
              <span className="text-[#A90016] font-bold uppercase tracking-[3px] text-sm">
                {ta ? "எங்கள் நோக்கம்" : "Our Purpose"}
              </span>

              <h2 className="mt-3 text-3xl md:text-5xl font-black text-gray-950">
                {t("vision")}
              </h2>

              <p className="mt-5 text-lg md:text-xl text-gray-800 leading-relaxed">
                {t("visionDesc")}
              </p>

              <a
                href="/about"
                className="inline-flex items-center gap-3 mt-7 px-7 py-3.5 rounded-xl bg-[#A90016] text-white font-bold hover:bg-red-900 transition-all shadow-md"
              >
                {t("learnMore")}
                <ArrowRight size={19} />
              </a>
            </div>

            <div className="grid grid-cols-3 bg-white/65 backdrop-blur-sm rounded-2xl py-8 shadow-lg">
              {stats.map((stat, index) => (
                <div
                  key={index}
                  className={`text-center px-2 md:px-5 ${
                    index !== 0 ? "border-l border-gray-300" : ""
                  }`}
                >
                  <Users
                    size={38}
                    className="mx-auto text-[#B00018]"
                  />

                  <h3 className="text-3xl md:text-4xl font-black text-[#A90016] mt-4">
                    {stat.number}
                  </h3>

                  <p className="text-sm md:text-lg font-semibold text-gray-900 mt-2">
                    {stat.label}
                  </p>

                  {stat.sub && (
                    <p className="text-xs md:text-sm text-gray-700 mt-1">
                      {stat.sub}
                    </p>
                  )}
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* DEVELOPMENT FOCUS AREAS */}
      <section className="bg-[#fffdf8] py-20 md:py-24">
        <div className="max-w-7xl mx-auto px-6">

          <div className="text-center max-w-3xl mx-auto mb-14">
            <span className="text-[#A90016] font-extrabold uppercase tracking-[3px] text-sm">
              {ta ? "முக்கிய முன்னுரிமைகள்" : "Our Priorities"}
            </span>

            <h2 className="mt-4 text-3xl md:text-5xl font-black text-gray-950">
              {ta ? "வளர்ச்சிக்கான எங்கள் கவனம்" : "Our Focus For Development"}
            </h2>

            <p className="mt-5 text-gray-600 text-base md:text-lg leading-8">
              {ta
                ? "மக்களின் அன்றாட வாழ்க்கையை மேம்படுத்தும் முக்கிய துறைகளில் கவனம் செலுத்துவோம்."
                : "Focusing on important areas that can improve everyday life and create better opportunities for the people of Thoothukudi."}
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {focusAreas.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group bg-white rounded-2xl p-7 border border-gray-100 shadow-sm hover:shadow-xl hover:-translate-y-2 transition-all duration-300"
                >
                  <div className={`w-16 h-16 rounded-2xl flex items-center justify-center ${item.color} group-hover:scale-110 transition-transform`}>
                    <Icon size={32} />
                  </div>

                  <h3 className="text-xl font-extrabold text-gray-900 mt-6">
                    {item.title}
                  </h3>

                  <p className="text-gray-600 leading-7 mt-3">
                    {item.description}
                  </p>

                  <div className="mt-6 w-12 h-1 rounded-full bg-[#FFD900] group-hover:w-20 transition-all" />
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* THOOTHUKUDI HIGHLIGHTS */}
      <section className="py-20 md:py-24 bg-white">
        <div className="max-w-7xl mx-auto px-6">

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-5 mb-12">
            <div>
              <span className="text-[#A90016] font-extrabold uppercase tracking-[3px] text-sm">
                {ta ? "எங்கள் ஊர்" : "Our City"}
              </span>

              <h2 className="text-3xl md:text-5xl font-black text-gray-950 mt-3">
                {ta ? "சிறப்பு மிக்க தூத்துக்குடி" : "The Pride of Thoothukudi"}
              </h2>

              <p className="text-gray-600 mt-4 max-w-2xl leading-7">
                {ta
                  ? "துறைமுகம், கடல், தொழில், மீன்பிடி என பல சிறப்புகளைக் கொண்ட நமது நகரத்தின் வளர்ச்சிக்கான வாய்ப்புகளை முன்னெடுப்போம்."
                  : "From maritime trade and coastal heritage to industries and fishing communities, Thoothukudi has many strengths and opportunities for the future."}
              </p>
            </div>

            <a
              href="/about"
              className="inline-flex items-center gap-2 text-[#A90016] font-bold whitespace-nowrap hover:gap-4 transition-all"
            >
              {ta ? "மேலும் அறிய" : "Explore Thoothukudi"}
              <ArrowRight size={18} />
            </a>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {cityHighlights.map((item, index) => {
              const Icon = item.icon;

              return (
                <div
                  key={index}
                  className="group rounded-2xl overflow-hidden bg-white shadow-md hover:shadow-2xl transition-all duration-300"
                >
                  <div className="relative h-52 overflow-hidden">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    />

                    <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />

                    <div className="absolute bottom-4 left-4 w-12 h-12 rounded-xl bg-[#FFD900] text-[#A90016] flex items-center justify-center shadow-lg">
                      <Icon size={25} />
                    </div>
                  </div>

                  <div className="p-6">
                    <h3 className="text-lg font-extrabold text-gray-900">
                      {item.title}
                    </h3>

                    <p className="text-sm text-gray-600 mt-3 leading-6">
                      {item.description}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      

      {/* PUBLIC PARTICIPATION CTA */}
      <section className="py-20 md:py-24 bg-[#fffdf8]">
        <div className="max-w-6xl mx-auto px-6">
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#A90016] to-[#710010] px-7 py-12 md:px-14 md:py-16 shadow-xl">

            <div className="absolute -right-20 -top-20 w-72 h-72 rounded-full border-[35px] border-white/5" />

            <div className="relative grid grid-cols-1 md:grid-cols-2 gap-10 items-center">
              <div>
                <span className="text-[#FFD900] font-bold uppercase tracking-[2px] text-sm">
                  {ta ? "உங்கள் குரல் முக்கியம்" : "Your Voice Matters"}
                </span>

                <h2 className="text-3xl md:text-4xl font-black text-white mt-4 leading-tight">
                  {ta
                    ? "உங்கள் பகுதி பிரச்சினைகளை எங்களிடம் தெரிவியுங்கள்!"
                    : "Have a Concern in Your Area?"}
                </h2>

                <p className="text-white/80 mt-5 leading-7">
                  {ta
                    ? "உங்கள் பகுதியின் பிரச்சினைகள், தேவைகள் மற்றும் கருத்துகளை எங்களுடன் பகிர்ந்து கொள்ளுங்கள்."
                    : "Share your local concerns, suggestions and community needs. Your feedback helps bring important issues into focus."}
                </p>
              </div>

              <div className="flex flex-col sm:flex-row md:flex-col lg:flex-row gap-4 md:justify-end">
                <a
                  href="/issues"
                  className="inline-flex items-center justify-center gap-2 bg-[#FFD900] text-[#A90016] px-7 py-4 rounded-xl font-extrabold hover:bg-white transition shadow-lg"
                >
                  <MessageSquare size={19} />
                  {ta ? "குறையை தெரிவிக்க" : "Raise a Complaint"}
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* JOIN US SECTION */}
      <section className="py-16 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <Users size={46} className="mx-auto text-[#A90016]" />

          <h2 className="mt-5 text-3xl md:text-4xl font-black text-gray-950">
            {ta ? "நம்முடன் இணையுங்கள்!" : "Be A Part Of The Journey!"}
          </h2>

          <p className="mt-4 text-gray-600 leading-7 max-w-2xl mx-auto">
            {ta
              ? "தூத்துக்குடியின் சிறந்த எதிர்காலத்திற்காக உங்கள் கருத்துகளையும் பங்களிப்பையும் பகிர்ந்து கொள்ளுங்கள்."
              : "Join the conversation, share your ideas and participate in building a better future for Thoothukudi."}
          </p>

          <a
            href="#contact"
            className="inline-flex items-center gap-3 mt-8 bg-[#A90016] text-white px-9 py-4 rounded-xl font-extrabold shadow-lg hover:bg-red-900 hover:-translate-y-1 transition-all"
          >
            {t("join")}
            <ArrowRight size={20} />
          </a>
        </div>
      </section>

    </main>
  );
};

export default Home;
