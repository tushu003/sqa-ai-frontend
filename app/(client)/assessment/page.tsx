import React from "react";
import AssessmentForm from "./_components/assessment-form";
import AuthGuard from "@/app/_components/auth-guard";

export default function Assessment() {
  return (
    <AuthGuard>
      <div>
        <AssessmentForm />
      </div>
    </AuthGuard>
  );
}
