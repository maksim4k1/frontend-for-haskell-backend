import type {TournamentStatus} from "../data/types.ts";

export const mapTournamentStatus = (status: TournamentStatus) => {
  if (status === "Pending") return "Не начался";
  if (status === "InProgress") return "Идёт";
  if (status === "Finished") return "Завершен";
}