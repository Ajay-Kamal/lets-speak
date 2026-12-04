// URL: /courses/[language]
import LanguagePageClient from "./LanguageClient";

const languageNames: Record<string, string> = {
  english: "English",
  hindi: "Hindi",
};

const languageDescriptions: Record<string, string> = {
  english:
    "Master the English language with structured levels, expert faculty, and flexible learning modes — Offline, Online, and One-to-One.",
  hindi:
    "Master the Hindi language with structured levels, expert faculty, and flexible learning modes — Offline, Online, and One-to-One.",
};

export async function generateMetadata(props: {
  params: Promise<{ language: string }>;
}) {
  const { language } = await props.params;
  const langLabel = languageNames[language] ?? language;

  return {
    title: `${langLabel} Course`,
    description:
      languageDescriptions[language] ??
      `Learn ${langLabel} from Foundation to Mastery with a structured curriculum and expert mentors at Let's Speak with Surendra.`,
  };
}

export default function Page({ params }: { params: { language: string } }) {
  return <LanguagePageClient />;
}
