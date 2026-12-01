import { notFound } from "next/navigation";
import { FeelingStudy } from "./feeling-study";
import "../../os/os-app.css";
import "../onboarding-preview.css";

export default function FeelingStudyPage() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <FeelingStudy />;
}
