export type State = {
  isLoading?: boolean;
  isSuccess?: boolean;
  isError?: boolean;
  error?: string;
}

export type Team = {
  id: number;
  name: string;
  rating: number;
};

export type TournamentStatus = "InProgress" | "Pending" | "Finished";

export type Tournaments = {
  id: number;
  name: string;
  status: TournamentStatus;
}[];

export type Tournament = {
  teams: Team[];
  winner: Team | null;
  tournament: Tournaments[number];
}

export type Match = {
  match: {
    id: number;
    order: number;
    parent_match_id: number;
    team_a_id: number;
    team_b_id: number;
    tournament_id: number;
    winner: number | null;
  };
  team_a: Team;
  team_b: Team;
}

export type TournamentGrid = {
  winner: Tournament["winner"];
  tournamentGrid: {
    children: TournamentGrid["tournamentGrid"][] | null;
    match_id: number;
    order: number;
    team_a: Team | null;
    team_b: Team | null;
    winner_id: number | null;
  }
  tournament: Tournament["tournament"];
}
