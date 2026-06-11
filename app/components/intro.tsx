import styles from "@/app/components/intro.module.css";
import { Code2, Server, Sparkles } from "lucide-react";
import { IconBox } from "../ui/iconBox";

const WHAT_I_DO = [
  {
    title: 'Product Engineering',
    desc: 'I turn complex product requirements into shipped features that solve real user problems.',
    icon: Code2,
  },
  {
    title: 'System design',
    desc: 'I design scalable, resilient and event-driven systems that can evolve with the product and the team.',
    icon: Server,
  },
  {
    title: 'Frontend Engineering',
    desc: 'I build performent and accessible web applications with strong attention to detail and user experience.',
    icon: Sparkles,
  },
];

export default function Intro() {
  return (
    <section id="introduction" className={styles.container}>
      <h2 className={styles.title}>What I do</h2>
      <div className={styles.content}>
        {
          WHAT_I_DO.map((element, index) => (
            <div className={styles.elementContainer} key={index}>
              <IconBox icon={element.icon} />
              <div className={styles.elementContent}>
                <span className={styles.elementTitle}>{element.title}</span>
                <span className={styles.elementDesc}>{element.desc}</span>
              </div>
            </div>
          ))
        }
      </div>
    </section>
  );
}