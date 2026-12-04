// URL: /courses/[language]/mode/[mode]/levels/[level]
import CourseStagePageClient from "./CourseStagePageClient";

export async function generateMetadata({
  params,
}: {
  params: { language: string; mode: string; level: string };
}) {
  const { language, mode, level } = params;

  return {
    title: `${language} ${level} (${mode})`,
    description: `Explore the ${level} ${language} course in ${mode} mode, with a structured roadmap and expert guidance from Let's Speak with Surendra.`,
  };
}

export default function CourseStagePage() {
  return <CourseStagePageClient />;
}
