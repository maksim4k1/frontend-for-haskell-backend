import {type ChangeEventHandler, type FC, useState} from "react";
import {Link, useLoaderData, useNavigate} from "react-router";
import {Breadcrumbs} from "../../components";
import type {Match, State, Tournament} from "../../data/types.ts";
import axios from "axios";
import {ErrorLabel} from "../../components/ErrorLabel";

export const TournamentResultsPage: FC = () => {
  const { tournament, match }: {
    tournament: Tournament["tournament"];
    match: Match;
  } = useLoaderData();
  const [actualMatch, setActualMatch] = useState<Match>(match);
  const [value, setValue] = useState<number | null>(null);
  const [state, setState] = useState<State>({});
  const navigate = useNavigate();

  const onChangeHandler: ChangeEventHandler<HTMLInputElement> = (event) => {
    setValue(+(event.target.value));
  }

  const setMatchResult = async () => {
    setState({
      ...state,
      isSuccess: false,
      isError: false,
      isLoading: true,
    })
    try {
      const request = await axios.post(`/matches/${tournament.id}`, {
        winner_team_id: value,
      });

      if (request.data.error) {
        setState({
          ...state,
          isError: true,
          isSuccess: false,
          isLoading: false,
          error: request.data.error,
        });
      } else {
        alert(`Победитель в матче #${actualMatch.match.order + 1}: ${
          actualMatch.team_a.id === value ? actualMatch.team_a.name : actualMatch.team_b.name
        }`);
        setValue(null);

        if (request.data.match === null) {
          navigate(`/tournaments/${tournament.id}/grid`);
        } else {
          setActualMatch(request.data);
        }
        setState({
          ...state,
          isError: false,
          isSuccess: true,
          isLoading: false,
        });
      }
    } catch {
      setState({
        ...state,
        isError: true,
        isSuccess: false,
        isLoading: false,
      })
    }
  }

  return <div>
    <Breadcrumbs>
      <Link to="/">Главное меню</Link>
      <Link to={`/tournaments`}>Список турниров</Link>
      {tournament && <>
        <Link to={`/tournaments/${tournament.id}`}>{tournament.name}</Link>
        <Link to={`/tournaments/${tournament.id}/grid`}>Турнирная сетка</Link>
      </>}
    </Breadcrumbs>
    <ErrorLabel isError={!tournament} error="Турнир не найден" />
    {tournament && <>
      <h1>Добавление результатов матчей</h1>
      <h2>{tournament.name}</h2>
      <h3>MATCH #{actualMatch.match.order + 1}</h3>
      <div style={{margin: "0 0 140px", display: "flex", alignItems: "center", gap: 24, justifyContent: "center"}}>
        <strong>
          <span>Team A</span>
          <div>{actualMatch.team_a.name}</div>
          <span><b>rating:</b> {Math.floor(actualMatch.team_a.rating * 10) / 10}</span>
        </strong>
        <div style={{
          color: "rgba(255, 255, 255, 0.08)",
          fontSize: 48,
          fontWeight: 400,
          fontFamily: "\"Audiowide\", sans-serif",
        }}>VS</div>
        <strong>
          <span>Team B</span>
          <div>{actualMatch.team_b.name}</div>
          <span><b>rating:</b> {Math.floor(actualMatch.team_b.rating * 10) / 10}</span>
        </strong>
      </div>
      <h2 style={{textAlign: "center"}}>Выберите победителя</h2>
      <div style={{display: "flex", justifyContent: "center", gap: 24}}>
        <label style={{justifyContent: "center", width: 200, height: 55, fontSize: 20, fontWeight: 600}}>
          <input
            type="radio"
            name="winner"
            value={actualMatch.team_a.id}
            checked={actualMatch.team_a.id === value}
            onChange={onChangeHandler}
          />
          {actualMatch.team_a.name}
        </label>
        <label style={{justifyContent: "center", width: 200, height: 55, fontSize: 20, fontWeight: 600}}>
          <input
            type="radio"
            name="winner"
            value={actualMatch.team_b.id}
            checked={actualMatch.team_b.id === value}
            onChange={onChangeHandler}
          />
          {actualMatch.team_b.name}
        </label>
      </div>
      <div style={{display: "flex", justifyContent: "center", gap: 16, marginTop: 20}}>
        <button className="secondary" onClick={() => navigate(`/tournaments/${tournament.id}/grid`)}>Завершить</button>
        <button
          className="active"
          onClick={setMatchResult}
          disabled={state.isLoading || value === null}
        >Сохранить</button>
      </div>
    </>}
  </div>
}
