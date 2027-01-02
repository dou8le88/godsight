import { JSX } from 'react/jsx-runtime';
import { Actor } from '../../gbf/battletypes/scenariodata/mechanics/actor';
import { ActionType } from './actiontype';
import { BattleAction } from './battleaction';
import { StatsUpdate, StatsUpdateHelper } from './stats';
import { assertNotNull, assertNotNullOrUndefined } from '../../util/assert';
import { GodsightSettings } from '../settings/godsightsettings';
import { GodsightBattleSnapshot } from './battlesnapshot';

export class DeathAction extends BattleAction {
  public actionType: ActionType = ActionType.DEATH;
  public subactions: BattleAction[] = [];

  constructor(
    public target: Actor,
    public targetName: string,
    public beforeBossTurn: boolean,
    public battleState: GodsightBattleSnapshot | undefined,
  ) {
    super();
  }

  getDescription(key: number, _settings: GodsightSettings): JSX.Element {
    return (
      <div
        key={key}
        className="action-description"
      >
        {this.targetName} was knocked out!
      </div>
    );
  }

  getStats(): StatsUpdate {
    return StatsUpdateHelper.getEmptyStatsUpdate();
  }

  static override fromJSON(
    json: Record<string, unknown>,
  ): DeathAction | undefined {
    const actionType = json['actionType'];
    if (actionType == ActionType.DEATH) {
      return new DeathAction(
        assertNotNullOrUndefined(json['target'] as Actor),
        assertNotNullOrUndefined(json['targetName'] as string),
        assertNotNullOrUndefined(json['beforeBossTurn'] as boolean),
        assertNotNull(
          json['battleState'] as GodsightBattleSnapshot | undefined,
        ),
      );
    } else {
      console.error(`DeathAction.fromJSON called on ${json}`);
      return undefined;
    }
  }
}
