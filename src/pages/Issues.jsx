
import { useState } from "react";
import {
  UserRound,
  Construction,
  Droplet,
  House,
  ClipboardList,
  Shapes,
  ChevronRight,
  ImagePlus,
  X,
} from "lucide-react";
import { useLanguage } from "../context/LanguageContext";

const Issues = () => {
  const { t } = useLanguage();

  const [complaintType, setComplaintType] = useState("current");
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [ward, setWard] = useState("");
  const [area, setArea] = useState("");
  const [images, setImages] = useState([]);
  const [message, setMessage] = useState("");

  const complaintTypes = [
    {
      id: "current",
      label: t("noCurrent"),
      icon: UserRound,
      color: "text-green-600",
      bg: "bg-green-50",
      active: "border-green-500 bg-green-50",
    },
    {
      id: "road",
      label: t("roadIssues"),
      icon: Construction,
      color: "text-yellow-600",
      bg: "bg-yellow-50",
      active: "border-yellow-500 bg-yellow-50",
    },
    {
      id: "water",
      label: t("waterIssues"),
      icon: Droplet,
      color: "text-blue-600",
      bg: "bg-blue-50",
      active: "border-blue-500 bg-blue-50",
    },
    {
      id: "rain",
      label: t("rainWater"),
      icon: House,
      color: "text-gray-700",
      bg: "bg-gray-100",
      active: "border-gray-500 bg-gray-50",
    },
    {
      id: "ration",
      label: t("rationIssues"),
      icon: ClipboardList,
      color: "text-teal-600",
      bg: "bg-teal-50",
      active: "border-teal-500 bg-teal-50",
    },
    {
      id: "others",
      label: t("others"),
      icon: Shapes,
      color: "text-purple-600",
      bg: "bg-purple-50",
      active: "border-purple-500 bg-purple-50",
    },
  ];

  const wards = Array.from({ length: 17 }, (_, i) => `Ward ${i + 1}`);

  const areas = [
    "Beach Road",
    "Millerpuram",
    "Bryant Nagar",
    "Thoothukudi Town",
    "Palayamkottai Road",
    "Ettayapuram Road",
    "Other",
  ];

  const handleImageUpload = (e) => {
    const selectedFiles = Array.from(e.target.files || []);

    const validFiles = selectedFiles.filter(
      (file) =>
        ["image/jpeg", "image/png", "image/jpg"].includes(file.type) &&
        file.size <= 5 * 1024 * 1024
    );

    if (validFiles.length !== selectedFiles.length) {
      setMessage(t("invalidImages"));
    } else {
      setMessage("");
    }

    setImages((prev) =>
      [...prev, ...validFiles].slice(0, 5)
    );

    e.target.value = "";
  };

  const removeImage = (index) => {
    setImages((prev) => prev.filter((_, i) => i !== index));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!complaintType || !title.trim() || !description.trim() || !ward || !area) {
      setMessage(t("fillRequired"));
      return;
    }

    // Frontend demonstration only.
    // Connect your complaint API here before production.
    setMessage(t("complaintSuccess"));

    setTitle("");
    setDescription("");
    setWard("");
    setArea("");
    setComplaintType("current");
    setImages([]);
  };

  return (
    <main className="min-h-screen bg-[#F6F8FB] py-8 md:py-10 px-4">

      <div className="max-w-7xl mx-auto">

        {/* BREADCRUMB */}
        <div className="flex items-center gap-2 text-sm text-gray-500 mb-5 flex-wrap">
          <a href="/" className="hover:text-[#A90016]">
            {t("home")}
          </a>
          <ChevronRight size={16} />
          <span>{t("issues")}</span>
          <ChevronRight size={16} />
          <span className="text-gray-900 font-semibold">
            {t("raiseComplaint")}
          </span>
        </div>

        {/* FORM CARD */}
        <div className="bg-white border border-gray-200 rounded-xl shadow-sm p-5 sm:p-7 md:p-8">

          <h1 className="text-2xl md:text-3xl font-extrabold text-gray-900">
            {t("raiseComplaint")}
          </h1>

          <p className="text-gray-500 mt-1 mb-6">
            {t("complaintSubtitle")}
          </p>

          <form onSubmit={handleSubmit}>

            {/* COMPLAINT TYPE */}
            <div className="mb-6">

              <label className="block font-bold text-gray-800 mb-3">
                {t("complaintType")} <span className="text-red-600">*</span>
              </label>

              <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-3">

                {complaintTypes.map((item) => {
                  const Icon = item.icon;
                  const selected = complaintType === item.id;

                  return (
                    <button
                      type="button"
                      key={item.id}
                      onClick={() => setComplaintType(item.id)}
                      className={`min-h-[95px] border rounded-lg p-3 flex flex-col items-center justify-center gap-2 transition-all duration-200 hover:shadow-md ${
                        selected
                          ? `${item.active} border-2`
                          : "border-gray-200 bg-white hover:border-gray-400"
                      }`}
                    >
                      <Icon
                        size={30}
                        strokeWidth={2.5}
                        className={item.color}
                      />

                      <span className="text-sm font-semibold text-gray-800 text-center">
                        {item.label}
                      </span>
                    </button>
                  );
                })}

              </div>
            </div>

            {/* TITLE */}
            <div className="mb-5">

              <label className="block font-bold text-gray-800 mb-2">
                {t("complaintTitle")} <span className="text-red-600">*</span>
              </label>

              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder={t("titlePlaceholder")}
                maxLength={150}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none focus:border-[#A90016] focus:ring-2 focus:ring-red-100 transition"
              />

            </div>

            {/* DESCRIPTION */}
            <div className="mb-5">

              <div className="flex justify-between items-center mb-2">
                <label className="font-bold text-gray-800">
                  {t("description")} <span className="text-red-600">*</span>
                </label>

                <span className="text-xs text-gray-500">
                  {description.length}/1000
                </span>
              </div>

              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder={t("descriptionPlaceholder")}
                maxLength={1000}
                rows={4}
                required
                className="w-full border border-gray-300 rounded-lg px-4 py-3 outline-none resize-y focus:border-[#A90016] focus:ring-2 focus:ring-red-100 transition"
              />

            </div>

            {/* LOCATION */}
            <div className="mb-5">

              <label className="block font-bold text-gray-800 mb-2">
                {t("location")} <span className="text-red-600">*</span>
              </label>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

                <select
                  value={ward}
                  onChange={(e) => setWard(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:border-[#A90016] focus:ring-2 focus:ring-red-100"
                >
                  <option value="">{t("selectWard")}</option>

                  {wards.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

                <select
                  value={area}
                  onChange={(e) => setArea(e.target.value)}
                  required
                  className="w-full border border-gray-300 rounded-lg px-4 py-3 bg-white outline-none focus:border-[#A90016] focus:ring-2 focus:ring-red-100"
                >
                  <option value="">{t("selectArea")}</option>

                  {areas.map((item) => (
                    <option key={item} value={item}>
                      {item}
                    </option>
                  ))}
                </select>

              </div>
            </div>

            {/* IMAGE UPLOAD */}
            <div className="mb-6">

              <label className="block font-bold text-gray-800 mb-3">
                {t("uploadImages")}
                <span className="font-normal text-gray-500 text-sm">
                  {" "}{t("optional")}
                </span>
              </label>

              <label className="min-h-[100px] border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center gap-2 cursor-pointer bg-gray-50 hover:bg-red-50 hover:border-[#A90016] transition p-5">

                <ImagePlus size={30} className="text-gray-500" />

                <span className="font-semibold text-gray-700 text-sm">
                  {t("clickUpload")}
                </span>

                <span className="text-xs text-gray-500">
                  PNG, JPG · Maximum 5MB each · Up to 5 images
                </span>

                <input
                  type="file"
                  accept="image/png,image/jpeg"
                  multiple
                  onChange={handleImageUpload}
                  className="hidden"
                />

              </label>

              {images.length > 0 && (
                <div className="flex flex-wrap gap-3 mt-4">

                  {images.map((file, index) => (
                    <div
                      key={`${file.name}-${index}`}
                      className="relative w-20 h-20 rounded-lg overflow-hidden border"
                    >
                      <img
                        src={URL.createObjectURL(file)}
                        alt={file.name}
                        className="w-full h-full object-cover"
                      />

                      <button
                        type="button"
                        onClick={() => removeImage(index)}
                        className="absolute top-1 right-1 bg-black/70 text-white rounded-full p-1"
                        aria-label="Remove image"
                      >
                        <X size={13} />
                      </button>
                    </div>
                  ))}

                </div>
              )}

            </div>

            {/* MESSAGE */}
            {message && (
              <p
                role="status"
                className="mb-4 text-sm font-semibold text-[#A90016] bg-red-50 border border-red-100 rounded-lg p-3"
              >
                {message}
              </p>
            )}

            {/* SUBMIT */}
            <div className="flex justify-center">

              <button
                type="submit"
                className="w-full sm:w-[360px] bg-[#B90018] text-white py-4 px-8 rounded-xl font-bold text-base hover:bg-[#900012] shadow-md hover:shadow-lg transition-all duration-300 active:scale-[0.98]"
              >
                {t("submitComplaint")}
              </button>

            </div>

          </form>
        </div>
      </div>
    </main>
  );
};

export default Issues;
