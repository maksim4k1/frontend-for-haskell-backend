import {type FC, useState} from "react";
import {Link, useLoaderData, useNavigate, useSearchParams} from "react-router";
import {Breadcrumbs} from "../../components";
import type {Tournaments, TournamentStatus} from "../../data/types.ts";
import {mapTournamentStatus} from "../../utils/mapTournamentStatus.ts";
import {TrophyIcon} from "../../assets/TrophyIcon.tsx";

export const TournamentsPage: FC = () => {
  const tournaments: Tournaments = useLoaderData();
  const navigate = useNavigate();
  const [searchParams, setSearchParams] = useSearchParams();
  const [status, setStatus] = useState<string | null>(searchParams.get("status") ?? null);

  const onFilterHandler = (status: TournamentStatus | null) => {
    setStatus(status);

    if(status !== null) setSearchParams({status});
    else setSearchParams({ status: "" });
  }

  const isAll = status === null || (status !== "InProgress" && status !== "Pending" && status !== "Finished");

  return <div>
    <Breadcrumbs>
      <Link to="/">Главное меню</Link>
    </Breadcrumbs>
    <h1>Список турниров</h1>
    <Link to="/tournaments/new">Создать турнир</Link>
    <div style={{margin: "20px 0", display: "flex", gap: "12px"}}>
      <button className={isAll ? "active" : ""} onClick={() => onFilterHandler(null)}>Все</button>
      <button className={status === "InProgress" ? "active" : ""} onClick={() => onFilterHandler("InProgress")}>Идут сейчас</button>
      <button className={status === "Pending" ? "active" : ""} onClick={() => onFilterHandler("Pending")}>Ближайшие</button>
      <button className={status === "Finished" ? "active" : ""} onClick={() => onFilterHandler("Finished")}>Завершенные</button>
    </div>
    <table>
      <thead>
        <tr>
          <th></th>
          <th>Турнир</th>
          <th>Статус</th>
        </tr>
      </thead>
      <tbody>
      {tournaments.map((tournament, index) =>
        (<tr
          className="link"
          key={tournament.id}
          onClick={() => navigate(`/tournaments/${tournament.id}`)}
        >
          <td style={{padding: "5px 10px"}}>{index + 1}</td>
          <td style={{padding: "5px 10px"}} width={400}>{tournament.name}</td>
          <td width={150} style={{textAlign: "center", padding: "5px 10px"}}>
            {mapTournamentStatus(tournament.status)}
          </td>
        </tr>))}
      </tbody>
    </table>
    <div style={{position: "absolute", right: "35vw", top: "35vh", display: "flex", justifyContent: "center"}}>
      <TrophyIcon size={320} />
    </div>
  </div>
}
