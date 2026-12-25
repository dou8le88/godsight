import { describe, expect, it } from 'vitest';
import { produce } from 'immer';
import { GameElement } from '../../gbf/battletypes/scenariodata/mechanics/element';
import { OmenType } from '../../gbf/battletypes/scenariodata/mechanics/omentype';
import { GodsightBattleSnapshot } from './battlesnapshot';
import { BattleDataHelper } from './battledatahelper';
import { GodsightOmen } from './omen';
import { GodsightBattleData } from './battledata';

describe('BattleDataHelper', () => {
  it('copies omen data out of an Immer draft', () => {
    const omen: GodsightOmen = {
      name: 'Omen',
      sourceName: 'Boss',
      type: OmenType.STANCE,
      readiedByMaxDiamonds: true,
      targetAll: false,
      autoGuardable: true,
      description: 'Description',
      cancelConditions: ['Condition'],
      targetPositions: [0],
    };
    const battleData = {
      currentWave: 1,
      boss: [
        {
          name: 'Boss',
          hpCurrent: 100,
          hpMax: 100,
          element: GameElement.FIRE,
          maxDiamonds: 0,
          currentDiamonds: 0,
        },
      ],
      party: {
        partyMemberCount: 0,
        frontline: [],
        backline: [],
        members: [],
      },
      omen,
    };
    let snapshot!: GodsightBattleSnapshot;

    produce(battleData, (draft) => {
      snapshot = BattleDataHelper.getCurrentBattleState(
        draft as unknown as GodsightBattleData,
      );
    });

    expect(snapshot.omen).toEqual(omen);
    expect(snapshot.omen).not.toBe(omen);
    expect(snapshot.omen?.cancelConditions).not.toBe(omen.cancelConditions);
    expect(snapshot.omen?.targetPositions).not.toBe(omen.targetPositions);
  });
});
