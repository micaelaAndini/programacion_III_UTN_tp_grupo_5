import { Team, TeamTheme } from '../../../core/models/team.interface';

export type AppLang = 'es' | 'en';

export interface AdminConfigData {
  teamId: string;
  lang: AppLang;
  theme: TeamTheme;
}

export interface AdminCurrentTeamData {
  team: Team;
  lang: AppLang;
}
