import express from "express";
import { config } from "dotenv";
import cors from "cors";
import { pool } from "./config/database.js";
import projectRouter from "./routes/project.routes.js";

config();
const PORT = process.env.API_PORT;
const app = express();
app.use(cors());
app.use(express.json());

app.use("/api/projects", projectRouter);

app.get("/", (req, res) => {
  res.json([
    {
      id: 1,
      name: "Moumouton",
      type: "Normal",
      imgUrl: "monsite.com/dsfgdsfgd.jpg",
    },
    {
      id: 2,
      name: "Ectoplasma",
      type: "Spectre",
    },
    {
      id: 3,
      name: "Carapuce",
      type: "Eau",
    },
  ]);
});

pool
  .query("SELECT NOW()")
  .then((result) => {
    console.log("Connexion PostgreSQL réussie !");
    console.log("Heure du serveur :", result.rows[0].now);
  })
  .catch((error) => {
    console.error("Erreur de connexion PostgreSQL :", error);
  });

app.listen(PORT, () => {
  console.log(`API available on http://localhost:${PORT} !`);
});
