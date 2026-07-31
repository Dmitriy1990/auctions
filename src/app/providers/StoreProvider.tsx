import { createContext, useContext, type ReactNode } from 'react';

import { rootStore, type RootStore } from './rootStore';

const StoreContext = createContext<RootStore | null>(null);

export function StoreProvider({
  children,
  store = rootStore,
}: {
  children: ReactNode;
  store?: RootStore;
}) {
  return <StoreContext.Provider value={store}>{children}</StoreContext.Provider>;
}

export function useRootStore(): RootStore {
  const store = useContext(StoreContext);
  if (!store) {
    throw new Error('useRootStore must be used within StoreProvider');
  }
  return store;
}

export function useAuctionsStore() {
  return useRootStore().auctions;
}
