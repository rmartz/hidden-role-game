import { NightOutcomeEffect } from "./services/night-outcome";
import { WerewolfWinner } from "./utils/win-condition";

/**
 * User-facing copy strings for the Werewolf game mode.
 * Interpolated strings are expressed as functions returning strings.
 */
export const WEREWOLF_COPY = {
  altruist: {
    attackedHeading: "Choose a player to save:",
    attackedIntro:
      "The following players are under attack. You may sacrifice yourself to save one of them.",
    dayAnnouncement: (altruistName: string, savedName: string) =>
      `${altruistName} was killed saving ${savedName} from attack.`,
    noAttacks: "No one is under attack tonight.",
    saveButton: (name: string) => `Save ${name}`,
    savingButton: (name: string) => `Saving ${name}`,
  },
  confirmButton: {
    actionConfirmed: "Action confirmed. Wait for the Narrator to continue.",
    confirm: "Confirm",
    groupConsensus: "All group members must agree on the same target",
    makeSelection: "Make a selection first",
    skip: "Skip",
  },
  count: {
    leftCount: (n: number) =>
      `Left half: ${String(n)} werewolf${n === 1 ? "" : "s"}`,
    resultHeading: "Werewolves by half:",
    rightCount: (n: number) =>
      `Right half: ${String(n)} werewolf${n === 1 ? "" : "s"}`,
  },
  day: {
    gameUnderway: "The game is underway.",
    protected: (name: string) =>
      `${name} was attacked last night but was saved by a protector.`,
    title: "Hidden Role Game",
    toughGuySurvived:
      "You were attacked last night but survived because of your Tough Guy ability. You are now vulnerable.",
    youAreEliminated: "You have been eliminated.",
  },
  elusiveSeer: {
    noVillagers: "There are no plain Villagers in this game.",
    villagerListHeading: "You see the following Villagers:",
  },
  evilEmpath: {
    adjacentResult: "Yes — the Seer is adjacent to a Werewolf.",
    notAdjacentResult: "No — the Seer is not adjacent to a Werewolf.",
    revealedToWerewolves: (result: boolean) =>
      result
        ? "The Evil Empath revealed: Seer was adjacent to a Werewolf."
        : "The Evil Empath revealed: Seer was not adjacent to a Werewolf.",
    waitingForResult: "Waiting for the Narrator to reveal the result.",
  },
  executioner: {
    yourTarget: (name: string) =>
      `Your target: ${name}. Convince the village to put them on trial.`,
  },
  exposer: {
    abilityUsed: "You have already used your Exposer ability this game.",
    nightSummary: (playerName: string, roleName: string) =>
      `${playerName} was exposed to be the ${roleName}.`,
  },
  gameOver: {
    defeat: "Game Over",
    draw: "Draw",
    endGame: "End Game",
    returnToLobby: "Return to Lobby",
    returnToLobbyError: "Failed to return to lobby. Please try again.",
    rolesRevealHeading: "Final Roles",
    victory: "Victory!",
    victoryConditions: {
      [WerewolfWinner.Arsonist]: "By elimination",
      [WerewolfWinner.Village]: "By elimination",
      [WerewolfWinner.Werewolves]: "By elimination",
      [WerewolfWinner.Tanner]: "Tanner eliminated",
      [WerewolfWinner.Draw]: "All players eliminated simultaneously",
      [WerewolfWinner.Chupacabra]: "By elimination",
      [WerewolfWinner.Dracula]: "3 wives survived a full cycle",
      [WerewolfWinner.Illuminati]: "Survived to the final 3",
      [WerewolfWinner.LoneWolf]: "By elimination",
      [WerewolfWinner.Mercenary]: "Bribed player on winning team",
      [WerewolfWinner.Spoiler]: "Spoiler stole the victory",
      [WerewolfWinner.Executioner]: "Executioner's target eliminated",
      [WerewolfWinner.Zombie]: "Infected outnumber the healthy",
    } satisfies Record<WerewolfWinner, string>,
    winnerLabel: (winner: string) =>
      `${winner === (WerewolfWinner.Werewolves as string) ? "Evil" : winner} Won`,
    winnerLabelWithMercenary: (winner: string) =>
      `${winner === (WerewolfWinner.Werewolves as string) ? "Evil" : winner} Won (Mercenary also wins)`,
  },
  ghost: {
    clueAlreadySubmitted: "You have already left a clue this turn.",
    clueHeading: "Leave a clue for the living",
    clueInputLabel: "Clue (max 20 characters)",
    clueInputPlaceholder: "Enter a word or letter…",
    clueListHeading: "Ghost Clues",
    clueSubmitButton: "Submit Clue",
    clueTurn: (turn: number, clue: string) => `Turn ${String(turn)}: ${clue}`,
    nightObserverHeading: "Observing the night…",
    nightObserverSubtext:
      "As a Ghost you can watch all activity, but cannot act.",
    targetNone: "—",
    targetSkipped: "skipped",
  },
  glossary: {
    dialogTitle: "Role Glossary",
    openButton: "View Glossary",
    otherCategoryLabel: "Other",
  },
  hunter: {
    revengeConfirm: "Confirm Revenge Kill",
    revengePrompt: (hunterName: string) =>
      `${hunterName} has been eliminated and may take one player down with them. Select the revenge target.`,
    revengeTitle: "Hunter's Revenge",
  },
  hypnotize: {
    nightSummary:
      "You were hypnotized by the Mummy last night. Your trial vote will automatically mirror theirs.",
  },
  illuminati: {
    narratorRevealHeading: "Reveal all roles to the Illuminati:",
    revealUnconfirmed:
      "Role list has not been revealed to the Illuminati player",
    rolesListHeading: "All player roles:",
    waitingForNarrator: "Waiting for the Narrator to reveal roles…",
  },
  illusionArtist: {
    narratorFlipAnnotation: (actual: string) =>
      `Flipped from actual: ${actual}`,
    narratorTargetLabel: (name: string) => `Illusion Artist targeted: ${name}`,
    targetLabel: "Illusion target",
  },
  insomniac: {
    leftActed: (name: string) => `Left neighbor (${name}): woke and acted`,
    leftDidNotAct: (name: string) =>
      `Left neighbor (${name}): did not wake or act`,
    rightActed: (name: string) => `Right neighbor (${name}): woke and acted`,
    rightDidNotAct: (name: string) =>
      `Right neighbor (${name}): did not wake or act`,
  },
  kill: {
    button: "Kill",
    confirmAction: "Kill",
    confirmCancel: "Cancel",
    confirmDescription: (name: string) =>
      `${name} will be immediately eliminated. This cannot be undone.`,
    confirmTitle: "Kill player?",
  },
  mason: {
    narratorWarning:
      "There are Mason characters in this game. If any player mentions Masons or implies they are one, smite them during the night.",
    nonMasonWarning:
      "Rumors exist that there are members of a secretive group called the Masons among you, but do not even mention its name — mysterious threats lurk everywhere.",
    playerWarning:
      "Do not let anyone else know you are a Mason — mysterious threats lurk everywhere.",
  },
  mentalist: {
    chooseSecondTarget: "Choose a second target",
    differentTeams: "on different teams",
    narratorNoTargets: "Select a player to investigate",
    narratorOneTarget: "Select a second player to compare",
    narratorTwoTargets: (first: string, second: string) =>
      `Investigate if ${first} and ${second} are on the same team`,
    sameTeam: "on the same team",
    yourTargets: "Your targets",
  },
  mercenary: {
    chooseBribeTarget: "Select a player to bribe",
    chooseProtectTarget: "Select a player to protect",
    narratorBribeMode: "Mercenary is charged — Bribe mode.",
    narratorProtectMode: "Mercenary is in Protect mode.",
  },
  mirrorcaster: {
    attackMode:
      "Attack Mode — Your charge is ready. Choose a player to attack.",
    narratorAttackMode: "Mirrorcaster is charged — Attack mode.",
    narratorProtectMode: "Mirrorcaster is in Protect mode.",
    protectMode: "Protect Mode — Choose a player to shield.",
  },
  monarch: {
    choosePlayerToKnight: "Choose a player to Knight",
    knighthoodsRemaining: (remaining: number) =>
      `Knighthoods remaining: ${String(remaining)}`,
    outOfKnighthoods: "You have used all of your Knighthoods for the game.",
  },
  mysticSeer: {
    resultPrefix: "is",
  },
  narrator: {
    bypassAbility: "Override",
    currentlyAwake: "Currently awake:",
    exposerRevealLabel: (playerName: string, roleName: string) =>
      `Exposer revealed: ${playerName} is the ${roleName}`,
    investigationResultLabel: "Investigation result:",
    investigationResultRevealed: "Result revealed to player.",
    investigationUnrevealed:
      "Investigation result has not been revealed to the player",
    mentalistDifferentTeams: "on different teams",
    mentalistSameTeam: "on the same team",
    nextOutcomeHint: (name: string, effect: string) =>
      `Next: ${name} (${effect})`,
    nextRole: "Next Role",
    nightTitle: (turn: number, phase: number, total: number) =>
      `Night — Turn ${String(turn)} (${String(phase)}/${String(total)})`,
    oneEyedSeerLockedLabel: (playerName: string) =>
      `One-Eyed Seer is locked onto ${playerName}.`,
    pauseTimer: "Pause",
    playerUnconfirmed: "Player has not confirmed their choice",
    restoreAbility: "Restore Ability",
    resumeTimer: "Resume",
    revealEffect: {
      [NightOutcomeEffect.Hangover]: "hangover",
      [NightOutcomeEffect.Hypnotized]: "hypnotized",
      [NightOutcomeEffect.Killed]: "killed",
      [NightOutcomeEffect.Silenced]: "silenced",
    },
    revealNextOutcome: (name: string) => `Reveal — ${name}`,
    revealToPlayer: "Reveal to player",
    seerAlignmentStatus: (isWerewolf: boolean) =>
      isWerewolf ? "Werewolf" : "Not a Werewolf",
    smite: "Smite",
    startDay: "Start the Day",
    teamStatus: (isWerewolfTeam: boolean) =>
      isWerewolfTeam ? "Evil" : "not Evil",
  },
  night: {
    currentlyAwake: (label: string, players: string) =>
      players
        ? `Currently awake: ${label} (${players})`
        : `Currently awake: ${label}`,
    eliminatedNight: [
      "Respectful spookiness ensues.",
      "It's 10pm, do you know where your kids are?",
      "Please haunt responsibly.",
      "First time?",
    ],
    priestWardActive:
      "Your ward is still active. There is nothing for you to do tonight.",
    priestWardConfirm: "Acknowledge",
    stopPeeking: [
      "Stop peeking, you dirty cheater.",
      "If you can read this your eyes are open.",
      "Ask your narrator if 'your eyes are open' is right for you.",
      '"Good at following instructions", huh?',
    ],
    wakeUp: "Wake up and take your action.",
    witchAbilityUsed:
      "The Witch has already used their special ability this game.",
    yourTurn: "It's Your Turn",
  },
  nomination: {
    heading: "Nominate for Trial",
    nominateButton: (name: string) => `Nominate ${name}`,
    nominatedBy: (name: string) => `Nominated by ${name}`,
    nominateSectionHeading: "Nominate a player",
    secondButton: (name: string) => `Second ${name}`,
    secondSectionHeading: "Second a nomination",
    subtitle:
      "Nominate a player to accuse them. A seconded nomination triggers a trial.",
    withdrawButton: "Withdraw Nomination",
    youAreNominated: (name: string) => `You have been nominated by ${name}.`,
    yourNomination: "Your nomination",
  },
  oldMan: {
    peacefulDeath: (playerName: string) =>
      `${playerName} died peacefully in their sleep.`,
  },
  oneEyedSeer: {
    locked: (name: string) =>
      `You are locked onto ${name}. You cannot investigate anyone else until they are eliminated.`,
  },
  playerLists: {
    activePlayers: (count: number) => `Active Players (${String(count)})`,
    eliminated: (count: number) => `Eliminated (${String(count)})`,
    none: "None",
    noneYet: "None yet",
    youSuffix: "(You)",
  },
  roleDisplay: {
    roleInfoLabel: "Role info",
    roleRevealed: (roleName: string, teamLabel: string) =>
      `${roleName} (${teamLabel})`,
    showRole: "Show role",
    yourRole: "Your Role",
  },
  silence: {
    cannotNominate: "You are silenced and cannot nominate.",
    nightSummary:
      "You were silenced last night. You cannot speak — at all, in person — or nominate and vote today.",
  },
  smite: {
    confirmAction: "Smite",
    confirmCancel: "Cancel",
    confirmDayDescription: (name: string) =>
      `${name} will be marked for elimination at the end of the next night. This bypasses all protections.`,
    confirmDescription: (name: string) =>
      `${name} will be killed by mysterious forces at the start of day. This bypasses all protections.`,
    confirmTitle: "Smite player?",
    effect: "attacked by mysterious forces",
    undo: "Undo Smite",
  },
  swapper: {
    narratorNoTargets: "Select a player to swap",
    narratorOneTarget: "Select a second player to swap",
    narratorTwoTargets: (first: string, second: string) =>
      `Swap effects for ${first} and ${second}`,
  },
  targetSelection: {
    approveTarget: "Approve suggested target",
    chooseTarget: "Choose a target",
    noAction: "You did not perform an action this turn",
    noTarget: "No target",
    noTarget_selected: "No target (selected)",
    suggestedTarget: (name: string) => `Suggested target: ${name}`,
    yourTarget: "Your target",
  },
  theThing: {
    narratorTapped: (playerName: string) =>
      `The Thing tapped ${playerName} this night.`,
    tappedNotification:
      "You were tapped in the night. Someone knows your seat.",
  },
  trial: {
    advanceToSentencing: "Advance to Sentencing",
    cancelTrial: "Cancel Trial",
    defenseHeading: (name: string) => `${name} has the floor`,
    defenseHeadingSelf: "You have the floor",
    defenseSilenced: [
      "Bad time to lose your voice.",
      "Cat got your tongue?",
      "Uh, maybe try puppy dog eyes?",
    ],
    defenseSubtext: "The accused may speak in their defense.",
    defenseSubtextSelf: "Speak now in your own defense.",
    eliminatedRoleSuffix: ".",
    eliminatedWereRole: (name: string) => `${name} was eliminated. They were a`,
    guiltyButton: "Guilty",
    guiltyInnocentCount: (guilty: number, innocent: number) =>
      `Guilty: ${String(guilty)} · Innocent: ${String(innocent)}`,
    guiltyInnocentTotal: (guilty: number, innocent: number, total: number) =>
      `Guilty: ${String(guilty)} · Innocent: ${String(innocent)} · Total votes: ${String(total)}`,
    hypnotizedStatus:
      "You are hypnotized by the Mummy. Your trial vote will mirror theirs.",
    innocentButton: "Innocent",
    martyrSacrificeButton: "Sacrifice Yourself",
    mustVoteGuiltyNote:
      "As the Village Idiot, your vote was automatically cast as Guilty.",
    mustVoteInnocentNote:
      "As the Pacifist, your vote was automatically cast as Innocent.",
    narratorMartyrSacrificeButton: "Use Martyr Ability (no-device)",
    narratorTrialHeading: (name: string) => `Trial: ${name}`,
    narratorVerdictHeading: (name: string, label: string) =>
      `Verdict: ${name} — ${label}`,
    putToVote: "Put to Vote",
    revealTrialResults: "Reveal Trial Results",
    silencedCannotVote: "You are silenced and cannot vote.",
    skipDefense: "Skip Defense",
    verdictHeading: (name: string, label: string) =>
      `Verdict: ${name} — ${label}`,
    verdictLabelEliminated: "Eliminated",
    verdictLabelInnocent: "Innocent",
    verdictLabelPending: "Awaiting Sentencing",
    verdictLabelSpared: "Spared",
    voteHeading: (name: string) => `Vote: ${name} is on trial`,
    votesCast: (count: number, total: number) =>
      `${String(count)} of ${String(total)} votes cast`,
    youAreOnTrial: "You are on trial",
    youAreOnTrialSubtext: "You are currently on trial, try to look innocent.",
    yourVote: (vote: string) => ` · Your vote: ${vote}`,
  },
  veteran: {
    alertButton: "Go on Alert",
    alertsRemaining: (n: number) =>
      `${String(n)} alert${n === 1 ? "" : "s"} remaining`,
    dayAnnouncementVisitorKilled: (veteranName: string, visitorName: string) =>
      `${veteranName} was on alert and counter-killed ${visitorName}, who visited them.`,
    dayAnnouncementWolfRepel: (veteranName: string, wolfName: string) =>
      `${veteranName} was on alert — ${wolfName} was killed repelling the attack.`,
    skipButton: "Stay Home",
  },
  wizard: {
    isNotSeer: "not the Seer",
    isSeer: "the Seer",
  },
} as const;
