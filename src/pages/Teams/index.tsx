import type {FC} from "react";
import {Link, useLoaderData} from "react-router";
import {Breadcrumbs} from "../../components";
import type {Team} from "../../data/types.ts";
import {CrownIcon} from "../../assets/CrownIcon.tsx";

export const TeamsPage: FC = () => {
  const teams: Team[] = useLoaderData();

  return <div>
    <Breadcrumbs>
      <Link to="/">Главное меню</Link>
    </Breadcrumbs>
    <h1>Рейтинг команд</h1>
    <table>
      <thead>
      <tr>
        <th></th>
        <th>Команда</th>
        <th>Рейтинг</th>
      </tr>
      </thead>
      <tbody className="teams">
      {teams.map((team, index) => <tr key={team.id}>
        <td>{index + 1}</td>
        <td width={250}>{team.name}</td>
        <td width={150} style={{textAlign: "center"}}>{Math.floor(team.rating * 10) / 10}</td>
      </tr>)}
      </tbody>
    </table>
    <div style={{position: "absolute", right: "35vw", top: "35vh", display: "flex", justifyContent: "center"}}>
      <CrownIcon size={320} />
    </div>
  </div>
}