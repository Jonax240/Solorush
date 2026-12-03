import type { Project } from "../types/project";

const API_URL = "http://localhost:3000/api/projects";

export async function getProjects(): Promise<Project[]> {
  const response = await fetch(API_URL);

  if (!response.ok) {
    throw new Error("Impossible de récupérer les projets");
  }

  return response.json();
}
