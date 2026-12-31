import { Actor } from '../../gbf/battletypes/scenariodata/mechanics/actor';
import { ActionType } from './actiontype';
import { BattleAction } from './battleaction';
import { DamageInstance } from './damageinstance';
import { StatsUpdate, StatsUpdateHelper } from './stats';
import { JSX } from 'react/jsx-runtime';
import { BattleActionHelper } from './battleactionhelper';
import { assertNotNull, assertNotNullOrUndefined } from '../../util/assert';
import { GodsightSettings } from '../settings/godsightsettings';
import { GodsightBattleSnapshot } from './battlesnapshot';
import { GameElement } from '../../gbf/battletypes/scenariodata/mechanics/element';

export class DamageAction extends BattleAction {
  public actionType: ActionType = ActionType.DAMAGE_DEALT;
  public subactions: BattleAction[] = [];

  constructor(
    public target: Actor,
    public partySize: number,
    public endOfTurnDamage: boolean,
    public beforeBossTurn: boolean,
    public instances: DamageInstance[],
    public battleState: GodsightBattleSnapshot | undefined,
  ) {
    super();
  }

  getDescription(key: number, settings: GodsightSettings): JSX.Element {
    const damageInstanceJsx = BattleActionHelper.getDamageInstanceJsx(
      this.instances,
      settings['damageDisplay'],
    );

    return <span key={key}>{damageInstanceJsx}</span>;
  }

  getStats(): StatsUpdate {
    const update = StatsUpdateHelper.getEmptyStatsUpdate(this.partySize);
    switch (this.target) {
      case Actor.BOSS:
        // DamageActions are MOSTLY skill damage but Fated Chains can muck with that a bit.
        // Currently we have no way to associate a source character with this damage and
        // have to do it in AbilityAction, along with differentiating Fated Chains.
        this.instances.forEach((instance) => {
          if (
            instance['value'] > 0 &&
            instance['element'] !== GameElement.HEALING
          ) {
            if (this.endOfTurnDamage) {
              update['generalStats']['dotDamage'] += instance['value'];
            } else {
              update['generalStats']['skillDamage'][instance['element']] +=
                instance['value'];
              if (this.beforeBossTurn) {
                update['beforeBossTurnStats']['skillDamage'][
                  instance['element']
                ] += instance['value'];
              }
              if (instance['value'] > 0) {
                update['generalStats']['hitCount'] += 1;
                update['generalStats']['skillHits'] += 1;
                if (this.beforeBossTurn) {
                  update['beforeBossTurnStats']['hitCount'] += 1;
                  update['beforeBossTurnStats']['skillHits'] += 1;
                }
              }
            }
          }
        });
        break;
      case Actor.PLAYER:
        // Boss "skill damage" can occur in certain raids like Macutanmacar or Esoteric Mastery Trial.
        this.instances.forEach((instance) => {
          if (instance['value'] > 0) {
            update['generalStats']['damageTaken'][instance['element']] +=
              instance['value'];
            update['characterStats'][instance['receiverIndex']]['damageTaken'][
              instance['element']
            ] += instance['value'];
            if (this.beforeBossTurn) {
              update['beforeBossTurnStats']['damageTaken'][
                instance['element']
              ] += instance['value'];
              update['characterBeforeBossTurnStats'][instance['receiverIndex']][
                'damageTaken'
              ][instance['element']] += instance['value'];
            }
          }
        });
        break;
      default:
        console.error(`Unknown actor ${this.target} in DamageAction stats`);
    }
    return update;
  }

  static override fromJSON(
    json: Record<string, unknown>,
  ): DamageAction | undefined {
    const actionType = json['actionType'];
    if (actionType == ActionType.DAMAGE_DEALT) {
      return new DamageAction(
        assertNotNullOrUndefined(json['target'] as Actor),
        assertNotNullOrUndefined(json['partySize'] as number),
        assertNotNullOrUndefined(json['endOfTurnDamage'] as boolean),
        assertNotNullOrUndefined(json['beforeBossTurn'] as boolean),
        assertNotNullOrUndefined(json['instances'] as DamageInstance[]),
        assertNotNull(
          json['battleState'] as GodsightBattleSnapshot | undefined,
        ),
      );
    } else {
      console.error(`DamageAction.fromJSON called on ${json}`);
      return undefined;
    }
  }
}
