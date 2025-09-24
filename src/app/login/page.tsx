"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Eye, EyeOff, User, Lock, ArrowRight, Loader2, FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import LanguageToggle from "@/components/LanguageToggle";
import { useLanguage } from "@/contexts/LanguageContext";

export default function LoginPage() {
  const [showPassword, setShowPassword] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [formData, setFormData] = useState({
    email: "",
    password: "",
  });
  const router = useRouter();
  const { t, language } = useLanguage();

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoading(true);
    
    // Simulate authentication
    setTimeout(() => {
      setIsLoading(false);
      // Redirect to home page after successful login
      router.push("/");
    }, 1500);
  };

  const loginTranslations = {
    en: {
      title: "Welcome Back",
      subtitle: "Sign in to your account to continue",
      email: "Email Address",
      emailPlaceholder: "Enter your email",
      password: "Password",
      passwordPlaceholder: "Enter your password",
      signIn: "Sign In",
      noAccount: "Don't have an account?",
      signUp: "Sign Up",
      forgotPassword: "Forgot Password?",
    },
    hi: {
      title: "वापस स्वागत है",
      subtitle: "जारी रखने के लिए अपने खाते में साइन इन करें",
      email: "ईमेल पता",
      emailPlaceholder: "अपना ईमेल दर्ज करें",
      password: "पासवर्ड",
      passwordPlaceholder: "अपना पासवर्ड दर्ज करें",
      signIn: "साइन इन करें",
      noAccount: "खाता नहीं है?",
      signUp: "साइन अप करें",
      forgotPassword: "पासवर्ड भूल गए?",
    },
  };

  const currentTranslations = loginTranslations[language as keyof typeof loginTranslations] || loginTranslations.en;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-950 via-purple-950 to-slate-950 flex items-center justify-center p-4">
      {/* Language Toggle */}
      <div className="fixed top-4 right-4 z-40 flex gap-2">
        <Button 
          variant="outline" 
          size="sm"
          onClick={() => window.location.href = '/academic-record'}
          className="bg-purple-900/30 border-purple-700/50 text-purple-200 hover:bg-purple-800/40 hover:text-purple-100 backdrop-blur-sm"
        >
          <FileText className="w-4 h-4 mr-2" />
          {language === "hi" ? "शैक्षणिक रिकॉर्ड" : "Academic Record"}
        </Button>
        <LanguageToggle />
      </div>

      <div className="w-full max-w-md">
        <Card className="bg-purple-900/20 backdrop-blur-sm border-purple-700/50 text-white shadow-2xl">
          <CardHeader className="text-center space-y-2">
            <div className="flex justify-center mb-4">
              <div className="w-16 h-16 bg-gradient-to-br from-purple-600 to-violet-600 rounded-full flex items-center justify-center">
                <User className="w-8 h-8 text-white" />
              </div>
            </div>
            <CardTitle className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-violet-400 bg-clip-text text-transparent">
              {currentTranslations.title}
            </CardTitle>
            <CardDescription className="text-purple-200">
              {currentTranslations.subtitle}
            </CardDescription>
          </CardHeader>
          <CardContent>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email" className="text-purple-200">
                  {currentTranslations.email}
                </Label>
                <div className="relative">
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder={currentTranslations.emailPlaceholder}
                    required
                    className="bg-purple-900/30 border-purple-700/50 text-white placeholder-purple-300 focus:border-purple-500 focus:ring-purple-500/20 backdrop-blur-sm"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <Label htmlFor="password" className="text-purple-200">
                  {currentTranslations.password}
                </Label>
                <div className="relative">
                  <Input
                    id="password"
                    name="password"
                    type={showPassword ? "text" : "password"}
                    value={formData.password}
                    onChange={handleInputChange}
                    placeholder={currentTranslations.passwordPlaceholder}
                    required
                    className="bg-purple-900/30 border-purple-700/50 text-white placeholder-purple-300 focus:border-purple-500 focus:ring-purple-500/20 pr-12 backdrop-blur-sm"
                  />
                  <Button
                    type="button"
                    variant="ghost"
                    size="icon"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-1 top-1/2 transform -translate-y-1/2 text-purple-300 hover:text-white hover:bg-purple-800/40"
                  >
                    {showPassword ? (
                      <EyeOff className="w-4 h-4" />
                    ) : (
                      <Eye className="w-4 h-4" />
                    )}
                  </Button>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <Button
                  type="button"
                  variant="link"
                  className="text-purple-300 hover:text-purple-200 p-0 h-auto text-sm"
                >
                  {currentTranslations.forgotPassword}
                </Button>
              </div>

              <Button
                type="submit"
                className="w-full bg-gradient-to-r from-purple-600 to-violet-600 hover:from-purple-700 hover:to-violet-700 text-white font-semibold py-3 rounded-lg shadow-lg transform hover:scale-105 transition-all duration-200 backdrop-blur-sm"
                disabled={isLoading}
              >
                {isLoading ? (
                  <>
                    <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                    {language === "hi" ? "साइन इन हो रहा है..." : "Signing in..."}
                  </>
                ) : (
                  <>
                    {currentTranslations.signIn}
                    <ArrowRight className="ml-2 w-4 h-4" />
                  </>
                )}
              </Button>
            </form>

            <div className="mt-6 text-center">
              <p className="text-purple-200 text-sm">
                {currentTranslations.noAccount}{" "}
                <Button
                  variant="link"
                  className="text-purple-300 hover:text-purple-200 p-0 h-auto text-sm font-semibold"
                >
                  {currentTranslations.signUp}
                </Button>
              </p>
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}