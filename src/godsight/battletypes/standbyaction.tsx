import { JSX } from 'react/jsx-runtime';
import { ActionType } from './actiontype';
import { BattleAction } from './battleaction';
import { StatsUpdate, StatsUpdateHelper } from './stats';
import {
  assertNotNullOrUndefined,
  assertNotUndefined,
} from '../../util/assert';
import { GodsightSettings } from '../settings/godsightsettings';
import { GodsightBattleSnapshot } from './battlesnapshot';

export class StandbyAction extends BattleAction {
  public actionType: ActionType = ActionType.STANDBY;
  public subactions: BattleAction[] = [];

  constructor(
    public actorName: string,
    public standby: boolean,
    public beforeBossTurn: boolean,
    public battleMessage: string | null,
  ) {
    super();
  }

  getStats(): StatsUpdate {
    return StatsUpdateHelper.getEmptyStatsUpdate();
  }

  getDescription(key: number, _settings: GodsightSettings): JSX.Element {
    let message = `${this.actorName} can't attack!`;
    if (this.battleMessage) {
      message = this.battleMessage;
    }

    return (
      <div
        key={key}
        className="action-description"
      >
        {message}
      </div>
    );
  }

  static override fromJSON(
    json: Record<string, unknown>,
  ): StandbyAction | undefined {
    const actionType = json['actionType'];
    if (actionType == ActionType.STANDBY) {
      const action = new StandbyAction(
        assertNotNullOrUndefined(json['actorName'] as string),
        assertNotNullOrUndefined(json['standby'] as boolean),
        assertNotNullOrUndefined(json['beforeBossTurn'] as boolean),
        assertNotUndefined(json['battleMessage'] as string | null),
      );
      if (json['battleState']) {
        action.battleState = json['battleState'] as GodsightBattleSnapshot;
      }
      return action;
    } else {
      console.error(`StandbyAction.fromJSON called on ${json}`);
      return undefined;
    }
  }
}
