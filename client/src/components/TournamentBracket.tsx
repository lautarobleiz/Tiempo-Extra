import { useEffect, useMemo, useState } from "react";
import { checkResponse } from "@/libs/shared";

const rounds = [
  { id: "16", title: "16vos de final", stage: "round-of-32", matches: 16 },
  { id: "8", title: "Octavos de final", stage: "round-of-16", matches: 8 },
  { id: "4", title: "Cuartos de final", stage: "quarterfinals", matches: 4 },
  { id: "semifinals", title: "Semifinales", stage: "semifinals", matches: 2 },
  { id: "final", title: "Final", stage: "final", matches: 1 },
];

interface props {
  isUEFA: boolean;
  id: number;
}

// Un cruce = 1 o 2 partidos (ida y vuelta) entre los mismos 2 equipos
type Team = { id: number; name: string; goals: number | null };
type Tie = { a: Team; b: Team; legs: number; played: number; winnerId: number | null };

const HEADER_REM = 2.5; // alto del título de cada ronda
const SLOT_REM = 3.5; // alto de cada partido de la primera ronda
const GAP_REM = 1.5; // espacio entre cada par de partidos de la primera ronda
const VITE_API_URL = import.meta.env.VITE_API_URL;
const WINNER_CLASS = "text-neutral-200 font-bold"; // estilo del que avanza
const CHAMPION_CLASS = "text-amber-300 font-bold"; // estilo del campeón (final)
const LOSER_CLASS = "text-neutral-400"; // estilo del eliminado (un tono más apagado)
const LOGO_URL = "https://sports.bzzoiro.com/img/team";

// Logo del equipo según su id (si no hay equipo, deja un espacio para mantener la alineación)
function TeamLogo({ id, name }: { id: number | undefined; name: string }) {
  if (id == null) return <span className="size-4 shrink-0" />;
  return (
    <img
      src={`${LOGO_URL}/${id}/`}
      alt={name}
      loading="lazy"
      className="size-4 shrink-0 object-contain"
      onError={(e) => (e.currentTarget.style.visibility = "hidden")}
    />
  );
}

// Agrupa los partidos de una fase en cruces y suma los goles (marcador global)
function buildTies(matches: any[], stage: string): Tie[] {
  const groups = new Map<string, any[]>();

  for (const m of matches) {
    if (m.stage !== stage) continue;
    const key = [m.home_team_id, m.away_team_id].sort((x, y) => x - y).join("-");
    groups.set(key, [...(groups.get(key) ?? []), m]);
  }

  return [...groups.values()].map((legs) => {
    const first = legs[0];
    let goalsA = 0;
    let goalsB = 0;
    let played = 0;

    for (const m of legs) {
      if (typeof m.home_score !== "number" || typeof m.away_score !== "number") continue;
      played++;
      const aIsHome = m.home_team_id === first.home_team_id;
      goalsA += aIsHome ? m.home_score : m.away_score;
      goalsB += aIsHome ? m.away_score : m.home_score;
    }

    return {
      a: { id: first.home_team_id, name: first.home_team, goals: played ? goalsA : null },
      b: { id: first.away_team_id, name: first.away_team, goals: played ? goalsB : null },
      legs: legs.length,
      played,
      winnerId: null,
    };
  });
}

