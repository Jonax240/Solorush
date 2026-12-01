import type { Request, Response } from "express";
import { pool } from "../config/database.js";

export const getProjects = async (req: Request, res: Response) => {
  const result = await pool.query("SELECT * FROM projet");

  res.json(result.rows);
};
