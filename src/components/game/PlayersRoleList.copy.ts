import { AvalonRole } from "@/lib/game/modes/avalon/roles";
import { SecretVillainRole } from "@/lib/game/modes/secret-villain/roles";
import { WerewolfRole } from "@/lib/game/modes/werewolf/roles";

export const PLAYER_VISIBILITY_COPY = {
  awareOfDescription:
    "You know these players share your allegiance, but not their specific roles.",
  awareOfHeading: "Players you are aware of",
  /** Appended to the wolf pack description when a Lone Wolf could be in the game. */
  loneWolfWarning: " Not all may be committed to the pack.",
  revealedHeading: "Revealed roles",
  wakePartnerDescription:
    "These players share your night phase. You do not know their specific roles.",
  wakePartnerHeading: "Players who wake with you",
} as const;

/**
 * Role-specific overrides for visibility section headings and descriptions.
 * Keyed by role ID (WerewolfRole or SecretVillainRole).
 */
export const ROLE_VISIBILITY_OVERRIDES_COPY = {
  [WerewolfRole.Werewolf]: {
    wakePartnerDescription: "These players hunt with you at night.",
    wakePartnerHeading: "Your pack",
  },
  [WerewolfRole.WolfCub]: {
    wakePartnerDescription: "These players hunt with you at night.",
    wakePartnerHeading: "Your pack",
  },
  [WerewolfRole.Mason]: {
    awareOfDescription:
      "You trust these players completely — they are on your side.",
    awareOfHeading: "Your fellow Masons",
  },
  [WerewolfRole.Sentinel]: {
    awareOfDescription:
      "You know who the Seer is. Protect their identity at all costs.",
    awareOfHeading: "The Seer",
  },
  [WerewolfRole.Minion]: {
    awareOfDescription:
      "You know who the werewolves are, but they do not know you.",
    awareOfHeading: "Those whom you serve",
  },
  [WerewolfRole.LoneWolf]: {
    wakePartnerDescription:
      "These players hunt with you at night, but you walk alone.",
    wakePartnerHeading: "The pack",
  },
  [WerewolfRole.Executioner]: {
    awareOfDescription:
      "Convince the village to vote this player out at trial to win.",
    awareOfHeading: "Your target",
  },
  [SecretVillainRole.Bad]: {
    awareOfDescription:
      "You know who is on the Bad team and who the Special Bad is.",
    awareOfHeading: "Your allies",
  },
  [AvalonRole.Percival]: {
    awareOfDescription:
      "One of these players is Merlin. The other may be Morgana.",
    awareOfHeading: "Merlin or Morgana",
  },
  [AvalonRole.Merlin]: {
    awareOfDescription: "These players are Evil. Do not reveal that you know.",
    awareOfHeading: "The Evil team",
  },
  [AvalonRole.MinionOfMordred]: {
    awareOfDescription: "These players are on the Evil team.",
    awareOfHeading: "Your allies",
  },
  [AvalonRole.Assassin]: {
    awareOfDescription: "These players are on the Evil team.",
    awareOfHeading: "Your allies",
  },
  [AvalonRole.Morgana]: {
    awareOfDescription: "These players are on the Evil team.",
    awareOfHeading: "Your allies",
  },
  [AvalonRole.Mordred]: {
    awareOfDescription: "These players are on the Evil team.",
    awareOfHeading: "Your allies",
  },
} as const;
