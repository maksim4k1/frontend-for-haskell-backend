import type {FC} from "react";
import {Link, useLoaderData} from "react-router";
import type {TournamentGrid} from "../../data/types.ts";
import {Breadcrumbs} from "../../components";
import {ErrorLabel} from "../../components/ErrorLabel";

const calcTabSize = (match: TournamentGrid["tournamentGrid"]): number => {
  if (!match.children) return 0;
  return 1 + calcTabSize(match.children[0]);
}

const renderGrid = (match: TournamentGrid["tournamentGrid"], tabSize: number, lineSize: number) => {
  const { children, match_id, team_a, team_b, winner_id, order } = match;

  const hasChildren = !!children;

  let elems = [
    <ol key={match_id} style={{display: "flex", flexDirection: "column", marginLeft : `${170 * tabSize}px`}}>
      <b>{order + 1}</b>
      {hasChildren && <div style={{height: `${lineSize * 70 + 40}px`, bottom: 60}}></div>}
      <li className={team_a?.id === winner_id ? "winner" : ""}>
        {team_a?.name ?? <span style={{color: "#878787"}}>???</span>}
      </li>
      <li className={team_b?.id === winner_id ? "winner" : ""}>
        {team_b?.name ?? <span style={{color: "#878787"}}>???</span>}
      </li>
      {hasChildren && <div style={{height: `${lineSize * 70 + 40}px`, top: 60}}></div>}
    </ol>
  ];

  if (children) {
    elems = [
      ...renderGrid(children[0], tabSize - 1, Math.floor(lineSize / 2)),
      ...elems,
      ...renderGrid(children[1], tabSize - 1, Math.floor(lineSize / 2)),
    ]
  }

  return elems;
}

export const TournamentGridPage: FC = () => {
  const { tournamentGrid, tournament, winner }: TournamentGrid = useLoaderData();

  const line = calcTabSize(tournamentGrid);

  return <div>
    <Breadcrumbs>
      <Link to="/">Главное меню</Link>
      <Link to={`/tournaments`}>Список турниров</Link>
      {tournament && <Link to={`/tournaments/${tournament.id}`}>{tournament.name}</Link>}
    </Breadcrumbs>
    <ErrorLabel isError={!tournament} error="Турнир не найден" />
    {tournament && <>
      <h1>Турнирная сетка</h1>
      <h2>{tournament.name}</h2>
      {!winner && <Link to={`/tournaments/${tournament.id}/results`}>Добавить результаты матчей</Link>}
      <div style={{display: "flex", gap: 95, alignItems: "center", marginTop: 20}}>
        <div style={{display: "flex", marginLeft: 50, width: "fit-content", flexDirection: "column", gap: "10px"}}>
          {renderGrid(tournamentGrid, calcTabSize(tournamentGrid), line > 2 ? line : line - 1)}
        </div>
        <div style={{position: "relative"}}>
          <div style={{
            width: "100%",
            textAlign: "center",
            fontSize: "28px",
            color: "rgba(255, 255, 255, 0.08)",
            fontWeight: 600,
            fontFamily: "'Audiowide', sans-serif",
            position: "absolute",
            top: "-36px",
          }}>WINNER</div>
          <div style={{
            border: "1px solid rgba(255, 255, 255, 0.08)",
            padding: "0 10px",
            height: "30px",
            width: "150px",
            display: "flex",
            alignItems: "center",
            backgroundColor: winner ? "darkorange" : undefined,
            fontWeight: winner ? 600 : 400,
          }}>
            {winner ? winner.name : <span style={{color: "#878787"}}>???</span>}
          </div>
        </div>
      </div>
    </>}
  </div>
}