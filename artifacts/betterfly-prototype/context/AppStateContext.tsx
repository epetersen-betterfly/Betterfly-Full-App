import React, { createContext, useContext, useState } from 'react';

interface AppState {
  rewardReady: boolean;
  setRewardReady: (v: boolean) => void;
}

const AppStateContext = createContext<AppState>({
  rewardReady: false,
  setRewardReady: () => {},
});

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [rewardReady, setRewardReady] = useState(false);
  return (
    <AppStateContext.Provider value={{ rewardReady, setRewardReady }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  return useContext(AppStateContext);
}
