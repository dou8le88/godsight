import { JSX } from 'react/jsx-runtime';
import { ActionType } from './actiontype';
import { BattleAction } from './battleaction';
import { StatsUpdate, StatsUpdateHelper } from './stats';
import { assertNotNull, assertNotNullOrUndefined } from '../../util/assert';
import { GodsightSettings } from '../settings/godsightsettings';
import { GodsightBattleSnapshot } from './battlesnapshot';

export class ResurrectedAction extends BattleAction {
  public actionType: ActionType = ActionType.RESURRECTED;
  public subactions: BattleAction[] = [];

  constructor(
    public resurrectedCharacterName: string,
    public resurrectionCause: string,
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
        {this.resurrectedCharacterName} was revived by {this.resurrectionCause}!
      </div>
    );
  }

  static override fromJSON(
    json: Record<string, unknown>,
  ): ResurrectedAction | undefined {
    const actionType = json['actionType'];
    if (actionType == ActionType.RESURRECTED) {
      return new ResurrectedAction(
        assertNotNullOrUndefined(json['resurrectedCharacterName'] as string),
        assertNotNullOrUndefined(json['resurrectionCause'] as string),
        assertNotNullOrUndefined(json['beforeBossTurn'] as boolean),
        assertNotNull(
          json['battleState'] as GodsightBattleSnapshot | undefined,
        ),
      );
    } else {
      console.error(`ResurrectedAction.fromJSON called on ${json}`);
      return undefined;
    }
  }
}
