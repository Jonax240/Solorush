export interface Project {
  id_projet: number;
  titre: string;
  description: string | null;
  image_url: string | null;
  date_realisation: string | null;
  lien_demo: string | null;
  lien_github: string | null;
  statut: "EN_COURS" | "TERMINE" | "ABANDONNE";
  categorie: string | null;
  lien_principal: string | null;
  lien_principal_texte: string | null;
  lien_titre: string | null;
  lien_site: string | null;
  lien_site_texte: string | null;
  tags: string[];
}
