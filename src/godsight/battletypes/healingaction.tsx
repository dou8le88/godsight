import { JSX } from 'react/jsx-runtime';
import { Actor } from '../../gbf/battletypes/scenariodata/mechanics/actor';
import { ActionType } from './actiontype';
import { BattleAction } from './battleaction';
import { HealingInstance } from './healinginstance';
import { StatsUpdate, StatsUpdateHelper } from './stats';
import { BattleActionHelper } from './battleactionhelper';
import { assertNotNull, assertNotNullOrUndefined } from '../../util/assert';
import { GodsightSettings } from '../settings/godsightsettings';
import { GodsightBattleSnapshot } from './battlesnapshot';

export class HealingAction extends BattleAction {
  public actionType: ActionType = ActionType.HEAL;
  public subactions: BattleAction[] = [];

  constructor(
    public target: Actor,
    public partySize: number,
    public beforeBossTurn: boolean,
    public healingInstances: HealingInstance[],
    public battleState: GodsightBattleSnapshot | undefined,
  ) {
    super();
  }

  getDescription(key: number, _settings: GodsightSettings): JSX.Element {
    const healingJsx = BattleActionHelper.getHealingInstanceJsx(
      this.healingInstances,
    );

    return <span key={key}>{healingJsx}</span>;
  }

  getStats(): StatsUpdate {
    const update = StatsUpdateHelper.getEmptyStatsUpdate(this.partySize);

    // Bosses can heal as well but we do not currently track that.
    if (this.target == Actor.PLAYER) {
      this.healingInstances.forEach((instance) => {
        update['generalStats']['healingReceived'] += instance['value'];
        update['characterStats'][instance['receiverIndex']][
          'healingReceived'
        ] += instance['value'];
        if (this.beforeBossTurn) {
          update['beforeBossTurnStats']['healingReceived'] += instance['value'];
          update['characterBeforeBossTurnStats'][instance['receiverIndex']][
            'healingReceived'
          ] += instance['value'];
        }
      });
    }

    return update;
  }

  static override fromJSON(
    json: Record<string, unknown>,
  ): HealingAction | undefined {
    const actionType = json['actionType'];
    if (actionType == ActionType.HEAL) {
      return new HealingAction(
        assertNotNullOrUndefined(json['target'] as Actor),
        assertNotNullOrUndefined(json['partySize'] as number),
        assertNotNullOrUndefined(json['beforeBossTurn'] as boolean),
        assertNotNullOrUndefined(json['healingInstances'] as HealingInstance[]),
        assertNotNull(
          json['battleState'] as GodsightBattleSnapshot | undefined,
        ),
      );
    } else {
      console.error(`HealingAction.fromJSON called on ${json}`);
      return undefined;
    }
  }
}
