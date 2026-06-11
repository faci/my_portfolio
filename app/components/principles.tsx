import { IconBox } from '../ui/iconBox';
import styles from './principles.module.css';
import { Code2, Server, Sparkles } from "lucide-react";

const PRINCIPLES = [
    { icon: Code2, desc: 'I prefer reversible systems over perfect systems.' },
    { icon: Server, desc: 'I design for failure before success.' },
    { icon: Sparkles, desc: 'I optimize for developer velocity, not initial complexity.' },
    { icon: Sparkles, desc: 'I reduce coupling before optimizing performances.' },
];

export default function Principles() {
  return (
    <section id="principles" className={styles.container}>
      <h2>Engineering principles</h2>
      <ul className={styles.skills_list}>
        {
          PRINCIPLES.map((principle, index) => {
            return (
              <li key={index} className={styles.element}>
                <IconBox icon={principle.icon} />
                <span>{principle.desc}</span>
              </li>
            )
          })
        }
      </ul>
    </section>
  )
}