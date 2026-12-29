export function getLeagueName (id: number){
    const leagues = [
            {id: 85, name: "Liga Profesional Argentina"},
            {id: 32, name: "Copa Libertadores"},
            {id: 33, name: "Copa Sudamericana"},
            {id: 9, name: "Brasileirao"},
            {id: 3, name: "La Liga"},
            {id: 1, name: "Premier League"},
            {id: 5, name: "Bundesliga"},
            {id: 4, name: "Serie A"},
            {id: 6, name: "Ligue 1"},
            {id: 7, name: "UEFA Champions League"},
            {id: 8, name: "UEFA Europa League"},
            {id: 83, name: "UEFA Conference League"},
        ]
    const name = leagues.find(league => league.id === id)

    return name?.name
}

//Convierte el event_date a una hora local
export function getMatchTime(date: string) {
    
    return new Date(date).toLocaleTimeString("es-AR", {
        hour: "2-digit",
        minute: "2-digit",
        hour12: false,
        timeZone: "America/Argentina/Buenos_Aires",
    });
}

export async function checkResponse(res: Response){
    if (!res.ok){
        //Si el status no es 200, tiro un error personalizado con la info
        throw new Error("Error al obtener la respuesta: "+res.status)
    }
    //Transformamos el cuerpo de la respuesta en un objeto js para poder usarlo
    return await res.json()
}

export function formatDate (date: Date){
    return date.getDate()+"/"+(date.getMonth()+1)+"/"+date.getFullYear()
}