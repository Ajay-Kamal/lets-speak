// URL: /about
import styles from "./about.module.css";
import OurTeam from "@/components/OurTeam/OurTeam";
import MissionVision from "@/components/MissionVision/MissionVision";
import HeadCarousel from "@/components/HeadCarousel/HeadCarousel";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Discover Let's Speak with Surendra and our mission to make English and Hindi learning structured, accessible, and effective. Meet the expert mentors guiding learners toward fluency.",
};

const about = () => {
  return (
    <div className={styles.aboutPage}>
      <HeadCarousel />
      <MissionVision />
      <OurTeam />
    </div>
  );
};

export default about;
