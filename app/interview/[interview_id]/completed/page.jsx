"use client";
import { Button } from "@/components/ui/button";
import { CheckCircle, Home, FileText } from "lucide-react";
import { useRouter } from "next/navigation";
import React from "react";

function InterviewComplete() {
  const router = useRouter();

  return (
    <div className="min-h-screen flex items-center justify-center bg-linear-to-br from-blue-50 to-white px-4">
      <div className="max-w-xl w-full bg-white rounded-2xl shadow-lg p-8 text-center border">
        
        <div className="flex justify-center mb-4">
          <CheckCircle className="h-16 w-16 text-green-500" />
        </div>

        <h1 className="text-2xl font-bold text-gray-800">
          Interview Completed Successfully 🎉
        </h1>

        <p className="text-gray-600 mt-3 leading-relaxed">
          Thank you for completing the interview.  
          Our AI is currently analyzing your responses and preparing
          detailed feedback based on your performance.
        </p>

        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-lg p-4 text-sm text-blue-800">
          ⏳ You will receive your interview feedback shortly.  
          Please keep an eye on your email.
        </div>

        <div className="flex flex-col sm:flex-row gap-4 mt-8">
          <Button
            className="flex items-center gap-2 w-full"
            onClick={() => router.push("/dashboard")}
          >
            <Home className="h-4 w-4" />
            Go to Dashboard
          </Button>

          <Button
            variant="outline"
            className="flex items-center gap-2 w-full"
            onClick={() => router.push("/dashboard")}
          >
            <FileText className="h-4 w-4" />
            View Interview History
          </Button>
        </div>

        <p className="text-xs text-gray-400 mt-6">
          Powered by AI • Designed for fair and objective hiring
        </p>
      </div>
    </div>
  );
}

export default InterviewComplete;
