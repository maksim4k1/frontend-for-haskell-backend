import {createBrowserRouter} from "react-router";
import {
  MainPage, NewTournamentPage,
  TeamsPage,
  TournamentGridPage,
  TournamentPage,
  TournamentResultsPage,
  TournamentsPage,
  TournamentTeamsPage
} from "../pages";
import axios from "axios";

axios.defaults.baseURL = 'http://localhost:8080';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: MainPage,
  },
  {
    path: '/teams',
    loader: async () => {
      const { data } = await axios.get('/teams');
      return data;
    },
    Component: TeamsPage,
  },
  {
    path: '/tournaments',
    loader: async ({ request }) => {
      const { data } = await axios.get(`/tournaments?${request.url.split("?")[1] ?? ""}`);
      return data;
    },
    Component: TournamentsPage,
  },
  {
    path: '/tournaments/:tournamentId',
    loader: async ({ params }) => {
      const { data } = await axios.get(`/tournaments/${params.tournamentId}`);
      return data;
    },
    Component: TournamentPage,
  },
  {
    path: '/tournaments/:tournamentId/teams',
    loader: async ({ params }) => {
      const { data: teams } = await axios.get('/teams');
      const { data: tournament } = await axios.get(`/tournaments/${params.tournamentId}`);
      return {
        teams,
        tournament: tournament.tournament,
      };
    },
    Component: TournamentTeamsPage,
  },
  {
    path: '/tournaments/:tournamentId/grid',
    loader: async ({ params }) => {
      const { data: tournamentGrid } = await axios.get(`/tournaments/${params.tournamentId}/grid`);
      const { data: tournament } = await axios.get(`/tournaments/${params.tournamentId}`);
      return {
        winner: tournament.winner,
        tournament: tournament.tournament,
        tournamentGrid: tournamentGrid.tournamentGrid,
      };
    },
    Component: TournamentGridPage,
  },
  {
    path: '/tournaments/:tournamentId/results',
    loader: async ({ params }) => {
      const { data: match } = await axios.get(`/matches/${params.tournamentId}/actual`);
      const { data: tournament } = await axios.get(`/tournaments/${params.tournamentId}`);
      return {
        match,
        tournament: tournament.tournament,
      };
    },
    Component: TournamentResultsPage,
  },
  {
    path: '/tournaments/new',
    Component: NewTournamentPage,
  },
]);
