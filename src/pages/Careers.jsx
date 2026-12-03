
import { useState } from "react";
import {
  FileText,
  BriefcaseBusiness,
  Monitor,
  Calculator,
  Settings,
  Users,
  ShoppingCart,
  Wrench,
  CalendarDays,
  GraduationCap,
  Clock3,
  MapPin,
  Send,
  X,
} from "lucide-react";

import { useLanguage } from "../context/LanguageContext";
import careersBanner from "../images/careers-banner.jpg";

const Careers = () => {
  const { t } = useLanguage();

  const [form, setForm] = useState({
    fullName: "",
    age: "",
    gender: "",
    state: "Tamil Nadu",
    city: "Tuticorin",
    ward: "",
    area: "",
    address: "",
    mobile: "",
    email: "",
    qualification: "",
    course: "",
    passedYear: "",
    experience: "",
    jobType: "",
    industry: "",
    additionalDetails: "",
  });

  const [selectedJob, setSelectedJob] = useState(null);
  const [message, setMessage] = useState("");

  const jobs = [
    {
      id: 1,
      title: "Office Assistant",
      company: "Tuticorin Port Private Ltd",
      qualification: "Any Degree",
      type: "Full Time",
      location: "Tuticorin",
      date: "15 Sep 2026",
      icon: Monitor,
      color: "text-red-700",
      bg: "bg-red-50",
      description:
        "Assist with daily office operations, documentation, filing and administrative coordination.",
    },
    {
      id: 2,
      title: "Accounts Executive",
      company: "Local Business - Tuticorin",
      qualification: "B.Com",
      type: "Full Time",
      location: "Tuticorin",
      date: "12 Sep 2026",
      icon: Calculator,
      color: "text-green-600",
      bg: "bg-green-50",
      description:
        "Handle accounting records, invoices, billing and basic financial documentation.",
    },
    {
      id: 3,
      title: "Data Entry Operator",
      company: "Private Company",
      qualification: "Any Degree",
      type: "Part Time",
      location: "Tuticorin",
      date: "10 Sep 2026",
      icon: Settings,
      color: "text-blue-600",
      bg: "bg-blue-50",
      description:
        "Enter, update and maintain company records with accuracy.",
    },
    {
      id: 4,
      title: "Customer Support Executive",
      company: "Logistics Company - Tuticorin",
      qualification: "12th / Any Degree",
      type: "Full Time",
      location: "Tuticorin",
      date: "08 Sep 2026",
      icon: Users,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
      description:
        "Assist customers, respond to enquiries and coordinate customer service activities.",
    },
    {
      id: 5,
      title: "Sales Executive",
      company: "Retail Company - Tuticorin",
      qualification: "12th / Any Degree",
      type: "Full Time",
      location: "Tuticorin",
      date: "05 Sep 2026",
      icon: ShoppingCart,
      color: "text-purple-600",
      bg: "bg-purple-50",
      description:
        "Support sales activities, customer relationships and product enquiries.",
    },
    {
      id: 6,
      title: "Field Technician",
      company: "Service Company - Tuticorin",
      qualification: "ITI / Diploma",
      type: "Full Time",
      location: "Tuticorin",
      date: "01 Sep 2026",
      icon: Wrench,
      color: "text-red-700",
      bg: "bg-red-50",
      description:
        "Perform field service activities, inspections and basic technical maintenance.",
    },
  ];

  const updateForm = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
  };

  const fields = [
    {
      name: "fullName",
      label: t("fullName"),
      placeholder: t("enterFullName"),
      required: true,
      type: "text",
    },
    {
      name: "age",
      label: t("age"),
      placeholder: t("enterAge"),
      required: true,
      type: "number",
    },
    {
      name: "mobile",
      label: t("mobileNumber"),
      placeholder: t("enterMobile"),
      required: true,
      type: "tel",
    },
    {
      name: "email",
      label: t("email"),
      placeholder: t("enterEmail"),
      required: false,
      type: "email",
    },
    {
      name: "course",
      label: t("course"),
      placeholder: "e.g., B.Com",
      required: true,
      type: "text",
    },
    {
      name: "area",
      label: t("areaLocality"),
      placeholder: t("enterArea"),
      required: true,
      type: "text",
    },
  ];

  const selectFields = [
    {
      name: "gender",
      label: t("gender"),
      required: true,
      options: [
        { value: "Male", label: t("male") },
        { value: "Female", label: t("female") },
        { value: "Other", label: t("otherGender") },
      ],
    },
    {
      name: "state",
      label: t("state"),
      required: true,
      options: [
        { value: "Tamil Nadu", label: "Tamil Nadu" },
        { value: "Kerala", label: "Kerala" },
        { value: "Karnataka", label: "Karnataka" },
        { value: "Other", label: t("otherGender") },
      ],
    },
    {
      name: "city",
      label: t("city"),
      required: true,
      options: [
        { value: "Tuticorin", label: "Tuticorin" },
        { value: "Tirunelveli", label: "Tirunelveli" },
        { value: "Other", label: t("otherGender") },
      ],
    },
    {
      name: "ward",
      label: t("ward"),
      required: true,
      options: Array.from({ length: 17 }, (_, i) => ({
        value: `Ward ${i + 1}`,
        label: `Ward ${i + 1}`,
      })),
    },
    {
      name: "qualification",
      label: t("qualification"),
      required: true,
      options: [
        { value: "10th", label: "10th" },
        { value: "12th", label: "12th" },
        { value: "ITI", label: "ITI" },
        { value: "Diploma", label: "Diploma" },
        { value: "UG", label: "Undergraduate Degree" },
        { value: "PG", label: "Postgraduate Degree" },
        { value: "Other", label: t("otherGender") },
      ],
    },
    {
      name: "passedYear",
      label: t("passedYear"),
      required: true,
      options: Array.from({ length: 27 }, (_, i) => ({
        value: String(2026 - i),
        label: String(2026 - i),
      })),
    },
    {
      name: "experience",
      label: t("workExperience"),
      required: false,
      options: [
        { value: "Fresher", label: t("fresher") },
        { value: "Less than 1 year", label: "Less than 1 year" },
        { value: "1-3 years", label: "1-3 years" },
        { value: "3-5 years", label: "3-5 years" },
        { value: "5+ years", label: "5+ years" },
      ],
    },
    {
      name: "jobType",
      label: t("preferredJobType"),
      required: false,
      options: [
        { value: "Full Time", label: t("fullTime") },
        { value: "Part Time", label: t("partTime") },
        { value: "Internship", label: t("internship") },
        { value: "Work From Home", label: t("workFromHome") },
      ],
    },
    {
      name: "industry",
      label: t("preferredIndustry"),
      required: false,
      options: [
        { value: "IT", label: "IT / Software" },
        { value: "Accounts", label: "Accounts / Finance" },
        { value: "Logistics", label: "Logistics" },
        { value: "Manufacturing", label: "Manufacturing" },
        { value: "Sales", label: "Sales / Marketing" },
        { value: "Other", label: t("otherGender") },
      ],
    },
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!/^[0-9]{10}$/.test(form.mobile)) {
      setMessage(t("invalidMobile"));
      return;
    }

    if (Number(form.age) < 18 || Number(form.age) > 100) {
      setMessage(t("invalidAge"));
      return;
    }

    setMessage(t("applicationSuccess"));
    setForm({
      fullName: "",
      age: "",
      gender: "",
      state: "Tamil Nadu",
      city: "Tuticorin",
      ward: "",
      area: "",
      address: "",
      mobile: "",
      email: "",
      qualification: "",
      course: "",
      passedYear: "",
      experience: "",
      jobType: "",
      industry: "",
      additionalDetails: "",
    });
  };

  const FieldLabel = ({ children, required }) => (
    <label className="block text-sm font-semibold text-gray-800 mb-2">
      {children}
      {required && <span className="text-red-600 ml-1">*</span>}
    </label>
  );

  return (
    <main className="min-h-screen bg-[#F7F8FA]">

      {/* CAREERS BANNER */}
      <section
        className="relative h-[170px] md:h-[220px] bg-cover bg-center flex items-center justify-center text-center px-5"
      style={{
  backgroundImage: `url(${careersBanner})`,
}}
      >
        <div className="absolute inset-0 bg-black/65" />

       
      </section>

      {/* MAIN CONTENT */}
      <section className="max-w-[1500px] mx-auto px-4 py-5 md:py-7">

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5 items-start">

          {/* APPLICATION FORM */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

            <div className="bg-[#FFF2F2] p-5 flex items-center gap-4">
              <div className="bg-[#A90016] text-white p-3 rounded-xl">
                <FileText size={29} />
              </div>

              <div>
                <h2 className="text-xl md:text-2xl font-extrabold text-gray-900">
                  {t("applyForJob")}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {t("applyDescription")}
                </p>
              </div>
            </div>

            <form onSubmit={handleSubmit} className="p-5 space-y-5">

              {/* PERSONAL INFORMATION */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                <div className="sm:col-span-2">
                  <FieldLabel required>{t("fullName")}</FieldLabel>
                  <input
                    name="fullName"
                    value={form.fullName}
                    onChange={updateForm}
                    placeholder={t("enterFullName")}
                    required
                    className="career-input"
                  />
                </div>

                <div>
                  <FieldLabel required>{t("age")}</FieldLabel>
                  <input
                    name="age"
                    type="number"
                    min="18"
                    max="100"
                    value={form.age}
                    onChange={updateForm}
                    placeholder={t("enterAge")}
                    required
                    className="career-input"
                  />
                </div>

              </div>

              {/* GENDER, STATE, CITY */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {selectFields.slice(0, 3).map((field) => (
                  <div key={field.name}>
                    <FieldLabel required={field.required}>
                      {field.label}
                    </FieldLabel>
                    <select
                      name={field.name}
                      value={form[field.name]}
                      onChange={updateForm}
                      required={field.required}
                      className="career-input"
                    >
                      <option value="">{t("selectOption")}</option>
                      {field.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              {/* WARD, AREA, ADDRESS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                <div>
                  <FieldLabel required>{t("ward")}</FieldLabel>
                  <select
                    name="ward"
                    value={form.ward}
                    onChange={updateForm}
                    required
                    className="career-input"
                  >
                    <option value="">{t("selectWard")}</option>
                    {selectFields[3].options.map((option) => (
                      <option key={option.value} value={option.value}>
                        {option.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <FieldLabel required>{t("areaLocality")}</FieldLabel>
                  <input
                    name="area"
                    value={form.area}
                    onChange={updateForm}
                    placeholder={t("enterArea")}
                    required
                    className="career-input"
                  />
                </div>

                <div className="sm:col-span-2">
                  <FieldLabel required>{t("address")}</FieldLabel>
                  <textarea
                    name="address"
                    value={form.address}
                    onChange={updateForm}
                    placeholder={t("enterAddress")}
                    required
                    rows={2}
                    className="career-input resize-y"
                  />
                </div>

              </div>

              {/* CONTACT DETAILS */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">

                {fields.filter((f) =>
                  ["mobile", "email"].includes(f.name)
                ).map((field) => (
                  <div key={field.name}>
                    <FieldLabel required={field.required}>
                      {field.label}
                    </FieldLabel>
                    <input
                      name={field.name}
                      type={field.type}
                      value={form[field.name]}
                      onChange={updateForm}
                      placeholder={field.placeholder}
                      required={field.required}
                      className="career-input"
                    />
                  </div>
                ))}

              </div>

              {/* EDUCATION */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">

                {selectFields.slice(4, 6).map((field) => (
                  <div key={field.name}>
                    <FieldLabel required={field.required}>
                      {field.label}
                    </FieldLabel>
                    <select
                      name={field.name}
                      value={form[field.name]}
                      onChange={updateForm}
                      required={field.required}
                      className="career-input"
                    >
                      <option value="">{t("selectOption")}</option>
                      {field.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}

                <div>
                  <FieldLabel required>{t("course")}</FieldLabel>
                  <input
                    name="course"
                    value={form.course}
                    onChange={updateForm}
                    placeholder="e.g., B.Com"
                    required
                    className="career-input"
                  />
                </div>

              </div>

              {/* PREFERENCES */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {selectFields.slice(6).map((field) => (
                  <div key={field.name}>
                    <FieldLabel required={field.required}>
                      {field.label}
                    </FieldLabel>
                    <select
                      name={field.name}
                      value={form[field.name]}
                      onChange={updateForm}
                      required={field.required}
                      className="career-input"
                    >
                      <option value="">{t("selectOption")}</option>
                      {field.options.map((option) => (
                        <option key={option.value} value={option.value}>
                          {option.label}
                        </option>
                      ))}
                    </select>
                  </div>
                ))}
              </div>

              {/* ADDITIONAL DETAILS */}
              <div>
                <FieldLabel>{t("additionalDetails")}</FieldLabel>
                <textarea
                  name="additionalDetails"
                  value={form.additionalDetails}
                  onChange={updateForm}
                  placeholder={t("additionalPlaceholder")}
                  rows={3}
                  maxLength={1000}
                  className="career-input resize-y"
                />
              </div>

              {message && (
                <p role="status" className="text-sm font-semibold text-[#A90016] bg-red-50 rounded-lg p-3">
                  {message}
                </p>
              )}

              <button
                type="submit"
                className="w-full bg-[#B00018] text-white py-3.5 rounded-xl font-bold flex items-center justify-center gap-3 hover:bg-[#8E0013] transition shadow-md"
              >
                <Send size={20} />
                {t("submitApplication")}
              </button>

            </form>
          </div>

          {/* OPEN JOBS */}
          <div className="bg-white rounded-2xl border border-gray-200 shadow-sm overflow-hidden">

            <div className="bg-[#EDF7FF] p-5 flex items-center gap-4">
              <div className="bg-blue-600 text-white p-3 rounded-xl">
                <BriefcaseBusiness size={29} />
              </div>

              <div>
                <h2 className="text-xl md:text-2xl font-extrabold text-gray-900">
                  {t("openJobs")}
                </h2>
                <p className="text-sm text-gray-600 mt-1">
                  {t("openJobsDescription")}
                </p>
              </div>
            </div>

            <div className="p-4 space-y-3">

              {jobs.map((job) => {
                const Icon = job.icon;

                return (
                  <div
                    key={job.id}
                    className="border border-gray-100 rounded-xl p-4 hover:shadow-md hover:border-gray-200 transition-all"
                  >

                    <div className="flex flex-col sm:flex-row gap-3 sm:items-center">

                      <div className={`${job.bg} ${job.color} w-16 h-16 rounded-xl shrink-0 flex items-center justify-center`}>
                        <Icon size={31} strokeWidth={2.3} />
                      </div>

                      <div className="flex-1 min-w-0">

                        <h3 className="font-extrabold text-gray-900 text-base">
                          {job.title}
                        </h3>

                        <p className="text-sm text-gray-600 mt-1">
                          {job.company}
                        </p>

                        <div className="flex flex-wrap gap-2 mt-2">

                          <span className="career-tag">
                            <GraduationCap size={13} />
                            {job.qualification}
                          </span>

                          <span className="career-tag">
                            <Clock3 size={13} />
                            {job.type}
                          </span>

                          <span className="career-tag">
                            <MapPin size={13} />
                            {job.location}
                          </span>

                        </div>
                      </div>

                      <div className="flex sm:flex-col items-center justify-between sm:items-end gap-3">

                        <span className="text-xs text-gray-500 flex items-center gap-1 whitespace-nowrap">
                          <CalendarDays size={14} />
                          {job.date}
                        </span>

                        <button
                          type="button"
                          onClick={() => setSelectedJob(job)}
                          className="bg-[#B00018] text-white px-5 py-2.5 rounded-lg text-sm font-bold hover:bg-[#8E0013] transition whitespace-nowrap"
                        >
                          {t("viewDetails")}
                        </button>

                      </div>

                    </div>
                  </div>
                );
              })}

            </div>
          </div>

        </div>
      </section>

      {/* JOB DETAILS MODAL */}
      {selectedJob && (
        <div
          className="fixed inset-0 z-[100] bg-black/60 flex items-center justify-center p-4"
          onClick={() => setSelectedJob(null)}
        >
          <div
            className="bg-white w-full max-w-lg rounded-2xl shadow-2xl p-6 relative"
            onClick={(e) => e.stopPropagation()}
          >

            <button
              onClick={() => setSelectedJob(null)}
              className="absolute right-4 top-4 text-gray-500 hover:text-red-600"
              aria-label="Close job details"
            >
              <X size={24} />
            </button>

            <div className={`${selectedJob.bg} ${selectedJob.color} w-14 h-14 rounded-xl flex items-center justify-center mb-4`}>
              <selectedJob.icon size={30} />
            </div>

            <h2 className="text-2xl font-extrabold text-gray-900">
              {selectedJob.title}
            </h2>

            <p className="text-gray-600 mt-1">
              {selectedJob.company}
            </p>

            <p className="mt-5 text-gray-700 leading-relaxed">
              {selectedJob.description}
            </p>

            <div className="flex flex-wrap gap-2 mt-5">
              <span className="career-tag">
                <GraduationCap size={14} />
                {selectedJob.qualification}
              </span>
              <span className="career-tag">
                <Clock3 size={14} />
                {selectedJob.type}
              </span>
              <span className="career-tag">
                <MapPin size={14} />
                {selectedJob.location}
              </span>
            </div>

            <button
              onClick={() => {
                setSelectedJob(null);
                document.getElementById("fullName")?.focus();
              }}
              className="mt-7 w-full bg-[#B00018] text-white py-3 rounded-xl font-bold hover:bg-[#8E0013] transition"
            >
              {t("applyForJob")}
            </button>

          </div>
        </div>
      )}

    </main>
  );
};

export default Careers;
