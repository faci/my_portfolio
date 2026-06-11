import Image from "next/image";
import styles from "./hero.module.css";

export default function Hero() {
  return (
    <section id="hero" className={styles.hero}>
      <div className={styles.content}>
        <div className={styles.badge}>
          <span className={styles.badgeDot} />
          Available for Senior / Staff Product Engineering roles
        </div>
        <h1 className={styles.title}>
          Full Stack
          Product Engineer
        </h1>

        <p> I design and build scalable systems across frontend, backend and distributed architectures. </p>
        <p> I focus on systems where product, infrastructure and user experience intersect. </p>
      </div>
      <div className={styles.image}>
        <Image
          src="/images/portraits/portrait.jpeg"
          alt="Portrait de Lisa Faci"
          style={{
            width: '100%',
            maxWidth: '300px',
            height: 'auto',
          }}
          width={384}
          height={384}
          priority
        />
      </div>
    </section>
  );
}