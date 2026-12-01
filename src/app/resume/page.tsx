import type { Metadata } from "next";
import { ResumePage } from "@/components/resume/ResumePage";

export const metadata: Metadata = {
  title: "Resume",
  alternates: { canonical: "/resume" },
  description:
    "Anshaj Ahuja’s resume: product and UI/UX designer, most recently Chief Product Officer at Gamersberg (promoted from UI Engineer), with the one-page PDF to view or download.",
};

export default function Resume() {
  return <ResumePage />;
}
