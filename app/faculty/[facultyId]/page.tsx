// URL: /faculty/[facultyId]
import FacultyClient from "./FacultyClient";

export async function generateMetadata({
  params,
}: {
  params: { facultyId: string };
}) {
  const { facultyId } = params;

  return {
    title: `${facultyId} | Faculty`,
    description: `Meet ${facultyId}, a language mentor at Let's Speak with Surendra, and discover how expert guidance can support your learning journey.`,
  };
}

export default function FacultyPage() {
  return <FacultyClient />;
}
