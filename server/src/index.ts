import express from "express";
import cors from "cors";
import { leagueRouter } from "./routes/leaguesRouter.js";



const app = express();

app.use(cors({ origin: "http://localhost:5173" })); // el puerto de Vite
app.use(express.json());

app.get("/api/health", (request, response) => {
  response.json({ ok: true });
});

app.get("/", (request, response) => {
  response.send('Corriendo en 3000')
});

//Definimos endpoints personalizados
app.use("/api/leagues", leagueRouter);

app.listen(3000, () => console.log("API en http://localhost:3000"));