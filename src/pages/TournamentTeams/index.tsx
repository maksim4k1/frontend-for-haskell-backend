import {type ChangeEventHandler, type FC, useState} from "react";
import {Link, useLoaderData, useNavigate} from "react-router";
import {Breadcrumbs} from "../../components";
import type {State, Team, Tournament} from "../../data/types.ts";
import axios from "axios";
import {ErrorLabel} from "../../components/ErrorLabel";

export const TournamentTeamsPage: FC = () => {
  const { tournament, teams }: {
    tournament: Tournament["tournament"];
    teams: Team[];
  } = useLoaderData();
  const [value, setValue] = useState<number[]>([]);
  const [state, setState] = useState<State>({});
  const navigate = useNavigate();

  const onChangeHandler: ChangeEventHandler<HTMLInputElement> = (event) => {
    const newValue = +event.target.value;
    const index = value.findIndex((el) => el === newValue);

    if (index === -1) {
      setValue([...value, newValue]);
    } else {
      setValue([...value.slice(0, index), ...value.slice(index + 1)])
    }
  }

  const createNewTournament = async () => {
    setState({
      ...state,
      isSuccess: false,
      isError: false,
      isLoading: true,
    })
    try {
      const request = await axios.post(`/tournaments/${tournament.id}`, value);

      if (request.data.error) {
        setState({
          ...state,
          isError: true,
          isSuccess: false,
          isLoading: false,
          error: request.data.error,
        })
      } else {
        alert("Команды успешно добавлены в турнир!")
        navigate(`/tournaments/${tournament.id}`);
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
      {tournament && <Link to={`/tournaments/${tournament.id}`}>{tournament.name}</Link>}
    </Breadcrumbs>
    <ErrorLabel isError={!tournament} error="Турнир не найден" />
    {tournament && <>
      <h1>Добавление команд в турнир</h1>
      <h2>{tournament.name}</h2>
      <div style={{marginBottom: 10}}>
        {!value.length ? "Выберите команды:" : `Команд выбрано: ${value.length}`}
      </div>
      <ul style={{gap: 5, flexDirection: "row", flexWrap: "wrap", marginBottom: 20}}>
        {teams.map((team) => (
          <label key={team.id}>
            <input type="checkbox" name="teams" value={team.id} onChange={onChangeHandler} />
            {team.name}
          </label>
        ))}
      </ul>
      <ErrorLabel error={state.error} isError={state.isError} />
      <button
        className="active"
        onClick={createNewTournament}
        disabled={state.isLoading}
      >Добавить команды</button>
      <br/>
      <p style={{marginTop: 10, color: "#878787"}}>* после добавления команд в турнир автоматически сформируется турнирная сетка</p>
    </>}
  </div>
}
