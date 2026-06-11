'use client';

import { FaGithub, FaLinkedin } from 'react-icons/fa';
import styles from './header.module.css'
import { useRouter } from 'next/navigation'

export default function Header() {
  const router = useRouter();

  return (
    <div className={styles.header__container}>
      <div
        className={styles.title_container}
        onClick={() => router.push('/')}
      >
        <span>Lisa Faci</span>
      </div>
      
      <div className={styles.header__icons}>
        <a href="https://github.com/faci" target="_blank" rel="noopener noreferrer">
          <FaGithub size={30} />
        </a>

        <a href="https://www.linkedin.com/in/lisa-faci/" target="_blank" rel="noopener noreferrer">
          <FaLinkedin size={30} />
        </a>
      </div>
    </div>
  )
}