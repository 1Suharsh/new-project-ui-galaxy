"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { ChevronRight, GraduationCap, MapPin, Users, Briefcase, Clock, DollarSign, LogIn, FileText, Rocket, Star, Satellite, Zap } from "lucide-react";
import { mockInternships, Internship } from "@/data/internships";
import SpaceChatbot from "@/components/SpaceChatbot";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";
import SpaceBackground from "@/components/SpaceBackground";
import SpaceCard from "@/components/SpaceCard";
import SpaceText from "@/components/SpaceText";
import Meteors from "@/components/Meteors";

type FormStep = "landing" | "form" | "recommendations";

interface FormData {
  education: string;
  skills: string[];
  sectorInterests: string[];
  location: string;
}

export default function Home() {
  const [currentStep, setCurrentStep] = useState<FormStep>("landing");
  const [formData, setFormData] = useState<FormData>({
    education: "",
    skills: [],
    sectorInterests: [],
    location: "",
  });
  const [isChatbotOpen, setIsChatbotOpen] = useState(false);
  const { t, language } = useLanguage();

  const handleGetStarted = () => {
    setCurrentStep("form");
  };

  const getRecommendations = (formData: FormData): Internship[] => {
    return mockInternships
      .filter(internship => {
        // Check education level match
        const educationMatch = internship.educationLevel.includes(formData.education);
        
        // Check skills match (at least one skill should match)
        const skillsMatch = formData.skills.some(skill => 
          internship.requiredSkills.includes(skill)
        );
        
        // Check sector interests match (sector should be in user's interests)
        const sectorMatch = formData.sectorInterests.includes(internship.sector);
        
        // Check location match
        const locationMatch = internship.location === formData.location;
        
        // Score based on matches
        let score = 0;
        if (educationMatch) score += 2;
        if (skillsMatch) score += 2;
        if (sectorMatch) score += 2;
        if (locationMatch) score += 1;
        
        // Return internships with at least some matches
        return score >= 3;
      })
      .sort((a, b) => {
        // Calculate scores for sorting
        const getScore = (internship: Internship) => {
          let score = 0;
          if (internship.educationLevel.includes(formData.education)) score += 2;
          if (formData.skills.some(skill => internship.requiredSkills.includes(skill))) score += 2;
          if (formData.sectorInterests.includes(internship.sector)) score += 2;
          if (internship.location === formData.location) score += 1;
          return score;
        };
        
        return getScore(b) - getScore(a);
      })
      .slice(0, 5); // Return top 5 recommendations
  };

  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Space Background */}
      <SpaceBackground />
      <Meteors />
      
      {/* Content Overlay */}
      <div className="relative z-10 min-h-screen">
        {/* Header */}
        <div className="fixed top-4 right-4 z-40 flex gap-2">
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => window.location.href = '/academic-record'}
            className="bg-slate-900/80 backdrop-blur-sm border-slate-600 text-slate-200 hover:bg-slate-800 hover:text-slate-100"
          >
            <FileText className="w-4 h-4 mr-2" />
            {language === "hi" ? "शैक्षणिक रिकॉर्ड" : "Academic Record"}
          </Button>
          <Button 
            variant="outline" 
            size="sm"
            onClick={() => window.location.href = '/login'}
            className="bg-slate-900/80 backdrop-blur-sm border-slate-600 text-slate-200 hover:bg-slate-800 hover:text-slate-100"
          >
            <LogIn className="w-4 h-4 mr-2" />
            {language === "hi" ? "लॉग इन" : "Login"}
          </Button>
          <LanguageToggle />
        </div>
      
      {/* Landing Page */}
      {currentStep === "landing" && (
        <div className="flex flex-col items-center justify-center min-h-screen p-4 sm:p-6 md:p-8 text-center">
          <div className="max-w-4xl mx-auto space-y-6 sm:space-y-8">
            {/* Hero Section */}
            <div className="space-y-4 sm:space-y-6">
              <SpaceCard delay={0.2}>
                <div className="inline-flex items-center gap-2 px-3 py-1.5 sm:px-4 sm:py-2 bg-slate-900/80 backdrop-blur-sm rounded-full border border-slate-600">
                  <Rocket className="w-4 h-4 sm:w-5 sm:h-5 text-blue-400" />
                  <span className="text-blue-300 font-medium text-sm sm:text-base">{t("landing.title")}</span>
                </div>
              </SpaceCard>
              
              <SpaceText delay={0.4} className="block">
                <h1 className="text-3xl sm:text-4xl md:text-5xl lg:text-7xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent leading-tight">
                  {t("landing.title")}
                </h1>
              </SpaceText>
              
              <SpaceText delay={0.6} className="block">
                <p className="text-lg sm:text-xl md:text-2xl text-slate-200 max-w-2xl mx-auto leading-relaxed px-2">
                  {t("landing.subtitle")}
                </p>
              </SpaceText>
              
              <SpaceCard delay={0.8}>
                <Button 
                  onClick={handleGetStarted}
                  size="lg"
                  className="bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white font-semibold px-6 py-3 sm:px-8 sm:py-4 text-base sm:text-lg rounded-full shadow-lg w-full sm:w-auto transform hover:scale-105 transition-all duration-200"
                >
                  {t("landing.getStarted")}
                  <ChevronRight className="ml-2 w-4 h-4 sm:w-5 sm:h-5" />
                </Button>
              </SpaceCard>
            </div>

            {/* Features Section */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 sm:gap-6 mt-8 sm:mt-16">
              <SpaceCard delay={1}>
                <Card className="bg-slate-900/80 backdrop-blur-sm border-slate-600 text-slate-100 hover:border-blue-500/50 transition-all duration-300 shadow-xl h-full">
                  <CardHeader className="pb-3">
                    <Briefcase className="w-6 h-6 sm:w-8 sm:h-8 text-blue-400 mb-2 mx-auto" />
                    <CardTitle className="text-blue-300 text-base sm:text-lg text-center">{t("landing.features.personalized")}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="text-slate-300 text-sm text-center">
                      {t("landing.features.personalizedDesc")}
                    </CardDescription>
                  </CardContent>
                </Card>
              </SpaceCard>

              <SpaceCard delay={1.2}>
                <Card className="bg-slate-900/80 backdrop-blur-sm border-slate-600 text-slate-100 hover:border-purple-500/50 transition-all duration-300 shadow-xl h-full">
                  <CardHeader className="pb-3">
                    <MapPin className="w-6 h-6 sm:w-8 sm:h-8 text-purple-400 mb-2 mx-auto" />
                    <CardTitle className="text-purple-300 text-base sm:text-lg text-center">{t("landing.features.location")}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="text-slate-300 text-sm text-center">
                      {t("landing.features.locationDesc")}
                    </CardDescription>
                  </CardContent>
                </Card>
              </SpaceCard>

              <SpaceCard delay={1.4}>
                <Card className="bg-slate-900/80 backdrop-blur-sm border-slate-600 text-slate-100 hover:border-indigo-500/50 transition-all duration-300 shadow-xl h-full">
                  <CardHeader className="pb-3">
                    <Users className="w-6 h-6 sm:w-8 sm:h-8 text-indigo-400 mb-2 mx-auto" />
                    <CardTitle className="text-indigo-300 text-base sm:text-lg text-center">{t("landing.features.assistant")}</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="text-slate-300 text-sm text-center">
                      {t("landing.features.assistantDesc")}
                    </CardDescription>
                  </CardContent>
                </Card>
              </SpaceCard>

              <SpaceCard delay={1.6}>
                <Card className="bg-slate-900/80 backdrop-blur-sm border-slate-600 text-slate-100 hover:border-green-500/50 transition-all duration-300 shadow-xl h-full">
                  <CardHeader className="pb-3">
                    <Zap className="w-6 h-6 sm:w-8 sm:h-8 text-green-400 mb-2 mx-auto" />
                    <CardTitle className="text-green-300 text-base sm:text-lg text-center">Fast Processing</CardTitle>
                  </CardHeader>
                  <CardContent className="pt-0">
                    <CardDescription className="text-slate-300 text-sm text-center">
                      Get instant internship recommendations powered by advanced AI algorithms for quick and accurate matches.
                    </CardDescription>
                  </CardContent>
                </Card>
              </SpaceCard>
            </div>

            {/* Popular Sectors */}
            <SpaceCard delay={1.6}>
              <div className="mt-8 sm:mt-16">
                <SpaceText delay={1.8} className="block">
                  <h3 className="text-xl sm:text-2xl font-semibold mb-4 sm:mb-6 text-center text-slate-200">{t("landing.popularSectors")}</h3>
                </SpaceText>
                <div className="flex flex-wrap gap-2 sm:gap-3 justify-center">
                  {["IT", "Education", "Healthcare", "Finance", "Government", "Agriculture", "Marketing", "Social Work"].map((sector, index) => (
                    <motion.div
                      key={sector}
                      initial={{ opacity: 0, scale: 0.8 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 2 + index * 0.1, duration: 0.5 }}
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <Badge variant="secondary" className="bg-slate-800/80 border-slate-600 text-slate-200 hover:bg-slate-700/80 cursor-pointer text-xs sm:text-sm px-2 py-1 sm:px-3 transition-all duration-200">
                        <Star className="w-3 h-3 mr-1" />
                        {sector}
                      </Badge>
                    </motion.div>
                  ))}
                </div>
              </div>
            </SpaceCard>
          </div>
        </div>
      )}

      {/* Form */}
      {currentStep === "form" && (
        <div className="flex items-center justify-center min-h-screen p-4 sm:p-6">
          <SpaceCard delay={0.2}>
            <Card className="w-full max-w-2xl bg-slate-900/90 backdrop-blur-sm border-slate-600 text-slate-100 hover:border-blue-500/50 transition-all duration-300 shadow-2xl">
              <CardHeader className="pb-4">
                <SpaceText delay={0.4} className="block">
                  <CardTitle className="text-xl sm:text-2xl text-center text-blue-300">{t("form.title")}</CardTitle>
                </SpaceText>
                <CardDescription className="text-slate-300 text-center text-sm sm:text-base">
                  {t("form.subtitle")}
                </CardDescription>
              </CardHeader>
              <CardContent className="space-y-4 sm:space-y-6">
                {/* Education */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-200">{t("form.education")}</label>
                  <select 
                    value={formData.education}
                    onChange={(e) => setFormData({...formData, education: e.target.value})}
                    className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
                  >
                    <option value="" className="bg-slate-900">{t("form.educationPlaceholder")}</option>
                    <option value="12th pass" className="bg-slate-900">{t("education.12th")}</option>
                    <option value="Diploma" className="bg-slate-900">{t("education.diploma")}</option>
                    <option value="Undergraduate" className="bg-slate-900">{t("education.undergraduate")}</option>
                    <option value="Postgraduate" className="bg-slate-900">{t("education.postgraduate")}</option>
                  </select>
                </div>

                {/* Skills */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-200">{t("form.skills")}</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      { key: "communication", label: t("skills.communication") },
                      { key: "coding", label: t("skills.coding") },
                      { key: "dataAnalysis", label: t("skills.dataAnalysis") },
                      { key: "marketing", label: t("skills.marketing") },
                      { key: "projectManagement", label: t("skills.projectManagement") },
                      { key: "problemSolving", label: t("skills.problemSolving") },
                      { key: "teamwork", label: t("skills.teamwork") },
                      { key: "leadership", label: t("skills.leadership") },
                      { key: "research", label: t("skills.research") },
                      { key: "writing", label: t("skills.writing") }
                    ].map(({ key, label }) => (
                      <label key={key} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.skills.includes(label)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormData({...formData, skills: [...formData.skills, label]});
                            } else {
                              setFormData({...formData, skills: formData.skills.filter(s => s !== label)});
                            }
                          }}
                          className="rounded border-slate-600 bg-slate-800/50 text-blue-500 focus:ring-blue-500"
                        />
                        <span className="text-sm text-slate-200">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Sector Interests */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-200">{t("form.sectorInterests")}</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                    {[
                      { key: "it", label: t("sectors.it") },
                      { key: "education", label: t("sectors.education") },
                      { key: "agriculture", label: t("sectors.agriculture") },
                      { key: "healthcare", label: t("sectors.healthcare") },
                      { key: "government", label: t("sectors.government") },
                      { key: "socialWork", label: t("sectors.socialWork") },
                      { key: "finance", label: t("sectors.finance") },
                      { key: "marketing", label: t("sectors.marketing") },
                      { key: "media", label: t("sectors.media") },
                      { key: "creative", label: t("sectors.creative") },
                      { key: "law", label: t("sectors.law") },
                      { key: "infrastructure", label: t("sectors.infrastructure") },
                      { key: "consulting", label: t("sectors.consulting") },
                      { key: "environment", label: t("sectors.environment") },
                      { key: "hospitality", label: t("sectors.hospitality") }
                    ].map(({ key, label }) => (
                      <label key={key} className="flex items-center space-x-2 cursor-pointer">
                        <input
                          type="checkbox"
                          checked={formData.sectorInterests.includes(label)}
                          onChange={(e) => {
                            if (e.target.checked) {
                              setFormData({...formData, sectorInterests: [...formData.sectorInterests, label]});
                            } else {
                              setFormData({...formData, sectorInterests: formData.sectorInterests.filter(s => s !== label)});
                            }
                          }}
                          className="rounded border-slate-600 bg-slate-800/50 text-purple-500 focus:ring-purple-500"
                        />
                        <span className="text-sm text-slate-200">{label}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Location Preference */}
                <div className="space-y-2">
                  <label className="text-sm font-medium text-slate-200">{t("form.location")}</label>
                  <select 
                    value={formData.location}
                    onChange={(e) => setFormData({...formData, location: e.target.value})}
                    className="w-full px-3 py-2 bg-slate-800/50 border border-slate-600 rounded-lg text-slate-100 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent text-sm"
                  >
                    <option value="" className="bg-slate-900">{t("form.locationPlaceholder")}</option>
                    <option value="Bengaluru" className="bg-slate-900">Bengaluru</option>
                    <option value="Delhi" className="bg-slate-900">Delhi</option>
                    <option value="Mumbai" className="bg-slate-900">Mumbai</option>
                    <option value="Hyderabad" className="bg-slate-900">Hyderabad</option>
                    <option value="Pune" className="bg-slate-900">Pune</option>
                    <option value="Chennai" className="bg-slate-900">Chennai</option>
                    <option value="Kolkata" className="bg-slate-900">Kolkata</option>
                    <option value="Ahmedabad" className="bg-slate-900">Ahmedabad</option>
                    <option value="Jaipur" className="bg-slate-900">Jaipur</option>
                    <option value="Lucknow" className="bg-slate-900">Lucknow</option>
                    <option value="Patna" className="bg-slate-900">Patna</option>
                    <option value="Ranchi" className="bg-slate-900">Ranchi</option>
                    <option value="Bhopal" className="bg-slate-900">Bhopal</option>
                    <option value="Chandigarh" className="bg-slate-900">Chandigarh</option>
                    <option value="Surat" className="bg-slate-900">Surat</option>
                    <option value="Gurugram" className="bg-slate-900">Gurugram</option>
                    <option value="Bhubaneswar" className="bg-slate-900">Bhubaneswar</option>
                    <option value="Goa" className="bg-slate-900">Goa</option>
                    <option value="Noida" className="bg-slate-900">Noida</option>
                    <option value="Indore" className="bg-slate-900">Indore</option>
                  </select>
                </div>

                {/* Action Buttons */}
                <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 pt-4">
                  <Button 
                    onClick={() => setCurrentStep("landing")}
                    variant="outline"
                    className="flex-1 border-slate-600 text-slate-200 hover:bg-slate-800"
                  >
                    {t("form.back")}
                  </Button>
                  <Button 
                    onClick={() => {
                      if (formData.education && formData.skills.length > 0 && formData.sectorInterests.length > 0 && formData.location) {
                        setCurrentStep("recommendations");
                      } else {
                        alert(t("form.fillAllFields"));
                      }
                    }}
                    className="flex-1 bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white"
                  >
                    {t("form.findInternships")}
                  </Button>
                </div>
              </CardContent>
            </Card>
          </SpaceCard>
        </div>
      )}

      {/* Recommendations */}
      {currentStep === "recommendations" && (
        <div className="min-h-screen p-4 sm:p-6">
          <div className="max-w-6xl mx-auto">
            <div className="text-center mb-6 sm:mb-8">
              <SpaceText delay={0.2} className="block">
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-400 to-indigo-400 bg-clip-text text-transparent mb-3 sm:mb-4 leading-tight">
                  {t("recommendations.title")}
                </h1>
              </SpaceText>
              <SpaceText delay={0.4} className="block">
                <p className="text-lg sm:text-xl text-slate-200 px-2">
                  {t("recommendations.subtitle")}
                </p>
              </SpaceText>
              <Button 
                onClick={() => setCurrentStep("landing")}
                variant="outline"
                className="mt-4 border-slate-600 text-slate-200 hover:bg-slate-800"
              >
                {t("recommendations.backToHome")}
              </Button>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
              {getRecommendations(formData).map((internship, index) => (
                <SpaceCard key={internship.id} delay={0.2 + index * 0.1}>
                  <Card className="bg-slate-900/80 backdrop-blur-sm border-slate-600 text-slate-100 hover:border-blue-500/50 transition-all duration-300 shadow-xl h-full">
                    <CardHeader className="pb-3">
                      <div className="flex justify-between items-start mb-2">
                        <CardTitle className="text-lg sm:text-xl text-blue-300 leading-tight">{internship.title}</CardTitle>
                        <Badge variant="secondary" className="bg-slate-800/80 border-slate-600 text-slate-200 text-xs">
                          <Satellite className="w-3 h-3 mr-1" />
                          {internship.sector}
                        </Badge>
                      </div>
                      <div className="flex items-center gap-2 text-sm text-slate-300">
                        <MapPin className="w-3 h-3 sm:w-4 sm:h-4 text-purple-400" />
                        <span className="text-xs sm:text-sm">{internship.location}</span>
                      </div>
                    </CardHeader>
                    <CardContent className="space-y-3 sm:space-y-4">
                      <p className="text-slate-300 text-xs sm:text-sm leading-relaxed">
                        {internship.description}
                      </p>
                      
                      <div className="space-y-1 sm:space-y-2">
                        <div className="flex items-center gap-2 text-xs sm:text-sm">
                          <Clock className="w-3 h-3 sm:w-4 sm:h-4 text-indigo-400" />
                          <span className="text-slate-200">{internship.duration}</span>
                        </div>
                        <div className="flex items-center gap-2 text-xs sm:text-sm">
                          <DollarSign className="w-3 h-3 sm:w-4 sm:h-4 text-green-400" />
                          <span className="text-slate-200">{internship.stipend}</span>
                        </div>
                      </div>

                      <div className="space-y-1 sm:space-y-2">
                        <p className="text-xs sm:text-sm font-medium text-slate-200">{t("recommendations.requiredSkills")}</p>
                        <div className="flex flex-wrap gap-1">
                          {internship.requiredSkills.map((skill) => (
                            <Badge key={skill} variant="outline" className="text-xs border-slate-600 text-slate-300">
                              <Star className="w-2 h-2 mr-1" />
                              {skill}
                            </Badge>
                          ))}
                        </div>
                      </div>

                      <Button className="w-full bg-gradient-to-r from-blue-600 via-purple-600 to-indigo-600 hover:from-blue-700 hover:via-purple-700 hover:to-indigo-700 text-white text-sm sm:text-base">
                        {t("recommendations.applyNow")}
                      </Button>
                    </CardContent>
                  </Card>
                </SpaceCard>
              ))}
            </div>

            {getRecommendations(formData).length === 0 && (
              <SpaceCard delay={0.2}>
                <div className="text-center py-8 sm:py-12">
                  <Card className="max-w-md mx-auto bg-slate-900/80 backdrop-blur-sm border-slate-600 text-slate-100">
                    <CardContent className="pt-6">
                      <p className="text-slate-300 mb-4 text-sm sm:text-base">
                        {t("recommendations.noResults")}
                      </p>
                      <Button 
                        onClick={() => setCurrentStep("form")}
                        variant="outline"
                        className="border-slate-600 text-slate-200 hover:bg-slate-800"
                      >
                        {t("recommendations.modifyPreferences")}
                      </Button>
                    </CardContent>
                  </Card>
                </div>
              </SpaceCard>
            )}
          </div>
        </div>
      )}
      
      {/* Chatbot */}
      <SpaceChatbot isOpen={isChatbotOpen} onToggle={() => setIsChatbotOpen(!isChatbotOpen)} />
      </div>
    </div>
  );
}