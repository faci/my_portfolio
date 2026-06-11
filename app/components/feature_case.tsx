import styles from './feature_case.module.css'
import { Check } from 'lucide-react'
import ArchitectureDiagram from './architecture_diagram'
import { MainExperience } from '../types/experience';

type Props = {
  experience: MainExperience;
};

export default function FeatureCase({ experience }: Props) {
  return (
    <div className={styles.feature_case}>
      <div
        className={`${styles.feature_case__contanter} ${
          experience.id == 1 ? styles.with_schema : styles.no_schema
        }`}
      >
        <div className={styles.content}>
          <h3 className={styles.main_title}>{experience.title}</h3>

          <span className={styles.titles}>The challenge</span>
          <span>{experience.challenge}</span>

          <span className={styles.titles}>My role</span>
          <span>{experience.role}</span>

          <div className={styles.role_highlights}>
            {
              experience.roles.map(role => (
                <div key={role} className={styles.highlight_item}>
                  <div className={styles.highlight_icon}>
                    <Check size={14} />
                  </div>

                  <span>{role}</span>
                </div>
              ))
            }
          </div>
        </div>

        {experience.id == 1 &&
          <div className={styles.schema}>
            <ArchitectureDiagram />
          </div>
        }
      </div>

      <div className={styles.impact_container}>
        <span className={styles.impact_title}>Impact</span>
        <div className={styles.impact_content}>
          {
            experience.impacts.map((impact, index) => (
              <div className={styles.impact_element} key={index}>
                <span className={styles.impact_value}>{impact.value}</span>
                <span className={styles.impact_label}>{impact.label}</span>
              </div>
            ))
          }
        </div>
      </div>
  </div>
  )
}