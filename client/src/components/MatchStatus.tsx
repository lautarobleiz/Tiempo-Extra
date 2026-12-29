import { Match } from "@/types/types";
import { getMatchTime } from "@/libs/shared";


function renderMatchStatus (match: Match){
    if (match.status === "halftime"){
        return (
            <div className="text-red-500 bg-zinc-700 border-r border-zinc-600 flex items-center justify-center text-md font-medium">
                ET
            </div>
        )
    }
    if (match.status === "finished"){
        return (
            <div className={`text-neutral-300 italic border-r bg-zinc-700 border-zinc-600 flex items-center text-center justify-center text-sm font-medium border-b`}>
                Final
            </div>
        )
    }
    if (match.status !== "finished" && match.status !== "cancelled" && match.status !== "postponed" && match.status !== "unresolved" && match.status !== "notstarted"){
        return(
            <div className={`text-red-500 bg-zinc-700 border-r border-zinc-600 flex items-center justify-center text-md font-medium"}`}>
                {match.current_minute+"'"}
            </div>
        )
    }
    return(
        <div className="text-white bg-zinc-700 border-r border-zinc-600 flex items-center text-center justify-center text-sm font-medium">
            {getMatchTime(match.event_date)}
        </div>
    )            
}

export default function MatchStatus ({ match }: { match: Match }) {
    return (
        <>
            {renderMatchStatus(match)}
        </>
    );
}