import { JSX } from 'react/jsx-runtime';
import { GodsightSettings } from '../settings/godsightsettings';
import { ActionType } from './actiontype';
import { BattleAction } from './battleaction';
import { StatsUpdate, StatsUpdateHelper } from './stats';
import { assertNotNull, assertNotNullOrUndefined } from '../../util/assert';
import { GodsightBattleSnapshot } from './battlesnapshot';

export class ReadiedOmenAction extends BattleAction {
  actionType: ActionType = ActionType.READIED_OMEN;
  subactions: BattleAction[] = [];
  beforeBossTurn = true;

  constructor(
    public sourceName: string,
    public name: string,
    public description: string,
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
        {this.sourceName} readied the omen &quot;{this.name}&quot;!
        <div className="action-description preserve-newlines">
          {this.description}
        </div>
      </div>
    );
  }

  getStats(): StatsUpdate {
    return StatsUpdateHelper.getEmptyStatsUpdate();
  }

  static override fromJSON(
    json: Record<string, unknown>,
  ): ReadiedOmenAction | undefined {
    const actionType = json['actionType'];
    if (actionType == ActionType.READIED_OMEN) {
      return new ReadiedOmenAction(
        assertNotNullOrUndefined(json['sourceName'] as string),
        assertNotNullOrUndefined(json['name'] as string),
        assertNotNullOrUndefined(json['description'] as string),
        assertNotNull(
          json['battleState'] as GodsightBattleSnapshot | undefined,
        ),
      );
    } else {
      console.error(`ReadiedOmenAction.fromJSON called on ${json}`);
      return undefined;
    }
  }
}
