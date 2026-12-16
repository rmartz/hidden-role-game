import {
  BAD_CARDS_FOR_SPECIAL_BAD_WIN,
  SecretVillainPhase,
  SpecialActionType,
  SvBoardPreset,
} from "./types";

export const SECRET_VILLAIN_COPY = {
  actionGate: {
    begin: "Begin",
    description: "Take the device, then tap below when ready.",
    heading: "It's your turn",
  },
  board: {
    badTrack: "Bad Policies",
    failedElections: "Failed Elections",
    goodTrack: "Good Policies",
    powerLabels: {
      [SpecialActionType.InvestigateTeam]: "Investigate",
      [SpecialActionType.PolicyPeek]: "Policy Peek",
      [SpecialActionType.SpecialElection]: "Special Election",
      [SpecialActionType.Shoot]: "Shoot",
    } satisfies Record<SpecialActionType, string>,
    vetoUnlocked: "Veto Power Unlocked",
  },
  boardPresets: {
    [SvBoardPreset.Custom]: "Custom",
    [SvBoardPreset.Default]: "Default",
    [SvBoardPreset.Large]: "9–10 Players",
    [SvBoardPreset.Medium]: "7–8 Players",
    [SvBoardPreset.Small]: "5–6 Players",
  } satisfies Record<SvBoardPreset, string>,
  boardScreen: {
    chancellor: "Chancellor",
    currentPhase: "Current Phase",
    eliminated: "Eliminated Players",
    heading: "Game Board",
    noEliminated: "None",
    phaseLabels: {
      [SecretVillainPhase.ElectionNomination]: "Election: Nomination",
      [SecretVillainPhase.ElectionVote]: "Election: Voting",
      [SecretVillainPhase.PolicyPresident]: "Policy: President",
      [SecretVillainPhase.PolicyChancellor]: "Policy: Chancellor",
      [SecretVillainPhase.SpecialAction]: "Presidential Power",
      [SecretVillainPhase.SpecialBadReveal]: "Identity Checkpoint",
    } satisfies Record<SecretVillainPhase, string>,
    president: "President",
  },
  election: {
    allVoted: "All votes cast.",
    alreadyVoted: "Vote cast. Waiting for others…",
    castVote: "Cast your vote",
    chaosWarning:
      "This is the final election before a policy is enacted automatically!",
    confirmNomination: "Nominate",
    failedElectionWarning: (count: number, threshold: number) =>
      `${String(count)} of ${String(threshold)} failed elections. If the next election fails, a policy will be enacted automatically.`,
    // `no` and `yes` are the fallback labels when no theme provides vote
    // labels. The Default theme intentionally mirrors these values; the two
    // are independent so each can evolve without affecting the other.
    no: "No",
    nominationHeading: "Nomination",
    nominationInstructions: (presidentName: string) =>
      `${presidentName} is selecting a Chancellor.`,
    resolveVote: "Reveal Results",
    resultFailed: "Election Failed",
    resultPassed: "Election Passed",
    selectChancellor: "Select Chancellor",
    voteHeading: "Election",
    voteInstructions: (presidentName: string, chancellorName: string) =>
      `President: ${presidentName} · Chancellor: ${chancellorName}`,
    waitingForPlayers: (names: string[]) => `Waiting for ${names.join(", ")}…`,
    waitingForVotes: "Waiting for all players to vote…",
    yes: "Yes",
  },
  eliminated: "You have been eliminated.",
  gameOver: {
    badWins: "Bad Team Wins!",
    defeat: "Game Over",
    goodWins: "Good Team Wins!",
    returnToLobby: "Return to Lobby",
    returnToLobbyError: "Failed to return to lobby. Please try again.",
    rolesRevealHeading: "Role Reveals",
    victory: "Victory!",
    victoryConditions: {
      badPolicy: (badTeam: string) => `${badTeam} policy victory`,
      chaos: (winningTeam: string) =>
        `Government in chaos — ${winningTeam} wins`,
      goodPolicy: (goodTeam: string) => `${goodTeam} policy victory`,
      goodShoot: (specialBadRole: string) => `${specialBadRole} eliminated`,
      specialBadElected: (specialBadRole: string) =>
        `${specialBadRole} elected Chancellor`,
    },
  },
  policy: {
    acceptVeto: "Accept Veto",
    badCard: "Bad",
    chancellorHeading: "Policy Phase — Chancellor",
    chancellorInstructions:
      "The President passed you 2 policy cards. Play 1 policy.",
    discard: "Discard",
    goodCard: "Good",
    play: "Play",
    presidentDraw: "Draw",
    presidentDrawInstructions: "Draw 3 policy cards from the deck.",
    presidentHeading: "Policy Phase — President",
    presidentInstructions:
      "You drew 3 policy cards. Discard 1 and pass 2 to the Chancellor.",
    presidentVetoPrompt: "The Chancellor has proposed a veto.",
    proposeVeto: "Propose Veto",
    rejectVeto: "Reject Veto",
    vetoAccepted: "Veto accepted. Both cards discarded.",
    vetoAvailable: "Veto power is available.",
    vetoProposed: "Veto proposed. Waiting for the President…",
    vetoRejected: "Veto rejected. You must play a card.",
    waitingForChancellor: (name: string) => `Waiting for ${name} (Chancellor)…`,
    waitingForPresident: (name: string) => `Waiting for ${name} (President)…`,
  },
  specialAction: {
    done: "Done",
    heading: "Presidential Power",
    investigateConfirm: "Investigate",
    investigateConsent: (presidentName: string) =>
      `${presidentName} (President) is investigating your loyalty.`,
    investigateHeading: "Investigate Loyalty",
    investigateInstructions:
      "Select a player to investigate their party membership.",
    investigateResult: (playerName: string, team: string) =>
      `${playerName} is on the ${team} team.`,
    investigateReveal: "Reveal",
    investigateWaitingConsent: (playerName: string) =>
      `Waiting for ${playerName} to reveal…`,
    policyPeekCardsRevealed: "These are the top 3 cards of the policy deck.",
    policyPeekConfirm: "Done",
    policyPeekHeading: "Policy Peek",
    policyPeekInstructions:
      "You may secretly look at the top 3 cards of the policy deck.",
    policyPeekReveal: "Peek",
    shootConfirm: "Execute",
    shootHeading: "Execution",
    shootInstructions: "Select a player to execute.",
    specialElectionConfirm: "Appoint",
    specialElectionHeading: "Special Election",
    specialElectionInstructions: "Select a player to be the next President.",
  },
  specialBadReveal: {
    chancellorHeading: "Confirm Your Identity",
    chancellorInstructions: (
      specialBadRoleName: string,
      badPolicyLabel: string,
    ) =>
      `You have been elected Chancellor while ${String(BAD_CARDS_FOR_SPECIAL_BAD_WIN)}+ ${badPolicyLabel} are in play. Are you ${specialBadRoleName}?`,
    confirmButton: (specialBadRoleName: string) =>
      `Confirm — I am not ${specialBadRoleName}`,
    continueButton: "Continue",
    outcomeConfirmed: (chancellorName: string, specialBadRoleName: string) =>
      `${chancellorName} confirmed they are not ${specialBadRoleName}.`,
    outcomeHeading: "Identity Check Result",
    outcomeRevealed: (
      chancellorName: string,
      specialBadRoleName: string,
      badTeamLabel: string,
    ) =>
      `${chancellorName} revealed as ${specialBadRoleName} — ${badTeamLabel} wins!`,
    revealButton: (specialBadRoleName: string) =>
      `Reveal — I am ${specialBadRoleName}`,
    waitingHeading: "Identity Checkpoint",
    waitingMessage: (chancellorName: string) =>
      `Waiting for ${chancellorName} to confirm their identity…`,
  },
  spectating: "You are spectating.",
  starting: {
    badTeamDescription:
      "These players are on the Bad team. One of them is the Special Bad — they raised their thumb but kept their eyes closed.",
    badTeamHeading: "Your Allies",
    gameStartsIn: "Game begins in",
    goodTeamMessage:
      "Close your eyes and wait. The Bad team is identifying each other.",
    heading: "Game Starting",
    specialBadAllyDescription: "This player is on the Bad team.",
    specialBadMarker: "(Special Bad)",
    specialBadMessage:
      "Close your eyes and raise your thumb. The other Bad players will see you.",
    yourRole: (roleName: string) => `You are ${roleName}.`,
  },
} as const;
