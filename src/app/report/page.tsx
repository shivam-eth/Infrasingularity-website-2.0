import { redirect } from "next/navigation";

// /report → always redirect to the latest report year
export default function ReportIndex() {
  redirect("/report/2025");
}
