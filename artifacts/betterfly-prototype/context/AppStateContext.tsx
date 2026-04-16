import React, { createContext, useContext, useState } from 'react';

interface AppState {
  rewardReady: boolean;
  setRewardReady: (v: boolean) => void;
  beneficiariesAssigned: boolean;
  setBeneficiariesAssigned: (v: boolean) => void;
}

const AppStateContext = createContext<AppState>({
  rewardReady: false,
  setRewardReady: () => {},
  beneficiariesAssigned: false,
  setBeneficiariesAssigned: () => {},
});

export function AppStateProvider({ children }: { children: React.ReactNode }) {
  const [rewardReady, setRewardReady] = useState(false);
  const [beneficiariesAssigned, setBeneficiariesAssigned] = useState(false);
  return (
    <AppStateContext.Provider value={{ rewardReady, setRewardReady, beneficiariesAssigned, setBeneficiariesAssigned }}>
      {children}
    </AppStateContext.Provider>
  );
}

export function useAppState() {
  return useContext(AppStateContext);
}
