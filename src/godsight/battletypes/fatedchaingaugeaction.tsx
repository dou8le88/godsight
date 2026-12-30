import { JSX } from 'react/jsx-runtime';
import { GodsightSettings } from '../settings/godsightsettings';
import { ActionType } from './actiontype';
import { BattleAction } from './battleaction';
import { StatsUpdate, StatsUpdateHelper } from './stats';
import { GodsightBattleSnapshot } from './battlesnapshot';
import { assertNotNull, assertNotNullOrUndefined } from '../../util/assert';

export class FatedChainGaugeAction extends BattleAction {
  actionType: ActionType = ActionType.FATED_CHAIN_GAUGE;
  subactions: BattleAction[] = [];
  isEmptyAction = true;

  constructor(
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
        className="empty-action"
      ></div>
    );
  }

  static override fromJSON(
    json: Record<string, unknown>,
  ): FatedChainGaugeAction | undefined {
    const actionType = json['actionType'];
    if (actionType == ActionType.FATED_CHAIN_GAUGE) {
      return new FatedChainGaugeAction(
        assertNotNullOrUndefined(json['beforeBossTurn'] as boolean),
        assertNotNull(
          json['battleState'] as GodsightBattleSnapshot | undefined,
        ),
      );
    } else {
      console.error(`FatedChainGaugeAction.fromJSON called on ${json}`);
      return undefined;
    }
  }
}
