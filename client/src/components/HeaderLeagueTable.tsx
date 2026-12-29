interface HeaderLeagueProps {
    isUEFA: boolean;
    isTournament: boolean;
}

export default function HeaderLeagueTable({isUEFA, isTournament}: HeaderLeagueProps) {
    return (
        <>
            <div className={`bg-emerald-800 flex items-center justify-center font-bold`}>
                Pos
            </div>
            <div id="event-content" className="w-full bg-emerald-800">
                <div className="flex items-center w-full py-2">
                    <span className="w-full flex items-center justify-center">
                        <span className="text-white">Equipo</span>
                    </span>
                </div>
            </div>
            <div className="bg-emerald-800 text-white flex items-center font-bold justify-center">
                Pts
            </div>
            <div className="bg-emerald-800 text-white flex items-center justify-center">
                J
            </div>
            <div className="bg-emerald-800 text-white flex items-center justify-center">
                G
            </div>
            <div className="bg-emerald-800 text-white flex items-center justify-center">
                E
            </div>
            <div className="bg-emerald-800 text-white flex items-center justify-center">
                P
            </div>
            <div className="bg-emerald-800 text-white flex items-center justify-center">
                GF
            </div>
            <div className="bg-emerald-800 text-white flex items-center justify-center">
                GC
            </div>
            <div className="bg-emerald-800 text-white flex items-center justify-center">
                +/-
            </div>
            {
                !isUEFA && !isTournament &&
                    <div className="bg-emerald-800 text-white flex items-center justify-center">
                    Historial
                </div>
            }
        </>
    );
}