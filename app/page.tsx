import styles from "./page.module.css";
import Hero from "./components/hero";
import Intro from "./components/intro";
import Skills from "./components/skills";
import Experiences from "./components/experiences";
import Contact from "./components/contact";
import Principles from "./components/principles";

export default function Home() {
  return (
    <div className={styles.page}>
      <main className={styles.main}>
        <Hero />
        <Intro />
        <Experiences />
        <Principles />
        <Skills />
        <Contact />
      </main>
    </div>
  );
}
