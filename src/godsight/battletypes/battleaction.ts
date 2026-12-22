import { JSX } from 'react/jsx-runtime';
import { ActionType } from './actiontype';
import { StatsUpdate } from './stats';
import { GodsightSettings } from '../settings/godsightsettings';
import { identity } from '../../util/functional';
import { GodsightBattleSnapshot } from './battlesnapshot';

export abstract class BattleAction {
  abstract actionType: ActionType;
  abstract subactions: BattleAction[];
  abstract beforeBossTurn: boolean;
  battleState: GodsightBattleSnapshot | undefined = undefined;

  abstract getStats(): StatsUpdate;

  abstract getDescription(key: number, settings: GodsightSettings): JSX.Element;

  getBattleStateSnapshot(): GodsightBattleSnapshot | undefined {
    return (
      this.subactions
        .map((subaction) => subaction.getBattleStateSnapshot())
        .filter(identity)
        .reverse()[0] || this.battleState
    );
  }

  static fromJSON(_json: Record<string, unknown>): BattleAction | undefined {
    throw new Error(
      'BattleAction subclasses must implement a `static fromJSON` method!',
    );
  }
}
