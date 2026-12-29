import { Team } from "@/types/types";



interface LeagueTableProps {
    team: Team;
    pos: number;
    bgColor: string;
    isUEFA: boolean;
    isTournament: boolean
}

function getForm (form: string){
    const coloredForm = []
    for (let i = 0; i < form.length; i++) {
        const char = form.charAt(i)
        if (char == "W"){
            coloredForm.push(<span className="bg-green-500 mx-0.5 px-1 w-full text-center font-bold">W</span>)
        }else{
            if (char == "D"){
                coloredForm.push(<span className="bg-yellow-500 mx-0.5 w-full px-1 text-center font-bold">D</span>)
            }else{
                coloredForm.push(<span className="bg-red-500 mx-0.5 px-1 w-full text-center font-bold">L</span>)
            }
        }
    }

    return coloredForm
}

export default function LeagueTable({ team, pos, bgColor, isUEFA, isTournament}: LeagueTableProps) {
    return (
        <>
            <div className={`${bgColor} flex items-center justify-center text-white font-bold text-sm`}>
                {pos + 1}
            </div>
            <div id="event-content" className={`w-full border-l border-l-slate-500 ${(pos % 2) === 1 ? "bg-gray-700" : "bg-gray-800"}`}>
                <div className="flex justify-between items-center w-full px-4 py-2">
                    <span className="w-full flex items-center justify-start gap-3 font-medium">
                        <img 
                            src={`https://sports.bzzoiro.com/img/team/${team.team_id}/`} 
                            alt={`Logo ${team.team_name}`} 
                            className="w-6 h-6"
                        />
                        <span className="text-white">{team.team_name}</span>
                    </span>
                </div>
            </div>
            <div className={`${(pos % 2) === 1 ? "bg-gray-700" : "bg-gray-800"} text-white flex items-center justify-center font-bold text-sm px-2 border-l border-l-slate-500`}>
                {team.pts}
            </div>
            <div className={`${(pos % 2) === 1 ? "bg-gray-700" : "bg-gray-800"} text-slate-300 flex items-center justify-center text-sm px-2`}>
                {team.played}
            </div>
            <div className={`${(pos % 2) === 1 ? "bg-gray-700" : "bg-gray-800"} text-slate-300 flex items-center justify-center text-sm px-2`}>
                {team.won}
            </div>
            <div className={`${(pos % 2) === 1 ? "bg-gray-700" : "bg-gray-800"} text-slate-300 flex items-center justify-center text-sm px-2`}>
                {team.drawn}
            </div>
            <div className={`${(pos % 2) === 1 ? "bg-gray-700" : "bg-gray-800"} text-slate-300 flex items-center justify-center text-sm px-2`}>
                {team.lost}
            </div>
            <div className={`${(pos % 2) === 1 ? "bg-gray-700" : "bg-gray-800"} text-slate-300 flex items-center justify-center text-sm px-2`}>
                {team.gf}
            </div>
            <div className={`${(pos % 2) === 1 ? "bg-gray-700" : "bg-gray-800"} text-slate-300 flex items-center justify-center text-sm px-2`}>
                {team.ga}
            </div>
            <div className={`${(pos % 2) === 1 ? "bg-gray-700" : "bg-gray-800"} text-slate-300 flex items-center justify-center text-sm px-2`}>
                {team.gd}
            </div>
            {
                !isUEFA && !isTournament &&
                    <div className={`${(pos % 2) === 1 ? "bg-gray-700" : "bg-gray-800"} text-gray-800 flex items-center justify-start text-sm px-2 border-l border-l-slate-500`}>
                        {getForm(team.form)}
                    </div>
            }
        </>
    );
}