export const SECRET_VILLAIN_CONFIG_PANEL_COPY = {
  badCardSlotLabel: (n: number) => `Bad Card #${String(n)}`,
  badCardSlotLocked: "locked",
  boardPresetLabel: "Board Preset",
  customBoardHeading: "Custom Board Powers",
  includeBoardDescription:
    "Adds a shared-display observer who sees the game board but no role assignments.",
  includeBoardLabel: "Include Board player",
  powerInvestigateTeam: "Investigate Team",
  powerNone: "None",
  powerPolicyPeek: "Policy Peek",
  powerSpecialElection: "Special Election",
  themeLabel: "Theme",
} as const;
