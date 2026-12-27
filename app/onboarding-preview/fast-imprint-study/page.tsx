import { notFound } from "next/navigation";
import { FastImprintStudy } from "./study";

export default function Page() {
  if (process.env.NODE_ENV !== "development") notFound();
  return <FastImprintStudy />;
}
