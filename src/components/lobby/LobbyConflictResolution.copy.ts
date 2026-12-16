export const LOBBY_CONFLICT_RESOLUTION_COPY = {
  activeGame: (lobbyId: string) =>
    `You have an active game in lobby ${lobbyId}.`,
  alreadyInLobby: (lobbyId: string) => `You are already in lobby ${lobbyId}.`,
  cardTitle: "Lobby Conflict",
  joining: "Joining...",
  leaveAndJoin: "Leave and Join This Lobby",
  namePlaceholder: "Your name",
  rejoinGame: "Rejoin Game",
  stayInPreviousLobby: "Stay In Previous Lobby",
} as const;
