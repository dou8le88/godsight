import { GameElementValue } from '../../gbf/battletypes/scenariodata/mechanics/element';
import { GodsightOmen } from './omen';

export interface BossSnapshot {
  'name': string;
  'hpCurrent': number;
  'hpMax': number;
  'currentDiamonds': number;
  'maxDiamonds': number;
  'element': GameElementValue;
}

export interface CharacterSnapshot {
  'characterId': string;
  'name': string;
  'hp': number;
  'hpMax': number;
  'meter': number;
  'meterMax': number;
  'element': GameElementValue;
  'alive': boolean;
  'portraitImageId': string;
  'isMC': boolean;
  'backline': boolean;
}

export interface GodsightBattleSnapshot {
  'wave': number;
  'bosses': BossSnapshot[];
  'characters': CharacterSnapshot[];
  'omen'?: GodsightOmen;
}
