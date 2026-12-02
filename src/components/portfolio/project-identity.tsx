import React from "react";
import Image from "next/image";
import type { PortfolioProject } from "@/lib/portfolio-projects";
import styles from "./projects.module.css";

export default function ProjectIdentity({ project }: { project: PortfolioProject }) {
  return (
    <div aria-hidden="true" data-project-identity={project.id} className={styles.identity} style={{ backgroundColor: project.color }}>
      <span className={styles.cover}>{project.cover}</span>
      <div className={styles.logo}>
        {project.id === "itsenjoyable" && <Image src="/portfolio-draft/7f239.png" alt="" width={144} height={144} unoptimized />}
        {project.id === "spool-mix" && <>
          <Image src="/portfolio-draft/e5294.png" alt="" width={100} height={100} unoptimized />
          <Image src="/portfolio-draft/2dd31.svg" alt="" width={172} height={31.0348} unoptimized />
        </>}
        {project.id === "geo-agro" && <span className={styles.agro}>Agro AI</span>}
        {project.id === "flyve" && <Image src="/portfolio-draft/320e4.svg" alt="" width={210.672} height={91.872} unoptimized />}
      </div>
    </div>
  );
}
