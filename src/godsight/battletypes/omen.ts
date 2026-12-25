import { OmenType } from '../../gbf/battletypes/scenariodata/mechanics/omentype';

export interface GodsightOmen {
  'name': string;
  'sourceName': string;
  'type': OmenType;
  'readiedByMaxDiamonds': boolean;
  'targetAll': boolean;
  'autoGuardable': boolean;
  'description': string;
  'cancelConditions': string[];
  'targetPositions'?: number[];
}
