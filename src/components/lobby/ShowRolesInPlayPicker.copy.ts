import { ShowRolesInPlay } from "@/lib/types";

export const SHOW_ROLES_IN_PLAY_PICKER_COPY = {
  label: "Show roles in play",
  options: {
    [ShowRolesInPlay.AssignedRolesOnly]: {
      description:
        "Players see which roles were assigned, but not how many are in play.",
      title: "Assigned roles",
    },
    [ShowRolesInPlay.ConfiguredOnly]: {
      description:
        "Players see which roles were configured, but not if they were assigned or how many are in play.",
      title: "Configured only",
    },
    [ShowRolesInPlay.None]: {
      description:
        "Players cannot see which roles were configured for this game.",
      title: "None",
    },
    [ShowRolesInPlay.RoleAndCount]: {
      description:
        "Players see how many of each roles were assigned for the game.",
      title: "Role and count",
    },
  },
} as const satisfies {
  label: string;
  options: Record<ShowRolesInPlay, { description: string; title: string }>;
};
