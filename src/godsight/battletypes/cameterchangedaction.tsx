import { JSX } from 'react/jsx-runtime';
import { Actor } from '../../gbf/battletypes/scenariodata/mechanics/actor';
import { ActionType } from './actiontype';
import { BattleAction } from './battleaction';
import { StatsUpdate, StatsUpdateHelper } from './stats';
import { assertNotNullOrUndefined } from '../../util/assert';
import { GodsightSettings } from '../settings/godsightsettings';
import { GodsightBattleSnapshot } from './battlesnapshot';

export class CAMeterChangedAction extends BattleAction {
  public actionType: ActionType = ActionType.CA_METER_CHANGED;
  public subactions: BattleAction[] = [];

  constructor(
    public target: Actor,
    public targetName: string,
    public newValue: number,
    public change: number,
    public beforeBossTurn: boolean,
    public battleState: GodsightBattleSnapshot,
  ) {
    super();
  }

  getDescription(key: number, _settings: GodsightSettings): JSX.Element {
    let changeWord = '';
    if (this.change > 0) {
      changeWord = 'gained';
    } else {
      changeWord = 'lost';
    }

    let meterWord = 'meter';
    if (this.target == Actor.BOSS) {
      if (Math.abs(this.change) != 1) {
        meterWord = 'charge diamonds';
      } else {
        meterWord = 'charge diamond';
      }
    } else if (this.target == Actor.PLAYER) {
      meterWord = 'charge bar';
    }

    return (
      <div
        key={key}
        className="action-description"
      >
        {this.targetName} {changeWord} {Math.abs(this.change)} {meterWord}!
      </div>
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
        assertNotNullOrUndefined(json['battleState'] as GodsightBattleSnapshot),
      );
    } else {
      console.error(`CAMeterChangedAction.fromJSON called on ${json}`);
      return undefined;
    }
  }
}
