import Loading from "./Loading"
import { Match } from "@/types/types";
import NavBar from "@/components/NavBar";
import Footer from "@/components/Footer";
import { useEffect, useState, Fragment } from 'react'; 
import { getLeagueName, checkResponse } from "@/libs/shared";
import MatchStatus from "@/components/MatchStatus";
import MatchContent from "@/components/MatchContent";
import { DatePicker } from "@/components/DatePicker";

export default function Home (){

    //Importamos la url del .env
    const VITE_API_URL = import.meta.env.VITE_API_URL;

    const [theme, setTheme] = useState(0) //0 es claro, 1 es oscuro
    const [matches, setMatches] = useState<Match[]>([]) 
    const [isLoading, setIsLoading] = useState(1) //Para cuando abris la pag te muestre loading y no una pag vacia
    const [error, setError] =  useState<string | null>(null) //Por si hay un error cargando las tablas. Con el <> le indico el tipo de dato a guardar.
    const [date, setDate] = useState(() => new Date()) //Fecha de la barra


    useEffect(() => {
        //const timer = setInterval(fetchMatches, 60_000);
        let cancelled = false;
        setIsLoading(1)

        const fetchMatches = async () => {
            try {
                const response = await fetch(VITE_API_URL + "/api/leagues/home", {
                    headers: { 
                        actualday: String(date.getDate()),
                        actualmonth: String(date.getMonth()),
                        actualyear: String(date.getFullYear())
                     },
                });
                const data = await checkResponse(response);
                if (cancelled) return;
                setMatches(data);
                setError(null);
            } catch (error) {
                if (cancelled) return;
                setError("Ocurrió un error al cargar las tablas: " + error);
            }
            if (!cancelled) setIsLoading(0);
        };

        fetchMatches();
        
        return () => {
            cancelled = true;
            setIsLoading(0)
            //clearInterval(timer);
        };
    }, [date]);

    function decreaseDate (){
        const newDate = new Date(date)
        newDate.setDate(date.getDate() - 1)
        setDate(newDate)
    }

    function increaseDate (){
        const newDate = new Date(date)
        newDate.setDate(date.getDate() + 1)
        setDate(newDate)
    }



    if (isLoading) return <Loading/>

    let currentId = 0

    const leagueOrder = [...new Set(matches.map((m) => m.league_id))]
    const groupedMatches = leagueOrder.flatMap((id) =>
        matches.filter((m) => m.league_id === id)
    )

    return (
        <div id="main-container-home" className="text-white flex flex-col items-center justify-between min-h-screen bg-neutral-900">
            <NavBar />

            <div id="datebar" className="col-span-2 mt-13 rounded-md text-xl flex justify-between items-center text-slate-100 bg-emerald-800 font-bold py-2 px-2">
                <button
                    type="button"
                    aria-label="Anterior"
                    className="px-5 rounded-md text-md hover:text-amber-300 active:text-amber-500 transition-colors cursor-pointer"
                    onClick={decreaseDate}
                >
                    ◀
                </button>

                <DatePicker dateLabel={date} onChange={setDate}/>

                <button
                    type="button"
                    aria-label="Siguiente"
                    className="px-5 rounded-md text-md hover:text-amber-300 active:text-amber-500 transition-colors cursor-pointer"
                    onClick={increaseDate}
                >
                    ▶
                </button>
            </div>


            <div id="main-event-container" className="w-full max-w-5xl my-auto py-15">
                <div className="grid grid-cols-[3rem_1fr]">
                    {matches.length === 0 ? 
                        <div id="event-empty" className="col-span-2 italic text-lg flex items-center text-zinc-500">
                            <span className="w-full text-center">
                                No hay partidos programados.
                            </span>
                        </div>
                        :
                        groupedMatches.map((match, index) => {
                            const isNewLeague = match.league_id !== currentId;
                            currentId = match.league_id;
                            return (
                                <Fragment>
                                    {isNewLeague &&(
                                        <div id="event-header" className={` bebas-neue-regular col-span-2 rounded-t-md text-xl flex justify-center items-center text-slate-100 bg-emerald-800 font-bold py-2 ${index !== 0 ? "mt-13" : "mt-0"}`}>
                                            <a href={`/league/${currentId}`} className="w-full text-center hover:text-amber-300 active:text-amber-500 transition-colors cursor-pointer">
                                                {getLeagueName(match.league_id)}
                                            </a>
                                        </div>
                                    )}
                                    <MatchStatus match={match}/>
                                    <MatchContent match={match}/>
                                </Fragment>
                        );
                    })}
                </div>
            </div>
            <Footer />
        </div>
    )
}