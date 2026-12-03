import type { Request, Response } from "express";
import { pool } from "../config/database.js";

export const getProjects = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const result = await pool.query(`
      SELECT
        p.*,
        COALESCE(
          JSON_AGG(c.nom) FILTER (
            WHERE c.id_competence IS NOT NULL
          ),
          '[]'::json
        ) AS tags
      FROM projet p
      LEFT JOIN projet_competence pc
        ON p.id_projet = pc.id_projet
      LEFT JOIN competence c
        ON pc.id_competence = c.id_competence
      GROUP BY p.id_projet
      ORDER BY p.id_projet;
    `);

    res.status(200).json(result.rows);
  } catch (error: unknown) {
    console.error("Erreur lors de la récupération des projets :", error);
    res.status(500).json({
      message: "Erreur interne du serveur",
    });
  }
};

export const createProject = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { titre, description, statut } = req.body;

    if (typeof titre !== "string" || titre.trim() === "") {
      res.status(400).json({
        message: "Le titre est obligatoire",
      });
      return;
    }

    const statutsAutorises = ["EN_COURS", "TERMINE", "ABANDONNE"];

    if (typeof statut !== "string" || !statutsAutorises.includes(statut)) {
      res.status(400).json({
        message: `Le statut est invalide. Valeurs autorisées : ${statutsAutorises.join(", ")}`,
      });
      return;
    }

    const descriptionProjet = description ?? null;

    if (
      description !== undefined &&
      description !== null &&
      typeof description !== "string"
    ) {
      res.status(400).json({
        message: "La description doit être une chaîne de caractères",
      });
      return;
    }

    const result = await pool.query(
      "INSERT INTO projet (titre, description, statut) VALUES ($1, $2, $3) RETURNING *",
      [titre, descriptionProjet, statut],
    );

    res.status(201).json(result.rows[0]);
  } catch (error: unknown) {
    console.error("Erreur lors de la création du projet :", error);

    res.status(500).json({
      message: "Erreur interne du serveur",
    });
  }
};

export const updateProject = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    // 1. Récupérer l'id depuis req.params
    const { id } = req.params;

    // 2. Récupérer les données depuis req.body
    const { titre, description, statut } = req.body;

    // 3. Exécuter la requête SQL UPDATE
    const result = await pool.query(
      "UPDATE projet SET titre = $1, description = $2, statut = $3 WHERE id_projet = $4 RETURNING *",
      [titre, description, statut, id],
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        message: "Projet introuvable",
      });
      return;
    }

    // 4. Renvoyer le projet modifié
    res.status(200).json(result.rows[0]);
  } catch (error: unknown) {
    console.error("Erreur lors de la modification du projet :", error);

    res.status(500).json({
      message: "Erreur interne du serveur",
    });
  }
};

export const deleteProject = async (
  req: Request,
  res: Response,
): Promise<void> => {
  try {
    const { id } = req.params;

    const result = await pool.query(
      "DELETE FROM projet WHERE id_projet = $1 RETURNING *",
      [id],
    );

    if (result.rowCount === 0) {
      res.status(404).json({
        message: "Projet introuvable",
      });
      return;
    }

    res.status(200).json({
      message: "Projet supprimé avec succès",
    });
  } catch (error: unknown) {
    console.error("Erreur lors de la suppression du projet :", error);

    res.status(500).json({
      message: "Erreur interne du serveur",
    });
  }
};
