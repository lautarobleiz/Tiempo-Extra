import { Router } from "express";
import { getHomeMatches, getLeagueMatches, getLeagueStandings, getMatch, getLeaguePlayoffs } from "../controllers/leaguesControllers.js";



export const leagueRouter =  Router();

leagueRouter.get("/home", async (request, response) => {
    const dayParam = request.headers["actualday"];
    const monthParam = request.headers["actualmonth"];
    const yearParam = request.headers["actualyear"];

    if (typeof dayParam !== "string" || !/^\d{1,2}$/.test(dayParam)) {
        return response.status(400).json({ error: "El header actualday es inválido o ausente" });
    }

    if (typeof monthParam !== "string" || !/^\d{1,2}$/.test(monthParam)) {
        return response.status(400).json({ error: "El header actualmonth es inválido o ausente" });
    }

    if (typeof yearParam !== "string" || !/^\d{4}$/.test(yearParam)) {
        return response.status(400).json({ error: "El header actualyear es inválido o ausente" });
    }

    try {
        return response.json(await getHomeMatches(dayParam, monthParam, yearParam));
    } catch (error) {
        console.log("Error al obtener los partidos: ", error);
        response.status(502).json({ error: "No se pudo obtener datos de BSD" });
    }
})

leagueRouter.get("/matches", async (request, response) => {
    const leagueHeader = request.headers["league_id"];
    const dayParam = request.headers["actualday"];
    const monthParam = request.headers["actualmonth"];
    const yearParam = request.headers["actualyear"];

    const leagueId = typeof leagueHeader === "string" ? leagueHeader : leagueHeader?.[0] ?? "";

    //validar el formato de dayParam
    if (typeof dayParam !== "string" || !/^\d{2}$/.test(dayParam)) {
        return response.status(400).json({ error: "El header -dayParam- es inválido o ausente (formato YYYY-MM-DD)" });
    }

    //validar el formato de monthParam
    if (typeof monthParam !== "string" || !/^\d{2}$/.test(monthParam)) {
        return response.status(400).json({ error: "El header -monthParam- es inválido o ausente (formato YYYY-MM-DD)" });
    }

    //validar el formato de yearParam
    if (typeof yearParam !== "string" || !/^\d{4}$/.test(yearParam)) {
        return response.status(400).json({ error: "El header -yearParam- es inválido o ausente (formato YYYY-MM-DD)" });
    }


    try {
        return response.json(await getLeagueMatches(Number(leagueId), dayParam, monthParam, yearParam))
    } catch (error) {
        console.log("Error al obtener los partidos: ",error)
        response.status(502).json({ error: "No se pudo obtener datos de BSD" })
    }
})

leagueRouter.get("/matches/playoffs", async (request, response) => {
    const leagueHeader = request.headers["league_id"];
    const leagueId = typeof leagueHeader === "string" ? leagueHeader : leagueHeader?.[0] ?? "";

    try {
        return response.json(await getLeaguePlayoffs(Number(leagueId)))
    } catch (error) {
        console.log("Error al obtener los partidos: ",error)
        response.status(502).json({ error: "No se pudo obtener datos de BSD" })
    }
})

leagueRouter.get("/match", async (request, response) => {
    const matchHeader = request.headers["match_id"];
    const matchId = typeof matchHeader === "string" ? matchHeader : matchHeader?.[0] ?? "";
    try {
        return response.json(await getMatch(Number(matchId)))
    } catch (error) {
        console.log("Error al obtener el partido: ",error)
        response.status(502).json({ error: "No se pudo obtener datos de BSD" })
    }
})

leagueRouter.get("/standings", async (request, response) => {
    const leagueHeader = request.headers["league_id"];
    const leagueId = typeof leagueHeader === "string" ? leagueHeader : leagueHeader?.[0] ?? "";

    try {
        return response.json(await getLeagueStandings(Number(leagueId)))
    } catch (error) {
        console.log("Error al obtener las posiciones: ",error)
        response.status(502).json({ error: "No se pudo obtener datos de BSD" })
    }
})