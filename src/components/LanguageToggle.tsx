"use client";

import { Button } from "@/components/ui/button";
import { Globe } from "lucide-react";
import { useLanguage } from "@/contexts/LanguageContext";

export default function LanguageToggle() {
  const { language, setLanguage } = useLanguage();

  return (
    <Button
      variant="outline"
      size="sm"
      onClick={() => setLanguage(language === "en" ? "hi" : "en")}
      className="border-white/20 text-white hover:bg-white/10"
    >
      <Globe className="w-4 h-4 mr-2" />
      {language === "en" ? "हिंदी" : "English"}
    </Button>
  );
}