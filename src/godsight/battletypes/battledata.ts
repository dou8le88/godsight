import { BattleStats } from './battlestats';
import { BattleProgressStatus } from './battleprogressstatus';
import { GodsightBossData } from './bossdata';
import {
  GodsightPartyFormationData,
  GodsightPartyMemberData,
} from './partyformationdata';
import { TurnData } from './turndata';
import { GodsightSummonData } from './summondata';
import { GodsightBattleSnapshot } from './battlesnapshot';
import { GodsightOmen } from './omen';

export interface GodsightBattleData {
  'raidId': number;
  'updateRaidIdTo'?: number;
  'questId': number;
  'currentTurn': number;
  'updateTurnTo'?: number;
  'currentWave': number;
  'totalWaves': number;
  'abilityTurns': number[];
  'turnsWithSkippedOrRecordedAttackActions': number[];
  'skippedActionsDueToParseErrors': boolean;
  'honors': number;
  'fatedChainGauge': number;
  'maxFatedChainGauge': number;
  'battleProgressStatus': BattleProgressStatus;
  'isBabyl': boolean;
  'currentBabylParty'?: number;
  'babylParties'?: Record<string | number, GodsightPartyMemberData[]>;
  'babylFormations'?: Record<string | number, number[]>;
  'expirationTime': number;
  'firstRecorded': number;
  'lastUpdated': number;
  'party': GodsightPartyFormationData;
  'omen'?: GodsightOmen;
  'lyriaIndex': number;
  'summons': GodsightSummonData[];
  'supportSummon'?: GodsightSummonData;
  'boss': GodsightBossData[];
  'battleStats': BattleStats;
  'turnData': Record<number | string, TurnData>;
  'battleStartSnapshot': GodsightBattleSnapshot;
}
