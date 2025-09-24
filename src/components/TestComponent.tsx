"use client";

import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle, AlertCircle } from "lucide-react";

export default function TestComponent() {
  return (
    <Card className="bg-green-50 border-green-200">
      <CardHeader>
        <CardTitle className="flex items-center gap-2 text-green-800">
          <CheckCircle className="w-5 h-5" />
          Test Component Working
        </CardTitle>
      </CardHeader>
      <CardContent>
        <p className="text-green-700">
          If you can see this, the components are working correctly!
        </p>
      </CardContent>
    </Card>
  );
}