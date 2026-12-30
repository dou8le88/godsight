import { JSX } from 'react/jsx-runtime';
import { Actor } from '../../gbf/battletypes/scenariodata/mechanics/actor';
import { ActionType } from './actiontype';
import { BattleAction } from './battleaction';
import { StatsUpdate, StatsUpdateHelper } from './stats';
import { assertNotNull, assertNotNullOrUndefined } from '../../util/assert';
import { GodsightSettings } from '../settings/godsightsettings';
import { GodsightBattleSnapshot } from './battlesnapshot';

export class CAMeterChangedAction extends BattleAction {
  public actionType: ActionType = ActionType.CA_METER_CHANGED;
  public subactions: BattleAction[] = [];
  public isEmptyAction = true;

  constructor(
    public target: Actor,
    public targetName: string,
    public newValue: number,
    public change: number,
    public beforeBossTurn: boolean,
    public battleState: GodsightBattleSnapshot | undefined,
  ) {
    super();
  }

  getDescription(key: number, _settings: GodsightSettings): JSX.Element {
    return (
      <div
        key={key}
        className="empty-action"
      ></div>
    );
  }

  getStats(): StatsUpdate {
    return StatsUpdateHelper.getEmptyStatsUpdate();
  }

  static override fromJSON(
    json: Record<string, unknown>,
  ): CAMeterChangedAction | undefined {
    const actionType = json['actionType'];
    if (actionType == ActionType.CA_METER_CHANGED) {
      return new CAMeterChangedAction(
        assertNotNullOrUndefined(json['target'] as Actor),
        assertNotNullOrUndefined(json['targetName'] as string),
        assertNotNullOrUndefined(json['newValue'] as number),
        assertNotNullOrUndefined(json['change'] as number),
        assertNotNullOrUndefined(json['beforeBossTurn'] as boolean),
        assertNotNull(
          json['battleState'] as GodsightBattleSnapshot | undefined,
        ),
      );
    } else {
      console.error(`CAMeterChangedAction.fromJSON called on ${json}`);
      return undefined;
    }
  }
}
