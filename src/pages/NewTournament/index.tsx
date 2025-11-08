import {type ChangeEventHandler, type FC, useState} from "react";
import {Link, useNavigate} from "react-router";
import {Breadcrumbs} from "../../components";
import type {State} from "../../data/types.ts";
import axios from "axios";
import {ErrorLabel} from "../../components/ErrorLabel";
import {TrophyIcon} from "../../assets/TrophyIcon.tsx";

export const NewTournamentPage: FC = () => {
  const [value, setValue] = useState<string>("");
  const [state, setState] = useState<State>({});
  const navigate = useNavigate();

  const onChangeHandler: ChangeEventHandler<HTMLInputElement> = (event) => {
    setValue(event.target.value)
  }

  const createNewTournament = async () => {
    setState({
      ...state,
      isSuccess: false,
      isError: false,
      isLoading: true,
    })
    try {
      const request = await axios.post("/tournaments", {
        tournamentName: value,
      });

      if (request.data.error) {
        setState({
          ...state,
          isError: true,
          isSuccess: false,
          isLoading: false,
          error: request.data.error,
        })
      } else {
        alert("Турнир успешно создан!")
        navigate(`/tournaments/${request.data.id}`);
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
    </Breadcrumbs>
    <h1>Новый турнир</h1>
    <div style={{display: "flex", gap: 8, flexDirection: "column", marginBottom: 20}}>
      <div>Название турнира</div>
      <input
        id="tournamentName"
        type="text"
        placeholder="Введите название турнира"
        value={value}
        onChange={onChangeHandler}
      />
    </div>
    <ErrorLabel error={state.error} isError={state.isError} />
    <button
      className="active"
      onClick={createNewTournament}
      disabled={state.isLoading || value === ""}
    >Создать турнир</button>
    <div style={{position: "absolute", right: "35vw", top: "35vh", display: "flex", justifyContent: "center"}}>
      <TrophyIcon size={320} />
    </div>
  </div>
}