export default function Bracket({ isUEFA, id }: props) {
  const [matches, setMatches] = useState<any[]>([]);
  const [error, setError] = useState<string | null>(null);

  // La Libertadores arranca en octavos; los 16vos son solo para UEFA
  const visibleRounds = isUEFA ? rounds : rounds.slice(1);

  useEffect(() => {
    const fetchMatches = async () => {
      try {
        const response = await fetch(VITE_API_URL + "/api/leagues/matches/playoffs", {
          headers: {
            league_id: id.toString(),
          },
        });
        const data = await checkResponse(response);
        setMatches(data.results);
      } catch (error) {
        setError("Ocurrió un error al cargar los playoffs: " + error);
      }
    };

    fetchMatches();
  }, [id]);

  // Cruces de cada fase, ordenados para que los de las posiciones 2k y 2k+1
  // sean los que alimentan al cruce k de la fase siguiente
  const tiesByRound = useMemo(() => {
    const raw = visibleRounds.map((r) => buildTies(matches, r.stage));

    // Ganador de cada cruce:
    // 1) si uno de los equipos ya aparece en la ronda siguiente, ese avanzó
    //    (sirve también para definiciones por penales o tiempo extra)
    // 2) si no, y ya se jugaron todos los partidos, gana el de más goles
    raw.forEach((ties, k) => {
      const nextIds = new Set((raw[k + 1] ?? []).flatMap((n) => [n.a.id, n.b.id]));

      ties.forEach((t) => {
        const aIn = nextIds.has(t.a.id);
        const bIn = nextIds.has(t.b.id);

        if (aIn !== bIn) {
          t.winnerId = aIn ? t.a.id : t.b.id;
          return;
        }

        if (
          t.played === t.legs &&
          t.a.goals != null &&
          t.b.goals != null &&
          t.a.goals !== t.b.goals
        ) {
          t.winnerId = t.a.goals > t.b.goals ? t.a.id : t.b.id;
        }
      });
    });

    let deepest = -1;
    raw.forEach((t, idx) => {
      if (t.length > 0) deepest = idx;
    });

    const ordered: (Tie | null)[][] = raw.map((t) => t);

    // De la fase más avanzada hacia atrás: cada cruce de la siguiente fase
    // "llama" a los 2 cruces de donde salieron sus equipos
    for (let k = deepest - 1; k >= 0; k--) {
      const used = new Set<Tie>();
      const out: (Tie | null)[] = [];

      ordered[k + 1].forEach((next) => {
        if (!next) {
          out.push(null, null);
          return;
        }
        [next.a.id, next.b.id].forEach((teamId) => {
          const feeder = raw[k].find(
            (c) => !used.has(c) && (c.a.id === teamId || c.b.id === teamId)
          );
          if (feeder) used.add(feeder);
          out.push(feeder ?? null);
        });
      });

      // cruces cuyos ganadores todavía no avanzaron
      raw[k].forEach((c) => {
        if (!used.has(c)) out.push(c);
      });

      ordered[k] = out;
    }

    return ordered;
  }, [matches, isUEFA]);

  if (error) return <div className="col-span-full text-red-400">{error}</div>;

  const firstRoundMatches = visibleRounds[0].matches;
  // Alto total: título + partidos + un espacio por cada par de la primera ronda
  const totalHeightRem =
    HEADER_REM + firstRoundMatches * SLOT_REM + (firstRoundMatches / 2) * GAP_REM;

  return (
    <div className="col-span-full w-full min-w-0 overflow-x-auto scrollbar-bracket border border-emerald-800 bg-neutral-800 p-2 rounded-t-md">
      <div className="flex min-w-max" style={{ height: `${totalHeightRem}rem` }}>
        {visibleRounds.map((round, i) => {
          const nextRound = visibleRounds[i + 1];

          // Dibuja un cruce (las dos filas con equipo, logo y goles)
          const renderTie = (m: number) => {
            const tie = tiesByRound[i]?.[m] ?? null;

            const aWon = tie != null && tie.winnerId === tie.a.id;
            const bWon = tie != null && tie.winnerId === tie.b.id;
            const winnerClass = round.stage === "final" ? CHAMPION_CLASS : WINNER_CLASS;

            return (
              <div key={m} className="flex flex-1 items-center">
                <div className="relative w-70 shrink-0">
                  <div
                    className={`bg-neutral-800 text-sm flex justify-between border-t border-x border-neutral-500 rounded-t-sm px-1 py-0.5 ${
                      aWon ? winnerClass : bWon ? LOSER_CLASS : ""
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <TeamLogo id={tie?.a.id} name={tie?.a.name ?? ""} />
                      {tie?.a.name ?? "Por definir"}
                    </span>
                    <span>{tie?.a.goals ?? "-"}</span>
                  </div>

                  {tie && tie.legs > 1 && (
                    <span className="pointer-events-none absolute right-1/7 top-1/2 z-10 -translate-y-1/2 rounded-sm border border-neutral-500 bg-gray-600 px-1 text-[10px]">
                      Global
                    </span>
                  )}

                  <div
                    className={`bg-neutral-700 text-sm flex justify-between border-b border-x border-neutral-500 rounded-b-sm px-1 py-0.5 ${
                      bWon ? winnerClass : aWon ? LOSER_CLASS : ""
                    }`}
                  >
                    <span className="flex items-center gap-1.5">
                      <TeamLogo id={tie?.b.id} name={tie?.b.name ?? ""} />
                      {tie?.b.name ?? "Por definir"}
                    </span>
                    <span>{tie?.b.goals ?? "-"}</span>
                  </div>
                </div>
              </div>
            );
          };

          return (
            <div key={round.id} className="flex shrink-0">
              <div className="flex flex-col">
                <div className="bebas-neue-regular flex h-10 items-center justify-center text-center text-white font-bold text-xl bg-emerald-800 mb-10">
                  {round.title}
                </div>

                {i === 0
                  ? // Primera ronda: los partidos van de a pares, con espacio entre cada par
                    Array.from({ length: round.matches / 2 }).map((_, p) => (
                      <div
                        key={p}
                        className="flex flex-1 flex-col"
                        style={{ paddingBlock: `${GAP_REM / 2}rem` }}
                      >
                        {renderTie(p * 2)}
                        {renderTie(p * 2 + 1)}
                      </div>
                    ))
                  : Array.from({ length: round.matches }).map((_, m) => renderTie(m))}
              </div>

              {nextRound && (
                <div className="flex w-7 flex-col">
                  <div className="h-20" />
                  {Array.from({ length: nextRound.matches }).map((_, m) => (
                    <div
                      key={m}
                      className="flex-1"
                      // Solo los conectores de la primera ronda necesitan el mismo padding que los pares
                      style={{ paddingBlock: i === 0 ? `${GAP_REM / 2}rem` : 0 }}
                    >
                      <div className="relative h-full">
                        <div className="absolute bottom-1/4 left-0 top-1/4 w-1/2 border-b border-r border-t border-neutral-600" />
                        <div className="absolute left-1/2 right-0 top-1/2 border-t border-neutral-600" />
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}