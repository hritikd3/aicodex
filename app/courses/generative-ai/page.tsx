import CoursePage, { courseMetadata } from "@/components/CoursePage";

export const metadata = courseMetadata("generative-ai");

export default function Page() {
  return <CoursePage slug="generative-ai" />;
}
