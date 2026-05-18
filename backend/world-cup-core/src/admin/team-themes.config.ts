export interface TeamTheme {
  primary: string;
  secondary: string;
  accent: string;
  dark: string;
  textLight: string;
  textDark: string;
}

export const GENERIC_THEME: TeamTheme = {
  primary: "#455A64",
  secondary: "#607D8B",
  accent: "#90A4AE",
  dark: "#263238",
  textLight: "#FFFFFF",
  textDark: "#212121",
};

const TEAM_CONFIGS = {
  arg: {
    primary: "#74ACDF",
    secondary: "#FFFFFF",
    accent: "#4A90C4",
    dark: "#2E6DA8",
    textLight: "#FFFFFF",
    textDark: "#0A1628",
  },

  bra: {
    primary: "#009C3B",
    secondary: "#FEDD00",
    accent: "#002776",
    dark: "#006929",
    textLight: "#FFFFFF",
    textDark: "#001A0D",
  },

  uru: {
    primary: "#5B9BD5",
    secondary: "#FFFFFF",
    accent: "#1A3A6B",
    dark: "#2D5F9A",
    textLight: "#FFFFFF",
    textDark: "#0A1628",
  },

  esp: {
    primary: "#AA151B",
    secondary: "#F1BF00",
    accent: "#F1BF00",
    dark: "#7A0F13",
    textLight: "#FFFFFF",
    textDark: "#2A0004",
  },

  fra: {
    primary: "#002395",
    secondary: "#FFFFFF",
    accent: "#ED2939",
    dark: "#001569",
    textLight: "#FFFFFF",
    textDark: "#000A30",
  },

  ger: {
    primary: "#2A2A2A",
    secondary: "#FFFFFF",
    accent: "#DD0000",
    dark: "#111111",
    textLight: "#FFFFFF",
    textDark: "#111111",
  },

  eng: {
    primary: "#CF081F",
    secondary: "#FFFFFF",
    accent: "#00247D",
    dark: "#9A0616",
    textLight: "#FFFFFF",
    textDark: "#2A0005",
  },
};

export function getTeamTheme(teamId: string): TeamTheme {
  return TEAM_CONFIGS[teamId] || GENERIC_THEME;
}
