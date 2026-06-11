"use client"

import ExperienceCard from '@/app/ui/experience_card'
import {mainExperiences} from '@/app/data/main_experiences'
import styles from './experiences.module.css'

import { useRouter } from 'next/navigation'
import FeatureCase from './feature_case'
import { useState } from 'react'
import { MainExperience } from '../types/experience'

export default function Experiences() {
  const router = useRouter();
  const [selectedExperience, setSelectedExperience] = useState(mainExperiences[0]);

  const redirectToDirection = (exp: MainExperience) => {
    setSelectedExperience(exp);
  }

  return (
    <section id="experiences" className={styles.container}>
      <h2 className={styles.title}>Selected work</h2>
      <div className={styles.content}>
        <ul className={styles.experience_list}>
          {
            mainExperiences.map(experience => {
              return (
                <li key={experience.title} onClick={() => redirectToDirection(experience)}>
                  <ExperienceCard experience={experience} isActive={selectedExperience.id === experience.id} />
                </li>
              )
            })
          }
        </ul>

        <FeatureCase experience={selectedExperience} />
      </div>
    </section>
  );
}