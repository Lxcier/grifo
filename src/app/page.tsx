import { Footer, Gallery, Hero, Price, Story, Tech } from "@/components/Sections";
import styles from "@/components/sections.module.css";

export default function Home() {
  return (
    <main>
      <Hero />
      <div className={styles.stripe} aria-hidden="true" />
      <Story />
      <Tech />
      <Gallery />
      <Price />
      <Footer />
    </main>
  );
}
