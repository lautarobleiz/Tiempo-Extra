const API_URL = process.env.API_URL
const API_TOKEN = process.env.API_TOKEN

//IDs de las principales ligas do fuchinbol
const idLPF = "85"
const idLibertadores = "32"
const idSudamericana = "33"
const idBrasileirao = "9"
const idLaLiga = "3"
const idPremierLeague = "1"
const idBundesliga = "5"
const idSerieA = "4"
const idLigueOne = "6"
const idUCL = "7"
const idUEL = "8"
const idUECL = "83" 
const arrayIDs = [idLPF, idLibertadores, idSudamericana, idBrasileirao, idLaLiga, idPremierLeague, idBundesliga, idSerieA, idLigueOne, idUCL, idUEL, idUECL]




function formatDate (d: Date){
        const year = d.getFullYear();
        // Envolvemos cada número en String() para poder usar .padStart(), lo que hace que en 
        // vez de que tengas, por ejemplo, el mes 5, lo tengas como 05, respetando el formato MM
        const month = String(d.getMonth() + 1).padStart(2, '0'); 
        const day = String(d.getDate()).padStart(2, '0');
        return `${year}-${month}-${day}`;
}

function getDateRange(base: Date) {
    const next = new Date(base);
    next.setDate(base.getDate() + 1);

    return {
        today: formatDate(base),
        tomorrow: formatDate(next),
    };
}

export async function getHomeMatches(day: string, month: string, year: string) {

    const selected = new Date(Number(year), Number(month), Number(day));
    const { today, tomorrow } = getDateRange(selected);

    // Lanzamos todas las requests a la vez
    const responses = await Promise.all(
        arrayIDs.map((id) =>
            fetch(
                `${API_URL}/events/?league_id=${id}&date_from=${today}&date_to=${tomorrow}`,
                { headers: { Authorization: `Token ${API_TOKEN}` } }
            )
        )
    );

    for (const apiResponse of responses) {
        if (!apiResponse.ok) {
            throw new Error("Error en la respuesta de la API: " + apiResponse.status);
        }
    }

    const allData = await Promise.all(responses.map((r) => r.json()));

    // `today` ya es la fecha seleccionada formateada (YYYY-MM-DD)
    return allData
        .flatMap((data) => data.results)
        .filter((event: any) => formatDate(new Date(event.event_date)) === today)
        .sort(
            (a: any, b: any) =>
                new Date(a.event_date).getTime() - new Date(b.event_date).getTime()
        );
}

export async function getLeagueMatches(id: number, day: string, month: string, year: string){
    
    const selected = new Date(Number(year), Number(month) - 1, Number(day));
    const {today, tomorrow} = getDateRange(selected)

    const apiResponse = await fetch(
        `${API_URL}/events/?league_id=${id}&date_from=${today}&date_to=${tomorrow}`,
        { headers: { Authorization: `Token ${API_TOKEN}` } }
    );
    if (!apiResponse.ok) {
        throw new Error("Error en la respuesta de la API: " + apiResponse.status);
    }
    const data = await apiResponse.json();
    
    const todayLocalString = formatDate(selected);
    const filteredEvents = data.results.filter((event: any) => {
        const eventDateLocal = new Date(event.event_date);
        const eventDateString = formatDate(eventDateLocal);

        return eventDateString === todayLocalString;
    });

    return filteredEvents;
}

export async function getLeaguePlayoffs(id: number){

    const apiResponse = await fetch(
        `${API_URL}/events/?league_id=${id}`,
        { headers: { Authorization: `Token ${API_TOKEN}` } }
    );
    if (!apiResponse.ok) {
        throw new Error("Error en la respuesta de la API: " + apiResponse.status);
    }
    const data = await apiResponse.json();

    return data;
}

export async function getMatch(id: number){
    const apiResponse = await fetch(
        `${API_URL}/events/${id}/incidents`,
        { headers: { Authorization: `Token ${API_TOKEN}` } }
    );
    if (!apiResponse.ok) {
        throw new Error("Error en la respuesta de la API: " + apiResponse.status);
    }
    const data = await apiResponse.json();

    return data;
}

export async function getLeagueStandings(id: number){

    const apiResponse = await fetch(
        `${API_URL}/leagues/${id}/standings`,
        { headers: { Authorization: `Token ${API_TOKEN}` } }
    );
    if (!apiResponse.ok) {
        throw new Error("Error en la respuesta de la API: " + apiResponse.status);
    }
    const data = await apiResponse.json();

    return data;
}