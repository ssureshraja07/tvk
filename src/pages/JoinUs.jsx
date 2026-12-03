
import { useEffect, useRef, useState } from "react";
import {
  BadgeCheck,
  ChevronDown,
  Send,
  UserPlus,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";

import {
  FONT,
  Field,
  aria,
  focusRing,
  inputCls,
  makeRef,
  sendForm,
} from "../components/FormKit";

import { PINCODES, WARDS, getWard } from "../data/ thoothukudi";
import card from "../images/card.jpg";

const HERO_IMAGE = card;

const TEXT = {
  en: {
    kicker: "BECOME A MEMBER",
    title: "Join the movement in Thoothukudi",
    hero: "Be a part of the movement. Join hands with us and contribute to the development of your area.",
    heroButton: "Join Now",
    stepsTitle: "What happens next?",
    steps: [
      "Fill in your personal details and select your ward.",
      "Your registration details will be sent to our team.",
      "Our team will contact you.",
    ],
    formTitle: "Member Registration",
    formSub: "Fields marked with * are required.",
    name: "Full Name",
    phone: "Mobile Number",
    email: "Email Address (Optional)",
    age: "Age",
    gender: "Gender (Optional)",
    occupation: "Occupation (Optional)",
    ward: "Ward Number",
    area: "Area / Street Name",
    pincode: "Pincode",
    interests: "How would you like to contribute? (Optional)",
    phoneHint: "We will contact you using this number.",
    ageHint: "Membership registration is for people aged 18 and above.",
    namePlaceholder: "Enter your full name",
    phonePlaceholder: "Enter 10-digit mobile number",
    emailPlaceholder: "Enter your email address",
    agePlaceholder: "Enter your age",
    occupationPlaceholder: "e.g. Student, Business, Employee",
    areaPlaceholder: "Enter your street or area",
    select: "Select",
    selectWard: "Select your ward",
    selectPin: "Select pincode",
    consent: "I agree that my details may be used to contact me regarding party membership and activities.",
    submit: "Submit Registration",
    sending: "Submitting...",
    errors: {
      name: "Please enter your full name.",
      phone: "Enter a valid 10-digit mobile number.",
      email: "Enter a valid email address or leave it empty.",
      age: "You must be between 18 and 100 years old.",
      ward: "Please select your ward.",
      area: "Please enter your area or street name.",
      pincode: "Please select your pincode.",
      consent: "Please accept the consent to continue.",
    },
    successTitle: "Welcome to the movement!",
    successText: "Your registration details have been sent successfully.",
    reference: "Your Reference Number",
    another: "Register Another Person",
    error: "Unable to submit your registration. Please check your internet connection and try again.",
  },

  ta: {
    kicker: "உறுப்பினராக இணையுங்கள்",
    title: "தூத்துக்குடியில் இயக்கத்தில் இணையுங்கள்",
    hero: "இயக்கத்தின் ஒரு பகுதியாகுங்கள். உங்கள் பகுதியின் வளர்ச்சிக்காக எங்களுடன் இணைந்து செயல்படுங்கள்.",
    heroButton: "இப்போதே இணையுங்கள்",
    stepsTitle: "அடுத்து என்ன நடக்கும்?",
    steps: [
      "உங்கள் தனிப்பட்ட விவரங்களையும் வார்டையும் நிரப்புங்கள்.",
      "உங்கள் பதிவு விவரங்கள் எங்கள் குழுவிற்கு அனுப்பப்படும்.",
      "எங்கள் குழு உங்களைத் தொடர்புகொள்ளும்.",
    ],
    formTitle: "உறுப்பினர் பதிவு",
    formSub: "* குறியிட்டவை அவசியமானவை.",
    name: "முழுப் பெயர்",
    phone: "கைப்பேசி எண்",
    email: "மின்னஞ்சல் (விருப்பம்)",
    age: "வயது",
    gender: "பாலினம் (விருப்பம்)",
    occupation: "தொழில் (விருப்பம்)",
    ward: "வார்டு எண்",
    area: "பகுதி / தெரு பெயர்",
    pincode: "அஞ்சல் குறியீடு",
    interests: "எவ்வாறு பங்களிக்க விரும்புகிறீர்கள்? (விருப்பம்)",
    phoneHint: "இந்த எண்ணில் உங்களைத் தொடர்புகொள்வோம்.",
    ageHint: "18 வயது மற்றும் அதற்கு மேற்பட்டவர்கள் பதிவு செய்யலாம்.",
    namePlaceholder: "உங்கள் முழுப் பெயரை உள்ளிடவும்",
    phonePlaceholder: "10 இலக்க கைப்பேசி எண்ணை உள்ளிடவும்",
    emailPlaceholder: "மின்னஞ்சலை உள்ளிடவும்",
    agePlaceholder: "வயதை உள்ளிடவும்",
    occupationPlaceholder: "எ.கா. மாணவர், தொழிலதிபர், பணியாளர்",
    areaPlaceholder: "தெரு அல்லது பகுதியை உள்ளிடவும்",
    select: "தேர்ந்தெடுக்கவும்",
    selectWard: "வார்டைத் தேர்ந்தெடுக்கவும்",
    selectPin: "அஞ்சல் குறியீட்டைத் தேர்ந்தெடுக்கவும்",
    consent: "கட்சியின் உறுப்பினர் தொடர்பான தகவல்களுக்காக என்னைத் தொடர்புகொள்ள என் விவரங்களைப் பயன்படுத்த ஒப்புக்கொள்கிறேன்.",
    submit: "பதிவைச் சமர்ப்பிக்கவும்",
    sending: "சமர்ப்பிக்கப்படுகிறது...",
    errors: {
      name: "உங்கள் முழுப் பெயரை உள்ளிடவும்.",
      phone: "சரியான 10 இலக்க கைப்பேசி எண்ணை உள்ளிடவும்.",
      email: "சரியான மின்னஞ்சலை உள்ளிடவும் அல்லது காலியாக விடவும்.",
      age: "உங்கள் வயது 18 முதல் 100 வரை இருக்க வேண்டும்.",
      ward: "உங்கள் வார்டைத் தேர்ந்தெடுக்கவும்.",
      area: "உங்கள் பகுதி அல்லது தெரு பெயரை உள்ளிடவும்.",
      pincode: "அஞ்சல் குறியீட்டைத் தேர்ந்தெடுக்கவும்.",
      consent: "தொடர ஒப்புதல் அளிக்கவும்.",
    },
    successTitle: "இயக்கத்திற்கு வரவேற்கிறோம்!",
    successText: "உங்கள் பதிவு விவரங்கள் வெற்றிகரமாக அனுப்பப்பட்டுள்ளன.",
    reference: "உங்கள் குறிப்பு எண்",
    another: "மற்றொருவரைப் பதிவு செய்யுங்கள்",
    error: "பதிவைச் சமர்ப்பிக்க முடியவில்லை. இணைய இணைப்பைச் சரிபார்த்து மீண்டும் முயற்சிக்கவும்.",
  },
};

const GENDERS = [
  { value: "Male", en: "Male", ta: "ஆண்" },
  { value: "Female", en: "Female", ta: "பெண்" },
  { value: "Other", en: "Other", ta: "மற்றவர்" },
  {
    value: "Prefer not to say",
    en: "Prefer not to say",
    ta: "சொல்ல விரும்பவில்லை",
  },
];

const INTERESTS = [
  {
    value: "Attend events and meetings",
    en: "Events and Meetings",
    ta: "நிகழ்வுகள் மற்றும் கூட்டங்கள்",
  },
  {
    value: "Spread the party's message",
    en: "Community Outreach",
    ta: "மக்கள் தொடர்பு",
  },
  {
    value: "Social media support",
    en: "Social Media",
    ta: "சமூக ஊடகம்",
  },
  {
    value: "Help follow up on local issues",
    en: "Local Issues",
    ta: "உள்ளூர் பிரச்சினைகள்",
  },
  { value: "Other", en: "Other", ta: "மற்றவை" },
];

const EMPTY = {
  name: "",
  phone: "",
  email: "",
  age: "",
  gender: "",
  job: "",
  ward: "",
  area: "",
  pincode: "",
  interests: [],
  consent: false,
};

const ORDER = [
  "name",
  "phone",
  "email",
  "age",
  "ward",
  "area",
  "pincode",
  "consent",
];

function validate(values, t) {
  const errors = {};

  if (values.name.trim().length < 2) {
    errors.name = t.errors.name;
  }

  if (!/^[6-9]\d{9}$/.test(values.phone)) {
    errors.phone = t.errors.phone;
  }

  if (
    values.email.trim() &&
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
  ) {
    errors.email = t.errors.email;
  }

  const age = Number(values.age);

  if (!Number.isInteger(age) || age < 18 || age > 100) {
    errors.age = t.errors.age;
  }

  if (!values.ward) errors.ward = t.errors.ward;

  if (values.area.trim().length < 2) {
    errors.area = t.errors.area;
  }

  if (!values.pincode) {
    errors.pincode = t.errors.pincode;
  }

  if (!values.consent) {
    errors.consent = t.errors.consent;
  }

  return errors;
}

export default function JoinUs() {
  const { language } = useLanguage();
  const t = TEXT[language] || TEXT.en;

  const [values, setValues] = useState(EMPTY);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState("idle");
  const [reference, setReference] = useState("");
  const [errorDetail, setErrorDetail] = useState("");
  const [honeypot, setHoneypot] = useState("");

  const successRef = useRef(null);

  const update = (key, value) => {
    setValues((previous) => ({
      ...previous,
      [key]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [key]: undefined,
    }));
  };

  const toggleInterest = (value) => {
    setValues((previous) => ({
      ...previous,
      interests: previous.interests.includes(value)
        ? previous.interests.filter((item) => item !== value)
        : [...previous.interests, value],
    }));
  };

  const wardLabel = (ward) => {
    const name = ward.name?.[language] || ward.name?.en;

    return `${language === "ta" ? "வார்டு" : "Ward"} ${ward.number}${
      name ? ` - ${name}` : ""
    }`;
  };

  useEffect(() => {
    if (status === "sent") {
      successRef.current?.scrollIntoView({
        behavior: "smooth",
        block: "center",
      });
      successRef.current?.focus();
    }
  }, [status]);

  async function handleSubmit(event) {
    event.preventDefault();

    if (status === "sending") return;

    const validationErrors = validate(values, t);

    setErrors(validationErrors);

    const firstError = ORDER.find((key) => validationErrors[key]);

    if (firstError) {
      document.getElementById(`f-${firstError}`)?.focus();
      return;
    }

    const newReference = makeRef("JOIN");

    // Bot protection: do not send filled honeypot submissions.
    if (honeypot) {
      setReference(newReference);
      setStatus("sent");
      return;
    }

    const ward = getWard(values.ward);

    if (!ward) {
      setErrors((previous) => ({
        ...previous,
        ward: t.errors.ward,
      }));
      return;
    }

    setStatus("sending");
    setErrorDetail("");

    try {
      await sendForm({
        _subject: `New TVK Tuticorin Member Registration - ${newReference}`,
        _template: "table",
        _captcha: "false",

        "Reference Number": newReference,
        Name: values.name.trim(),
        "Mobile Number": values.phone,
        Email: values.email.trim() || "-",
        Age: values.age,
        Gender: values.gender || "-",
        Occupation: values.job.trim() || "-",
        "Ward Number": String(ward.number),
        "Ward Name": ward.name?.en || "Not listed",
        "Area / Street": values.area.trim(),
        Pincode: values.pincode,
        City: "Thoothukudi (Tuticorin)",
        Interests: values.interests.length
          ? values.interests.join(", ")
          : "-",
        "Submitted At": new Date().toLocaleString("en-IN", {
          timeZone: "Asia/Kolkata",
        }),
      });

      setReference(newReference);
      setStatus("sent");
    } catch (error) {
      console.error("Join form submission failed:", error);
      setErrorDetail(error?.message || "");
      setStatus("error");
    }
  }

  function resetForm() {
    setValues(EMPTY);
    setErrors({});
    setReference("");
    setErrorDetail("");
    setStatus("idle");

    document.getElementById("join-form")?.scrollIntoView({
      behavior: "smooth",
    });
  }

  return (
    <main
      style={FONT}
      className="min-h-screen bg-[#fffaf0] pb-24 pt-28 text-[#2b0a07] sm:pt-36"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">

        {/* HERO SECTION */}
        <section
          aria-labelledby="join-title"
          className="grid overflow-hidden rounded-3xl bg-white shadow-xl md:min-h-[340px] md:grid-cols-2"
        >
          <div className="flex flex-col justify-center gap-5 p-6 sm:p-10 lg:p-14">
            <span className="w-fit rounded-full bg-[#FFD900]/25 px-4 py-2 text-sm font-extrabold uppercase tracking-wider text-[#8c1a10]">
              {t.kicker}
            </span>

            <h1
              id="join-title"
              className="text-3xl font-black leading-tight text-[#A90016] sm:text-5xl"
            >
              {t.title}
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-[#5e0f08] sm:text-lg">
              {t.hero}
            </p>

            <button
              type="button"
              onClick={() =>
                document.getElementById("join-form")?.scrollIntoView({
                  behavior: "smooth",
                })
              }
              className={`inline-flex w-fit items-center gap-2 rounded-xl bg-[#A90016] px-7 py-3.5 font-bold text-white shadow-lg transition hover:bg-[#7f0010] ${focusRing}`}
            >
              {t.heroButton}
              <ChevronDown size={20} />
            </button>
          </div>

          <div className="relative min-h-[240px] overflow-hidden bg-[#A90016] md:min-h-full">
            <img
              src={HERO_IMAGE}
              alt=""
              className="absolute inset-0 h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-r from-[#A90016]/30 to-transparent" />
          </div>
        </section>

        {/* STEPS AND FORM */}
        <div className="mt-10 grid items-start gap-8 lg:grid-cols-[0.85fr_2fr]">

          {/* LEFT SIDE */}
          <aside className="rounded-3xl bg-[#A90016] p-6 text-white shadow-xl sm:p-8 lg:sticky lg:top-28">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#FFD900] text-[#A90016]">
              <UserPlus size={30} />
            </div>

            <h2 className="text-2xl font-black text-[#FFD900]">
              {t.stepsTitle}
            </h2>

            <ol className="mt-7 space-y-6">
              {t.steps.map((step, index) => (
                <li key={index} className="flex items-start gap-4">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#FFD900] font-black text-[#A90016]">
                    {index + 1}
                  </span>

                  <p className="pt-1 text-base leading-relaxed">{step}</p>
                </li>
              ))}
            </ol>

            <div className="mt-8 border-t border-white/20 pt-6">
              <p className="text-sm leading-relaxed text-white/80">
                {language === "ta"
                  ? "உங்கள் பங்களிப்பு உங்கள் பகுதியின் வளர்ச்சிக்கு உதவும்."
                  : "Your participation can help contribute to your community."}
              </p>
            </div>
          </aside>

          {/* REGISTRATION FORM */}
          <section
            id="join-form"
            aria-labelledby="form-title"
            className="scroll-mt-28 rounded-3xl bg-white p-5 shadow-xl sm:p-8 lg:p-10"
          >
            {status === "sent" ? (
              <div
                ref={successRef}
                tabIndex={-1}
                className="mx-auto max-w-xl py-12 text-center focus:outline-none"
              >
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-green-50">
                  <BadgeCheck
                    size={54}
                    className="text-green-600"
                    aria-hidden="true"
                  />
                </div>

                <h2 className="mt-6 text-3xl font-black text-[#A90016]">
                  {t.successTitle}
                </h2>

                <p className="mt-3 text-lg text-[#5e0f08]">
                  {t.successText}
                </p>

                <p className="mt-7 text-sm font-bold uppercase tracking-wider text-[#8c1a10]">
                  {t.reference}
                </p>

                <p className="mx-auto mt-2 w-fit rounded-xl border-2 border-[#FFD900] bg-[#fffaf0] px-6 py-4 text-xl font-black tracking-wider text-[#A90016]">
                  {reference}
                </p>

                <button
                  type="button"
                  onClick={resetForm}
                  className={`mt-8 rounded-xl bg-[#A90016] px-7 py-3.5 font-bold text-white transition hover:bg-[#7f0010] ${focusRing}`}
                >
                  {t.another}
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="border-b border-[#A90016]/10 pb-6">
                  <h2
                    id="form-title"
                    className="text-3xl font-black text-[#A90016] sm:text-4xl"
                  >
                    {t.formTitle}
                  </h2>

                  <p className="mt-2 text-sm text-[#5e0f08]/70">
                    {t.formSub}
                  </p>
                </div>

                {/* HONEYPOT */}
                <div className="hidden" aria-hidden="true">
                  <input
                    type="text"
                    name="_honey"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(event) => setHoneypot(event.target.value)}
                  />
                </div>

                <div className="mt-8 grid gap-5 sm:grid-cols-2">

                  {/* NAME */}
                  <Field
                    id="f-name"
                    label={t.name}
                    error={errors.name}
                  >
                    <input
                      {...aria("f-name", errors.name)}
                      type="text"
                      autoComplete="name"
                      placeholder={t.namePlaceholder}
                      value={values.name}
                      onChange={(e) => update("name", e.target.value)}
                      className={`${inputCls(errors.name)} h-12`}
                    />
                  </Field>

                  {/* PHONE */}
                  <Field
                    id="f-phone"
                    label={t.phone}
                    error={errors.phone}
                    hint={t.phoneHint}
                  >
                    <input
                      {...aria("f-phone", errors.phone, true)}
                      type="tel"
                      inputMode="numeric"
                      autoComplete="tel-national"
                      maxLength={10}
                      placeholder={t.phonePlaceholder}
                      value={values.phone}
                      onChange={(e) =>
                        update("phone", e.target.value.replace(/\D/g, ""))
                      }
                      className={`${inputCls(errors.phone)} h-12`}
                    />
                  </Field>

                  {/* EMAIL */}
                  <Field
                    id="f-email"
                    label={t.email}
                    required={false}
                    error={errors.email}
                  >
                    <input
                      {...aria("f-email", errors.email)}
                      type="email"
                      autoComplete="email"
                      placeholder={t.emailPlaceholder}
                      value={values.email}
                      onChange={(e) => update("email", e.target.value)}
                      className={`${inputCls(errors.email)} h-12`}
                    />
                  </Field>

                  {/* AGE */}
                  <Field
                    id="f-age"
                    label={t.age}
                    error={errors.age}
                    hint={t.ageHint}
                  >
                    <input
                      {...aria("f-age", errors.age, true)}
                      type="text"
                      inputMode="numeric"
                      maxLength={3}
                      placeholder={t.agePlaceholder}
                      value={values.age}
                      onChange={(e) =>
                        update("age", e.target.value.replace(/\D/g, ""))
                      }
                      className={`${inputCls(errors.age)} h-12`}
                    />
                  </Field>

                  {/* GENDER */}
                  <Field
                    id="f-gender"
                    label={t.gender}
                    required={false}
                  >
                    <select
                      id="f-gender"
                      value={values.gender}
                      onChange={(e) => update("gender", e.target.value)}
                      className={`${inputCls(false)} h-12`}
                    >
                      <option value="">{t.select}</option>

                      {GENDERS.map((gender) => (
                        <option key={gender.value} value={gender.value}>
                          {gender[language] || gender.en}
                        </option>
                      ))}
                    </select>
                  </Field>

                  {/* OCCUPATION */}
                  <Field
                    id="f-job"
                    label={t.occupation}
                    required={false}
                  >
                    <input
                      id="f-job"
                      type="text"
                      placeholder={t.occupationPlaceholder}
                      value={values.job}
                      onChange={(e) => update("job", e.target.value)}
                      className={`${inputCls(false)} h-12`}
                    />
                  </Field>

                  {/* WARD */}
                  <Field
                    id="f-ward"
                    label={t.ward}
                    error={errors.ward}
                  >
                    <select
                      {...aria("f-ward", errors.ward)}
                      value={values.ward}
                      onChange={(e) => update("ward", e.target.value)}
                      className={`${inputCls(errors.ward)} h-12`}
                    >
                      <option value="">{t.selectWard}</option>

                      {WARDS.map((ward) => (
                        <option key={ward.number} value={ward.number}>
                          {wardLabel(ward)}
                        </option>
                      ))}
                    </select>
                  </Field>

                  {/* PINCODE */}
                  <Field
                    id="f-pincode"
                    label={t.pincode}
                    error={errors.pincode}
                  >
                    <select
                      {...aria("f-pincode", errors.pincode)}
                      value={values.pincode}
                      onChange={(e) => update("pincode", e.target.value)}
                      className={`${inputCls(errors.pincode)} h-12`}
                    >
                      <option value="">{t.selectPin}</option>

                      {PINCODES.map((pin) => (
                        <option key={pin} value={pin}>
                          {pin}
                        </option>
                      ))}
                    </select>
                  </Field>

                  {/* AREA */}
                  <div className="sm:col-span-2">
                    <Field
                      id="f-area"
                      label={t.area}
                      error={errors.area}
                    >
                      <input
                        {...aria("f-area", errors.area)}
                        type="text"
                        autoComplete="street-address"
                        placeholder={t.areaPlaceholder}
                        value={values.area}
                        onChange={(e) => update("area", e.target.value)}
                        className={`${inputCls(errors.area)} h-12`}
                      />
                    </Field>
                  </div>
                </div>

                {/* INTERESTS */}
                <fieldset className="mt-8">
                  <legend className="mb-4 text-base font-bold text-[#5e0f08]">
                    {t.interests}
                  </legend>

                  <div className="flex flex-wrap gap-3">
                    {INTERESTS.map((interest) => {
                      const selected = values.interests.includes(
                        interest.value
                      );

                      return (
                        <label
                          key={interest.value}
                          className="cursor-pointer"
                        >
                          <input
                            type="checkbox"
                            checked={selected}
                            onChange={() =>
                              toggleInterest(interest.value)
                            }
                            className="peer sr-only"
                          />

                          <span className="inline-flex rounded-full border-2 border-[#A90016]/20 bg-white px-4 py-2 text-sm font-semibold text-[#A90016] transition hover:border-[#A90016] peer-checked:border-[#A90016] peer-checked:bg-[#A90016] peer-checked:text-white peer-focus-visible:outline peer-focus-visible:outline-4 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#FFD900]">
                            {interest[language] || interest.en}
                          </span>
                        </label>
                      );
                    })}
                  </div>
                </fieldset>

                {/* CONSENT */}
                <div className="mt-8">
                  <label className="flex cursor-pointer items-start gap-3 text-sm leading-relaxed text-[#5e0f08]">
                    <input
                      id="f-consent"
                      type="checkbox"
                      checked={values.consent}
                      onChange={(e) => update("consent", e.target.checked)}
                      aria-invalid={errors.consent ? true : undefined}
                      aria-describedby={
                        errors.consent ? "f-consent-err" : undefined
                      }
                      className="mt-1 h-5 w-5 shrink-0 accent-[#A90016]"
                    />

                    <span>{t.consent}</span>
                  </label>

                  {errors.consent && (
                    <p
                      id="f-consent-err"
                      role="alert"
                      className="mt-2 text-sm font-semibold text-red-600"
                    >
                      {errors.consent}
                    </p>
                  )}
                </div>

                {/* SUBMISSION ERROR */}
                {status === "error" && (
                  <div
                    role="alert"
                    className="mt-6 rounded-xl border border-red-300 bg-red-50 p-4 text-sm font-semibold text-red-700"
                  >
                    {t.error}
                    {errorDetail && (
                      <span className="mt-1 block font-normal">
                        ({errorDetail})
                      </span>
                    )}
                  </div>
                )}

                {/* SUBMIT BUTTON */}
                <button
                  type="submit"
                  disabled={status === "sending"}
                  className={`mt-8 inline-flex w-full items-center justify-center gap-3 rounded-xl bg-[#A90016] px-8 py-4 text-lg font-extrabold text-white shadow-lg transition hover:bg-[#7f0010] disabled:cursor-not-allowed disabled:opacity-60 sm:w-auto ${focusRing}`}
                >
                  {status === "sending" ? (
                    <>
                      <span className="h-5 w-5 animate-spin rounded-full border-2 border-white/40 border-t-white" />
                      {t.sending}
                    </>
                  ) : (
                    <>
                      <Send size={20} />
                      {t.submit}
                    </>
                  )}
                </button>
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  );
}
