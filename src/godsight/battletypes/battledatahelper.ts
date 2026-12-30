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
          'currentDiamonds': bossData['currentDiamonds'],
          'maxDiamonds': bossData['maxDiamonds'],
          'element': bossData['element'],
          'mode': bossData['mode'],
          'modeBar': bossData['modeBar'],
          'displayModeBar': bossData['displayModeBar'],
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
            'meter': characterData['meter'],
            'meterMax': characterData['meterMax'],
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
            'meter': characterData['meter'],
            'meterMax': characterData['meterMax'],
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
      'fatedChainGauge': battleData['fatedChainGauge'],
      'maxFatedChainGauge': battleData['maxFatedChainGauge'],
    };

    return snapshot;
  }
}
