import React, { createContext, useCallback, useContext, useMemo, useState } from 'react';

import type { CatalogReward, ClaimedReward } from '@/data/rewards_flow';
import { INITIAL_CATALOG, INITIAL_CLAIMED, USER_POINTS_BALANCE } from '@/data/rewards_flow';

function makeRedemptionCode(): string {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  const part = () =>
    Array.from({ length: 4 }, () => chars[Math.floor(Math.random() * chars.length)]).join('');
  return `BFY-${part()}-${part()}`;
}

interface RewardsFlowContextValue {
  pointBalance: number;
  setPointBalance: React.Dispatch<React.SetStateAction<number>>;
  catalog: CatalogReward[];
  claimed: ClaimedReward[];
  claimReward: (reward: CatalogReward) => void;
  donatePoints: (amount: number) => boolean;
  getRewardById: (id: string) => CatalogReward | ClaimedReward | undefined;
  getClaimedById: (id: string) => ClaimedReward | undefined;
}

const RewardsFlowContext = createContext<RewardsFlowContextValue | null>(null);

export function RewardsFlowProvider({ children }: { children: React.ReactNode }) {
  const [pointBalance, setPointBalance] = useState(USER_POINTS_BALANCE);
  const [catalog, setCatalog] = useState<CatalogReward[]>(() => [...INITIAL_CATALOG]);
  const [claimed, setClaimed] = useState<ClaimedReward[]>(() => [...INITIAL_CLAIMED]);

  const claimReward = useCallback(
    (reward: CatalogReward) => {
      setCatalog((prev) => prev.filter((r) => r.id !== reward.id));
      setPointBalance((b) => b - reward.points);
      const next: ClaimedReward = {
        ...reward,
        claimedAt: new Date().toISOString(),
        redemptionCode: makeRedemptionCode(),
      };
      setClaimed((prev) => [next, ...prev]);
    },
    [],
  );

  const donatePoints = useCallback((amount: number) => {
    const n = Math.floor(amount);
    if (!Number.isFinite(n) || n < 1 || n > pointBalance) {
      return false;
    }
    setPointBalance((b) => b - n);
    return true;
  }, [pointBalance]);

  const getRewardById = useCallback(
    (id: string) => catalog.find((r) => r.id === id) ?? claimed.find((c) => c.id === id),
    [catalog, claimed],
  );

  const getClaimedById = useCallback(
    (id: string) => claimed.find((c) => c.id === id),
    [claimed],
  );

  const value = useMemo(
    () => ({
      pointBalance,
      setPointBalance,
      catalog,
      claimed,
      claimReward,
      donatePoints,
      getRewardById,
      getClaimedById,
    }),
    [pointBalance, catalog, claimed, claimReward, donatePoints, getRewardById, getClaimedById],
  );

  return <RewardsFlowContext.Provider value={value}>{children}</RewardsFlowContext.Provider>;
}

export function useRewardsFlow() {
  const ctx = useContext(RewardsFlowContext);
  if (!ctx) {
    throw new Error('useRewardsFlow must be used inside RewardsFlowProvider');
  }
  return ctx;
}
