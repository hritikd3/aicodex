import CoursePage, { courseMetadata } from "@/components/CoursePage";

export const metadata = courseMetadata("data-science");

export default function Page() {
  return <CoursePage slug="data-science" />;
}
