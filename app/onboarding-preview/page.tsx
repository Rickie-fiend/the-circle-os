import { notFound } from "next/navigation";
import { DevelopmentTestBoundary } from "../os/auth/development-test-boundary";
import { OnboardingPreview } from "./onboarding-preview";
import "../os/os-app.css";
import "../os/content-glass.css";
import "./onboarding-preview.css";

export default function OnboardingPreviewPage() {
  if (process.env.NODE_ENV !== "development" || process.env.NEXT_PUBLIC_CIRCLE_AUTH_MODE !== "test") {
    notFound();
  }

  return (
    <div className="onboarding-preview-shell">
      <DevelopmentTestBoundary>
        <OnboardingPreview />
      </DevelopmentTestBoundary>
    </div>
  );
}
