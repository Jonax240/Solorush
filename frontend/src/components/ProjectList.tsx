import { useEffect, useState } from "react";
import { getProjects } from "../services/projectService";
import type { Project } from "../types/project";

export default function ProjectList() {
  const [projects, setProjects] = useState<Project[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function fetchProjects() {
      try {
        const data = await getProjects();
        setProjects(data);
      } catch (error) {
        setError("Impossible de charger les projets.");
        console.error(error);
      } finally {
        setLoading(false);
      }
    }

    fetchProjects();
  }, []);

  if (loading) return <p>Chargement des projets...</p>;
  if (error) return <p>{error}</p>;

  return (
    <section>
      <h2>Mes projets</h2>

      {projects.map((project) => (
        <article key={project.id_projet}>
          <h3>{project.titre}</h3>
          <p>{project.description}</p>
          <span>{project.categorie}</span>
          <span>{project.statut}</span>
        </article>
      ))}
    </section>
  );
}
