import type {FC} from "react";
import {Link, useLoaderData} from "react-router";
import {Breadcrumbs} from "../../components";
import type {Tournament} from "../../data/types.ts";
import {mapTournamentStatus} from "../../utils/mapTournamentStatus.ts";
import {TrophyIcon} from "../../assets/TrophyIcon.tsx";
import {ErrorLabel} from "../../components/ErrorLabel";

export const TournamentPage: FC = () => {
  const {tournament, teams, winner}: Tournament = useLoaderData();

  const hasTeams = !!teams.length;

  return <div>
    <Breadcrumbs>
      <Link to="/">Главное меню</Link>
      <Link to={`/tournaments`}>Список турниров</Link>
    </Breadcrumbs>
    <ErrorLabel isError={!tournament} error="Турнир не найден" />
    {tournament && <>
      <h1>{tournament.name}</h1>
      <ul style={{marginBottom: "10px"}}>
        <p><b>Статус турнира:</b> {mapTournamentStatus(tournament.status)}</p>
        {winner && <p><b>Победитель:</b> {winner.name}</p>}
        {!hasTeams && <Link to={`/tournaments/${tournament.id}/teams`}>Добавить команды в турнир</Link>}
        {hasTeams && <Link to={`/tournaments/${tournament.id}/grid`}>Турнирная сетка</Link>}
        {hasTeams && <p>Команды, участвующие в турнире:</p>}
      </ul>
      {
        hasTeams && <table>
          <tbody>
          {teams.map((team, index) => <tr key={team.id}>
            <td>{index + 1}</td>
            <td>{team.name}</td>
          </tr>)}
          </tbody>
        </table>
      }
      <div style={{position: "absolute", right: "35vw", top: "35vh", display: "flex", justifyContent: "center"}}>
        <TrophyIcon size={320}/>
      </div>
    </>}
  </div>
}