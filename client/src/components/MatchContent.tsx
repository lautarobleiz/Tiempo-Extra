import { Match, Goal } from "@/types/types"
import { useEffect, useState } from "react"
import { checkResponse } from "@/libs/shared"


export default function MatchContent ({ match }: { match: Match }){

    const VITE_API_URL = import.meta.env.VITE_API_URL
    const [goals, setGoals] = useState<Goal[]>([]);

    useEffect(() => {
        const fetchMatchInfo = async () => {
            const response = await fetch(VITE_API_URL+"/api/leagues/match", {
                headers: {
                    "match_id": match.id.toString()
                }
            })
            const data = await checkResponse(response)
            console.log("Data del fetch del partido: ",data)

            const allGoals = data.incidents
                .filter((i: any) => i.type === "goal")
                .map((i: any) => ({
                minute: i.minute,
                player: i.player,
                is_home: i.is_home
                }))
                .sort(
                (a: Goal, b: Goal) =>
                    a.minute - b.minute
                ); 
            setGoals(allGoals)
        } 

        fetchMatchInfo()
    }, [])


    

    return (
        <>
            <div id="event-content" className="w-full bg-zinc-800">
                <div className="flex justify-between items-center w-full px-4 py-2 bg-base-100 border-b border-zinc-600">
                    <span className="w-1/3 text-ms flex items-center justify-end gap-2 font-medium px-2">
                        <span className="truncate">{match.home_team}</span>
                        <img 
                            src={`https://sports.bzzoiro.com/img/team/${match.home_team_id}/`} 
                            alt="Logo Local" 
                            className="w-8 h-8 object-contain shrink-0"
                        />
                    </span>
                    <span className={`w-1/8 text-lg text-center border-x font-bold border-zinc-700 ${match.status !== "finished" && match.status !== "cancelled" && match.status !== "postponed" && match.status !== "upcoming" && match.status !== "unresolved" && match.status !== "notstarted" ? "text-red-500" : "text-white"}`}>
                        <span className={`${match.home_score > match.away_score && match.status === "finished"}`}>{match.home_score}</span> - <span className={`${match.away_score > match.home_score && match.status === "finished"}`}>{match.away_score}</span>
                    </span>
                    <span className="w-1/3 text-md flex items-center justify-start gap-2 font-medium px-2">
                        <img 
                            src={`https://sports.bzzoiro.com/img/team/${match.away_team_id}/`} 
                            alt="Logo Visitante" 
                            className="w-8 h-8 object-contain shrink-0" 
                        />
                        <span className="truncate">{match.away_team}</span>
                    </span>
                </div>
                {
                    (match.away_score > 0 || match.home_score > 0) && (
                        <div className="flex w-full border-b border-zinc-600 bg-zinc-700 text-xs">
                            <div className="flex flex-1 min-w-0 flex-wrap content-center items-center justify-start gap-y-0.5 py-1 border-r border-neutral-600">
                                {match.home_score > 0 &&
                                goals
                                    .filter((goal) => goal.is_home)
                                    .map((goal, index) => (
                                        <span key={index} className="pl-3 whitespace-nowrap">
                                            <span className="pr-1 text-amber-300">{goal.minute}'</span>
                                            <span className="text-gray-300">{goal.player}</span>
                                        </span>
                                    ))}
                            </div>
                            <div className="flex flex-1 min-w-0 flex-wrap content-center items-center justify-end gap-y-0.5 py-1">
                                {match.away_score > 0 &&
                                goals
                                    .filter((goal) => !goal.is_home)
                                    .map((goal, index) => (
                                        <span key={index} className="pr-3 whitespace-nowrap">
                                            <span className="pr-1 text-amber-300">{goal.minute}'</span>
                                            <span className="text-gray-300">{goal.player}</span>
                                        </span>
                                    ))}
                            </div>
                        </div>
                    )
                }
            </div>
        </>
    )
}