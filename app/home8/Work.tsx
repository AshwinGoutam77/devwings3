"use client";

import Image from "next/image";
import { useState } from "react";
import { Plus } from "lucide-react";
import Container from "../components/Container";
import { ActionButton } from "../components/ui/Button";
import { Words } from "./Motion";
import { PROJECTS } from "./content";
import s from "./home8.module.css";

/** Three tall doors. The chosen one opens wide and shows the project; the others stay as narrow columns. */
export default function Work() {
  const [open, setOpen] = useState(0);
  return (
    <section className={s.work} id="work">
      <Container>
        <div className={s.title}>
          <h2><Words>Real Work. Real Business Challenges.</Words></h2>
          <p className={s.sub}>See how we have helped businesses build digital products and improve the platforms they already had.</p>
        </div>
        <div className={s.doors} data-open={open}>
          {PROJECTS.map((project, i) => (
            <article key={project.title} data-open={i === open || undefined}>
              <button type="button" className={s.handle} aria-expanded={i === open} aria-controls={`project-${i}`} onClick={() => setOpen(i)}>
                <Image src={project.logoImage} alt="" width={project.logoWidth} height={40} />
                <span>{project.category}</span>
                <Plus aria-hidden="true" strokeWidth={2} />
                <span className="sr-only">: {project.title}</span>
              </button>
              <div className={s.room} id={`project-${i}`}>
                <div className={s.about}>
                  <h3>{project.title}</h3>
                  <p>{project.description}</p>
                  {project.linkSlug && <ActionButton slug={project.linkSlug}>Read Case Study</ActionButton>}
                </div>
                <Image className={s.shot} src={project.mainImage} alt="" width={project.width} height={project.height} sizes="(max-width: 1023px) 88vw, 480px" />
              </div>
            </article>
          ))}
        </div>
        <div className={s.more}>
          <ActionButton variant="secondary" slug="/portfolio">See All Projects</ActionButton>
        </div>
      </Container>
    </section>
  );
}
