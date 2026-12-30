"use client";

import { motion } from "motion/react";
import ProjectCardBody from "./project-card-body";
import ProjectTechStack from "./project-tech-stack";
import ProjectCardActions from "./project-card-actions";
import { ProjectItem } from "@/types/projects";

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
}

export default function ProjectCard({ project, index }: ProjectCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay: index * 0.08 }}
      className="h-full"
    >
      <article className="group flex h-full flex-col rounded-xl border border-border bg-card/70 p-5 transition-colors duration-300 hover:border-accent sm:p-6">
        <div className="mb-6 flex-1">
          <ProjectCardBody
            title={project.title}
            description={project.description}
          />
        </div>

        <div className="mt-auto flex flex-col gap-4">
          <ProjectTechStack techStack={project.techStack} />
          <ProjectCardActions
            title={project.title}
            githubUrl={project.githubUrl}
            deployedUrl={project.deployedUrl}
          />
        </div>
      </article>
    </motion.div>
  );
}