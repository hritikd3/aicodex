import CoursePage, { courseMetadata } from "@/components/CoursePage";

export const metadata = courseMetadata("python-ai-basics");

export default function Page() {
  return <CoursePage slug="python-ai-basics" />;
}
