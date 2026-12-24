import { getTechnology } from '../../lib/technologies';
import type { Project } from '../../types/portfolio';
import { StatusTag } from '../terminal/StatusTag';
import { ButtonLink } from '../ui/ButtonLink';
import { Card } from '../ui/Card';
import { TechIcon } from '../ui/TechIcon';

interface ProjectCardProps {
  project: Project;
}

/** Projeto exibido como "repositório": problema resolvido, stack e links. */
export function ProjectCard({ project }: ProjectCardProps) {
  const { repository, deploy } = project.links;

  return (
    <Card className="flex h-full flex-col gap-4 text-left">
      <h3 className="font-semibold text-term-bright">{project.title}</h3>

      <p className="text-sm leading-relaxed text-pretty text-term-muted">{project.description}</p>

      <ul aria-label="Tecnologias usadas" className="flex flex-wrap gap-2">
        {project.technologyIds.map((id) => (
          <li
            key={id}
            className="inline-flex items-center gap-1.5 rounded-full border border-term-border px-2.5 py-1 text-xs text-term-text"
          >
            <TechIcon id={id} className="size-3.5" />
            {getTechnology(id).name}
          </li>
        ))}
      </ul>

      {(deploy || repository || project.isCurrentSite) && (
        // `mt-auto` alinha os botões no rodapé mesmo com descrições de tamanhos diferentes.
        <div className="mt-auto flex flex-wrap gap-3 pt-2">
          {/* O projeto é esta página: em vez de um link para ela mesma, um aviso de status. */}
          {project.isCurrentSite ? (
            <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-term-border-strong px-4 py-2 text-sm text-term-text">
              <StatusTag status="active" /> você está aqui
            </span>
          ) : deploy && (
            <ButtonLink href={deploy} emphasis="primary" external>
              ver online ↗
            </ButtonLink>
          )}
          {repository && (
            <ButtonLink href={repository} emphasis="secondary" external>
              código ↗
            </ButtonLink>
          )}
        </div>
      )}

      {project.notice && (
        <p className="mt-auto pt-2 text-xs leading-relaxed text-pretty text-term-muted">
          <StatusTag status="info" /> {project.notice}
        </p>
      )}
    </Card>
  );
}
