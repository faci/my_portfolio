import Image from "next/image";
import styles from './skills.module.css';

const SKILLS = [
    { icon: '/images/logos/skills/vuedotjs.svg', label: 'Vue.js' },
    { icon: '/images/logos/skills/nextdotjs.svg', label: 'Node.js' },
    { icon: '/images/logos/skills/typescript.svg', label: 'Typescript' },
    { icon: '/images/logos/skills/flutter.svg', label: 'Flutter' },
    { icon: '/images/logos/skills/postgresql.svg', label: 'PostgreSQL' },
    { icon: '/images/logos/skills/aws/lambda.svg', label: 'Lambda' },
    { icon: '/images/logos/skills/aws/dynamo.svg', label: 'DynamoDB' },
    { icon: '/images/logos/skills/aws/sqs.svg', label: 'SQS' },
];

export default function Skills() {
  return (
    <section id="skills" className={styles.container}>
      <h2>Tech Stack</h2>
      <ul className={styles.skills_list}>
        {
          SKILLS.map(skill => {
            return (
              <li key={skill.label} className={styles.element}>
                <Image
                  src={skill.icon}
                  alt="language icon"
                  width={30}
                  height={30}
                />
                <span className={styles.label}>{skill.label}</span>
              </li>
            )
          })
        }
      </ul>
    </section>
  )
}