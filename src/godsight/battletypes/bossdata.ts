import { GameElementValue } from '../../gbf/battletypes/scenariodata/mechanics/element';
import { ModeType } from '../../gbf/battletypes/scenariodata/mechanics/modetype';

/**
 * As in, it is unreasonable for any boss to have more than this many.
 * Realistically more like 10, but "diamondless" enemies have 99999,
 * we can give some leeway.
 */
export const UNREASONABLE_MAX_CHARGE_DIAMONDS = 20;

export interface GodsightBossData {
  'name': string;
  'element': GameElementValue;
  'hpMax': number;
  'hpCurrent': number;
  'maxDiamonds': number;
  'currentDiamonds': number;
  'modeBar': number;
  'mode': ModeType;
  'displayModeBar': boolean;
}
