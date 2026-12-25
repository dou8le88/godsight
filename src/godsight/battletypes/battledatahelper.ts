import { GodsightBattleData } from './battledata';
import { GodsightBattleSnapshot } from './battlesnapshot';

export class BattleDataHelper {
  static getCurrentBattleState(
    battleData: GodsightBattleData,
  ): GodsightBattleSnapshot {
    const snapshot: GodsightBattleSnapshot = {
      'wave': battleData['currentWave'],
      'bosses': battleData['boss'].map((bossData) => {
        return {
          'name': bossData['name'],
          'hpCurrent': bossData['hpCurrent'],
          'hpMax': bossData['hpMax'],
          'element': bossData['element'],
        };
      }),
      'characters': [
        ...battleData['party']['frontline'].map((characterIdx) => {
          const characterData = battleData['party']['members'][characterIdx];

          return {
            'characterId': characterData['characterId'],
            'name': characterData['name'],
            'hp': characterData['hp'],
            'hpMax': characterData['hpMax'],
            'element': characterData['element'],
            'alive': characterData['alive'],
            'portraitImageId': characterData['portraitImageId'],
            'isMC': characterData['isMC'],
            'backline': false,
          };
        }),
        ...battleData['party']['backline'].map((characterIdx) => {
          const characterData = battleData['party']['members'][characterIdx];

          return {
            'characterId': characterData['characterId'],
            'name': characterData['name'],
            'hp': characterData['hp'],
            'hpMax': characterData['hpMax'],
            'element': characterData['element'],
            'alive': characterData['alive'],
            'portraitImageId': characterData['portraitImageId'],
            'isMC': characterData['isMC'],
            'backline': true,
          };
        }),
      ],
      'omen': battleData['omen']
        ? {
            ...battleData['omen'],
            'cancelConditions': [...battleData['omen']['cancelConditions']],
            'targetPositions': battleData['omen']['targetPositions']
              ? [...battleData['omen']['targetPositions']]
              : undefined,
          }
        : undefined,
    };

    return snapshot;
  }
}
