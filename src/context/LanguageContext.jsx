
import { createContext, useContext, useState } from "react";

const LanguageContext = createContext();

export const translations = {
  en: {
    home: "Home",
    about: "About Us",
    leader: "Our Leader",
    activities: "Activities",
    gallery: "Gallery",
    contact: "Contact",
    join: "JOIN US",

    heroTitle1: "For the People...",
    heroTitle2: "With the People... Tuticorin",
    heroDescription:
      "Growth, opportunities and a better future for our people — building a stronger and empowered Tuticorin together.",

    complaint: "File a Complaint",
    complaintDesc: "Report issues, get quick support.",
    jobs: "Job Opportunities",
    jobsDesc: "Find your next career step in Tuticorin.",
    wishes: "New Year Wishes",
    wishesDesc: "Share your wishes and spread positivity.",
    updates: "Stay Updated",
    updatesDesc: "Latest news and announcements.",

    vision: "Our Vision",
    visionDesc:
      "A clean, safe, developed and empowered Tuticorin through people's participation.",
    learnMore: "Learn More",

    wardLeaders: "Ward Leaders",
    nagar: "Nagar Panchayat",
    city: "(Tuticorin City)",
    mla: "MLA",
    mlaArea: "(Thoothukudi)",


issues: "Issues",
raiseComplaint: "Raise a Complaint",
complaintSubtitle: "Let us know the issue. We will take action.",
complaintType: "Complaint Type",
noCurrent: "No Current",
roadIssues: "Road Issues",
waterIssues: "Water Issues",
rainWater: "Rain Water",
rationIssues: "Ration Issues",
others: "Others",
complaintTitle: "Title",
titlePlaceholder: "Enter complaint title",
description: "Description",
descriptionPlaceholder: "Describe the issue in detail...",
location: "Location",
selectWard: "Select Ward",
selectArea: "Select Area / Street",
uploadImages: "Upload Images",
optional: "(Optional)",
clickUpload: "Click to upload images",
submitComplaint: "Submit Complaint",
fillRequired: "Please fill all required fields.",
invalidImages: "Only PNG and JPG images up to 5MB are allowed.",
complaintSuccess: "Form validated! Backend submission is not connected yet.",


careers: "Careers",
jobOpportunities: "Job Opportunities",
empoweringYouth: "Empowering the youth of Tuticorin",
applyForJob: "Apply for a Job",
applyDescription: "Fill in your details. We will share your application with the concerned department and employers.",
openJobs: "Open Jobs in Tuticorin",
openJobsDescription: "Explore the latest job opportunities in Tuticorin. Apply directly through the form.",
fullName: "Full Name",
enterFullName: "Enter your full name",
age: "Age",
enterAge: "Enter your age",
gender: "Gender",
male: "Male",
female: "Female",
otherGender: "Other",
state: "State",
city: "City",
ward: "Ward",
areaLocality: "Area / Locality",
enterArea: "Enter your area",
address: "Address",
enterAddress: "Enter your full address",
mobileNumber: "Mobile Number",
enterMobile: "Enter your mobile number",
email: "Email ID",
enterEmail: "Enter your email (optional)",
qualification: "Highest Qualification",
course: "Course / Degree",
passedYear: "Passed Year",
workExperience: "Work Experience (if any)",
fresher: "Fresher",
preferredJobType: "Preferred Job Type",
fullTime: "Full Time",
partTime: "Part Time",
internship: "Internship",
workFromHome: "Work From Home",
preferredIndustry: "Preferred Industry / Field",
additionalDetails: "Additional Details (Optional)",
additionalPlaceholder: "Tell us more about yourself, skills, interests, etc...",
selectOption: "Select an option",
selectWard: "Select Ward",
submitApplication: "Submit Application",
viewDetails: "View Details",
invalidMobile: "Please enter a valid 10-digit mobile number.",
invalidAge: "Please enter a valid age between 18 and 100.",
applicationSuccess: "Your form is validated. Backend submission is not connected yet.",


  },

  ta: {
    home: "முகப்பு",
    about: "எங்களை பற்றி",
    leader: "நமது தலைவர்",
    activities: "செயல்பாடுகள்",
    gallery: "புகைப்படங்கள்",
    contact: "தொடர்பு",
    join: "இணையுங்கள்",

    heroTitle1: "மக்களுக்காக...",
    heroTitle2: "மக்களுடன்... தூத்துக்குடி",
    heroDescription:
      "வளர்ச்சியும், வாய்ப்புகளும், நம் மக்களுக்கு சிறந்த எதிர்காலமும் — ஒன்றிணைந்து வலிமையான தூத்துக்குடியை உருவாக்குவோம்.",

    complaint: "புகார் அளிக்க",
    complaintDesc: "பிரச்சினைகளை தெரிவித்து உடனடி உதவி பெறுங்கள்.",
    jobs: "வேலைவாய்ப்புகள்",
    jobsDesc: "தூத்துக்குடியில் உங்கள் அடுத்த வேலைவாய்ப்பை தேடுங்கள்.",
    wishes: "புத்தாண்டு வாழ்த்துகள்",
    wishesDesc: "உங்கள் வாழ்த்துகளை பகிர்ந்து மகிழ்ச்சியை பரப்புங்கள்.",
    updates: "தகவல்களை அறிய",
    updatesDesc: "சமீபத்திய செய்திகள் மற்றும் அறிவிப்புகள்.",

    vision: "நமது தொலைநோக்கு",
    visionDesc:
      "மக்களின் பங்கேற்புடன் தூய்மையான, பாதுகாப்பான, வளர்ச்சியடைந்த மற்றும் முன்னேறிய தூத்துக்குடியை உருவாக்குவோம்.",
    learnMore: "மேலும் அறிய",

    wardLeaders: "வார்டு தலைவர்கள்",
    nagar: "நகர பஞ்சாயத்து",
    city: "(தூத்துக்குடி மாநகரம்)",
    mla: "சட்டமன்ற உறுப்பினர்",
    mlaArea: "(தூத்துக்குடி)",


issues: "பிரச்சினைகள்",
raiseComplaint: "புகார் அளிக்க",
complaintSubtitle: "உங்கள் பிரச்சினையை தெரிவியுங்கள். உரிய நடவடிக்கை எடுக்கப்படும்.",
complaintType: "புகார் வகை",
noCurrent: "மின்சாரம் இல்லை",
roadIssues: "சாலை பிரச்சினைகள்",
waterIssues: "குடிநீர் பிரச்சினைகள்",
rainWater: "மழைநீர் பிரச்சினைகள்",
rationIssues: "ரேஷன் பிரச்சினைகள்",
others: "மற்றவை",
complaintTitle: "தலைப்பு",
titlePlaceholder: "புகாரின் தலைப்பை உள்ளிடவும்",
description: "விளக்கம்",
descriptionPlaceholder: "பிரச்சினையை விரிவாக விவரிக்கவும்...",
location: "இடம்",
selectWard: "வார்டை தேர்வு செய்யவும்",
selectArea: "பகுதி / தெருவை தேர்வு செய்யவும்",
uploadImages: "புகைப்படங்களை பதிவேற்றவும்",
optional: "(விருப்பத்தேர்வு)",
clickUpload: "புகைப்படங்களை பதிவேற்ற கிளிக் செய்யவும்",
submitComplaint: "புகாரை சமர்ப்பிக்கவும்",
fillRequired: "தேவையான அனைத்து விவரங்களையும் நிரப்பவும்.",
invalidImages: "5MB வரை உள்ள PNG மற்றும் JPG படங்களை மட்டும் பதிவேற்றவும்.",
complaintSuccess: "படிவம் சரிபார்க்கப்பட்டது! Backend இணைப்பு இன்னும் செய்யப்படவில்லை.",


careers: "வேலைவாய்ப்புகள்",
jobOpportunities: "வேலைவாய்ப்புகள்",
empoweringYouth: "தூத்துக்குடி இளைஞர்களின் முன்னேற்றத்திற்காக",
applyForJob: "வேலைக்கு விண்ணப்பிக்க",
applyDescription: "உங்கள் விவரங்களை நிரப்பவும். உங்கள் விண்ணப்பம் சம்பந்தப்பட்ட துறைக்கு பகிரப்படும்.",
openJobs: "தூத்துக்குடியில் உள்ள வேலைகள்",
openJobsDescription: "தூத்துக்குடியில் உள்ள சமீபத்திய வேலைவாய்ப்புகளைப் பார்த்து விண்ணப்பிக்கவும்.",
fullName: "முழு பெயர்",
enterFullName: "உங்கள் முழு பெயரை உள்ளிடவும்",
age: "வயது",
enterAge: "உங்கள் வயதை உள்ளிடவும்",
gender: "பாலினம்",
male: "ஆண்",
female: "பெண்",
otherGender: "மற்றவை",
state: "மாநிலம்",
city: "நகரம்",
ward: "வார்டு",
areaLocality: "பகுதி / வட்டாரம்",
enterArea: "உங்கள் பகுதியை உள்ளிடவும்",
address: "முகவரி",
enterAddress: "உங்கள் முழு முகவரியை உள்ளிடவும்",
mobileNumber: "கைபேசி எண்",
enterMobile: "கைபேசி எண்ணை உள்ளிடவும்",
email: "மின்னஞ்சல் முகவரி",
enterEmail: "மின்னஞ்சலை உள்ளிடவும் (விருப்பம்)",
qualification: "உயர்ந்த கல்வித் தகுதி",
course: "படிப்பு / பட்டம்",
passedYear: "தேர்ச்சி பெற்ற ஆண்டு",
workExperience: "பணி அனுபவம் (இருந்தால்)",
fresher: "புதியவர்",
preferredJobType: "விரும்பும் வேலை வகை",
fullTime: "முழுநேரம்",
partTime: "பகுதிநேரம்",
internship: "பயிற்சிப் பணி",
workFromHome: "வீட்டிலிருந்து வேலை",
preferredIndustry: "விரும்பும் துறை",
additionalDetails: "கூடுதல் விவரங்கள் (விருப்பம்)",
additionalPlaceholder: "உங்களைப் பற்றியும் உங்கள் திறமைகள், ஆர்வங்கள் பற்றியும் தெரிவிக்கவும்...",
selectOption: "தேர்வு செய்யவும்",
selectWard: "வார்டை தேர்வு செய்யவும்",
submitApplication: "விண்ணப்பத்தை சமர்ப்பிக்கவும்",
viewDetails: "விவரங்களைப் பார்க்க",
invalidMobile: "சரியான 10 இலக்க கைபேசி எண்ணை உள்ளிடவும்.",
invalidAge: "18 முதல் 100 வயதிற்குள் உள்ள வயதை உள்ளிடவும்.",
applicationSuccess: "படிவம் சரிபார்க்கப்பட்டது. Backend இணைப்பு இன்னும் செய்யப்படவில்லை.",


  },
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    return localStorage.getItem("tvk-language") || "en";
  });

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem("tvk-language", lang);
  };

  const t = (key) => translations[language][key] || key;

  return (
    <LanguageContext.Provider
      value={{ language, changeLanguage, t }}
    >
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);

  if (!context) {
    throw new Error("useLanguage must be used inside LanguageProvider");
  }

  return context;
};
