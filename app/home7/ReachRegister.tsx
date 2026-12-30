import Image from "next/image";
import Container from "../components/Container";
import reachMap from "./reach-map.png";
import styles from "./reach-register.module.css";

const clients = [
  { name: "World Caregivers", image: "wcg" },
  { name: "Tefron", image: "tefron" },
  { name: "Vetradent", image: "vetradent" },
  { name: "KPI Mining Solutions", image: "kpi" },
  { name: "Big Bang", image: "big-bang" },
  { name: "Promotex", image: "promotex" },
  { name: "Watec", image: "watec" },
];

export default function ReachRegister() {
  return (
    <section className={`section-gap ${styles.section}`} aria-labelledby="home7-trust">
      <Container>
        <div className={styles.register}>
          <div className={styles.delivery}>
            <h2 id="home7-trust">Trusted across industries.</h2>
            <ul className={styles.metrics}>
              <li className={styles.featured}>
                <strong className={styles.number}>200<span>+</span></strong>
                <span className={styles.label}>Digital Solutions<br />Delivered</span>
              </li>
              <li className={styles.secondary}>
                <strong className={styles.number}>80<span>+</span></strong>
                <span className={styles.label}>Client Partnerships</span>
              </li>
              <li className={styles.secondary}>
                <strong className={styles.number}>18<span>+</span></strong>
                <span className={styles.label}>Years of Engineering Experience</span>
              </li>
            </ul>
          </div>
          <div className={styles.reach}>
            <strong className={styles.number}>10+</strong>
            <p>Countries Served</p>
            <Image className={styles.map} src={reachMap} alt="" sizes="(max-width: 760px) 90vw, 480px" />
          </div>
        </div>
        <div className={styles.clientStrip}>
          <input
            className={styles.pause}
            id="home7-pause-logos"
            type="checkbox"
            aria-label="Pause client logo animation"
          />
          <label className={styles.pauseControl} htmlFor="home7-pause-logos">
            <span aria-hidden="true">Ⅱ</span>
            <span aria-hidden="true">▶</span>
          </label>
          <div className={styles.logoViewport}>
            <div className={styles.logoTrack}>
              {[false, true].map((duplicate) => (
                <ul
                  className={styles.clients}
                  key={duplicate ? "repeat" : "original"}
                  aria-label={duplicate ? undefined : "Selected clients"}
                  aria-hidden={duplicate || undefined}
                >
                  {clients.map(({ name, image }) => (
                    <li key={image}>
                      <Image
                        src={`/logos/${image}.webp`}
                        alt={duplicate ? "" : name}
                        fill
                        sizes="(max-width: 760px) 100px, 148px"
                      />
                    </li>
                  ))}
                </ul>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
