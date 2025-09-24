"use client";

import React, { createContext, useContext, useState, ReactNode } from "react";

type Language = "en" | "hi";

interface LanguageContextType {
  language: Language;
  setLanguage: (lang: Language) => void;
  t: (key: string) => string;
}

const translations = {
  en: {
    // Landing Page
    "landing.title": "PM Internship Recommender",
    "landing.subtitle": "Personalized internship suggestions for youth across India",
    "landing.getStarted": "Get Started",
    "landing.features.personalized": "Personalized Matches",
    "landing.features.personalizedDesc": "Get internship recommendations tailored to your education, skills, and interests",
    "landing.features.location": "Location Based",
    "landing.features.locationDesc": "Find opportunities in your preferred cities and states across India",
    "landing.features.assistant": "AI Assistant",
    "landing.features.assistantDesc": "Get help from our AI assistant to guide you through the application process",
    "landing.popularSectors": "Popular Sectors",
    
    // Form
    "form.title": "Candidate Information Form",
    "form.subtitle": "Please fill in your details to get personalized internship recommendations",
    "form.education": "Education Level",
    "form.educationPlaceholder": "Select your education level",
    "form.skills": "Skills (Select multiple)",
    "form.sectorInterests": "Sector Interests (Select multiple)",
    "form.location": "Location Preference",
    "form.locationPlaceholder": "Select your preferred location",
    "form.back": "Back",
    "form.findInternships": "Find My Internships",
    "form.fillAllFields": "Please fill in all required fields",
    
    // Recommendations
    "recommendations.title": "Your Internship Recommendations",
    "recommendations.subtitle": "Based on your profile, here are the best internship opportunities for you",
    "recommendations.backToHome": "Back to Home",
    "recommendations.noResults": "No internships found matching your criteria. Try adjusting your preferences.",
    "recommendations.modifyPreferences": "Modify Preferences",
    "recommendations.applyNow": "Apply Now",
    "recommendations.requiredSkills": "Required Skills:",
    
    // Education Levels
    "education.12th": "12th pass",
    "education.diploma": "Diploma",
    "education.undergraduate": "Undergraduate",
    "education.postgraduate": "Postgraduate",
    
    // Skills
    "skills.communication": "Communication",
    "skills.coding": "Coding",
    "skills.dataAnalysis": "Data Analysis",
    "skills.marketing": "Marketing",
    "skills.projectManagement": "Project Management",
    "skills.problemSolving": "Problem Solving",
    "skills.teamwork": "Teamwork",
    "skills.leadership": "Leadership",
    "skills.research": "Research",
    "skills.writing": "Writing",
    
    // Sectors
    "sectors.it": "IT",
    "sectors.education": "Education",
    "sectors.agriculture": "Agriculture",
    "sectors.healthcare": "Healthcare",
    "sectors.government": "Government",
    "sectors.socialWork": "Social Work",
    "sectors.finance": "Finance",
    "sectors.marketing": "Marketing",
    "sectors.media": "Media",
    "sectors.creative": "Creative",
    "sectors.law": "Law",
    "sectors.infrastructure": "Infrastructure",
    "sectors.consulting": "Consulting",
    "sectors.environment": "Environment",
    "sectors.hospitality": "Hospitality",
    "sectors.hr": "HR",
    "sectors.ngo": "NGO",
  },
  hi: {
    // Landing Page
    "landing.title": "पीएम इंटर्नशिप रिकमेंडर",
    "landing.subtitle": "भारत भर के युवाओं के लिए व्यक्तिगत इंटर्नशिप सुझाव",
    "landing.getStarted": "शुरू करें",
    "landing.features.personalized": "व्यक्तिगत मैच",
    "landing.features.personalizedDesc": "आपकी शिक्षा, कौशल और रुचियों के अनुसार इंटर्नशिप सुझाव प्राप्त करें",
    "landing.features.location": "स्थान आधारित",
    "landing.features.locationDesc": "भारत भर में अपने पसंदीदा शहरों और राज्यों में अवसर खोजें",
    "landing.features.assistant": "एआई सहायक",
    "landing.features.assistantDesc": "आवेदन प्रक्रिया में आपका मार्गदर्शन करने के लिए हमारे एआई सहायक से मदद लें",
    "landing.popularSectors": "लोकप्रिय क्षेत्र",
    
    // Form
    "form.title": "उम्मीदवार जानकारी फॉर्म",
    "form.subtitle": "कृपया व्यक्तिगत इंटर्नशिप सुझाव प्राप्त करने के लिए अपना विवरण भरें",
    "form.education": "शैक्षिक स्तर",
    "form.educationPlaceholder": "अपना शैक्षिक स्तर चुनें",
    "form.skills": "कौशल (एकाधिक चुनें)",
    "form.sectorInterests": "क्षेत्र रुचियां (एकाधिक चुनें)",
    "form.location": "स्थान पसंद",
    "form.locationPlaceholder": "अपना पसंदीदा स्थान चुनें",
    "form.back": "वापस",
    "form.findInternships": "मेरे इंटर्नशिप खोजें",
    "form.fillAllFields": "कृपया सभी आवश्यक फ़ील्ड भरें",
    
    // Recommendations
    "recommendations.title": "आपके इंटर्नशिप सुझाव",
    "recommendations.subtitle": "आपकी प्रोफ़ाइल के आधार पर, यहां आपके लिए सर्वोत्तम इंटर्नशिप अवसर हैं",
    "recommendations.backToHome": "होम पर वापस जाएं",
    "recommendations.noResults": "आपके मानदंडों से मेल खाने वाली कोई इंटर्नशिप नहीं मिली। अपनी प्राथमिकताएं समायोजित करने का प्रयास करें।",
    "recommendations.modifyPreferences": "प्राथमिकताएं संशोधित करें",
    "recommendations.applyNow": "अभी आवेदन करें",
    "recommendations.requiredSkills": "आवश्यक कौशल:",
    
    // Education Levels
    "education.12th": "12वीं पास",
    "education.diploma": "डिप्लोमा",
    "education.undergraduate": "स्नातक",
    "education.postgraduate": "स्नातकोत्तर",
    
    // Skills
    "skills.communication": "संचार",
    "skills.coding": "कोडिंग",
    "skills.dataAnalysis": "डेटा विश्लेषण",
    "skills.marketing": "मार्केटिंग",
    "skills.projectManagement": "परियोजना प्रबंधन",
    "skills.problemSolving": "समस्या समाधान",
    "skills.teamwork": "टीम वर्क",
    "skills.leadership": "नेतृत्व",
    "skills.research": "शोध",
    "skills.writing": "लेखन",
    
    // Sectors
    "sectors.it": "आईटी",
    "sectors.education": "शिक्षा",
    "sectors.agriculture": "कृषि",
    "sectors.healthcare": "स्वास्थ्य सेवा",
    "sectors.government": "सरकार",
    "sectors.socialWork": "सामाजिक कार्य",
    "sectors.finance": "वित्त",
    "sectors.marketing": "मार्केटिंग",
    "sectors.media": "मीडिया",
    "sectors.creative": "रचनात्मक",
    "sectors.law": "कानून",
    "sectors.infrastructure": "बुनियादी ढांचा",
    "sectors.consulting": "परामर्श",
    "sectors.environment": "पर्यावरण",
    "sectors.hospitality": "आतिथ्य",
    "sectors.hr": "एचआर",
    "sectors.ngo": "एनजीओ",
  },
};

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [language, setLanguage] = useState<Language>("en");

  const t = (key: string): string => {
    return translations[language][key as keyof typeof translations["en"]] || key;
  };

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (context === undefined) {
    throw new Error("useLanguage must be used within a LanguageProvider");
  }
  return context;
}