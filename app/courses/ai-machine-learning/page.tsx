import CoursePage, { courseMetadata } from "@/components/CoursePage";

export const metadata = courseMetadata("ai-machine-learning");

export default function Page() {
  return <CoursePage slug="ai-machine-learning" />;
}
