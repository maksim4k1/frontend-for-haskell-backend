import type {FC} from "react";
import { Link } from "react-router";
import {CrownIcon} from "../../assets/CrownIcon.tsx";
import {TrophyIcon} from "../../assets/TrophyIcon.tsx";

export const MainPage: FC = () => {
  return <div>
    <h1>Главное меню</h1>
    <ul style={{flexDirection: "row", gap: 72, justifyContent: "center", marginTop: 100}}>
      <Link className="main" to="/tournaments">
        <TrophyIcon/>
        TOURNAMENTS
      </Link>
      <Link className="main" to="/teams">
        <CrownIcon/>
        TEAM RATING
      </Link>
    </ul>
  </div>
}