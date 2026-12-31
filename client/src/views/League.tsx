import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { getLeagueName, checkResponse } from "@/libs/shared";
import { useParams } from "react-router";
import { useState, useEffect, Fragment } from "react";
import MatchContent from "@/components/MatchContent";
import MatchStatus from "@/components/MatchStatus";
import { Match, Team } from "@/types/types";
import Loading from "./Loading";
import LeagueTableRow from "@/components/LeagueTableRow";
import HeaderLeagueTable from "@/components/HeaderLeagueTable";
import TournamentBracket from "@/components/TournamentBracket";



export default function League (){

    const VITE_API_URL = import.meta.env.VITE_API_URL;
    const [theme, setTheme] = useState(0) //0 es claro, 1 es oscuro
    const [matches, setMatches] = useState<Match[]>([]) 
    const [standings, setStandings] = useState<Team[]>([])
    const [argGroupA, setArgGroupA] = useState<Team[]>([])
    const [argGroupB, setArgGroupB] = useState<Team[]>([])
    const [tournamentGroups, setTournamentGroups] = useState<Record<string, Team[]>>({})
    const [isLoading, setIsLoading] = useState(1)
    const [error, setError] =  useState<string | null>(null)
    const { leagueId } = useParams()
    const currentId = leagueId ? Number(leagueId) : 0;


    function isTournament (){
        if (currentId === 32 || currentId === 33)
            return true
        return false
    }

    function isUEFA (){
        if (currentId === 7 || currentId === 8 || currentId === 83)
            return true
        return false
    }

    useEffect(() => {

        const fetchMatches = async () => {
            try {
                const response = await fetch(VITE_API_URL+"/api/leagues/matches", {
                    headers: {
                        "league_id": currentId.toString()
                    }
                }) 
                const data = await checkResponse(response)
                console.log("Data del fetch de partidos: ",data)
                setMatches(data)
            } catch (error) {
                setError("Ocurrió un error al cargar los partidos: "+ error)
            }
        }

        const fetchStandings = async () => {
            try {
                const response = await fetch(VITE_API_URL+"/api/leagues/standings", {
                    headers: {
                        "league_id": currentId.toString()
                    }
                }) 
                const data = await checkResponse(response)
                
                if (currentId === 85){
                    setArgGroupA(data.groups?.["Clausura, Group A"] ?? [])
                    setArgGroupB(data.groups?.["Clausura, Group B"] ?? [])
                }else{
                    //Agrego el ?? por si se intenta acceder a la página en el período 
                    //de transición entre una temporada finalizada y una nueva que no 
                    //arrancó todavia.
                    if (isTournament()){
                        setTournamentGroups(data.groups ?? {})
                    }else{
                        setStandings(data.standings ?? [])
                    }
                }
            } catch (error) {
                setError("Ocurrió un error al cargar las posiciones: "+ error)
            }
            setIsLoading(0)
        }

        fetchMatches();
        fetchStandings();
        
    }, [])


    function getPosColorLibertadores (pos: number){
        if (pos === 1 || pos === 2) return "bg-amber-400"
        if (pos === 3) return "bg-sky-500"
        return "bg-gray-700"
    }

    function getPosColorSudamericana (pos: number){
        if (pos === 1) return "bg-sky-400"
        if (pos === 2) return "bg-sky-600"
        return (pos % 2) === 0 ? "bg-gray-700" : "bg-gray-800"
    }

    function getPosColorLPF (pos: number){
        if (pos >= 1 && pos <= 8) return "bg-sky-500"
        return (pos % 2) === 0 ? "bg-gray-700" : "bg-gray-800"
    }

    function getPosColorBrasileirao (pos: number){
        if (pos >= 1 && pos <= 4) return "bg-amber-400"
        if (pos === 5) return "bg-amber-600"
        if (pos >= 6 && pos <= 11) return "bg-sky-500"
        if (pos >= 17) return "bg-red-500"
        return (pos % 2) === 0 ? "bg-gray-700" : "bg-gray-800"
    }

    function getPosColorLaLiga (pos: number){
        if (pos >= 1 && pos <= 4) return "bg-purple-400"
        if (pos === 5) return "bg-amber-500"
        if (pos === 6) return "bg-green-500"
        if (pos >= 18) return "bg-red-500"
        return (pos % 2) === 0 ? "bg-gray-700" : "bg-gray-800"
    }

    function getPosColorPremierLeague (pos: number){
        if (pos >= 1 && pos <= 4) return "bg-purple-400"
        if (pos === 5) return "bg-amber-500"
        if (pos >= 18) return "bg-red-500"
        return (pos % 2) === 0 ? "bg-gray-700" : "bg-gray-800"
    }

    function getPosColorBundesliga (pos: number){
        if (pos >= 1 && pos <= 4) return "bg-purple-400"
        if (pos === 5) return "bg-amber-500"
        if (pos === 6) return "bg-green-500"
        if (pos === 16) return "bg-orange-500"
        if (pos >= 17) return "bg-red-500"
        return (pos % 2) === 0 ? "bg-gray-700" : "bg-gray-800"
    }

    function getPosColorSerieA (pos: number){
        if (pos >= 1 && pos <= 4) return "bg-purple-400"
        if (pos === 5) return "bg-amber-500"
        if (pos === 6) return "bg-green-500"
        if (pos >= 18) return "bg-red-500"
        return (pos % 2) === 0 ? "bg-gray-700" : "bg-gray-800"
    }

    function getPosColorLigue1 (pos: number){
        if (pos >= 1 && pos <= 3) return "bg-purple-400"
        if (pos === 4) return "bg-purple-600"
        if (pos === 5) return "bg-amber-500"
        if (pos === 6) return "bg-green-500"
        if (pos === 16) return "bg-orange-500"
        if (pos >= 17) return "bg-red-500"
        return (pos % 2) === 0 ? "bg-gray-700" : "bg-gray-800"
    }

    function getPosColorUEFA (pos: number){
        if (pos >= 1 && pos <= 8) return "bg-purple-400"
        if (pos >= 9 && pos <= 24) return "bg-purple-600"
        return (pos % 2) === 0 ? "bg-gray-700" : "bg-gray-800"
    }

    function renderRow (leagueId: number, team: Team, index: number){
        //LPF
        if (leagueId === 85){
            return(<LeagueTableRow team={team} pos={index} bgColor={getPosColorLPF(index+1)} isUEFA={isUEFA()} isTournament={isTournament()}/>)
        }
        //Brasileirao
        if (leagueId === 9){
            return(<LeagueTableRow team={team} pos={index} bgColor={getPosColorBrasileirao(index+1)} isUEFA={isUEFA()} isTournament={isTournament()}/>)
        }
        //La Liga
        if (leagueId === 3){
            return(<LeagueTableRow team={team} pos={index} bgColor={getPosColorLaLiga(index+1)} isUEFA={isUEFA()} isTournament={isTournament()}/>)
        }
        //Premier League
        if (leagueId === 1){
            return(<LeagueTableRow team={team} pos={index} bgColor={getPosColorPremierLeague(index+1)} isUEFA={isUEFA()} isTournament={isTournament()}/>)
        }
        //Bundesliga
        if (leagueId === 5){
            return(<LeagueTableRow team={team} pos={index} bgColor={getPosColorBundesliga(index+1)} isUEFA={isUEFA()} isTournament={isTournament()}/>)
        }
        //Serie A
        if (leagueId === 4){
            return(<LeagueTableRow team={team} pos={index} bgColor={getPosColorSerieA(index+1)} isUEFA={isUEFA()} isTournament={isTournament()}/>)
        }
        //Ligue 1
        if (leagueId === 6){
            return(<LeagueTableRow team={team} pos={index} bgColor={getPosColorLigue1(index+1)} isUEFA={isUEFA()} isTournament={isTournament()}/>)
        }
        //Libertadores
        if (leagueId === 32){
            return(<LeagueTableRow team={team} pos={index} bgColor={getPosColorLibertadores(index+1)} isUEFA={isUEFA()} isTournament={isTournament()}/>)
        }
        //Sudamericana
        if (leagueId === 33){
            return(<LeagueTableRow team={team} pos={index} bgColor={getPosColorSudamericana(index+1)} isUEFA={isUEFA()} isTournament={isTournament()}/>)
        }
        //UEFA
        if (leagueId === 7 || leagueId === 8 || leagueId === 83){
            return(<LeagueTableRow team={team} pos={index} bgColor={getPosColorUEFA(index+1)} isUEFA={isUEFA()} isTournament={isTournament()}/>)
        }
    }



    if (isLoading) return <Loading/>

    const sortedMatches = [...matches].sort(
        (a, b) => new Date(a.event_date).getTime() - new Date(b.event_date).getTime()
    )

    const emptyTable = (
        <div className="col-span-full italic text-md flex justify-center items-center text-zinc-400 bg-zinc-800 py-4">
            <span className="w-full text-center">
                Todavía no hay datos disponibles para esta temporada.
            </span>
        </div>
    )


    return (
        <div id="main-container-home" className="text-white flex flex-col items-center justify-between min-h-screen bg-neutral-900">
            <NavBar />
            {
                currentId === 85 ? 
                /*
                -----NOTA: LO MEJOR ES HACER 2 BOTONES, UNO PARA APERTURA Y OTRO PARA CLAUSURA. ASI
                MOSTRAS UNO U OTRO SEGUN QUIERAS, ya que sino la página va a quedar recontra larga y
                engorrosa de leer.

                Como no me divide la api en clausura y apertura (ya que te trae los 32 partidos
                de una como una liga normal), lo tengo que dividir yo. Para hacerlo, hago así:
                Como son 32 partidos en total, los 16 primeros son apertura y los 16 restantes
                clausura. 
                Como no hay NADA que me indique cuando es apertura o clausura, tuve que deducir que
                el apertura arranca el 2026/01/01 y el clausura el 2026/07/11. Entonces, lo que me 
                conviene hacer es: 
                ---Para las tablas de posiciones---
                    Primero compruebo si el id de la liga es 85. Si lo es, 
                    entonces hago un fetch que me traiga toda la temporada (como esta ahora): uno para el 
                    Apertura, que va desde el 2026/01/22 hasta el 2026/05/05 (última fecha de la "league_phase") 
                    y otro para el Clausura, que va desde el 2026/07/10 hasta el 2026/11/16.
                ---Para los fixtures---
                    Hacer lo mismo que para las tablas, pero con las fechas desde y hasta que correspondan
                    a la "round_of_16" y a la "final", respectivamente.
                */
                <div id="main-table-container" className="w-full max-w-5xl my-auto py-15 mx-auto">
                    <div className={`grid ${ isTournament() ? "grid-cols-[3rem_1fr_repeat(8,auto)]" : "grid-cols-[3rem_1fr_repeat(9,auto)]" }`}>
                        <div id="event-header" className="col-span-full text-5xl flex justify-center items-center text-neutral-100 text-shadow-md text-shadow-neutral-400 bebas-neue-regular font-bold py-2 mb-15">
                            <span className="w-full text-center tracking-wide">
                                {getLeagueName(currentId)}
                            </span>
                        </div>
                        {
                            argGroupA.length === 0 && argGroupB.length === 0 ? emptyTable : (
                                <>
                                    <div id="event-header-A" className="col-span-full text-2xl flex justify-center items-center text-slate-100 bg-emerald-800 font-bold py-2 rounded-t-md bebas-neue-regular border-b border-b-emerald-600">
                                        <span className="w-full text-center">
                                            Grupo A
                                        </span>
                                    </div>
                                    <Fragment>
                                        <HeaderLeagueTable isUEFA={isUEFA()} isTournament={isTournament()}/>
                                    </Fragment>
                                    {
                                        argGroupA.map((team, index) => {
                                            return (
                                                <Fragment>
                                                    {renderRow(currentId, team, index)}
                                                </Fragment>
                                            );
                                        })
                                    }         
                                    <div id="event-header-A" className="mt-10 col-span-full text-2xl flex justify-center items-center text-slate-100 bg-emerald-800 font-bold py-2 rounded-t-md bebas-neue-regular border-b border-b-emerald-600">
                                        <span className="w-full text-center">
                                            Grupo B
                                        </span>
                                    </div>
                                    <Fragment>
                                        <HeaderLeagueTable isUEFA={isUEFA()} isTournament={isTournament()}/>
                                    </Fragment>
                                    {
                                        argGroupB.map((team, index) => {
                                            return (
                                                <Fragment>
                                                    {renderRow(currentId, team, index)}
                                                </Fragment>
                                            );
                                        })
                                    }     
                                </>
                            )
                        }
                    </div>
                </div>
                : (
                    isTournament() ?
                        <div id="main-table-container" className="w-full max-w-5xl my-auto py-15 mx-auto">
                            <div className={`grid ${ isTournament() ? "grid-cols-[3rem_1fr_repeat(8,auto)]" : "grid-cols-[3rem_1fr_repeat(9,auto)]" }`}>
                                <div id="event-header" className="col-span-full text-5xl flex justify-center items-center text-neutral-100 text-shadow-md text-shadow-neutral-400 bebas-neue-regular font-bold py-2 mb-15">
                                    <span className="w-full text-center tracking-wide">
                                        {getLeagueName(currentId)}
                                    </span>
                                </div>
                                <TournamentBracket isUEFA={isUEFA()} id={currentId}/>
                                {Object.entries(tournamentGroups).map(([groupName]) => (
                                    <Fragment>
                                        <div id="event-header-A" className="mt-10 col-span-full text-2xl flex justify-center items-center text-slate-100 bg-emerald-800 font-bold py-2 rounded-t-md bebas-neue-regular border-b border-b-emerald-600">
                                            <span className="w-full text-center">
                                                {groupName}
                                            </span>
                                        </div>
                                        <HeaderLeagueTable isUEFA={isUEFA()} isTournament={isTournament()}/>
                                        {tournamentGroups[groupName].map((team, index) => (
                                            <Fragment>
                                                {renderRow(currentId, team, index)}
                                            </Fragment>
                                        ))}
                                    </Fragment>
                                ))}
                            </div>
                        </div>
                    : ( isUEFA() ?
                        <div id="main-table-container" className="w-full max-w-5xl my-auto py-15 mx-auto">
                            <div className={`grid ${ isUEFA() ? "grid-cols-[3rem_1fr_repeat(8,auto)]" : "grid-cols-[3rem_1fr_repeat(9,auto)]" }`}>
                                <div id="event-header" className="col-span-full text-5xl flex justify-center items-center text-neutral-100 text-shadow-md text-shadow-neutral-400 bebas-neue-regular font-bold py-2 mb-15">
                                    <span className="w-full text-center tracking-wide">
                                        {getLeagueName(currentId)}
                                    </span>
                                </div>
                                <TournamentBracket isUEFA={isUEFA()} id={currentId}/>
                                {Object.entries(tournamentGroups).map(([groupName]) => (
                                    <Fragment>
                                        <div id="event-header-A" className="mt-10 col-span-full text-2xl flex justify-center items-center text-slate-100 bg-emerald-800 font-bold py-2 rounded-t-md bebas-neue-regular border-b border-b-emerald-600">
                                            <span className="w-full text-center">
                                                {groupName}
                                            </span>
                                        </div>
                                        <HeaderLeagueTable isUEFA={isUEFA()} isTournament={isTournament()}/>
                                        {tournamentGroups[groupName].map((team, index) => (
                                            <Fragment>
                                                {renderRow(currentId, team, index)}
                                            </Fragment>
                                        ))}
                                    </Fragment>
                                ))}
                                <div id="event-header-A" className="col-span-full text-2xl flex justify-center items-center text-slate-100 bg-emerald-800 font-bold py-2 mt-17 rounded-t-md bebas-neue-regular border-b border-b-emerald-600">
                                    <span className="w-full text-center">
                                        Posiciones
                                    </span>
                                </div>
                                {standings.length === 0 ? emptyTable : (
                                    <>
                                        <HeaderLeagueTable isUEFA={isUEFA()} isTournament={isTournament()}/>
                                        {standings.map((team, index) => (
                                            <Fragment>
                                                {renderRow(currentId, team, index)}
                                            </Fragment>
                                        ))}
                                    </>
                                )}         
                            </div>
                        </div>
                        :
                        <div id="main-table-container" className="w-full max-w-5xl my-auto py-15 mx-auto">
                            <div className={`grid ${ isUEFA() ? "grid-cols-[3rem_1fr_repeat(8,auto)]" : "grid-cols-[3rem_1fr_repeat(9,auto)]" }`}>
                                <div id="event-header" className="col-span-full text-5xl flex justify-center items-center text-neutral-100 text-shadow-md text-shadow-neutral-400 bebas-neue-regular font-bold py-2 mb-15">
                                    <span className="w-full text-center tracking-wide">
                                        {getLeagueName(currentId)}
                                    </span>
                                </div>
                                <div id="event-header-A" className="col-span-full text-2xl flex justify-center items-center text-slate-100 bg-emerald-800 font-bold py-2 rounded-t-md bebas-neue-regular border-b border-b-emerald-600">
                                    <span className="w-full text-center">
                                        Posiciones
                                    </span>
                                </div>
                                {standings.length === 0 ? emptyTable : (
                                    <>
                                        <HeaderLeagueTable isUEFA={isUEFA()} isTournament={isTournament()}/>
                                        {standings.map((team, index) => (
                                            <Fragment>
                                                {renderRow(currentId, team, index)}
                                            </Fragment>
                                        ))}
                                    </>
                                )}          
                            </div>
                        </div>
                    ) 
                )
            }

            <div id="main-event-container" className="w-full max-w-5xl my-auto py-15">
                <div className="grid grid-cols-[3rem_1fr]">
                    <div id="event-header" className="col-span-2 rounded-t-md text-md flex justify-center items-center text-slate-100 bg-emerald-800 font-bold py-2 border-b border-b-emerald-600">
                        <span className="w-full text-center bebas-neue-regular text-2xl">
                            Fecha actual
                        </span>
                    </div>
                    {
                        matches.length === 0 ?
                        <div id="event-empty" className="col-span-2 italic text-md flex justify-center items-center text-zinc-400 bg-zinc-800 py-2">
                            <span className="w-full text-center">
                                No hay partidos hoy.
                            </span>
                        </div>
                        :
                        sortedMatches.map((match, index) => {
                            return (
                                <Fragment>
                                    <MatchStatus match={match}/>
                                    <MatchContent match={match}/>
                                </Fragment>
                            );
                        })
                    }               
                </div>
            </div>
            <Footer />
        </div>
    )
}