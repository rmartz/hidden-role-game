"use client";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { WerewolfWinner } from "@/lib/game/modes/werewolf";
import { WEREWOLF_COPY } from "@/lib/game/modes/werewolf/copy";
import type { WerewolfPlayerGameState } from "@/lib/game/modes/werewolf/player-state";
import { WerewolfRole } from "@/lib/game/modes/werewolf/roles";
import type { FinishedGameStatus } from "@/lib/types";
import { Team } from "@/lib/types";
import type { VisibleTeammate } from "@/server/types";

export interface GameOverScreenViewProps {
  gameState: WerewolfPlayerGameState;
  onReturnToLobby: () => void;
  isReturning?: boolean;
  returnError?: boolean;
}

function isVictory(
  winner: string | undefined,
  myRole: WerewolfPlayerGameState["myRole"],
  amDead?: boolean,
  mercenaryAlsoWins?: boolean,
): boolean {
  if (!winner || !myRole) return false;
  if (
    myRole.id === (WerewolfRole.Mercenary as string) &&
    !amDead &&
    mercenaryAlsoWins
  )
    return true;
  if (winner === WerewolfWinner.Village) return myRole.team === Team.Good;
  if (winner === WerewolfWinner.Werewolves) return myRole.team === Team.Bad;
  if (winner === WerewolfWinner.Chupacabra)
    return myRole.id === (WerewolfRole.Chupacabra as string);
  if (winner === WerewolfWinner.LoneWolf)
    return myRole.id === (WerewolfRole.LoneWolf as string) && !amDead;
  if (winner === WerewolfWinner.Illuminati)
    return myRole.id === (WerewolfRole.Illuminati as string) && !amDead;
  if (winner === WerewolfWinner.Tanner)
    return myRole.id === (WerewolfRole.Tanner as string);
  if (winner === WerewolfWinner.Spoiler)
    return myRole.id === (WerewolfRole.Spoiler as string);
  if (winner === WerewolfWinner.Executioner)
    return myRole.id === (WerewolfRole.Executioner as string);
  return false;
}

interface RoleAssignmentListProps {
  assignments: VisibleTeammate[];
}

function RoleAssignmentList({ assignments }: RoleAssignmentListProps) {
  if (assignments.length === 0) return null;
  return (
    <ul className="text-sm space-y-1">
      {assignments.map(({ player, role }) => (
        <li key={player.id} className="flex justify-between gap-4">
          <span>{player.name}</span>
          {role && <span className="text-muted-foreground">{role.name}</span>}
        </li>
      ))}
    </ul>
  );
}

export function GameOverScreenView({
  gameState,
  onReturnToLobby,
  isReturning,
  returnError,
}: GameOverScreenViewProps) {
  const finishedStatus = gameState.status as FinishedGameStatus;
  const { winner } = finishedStatus;
  const mercenaryAlsoWins = gameState.mercenaryAlsoWins ?? false;
  const victory = isVictory(
    winner,
    gameState.myRole,
    gameState.amDead,
    mercenaryAlsoWins,
  );

  const isDraw = winner === WerewolfWinner.Draw;
  const winnerLabel = mercenaryAlsoWins
    ? WEREWOLF_COPY.gameOver.winnerLabelWithMercenary
    : WEREWOLF_COPY.gameOver.winnerLabel;
  const heading =
    gameState.myRole === undefined
      ? winner
        ? isDraw
          ? WEREWOLF_COPY.gameOver.draw
          : winnerLabel(winner)
        : WEREWOLF_COPY.gameOver.defeat
      : isDraw
        ? WEREWOLF_COPY.gameOver.draw
        : victory
          ? WEREWOLF_COPY.gameOver.victory
          : WEREWOLF_COPY.gameOver.defeat;

  const subheading =
    winner && !isDraw && gameState.myRole !== undefined
      ? winnerLabel(winner)
      : undefined;

  return (
    <div className="p-5 max-w-lg mx-auto">
      <h1 className="text-3xl font-bold mb-1">{heading}</h1>
      {subheading && (
        <p
          className={`text-lg text-muted-foreground ${gameState.victoryCondition ? "mb-1" : "mb-6"}`}
        >
          {subheading}
        </p>
      )}
      {gameState.victoryCondition && (
        <p className="text-sm text-muted-foreground mb-6">
          {gameState.victoryCondition.label}
        </p>
      )}
      {!subheading && !gameState.victoryCondition && <div className="mb-6" />}
      <Card className="mb-4">
        <CardHeader className="pb-2 pt-4">
          <CardTitle className="text-sm">
            {WEREWOLF_COPY.gameOver.rolesRevealHeading}
          </CardTitle>
        </CardHeader>
        <CardContent>
          <RoleAssignmentList assignments={gameState.visibleRoleAssignments} />
        </CardContent>
      </Card>
      <Button
        className="w-full"
        variant="outline"
        onClick={onReturnToLobby}
        disabled={!!isReturning}
      >
        {WEREWOLF_COPY.gameOver.returnToLobby}
      </Button>
      {returnError && (
        <p className="text-destructive text-sm mt-2 text-center">
          {WEREWOLF_COPY.gameOver.returnToLobbyError}
        </p>
      )}
    </div>
  );
}
