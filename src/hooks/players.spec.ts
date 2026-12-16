import { act, cleanup, renderHook, waitFor } from "@testing-library/react";
import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { DEFAULT_WEREWOLF_TIMER_CONFIG } from "@/lib/game/modes/werewolf/timer-config";
import { GameMode, RoleConfigMode, ShowRolesInPlay } from "@/lib/types";
import type { PublicLobby } from "@/server/types";
import { ServerResponseStatus } from "@/server/types";

import { createWrapper } from "./test-utils";

const mockLobby: PublicLobby = {
  id: "lobby-1",
  ownerPlayerId: "player-2",
  players: [],
  playerOrder: [],
  config: {
    gameMode: GameMode.Werewolf,
    roleConfigMode: RoleConfigMode.Default,
    roleBuckets: [],
    showConfigToPlayers: false,
    showRolesInPlay: ShowRolesInPlay.RoleAndCount,
    modeConfig: {
      gameMode: GameMode.Werewolf,
      nominationsEnabled: false,
      trialsPerDay: 1,
      revealProtections: true,
      hiddenRoleCount: 0,
      showRolesOnDeath: true,
      autoRevealNightOutcome: true,
    },
    timerConfig: DEFAULT_WEREWOLF_TIMER_CONFIG,
  },
  readyPlayerIds: [],
};

vi.mock("@/lib/api", () => ({
  removePlayer: vi.fn(),
  transferOwner: vi.fn(),
  renamePlayer: vi.fn(),
}));

import * as api from "@/lib/api";

import { useRemovePlayer, useRenamePlayer, useTransferOwner } from "./players";

afterEach(cleanup);

beforeEach(() => {
  vi.clearAllMocks();
});

describe("useRemovePlayer", () => {
  it("calls removePlayer and invokes onSuccess with targetPlayerId", async () => {
    vi.mocked(api.removePlayer).mockResolvedValue({
      status: ServerResponseStatus.Success,
      data: { lobby: undefined },
    });

    const onSuccess = vi.fn();
    const { wrapper } = createWrapper();
    const { result } = renderHook(() => useRemovePlayer("lobby-1", onSuccess), {
      wrapper,
    });

    act(() => {
      result.current.mutate("player-2");
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(api.removePlayer).toHaveBeenCalledWith("lobby-1", "player-2");
    expect(onSuccess).toHaveBeenCalledWith("player-2");
  });

  it("does not invoke onSuccess on server error", async () => {
    vi.mocked(api.removePlayer).mockResolvedValue({
      status: ServerResponseStatus.Error,
      error: "Not authorized",
    });

    const onSuccess = vi.fn();
    const { wrapper } = createWrapper();
    const { result } = renderHook(() => useRemovePlayer("lobby-1", onSuccess), {
      wrapper,
    });

    act(() => {
      result.current.mutate("player-2");
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(onSuccess).not.toHaveBeenCalled();
  });
});

describe("useTransferOwner", () => {
  it("calls transferOwner and invalidates lobby query on success", async () => {
    vi.mocked(api.transferOwner).mockResolvedValue({
      status: ServerResponseStatus.Success,
      data: { lobby: mockLobby },
    });

    const { queryClient, wrapper } = createWrapper();
    const invalidateSpy = vi.spyOn(queryClient, "invalidateQueries");

    const { result } = renderHook(() => useTransferOwner("lobby-1"), {
      wrapper,
    });

    act(() => {
      result.current.mutate("player-2");
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(api.transferOwner).toHaveBeenCalledWith("lobby-1", "player-2");
    expect(invalidateSpy).toHaveBeenCalledWith({
      queryKey: ["lobby", "lobby-1"],
    });
  });

  it("does not invalidate on server error", async () => {
    vi.mocked(api.transferOwner).mockResolvedValue({
      status: ServerResponseStatus.Error,
      error: "Not authorized",
    });

    const { queryClient, wrapper } = createWrapper();
    const invalidateSpy = vi.spyOn(queryClient, "invalidateQueries");

    const { result } = renderHook(() => useTransferOwner("lobby-1"), {
      wrapper,
    });

    act(() => {
      result.current.mutate("player-2");
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(invalidateSpy).not.toHaveBeenCalled();
  });
});

describe("useRenamePlayer", () => {
  it("renames the current player and updates cached lobby data", async () => {
    const renamedLobby: PublicLobby = {
      ...mockLobby,
      players: [{ id: "player-2", name: "Alice Renamed" }],
    };
    vi.mocked(api.renamePlayer).mockResolvedValue({
      status: ServerResponseStatus.Success,
      data: { lobby: renamedLobby },
    });

    const { queryClient, wrapper } = createWrapper();
    const { result } = renderHook(
      () => useRenamePlayer("lobby-1", "player-2"),
      { wrapper },
    );

    act(() => {
      result.current.mutate("Alice Renamed");
    });

    await waitFor(() => {
      expect(result.current.isSuccess).toBe(true);
    });

    expect(api.renamePlayer).toHaveBeenCalledWith(
      "lobby-1",
      "player-2",
      "Alice Renamed",
    );
    expect(queryClient.getQueryData(["lobby", "lobby-1"])).toEqual(
      renamedLobby,
    );
  });
});
