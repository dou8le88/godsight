import { GameElementValue } from '../../gbf/battletypes/scenariodata/mechanics/element';
import { ModeType } from '../../gbf/battletypes/scenariodata/mechanics/modetype';
import { GodsightOmen } from './omen';

export interface BossSnapshot {
  'name': string;
  'hpCurrent': number;
  'hpMax': number;
  'currentDiamonds': number;
  'maxDiamonds': number;
  'element': GameElementValue;
  'mode': ModeType;
  'modeBar': number;
  'displayModeBar': boolean;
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
  'fatedChainGauge': number;
  'maxFatedChainGauge': number;
}
