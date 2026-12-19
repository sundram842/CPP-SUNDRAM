import { Injectable } from '@angular/core';
import { Adapter } from '../utils/adapter';

export class Reward {
  userId!: string;

  creditPoints!: number;
}

@Injectable({
  providedIn: 'root',
})
export class RewardAdapter implements Adapter<Reward> {
  adapt(data: any): Reward {
    const reward = new Reward();
    try {
      reward.userId = data.userId;
      reward.creditPoints = data.creditPoints;
    } catch (e) {
      console.log(e);
    }
    return reward;
  }
}

export class SinglePointValue {
  userId!: string;

  singlePointValue!: number;
}
@Injectable({
  providedIn: 'root',
})
export class SinglePointValueAdapter implements Adapter<SinglePointValue> {
  adapt(data: any): SinglePointValue {
    const reward = new SinglePointValue();
    try {
      reward.userId = data.userId;
      reward.singlePointValue = data.singlePointValue;
    } catch (e) {
      console.log(e);
    }
    return reward;
  }
}
