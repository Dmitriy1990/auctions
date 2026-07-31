import { makeAutoObservable } from 'mobx';

import { AuctionsStore } from '@/entities/auction/model/auctions.store';

export class RootStore {
  auctions: AuctionsStore;

  constructor() {
    this.auctions = new AuctionsStore();
    makeAutoObservable(this, {
      auctions: false,
    });
  }
}

export const rootStore = new RootStore();
