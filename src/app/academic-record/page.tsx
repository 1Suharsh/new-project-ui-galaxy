"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { Badge } from "@/components/ui/badge";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { 
  GraduationCap, 
  Award, 
  BookOpen, 
  Calendar, 
  Plus, 
  Trash2, 
  Save, 
  ArrowLeft,
  TrendingUp,
  Star,
  FileText,
  CheckCircle
} from "lucide-react";
import { useRouter } from "next/navigation";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";

interface EducationEntry {
  id: string;
  institution: string;
  degree: string;
  field: string;
  startYear: string;
  endYear: string;
  grade: string;
  gpa: string;
}

interface Achievement {
  id: string;
  title: string;
  description: string;
  date: string;
  type: string;
}

interface Skill {
  id: string;
  name: string;
  level: string;
  category: string;
}

export default function AcademicRecordPage() {
  const router = useRouter();
  const { t, language } = useLanguage();
  
  const [educationEntries, setEducationEntries] = useState<EducationEntry[]>([
    {
      id: "1",
      institution: "",
      degree: "",
      field: "",
      startYear: "",
      endYear: "",
      grade: "",
      gpa: ""
    }
  ]);

  const [achievements, setAchievements] = useState<Achievement[]>([
    {
      id: "1",
      title: "",
      description: "",
      date: "",
      type: ""
    }
  ]);

  const [skills, setSkills] = useState<Skill[]>([
    {
      id: "1",
      name: "",
      level: "",
      category: ""
    }
  ]);

  const [overallGPA, setOverallGPA] = useState("");
  const [academicSummary, setAcademicSummary] = useState("");
  const [isSaving, setIsSaving] = useState(false);

  const addEducationEntry = () => {
    setEducationEntries([...educationEntries, {
      id: Date.now().toString(),
      institution: "",
      degree: "",
      field: "",
      startYear: "",
      endYear: "",
      grade: "",
      gpa: ""
    }]);
  };

  const removeEducationEntry = (id: string) => {
    setEducationEntries(educationEntries.filter(entry => entry.id !== id));
  };

  const updateEducationEntry = (id: string, field: keyof EducationEntry, value: string) => {
    setEducationEntries(educationEntries.map(entry => 
      entry.id === id ? { ...entry, [field]: value } : entry
    ));
  };

  const addAchievement = () => {
    setAchievements([...achievements, {
      id: Date.now().toString(),
      title: "",
      description: "",
      date: "",
      type: ""
    }]);
  };

  const removeAchievement = (id: string) => {
    setAchievements(achievements.filter(achievement => achievement.id !== id));
  };

  const updateAchievement = (id: string, field: keyof Achievement, value: string) => {
    setAchievements(achievements.map(achievement => 
      achievement.id === id ? { ...achievement, [field]: value } : achievement
    ));
  };

  const addSkill = () => {
    setSkills([...skills, {
      id: Date.now().toString(),
      name: "",
      level: "",
      category: ""
    }]);
  };

  const removeSkill = (id: string) => {
    setSkills(skills.filter(skill => skill.id !== id));
  };

  const updateSkill = (id: string, field: keyof Skill, value: string) => {
    setSkills(skills.map(skill => 
      skill.id === id ? { ...skill, [field]: value } : skill
    ));
  };

  const handleSave = async () => {
    setIsSaving(true);
    
    // Simulate saving academic record
    setTimeout(() => {
      setIsSaving(false);
      // Show success message or redirect
      alert(language === "hi" ? "शैक्षणिक रिकॉर्ड सफलतापूर्वक सहेजा गया!" : "Academic record saved successfully!");
      router.push("/");
    }, 1500);
  };

  const academicRecordTranslations = {
    en: {
      title: "Academic Record",
      subtitle: "Enter your educational background, achievements, and skills",
      education: "Education History",
      institution: "Institution",
      degree: "Degree",
      field: "Field of Study",
      startYear: "Start Year",
      endYear: "End Year",
      grade: "Grade/Class",
      gpa: "GPA",
      achievements: "Achievements",
      achievementTitle: "Achievement Title",
      description: "Description",
      date: "Date",
      type: "Type",
      skills: "Academic Skills",
      skillName: "Skill Name",
      level: "Proficiency Level",
      category: "Category",
      overallGPA: "Overall GPA",
      academicSummary: "Academic Summary",
      addEducation: "Add Education",
      addAchievement: "Add Achievement",
      addSkill: "Add Skill",
      save: "Save Academic Record",
      back: "Back to Home",
      achievementTypes: ["Academic Award", "Competition", "Research", "Project", "Publication", "Other"],
      skillLevels: ["Beginner", "Intermediate", "Advanced", "Expert"],
      skillCategories: ["Technical", "Analytical", "Communication", "Leadership", "Research", "Other"],
      degrees: ["High School", "Diploma", "Bachelor's", "Master's", "PhD", "Other"]
    },
    hi: {
      title: "शैक्षणिक रिकॉर्ड",
      subtitle: "अपनी शैक्षणिक पृष्ठभूमि, उपलब्धियां और कौशल दर्ज करें",
      education: "शैक्षणिक इतिहास",
      institution: "संस्थान",
      degree: "डिग्री",
      field: "अध्ययन क्षेत्र",
      startYear: "प्रारंभ वर्ष",
      endYear: "समाप्ति वर्ष",
      grade: "ग्रेड/कक्षा",
      gpa: "जीपीए",
      achievements: "उपलब्धियां",
      achievementTitle: "उपलब्धि शीर्षक",
      description: "विवरण",
      date: "तिथि",
      type: "प्रकार",
      skills: "शैक्षणिक कौशल",
      skillName: "कौशल का नाम",
      level: "दक्षता स्तर",
      category: "श्रेणी",
      overallGPA: "समग्र जीपीए",
      academicSummary: "शैक्षणिक सारांश",
      addEducation: "शिक्षा जोड़ें",
      addAchievement: "उपलब्धि जोड़ें",
      addSkill: "कौशल जोड़ें",
      save: "शैक्षणिक रिकॉर्ड सहेजें",
      back: "होम पर वापस जाएं",
      achievementTypes: ["शैक्षणिक पुरस्कार", "प्रतियोगिता", "अनुसंधान", "परियोजना", "प्रकाशन", "अन्य"],
      skillLevels: ["प्रारंभिक", "मध्यवर्ती", "उन्नत", "विशेषज्ञ"],
      skillCategories: ["तकनीकी", "विश्लेषणात्मक", "संचार", "नेतृत्व", "अनुसंधान", "अन्य"],
      degrees: ["हाई स्कूल", "डिप्लोमा", "स्नातक", "स्नातकोत्तर", "पीएचडी", "अन्य"]
    }
  };

  const currentTranslations = academicRecordTranslations[language as keyof typeof academicRecordTranslations] || academicRecordTranslations.en;

  return (
    <div className="min-h-screen bg-gradient-to-br from-white via-sky-50 to-white text-gray-900">
      {/* Header */}
      <div className="fixed top-4 right-4 z-40 flex gap-2">
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => router.push("/")}
          className="bg-white border-sky-200 text-sky-800 hover:bg-sky-50 hover:text-sky-900 backdrop-blur-sm shadow-sm"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          {currentTranslations.back}
        </Button>
        <LanguageToggle />
      </div>

      <div className="container mx-auto px-4 py-8 max-w-4xl">
        {/* Header Section */}
        <div className="text-center mb-8">
          <div className="flex justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-br from-sky-600 to-sky-700 rounded-full flex items-center justify-center">
              <GraduationCap className="w-8 h-8 text-white" />
            </div>
          </div>
          <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-sky-800 via-sky-600 to-sky-800 bg-clip-text text-transparent mb-4">
            {currentTranslations.title}
          </h1>
          <p className="text-gray-700 text-lg">
            {currentTranslations.subtitle}
          </p>
        </div>

        <div className="space-y-8">
          {/* Overall Academic Summary */}
          <Card className="bg-white border-sky-200 text-gray-900 shadow-sm">
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <FileText className="w-5 h-5 text-sky-600" />
                {currentTranslations.academicSummary}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-4">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="overallGPA" className="text-gray-700">
                    {currentTranslations.overallGPA}
                  </Label>
                  <Input
                    id="overallGPA"
                    value={overallGPA}
                    onChange={(e) => setOverallGPA(e.target.value)}
                    placeholder="3.8"
                    className="bg-white border-sky-200 text-gray-900 placeholder-sky-400 shadow-sm"
                  />
                </div>
              </div>
              <div>
                <Label htmlFor="academicSummary" className="text-gray-700">
                  {currentTranslations.description}
                </Label>
                <Textarea
                  id="academicSummary"
                  value={academicSummary}
                  onChange={(e) => setAcademicSummary(e.target.value)}
                  placeholder="Brief summary of your academic journey..."
                  rows={3}
                  className="bg-white border-sky-200 text-gray-900 placeholder-sky-400 resize-none shadow-sm"
                />
              </div>
            </CardContent>
          </Card>

          {/* Education History */}
          <Card className="bg-white border-sky-200 text-gray-900 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <BookOpen className="w-5 h-5 text-sky-600" />
                  {currentTranslations.education}
                </CardTitle>
                <Button
                  onClick={addEducationEntry}
                  variant="outline"
                  size="sm"
                  className="bg-white border-sky-200 text-sky-800 hover:bg-sky-50 shadow-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {currentTranslations.addEducation}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-6">
              {educationEntries.map((entry) => (
                <div key={entry.id} className="border border-sky-200 rounded-lg p-4 bg-sky-50">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-semibold text-gray-800">
                      {language === "hi" ? "शिक्षा प्रविष्टि" : "Education Entry"} {educationEntries.indexOf(entry) + 1}
                    </h4>
                    {educationEntries.length > 1 && (
                      <Button
                        onClick={() => removeEducationEntry(entry.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-gray-700 text-sm">{currentTranslations.institution}</Label>
                      <Input
                        value={entry.institution}
                        onChange={(e) => updateEducationEntry(entry.id, 'institution', e.target.value)}
                        placeholder="University of Delhi"
                        className="bg-white border-sky-200 text-gray-900 placeholder-sky-400 shadow-sm"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700 text-sm">{currentTranslations.degree}</Label>
                      <Select onValueChange={(value) => updateEducationEntry(entry.id, 'degree', value)}>
                        <SelectTrigger className="bg-white border-sky-200 text-gray-900">
                          <SelectValue placeholder={currentTranslations.degree} />
                        </SelectTrigger>
                        <SelectContent>
                          {currentTranslations.degrees.map((degree) => (
                            <SelectItem key={degree} value={degree}>{degree}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-gray-700 text-sm">{currentTranslations.field}</Label>
                      <Input
                        value={entry.field}
                        onChange={(e) => updateEducationEntry(entry.id, 'field', e.target.value)}
                        placeholder="Computer Science"
                        className="bg-white border-sky-200 text-gray-900 placeholder-sky-400 shadow-sm"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700 text-sm">{currentTranslations.grade}</Label>
                      <Input
                        value={entry.grade}
                        onChange={(e) => updateEducationEntry(entry.id, 'grade', e.target.value)}
                        placeholder="First Class"
                        className="bg-white border-sky-200 text-gray-900 placeholder-sky-400 shadow-sm"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700 text-sm">{currentTranslations.startYear}</Label>
                      <Input
                        value={entry.startYear}
                        onChange={(e) => updateEducationEntry(entry.id, 'startYear', e.target.value)}
                        placeholder="2020"
                        className="bg-white border-sky-200 text-gray-900 placeholder-sky-400 shadow-sm"
                      />
                    </div>
                    <div>
                      <Label className="text-gray-700 text-sm">{currentTranslations.endYear}</Label>
                      <Input
                        value={entry.endYear}
                        onChange={(e) => updateEducationEntry(entry.id, 'endYear', e.target.value)}
                        placeholder="2024"
                        className="bg-white border-sky-200 text-gray-900 placeholder-sky-400 shadow-sm"
                      />
                    </div>
                    <div className="md:col-span-2">
                      <Label className="text-gray-700 text-sm">{currentTranslations.gpa}</Label>
                      <Input
                        value={entry.gpa}
                        onChange={(e) => updateEducationEntry(entry.id, 'gpa', e.target.value)}
                        placeholder="3.8/4.0"
                        className="bg-white border-sky-200 text-gray-900 placeholder-sky-400 shadow-sm"
                      />
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Achievements */}
          <Card className="bg-white border-sky-200 text-gray-900 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <Award className="w-5 h-5 text-purple-400" />
                  {currentTranslations.achievements}
                </CardTitle>
                <Button
                  onClick={addAchievement}
                  variant="outline"
                  size="sm"
                  className="bg-purple-900/30 border-purple-700/50 text-white hover:bg-purple-800/40 backdrop-blur-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {currentTranslations.addAchievement}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {achievements.map((achievement) => (
                <div key={achievement.id} className="border border-purple-700/50 rounded-lg p-4 bg-purple-900/10">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-semibold text-purple-200">
                      {language === "hi" ? "उपलब्धि" : "Achievement"} {achievements.indexOf(achievement) + 1}
                    </h4>
                    {achievements.length > 1 && (
                      <Button
                        onClick={() => removeAchievement(achievement.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    <div>
                      <Label className="text-purple-200 text-sm">{currentTranslations.achievementTitle}</Label>
                      <Input
                        value={achievement.title}
                        onChange={(e) => updateAchievement(achievement.id, 'title', e.target.value)}
                        placeholder="Best Student Award"
                        className="bg-white border-sky-200 text-gray-900 placeholder-sky-400 shadow-sm"
                      />
                    </div>
                    <div>
                      <Label className="text-purple-200 text-sm">{currentTranslations.type}</Label>
                      <Select onValueChange={(value) => updateAchievement(achievement.id, 'type', value)}>
                        <SelectTrigger className="bg-purple-900/30 border-purple-700/50 text-white">
                          <SelectValue placeholder={currentTranslations.type} />
                        </SelectTrigger>
                        <SelectContent>
                          {currentTranslations.achievementTypes.map((type) => (
                            <SelectItem key={type} value={type}>{type}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-purple-200 text-sm">{currentTranslations.date}</Label>
                      <Input
                        value={achievement.date}
                        onChange={(e) => updateAchievement(achievement.id, 'date', e.target.value)}
                        placeholder="2023-05-15"
                        className="bg-white border-sky-200 text-gray-900 placeholder-sky-400 shadow-sm"
                      />
                    </div>
                  </div>
                  <div className="mt-4">
                    <Label className="text-purple-200 text-sm">{currentTranslations.description}</Label>
                    <Textarea
                      value={achievement.description}
                      onChange={(e) => updateAchievement(achievement.id, 'description', e.target.value)}
                      placeholder="Description of your achievement..."
                      rows={2}
                      className="bg-purple-900/30 border-purple-700/50 text-white placeholder-purple-300 resize-none backdrop-blur-sm"
                    />
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Academic Skills */}
          <Card className="bg-white border-sky-200 text-gray-900 shadow-sm">
            <CardHeader>
              <div className="flex items-center justify-between">
                <CardTitle className="flex items-center gap-2">
                  <TrendingUp className="w-5 h-5 text-purple-400" />
                  {currentTranslations.skills}
                </CardTitle>
                <Button
                  onClick={addSkill}
                  variant="outline"
                  size="sm"
                  className="bg-purple-900/30 border-purple-700/50 text-white hover:bg-purple-800/40 backdrop-blur-sm"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  {currentTranslations.addSkill}
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-4">
              {skills.map((skill) => (
                <div key={skill.id} className="border border-purple-700/50 rounded-lg p-4 bg-purple-900/10">
                  <div className="flex justify-between items-start mb-4">
                    <h4 className="font-semibold text-purple-200">
                      {language === "hi" ? "कौशल" : "Skill"} {skills.indexOf(skill) + 1}
                    </h4>
                    {skills.length > 1 && (
                      <Button
                        onClick={() => removeSkill(skill.id)}
                        variant="ghost"
                        size="sm"
                        className="text-red-400 hover:text-red-300 hover:bg-red-500/10"
                      >
                        <Trash2 className="w-4 h-4" />
                      </Button>
                    )}
                  </div>
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                    <div>
                      <Label className="text-purple-200 text-sm">{currentTranslations.skillName}</Label>
                      <Input
                        value={skill.name}
                        onChange={(e) => updateSkill(skill.id, 'name', e.target.value)}
                        placeholder="Python Programming"
                        className="bg-white border-sky-200 text-gray-900 placeholder-sky-400 shadow-sm"
                      />
                    </div>
                    <div>
                      <Label className="text-purple-200 text-sm">{currentTranslations.level}</Label>
                      <Select onValueChange={(value) => updateSkill(skill.id, 'level', value)}>
                        <SelectTrigger className="bg-purple-900/30 border-purple-700/50 text-white">
                          <SelectValue placeholder={currentTranslations.level} />
                        </SelectTrigger>
                        <SelectContent>
                          {currentTranslations.skillLevels.map((level) => (
                            <SelectItem key={level} value={level}>{level}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                    <div>
                      <Label className="text-purple-200 text-sm">{currentTranslations.category}</Label>
                      <Select onValueChange={(value) => updateSkill(skill.id, 'category', value)}>
                        <SelectTrigger className="bg-purple-900/30 border-purple-700/50 text-white">
                          <SelectValue placeholder={currentTranslations.category} />
                        </SelectTrigger>
                        <SelectContent>
                          {currentTranslations.skillCategories.map((category) => (
                            <SelectItem key={category} value={category}>{category}</SelectItem>
                          ))}
                        </SelectContent>
                      </Select>
                    </div>
                  </div>
                </div>
              ))}
            </CardContent>
          </Card>

          {/* Save Button */}
          <div className="flex justify-center pt-8">
            <Button
              onClick={handleSave}
              disabled={isSaving}
              className="bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white font-semibold px-8 py-3 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200 backdrop-blur-sm"
            >
              {isSaving ? (
                <>
                  <div className="w-4 h-4 mr-2 border-2 border-white border-t-transparent rounded-full animate-spin" />
                  {language === "hi" ? "सहेज रहा है..." : "Saving..."}
                </>
              ) : (
                <>
                  <Save className="w-4 h-4 mr-2" />
                  {currentTranslations.save}
                </>
              )}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}