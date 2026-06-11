import { FaMailBulk, FaGithub, FaLinkedinIn } from 'react-icons/fa';
import styles from './contact.module.css';

export default function Contact() {
  return (
    <section id="contact" className={styles.container}>
      <div className={styles.title}>
        <h3>Let&apos;s build something.</h3>
        <span>I&apos;m open to remote opportunities and exciting project.</span>
      </div>

      <div className={styles.links}>
        <div className={styles.social_links}>
          <FaMailBulk size={30} />
          <div className={styles.social_links_desc}>
            <span>Email</span>
            <a href="https://www.instagram.com/lisa_innosphere/" target="_blank" rel="noopener noreferrer">
              <span>lisa.sarah.f@gmail.com</span>
            </a>
          </div>
        </div>

        <div className={styles.social_links}>
          <FaGithub size={30} />
          <div className={styles.social_links_desc}>
            <span>Github</span>
            <a href="https://github.com/faci" target="_blank" rel="noopener noreferrer">
              <span>github.com/faci</span>
            </a>
          </div>
        </div>

        <div className={styles.social_links}>
          <FaLinkedinIn size={30} />
          <div className={styles.social_links_desc}>
            <span>Linkedin</span>
            <a href="https://www.linkedin.com/in/lisa-faci/" target="_blank" rel="noopener noreferrer">
              <span>linkedin.com/in/lisa-faci</span>
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}