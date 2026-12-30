import { JSX } from 'react/jsx-runtime';
import { ActionType } from './actiontype';
import { BattleAction } from './battleaction';
import { StatsUpdate, StatsUpdateHelper } from './stats';
import { assertNotNull, assertNotNullOrUndefined } from '../../util/assert';
import { GodsightSettings } from '../settings/godsightsettings';
import { GodsightBattleSnapshot } from './battlesnapshot';

export class OmenCancelAction extends BattleAction {
  public actionType: ActionType = ActionType.OMEN_CANCELLED;
  public subactions: BattleAction[] = [];

  constructor(
    public omenName: string,
    public bossName: string,
    public beforeBossTurn: boolean,
    public battleState: GodsightBattleSnapshot | undefined,
  ) {
    super();
  }

  getStats(): StatsUpdate {
    return StatsUpdateHelper.getEmptyStatsUpdate();
  }

  getDescription(key: number, _settings: GodsightSettings): JSX.Element {
    return (
      <div
        key={key}
        className="action-description"
      >
        {this.bossName}&apos;s omen &quot;{this.omenName}&quot; was canceled!
      </div>
    );
  }

  static override fromJSON(
    json: Record<string, unknown>,
  ): OmenCancelAction | undefined {
    const actionType = json['actionType'];
    if (actionType == ActionType.OMEN_CANCELLED) {
      return new OmenCancelAction(
        assertNotNullOrUndefined(json['omenName'] as string),
        assertNotNullOrUndefined(json['bossName'] as string),
        assertNotNullOrUndefined(json['beforeBossTurn'] as boolean),
        assertNotNull(
          json['battleState'] as GodsightBattleSnapshot | undefined,
        ),
      );
    } else {
      console.error(`OmenCancelAction.fromJSON called on ${json}`);
      return undefined;
    }
  }
}
