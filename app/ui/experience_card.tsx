import {MainExperience} from '@/app/types/experience'
import styles from './experience_card.module.css'
import { IconBox } from './iconBox';

type Props = {
  experience: MainExperience;
  isActive: boolean;
}

export default function ExperienceCard({ experience, isActive }: Props) {
  return (
    <div className={`${styles.experience_card__container} ${isActive ? styles.active : ''}`}>
      <IconBox icon={experience.cover} />
      <h3 className={`${styles.title}`}>{experience.title}</h3>
      <span className={styles.subtitle}>{experience.subtitle}</span>
      <div className={styles.skills}>
        {
          experience.skills.map((skill, index) => (
            <div className={styles.skillContainer} key={index}>
              {skill}
            </div>
          ))
        }
      </div>
    </div>
  );
}