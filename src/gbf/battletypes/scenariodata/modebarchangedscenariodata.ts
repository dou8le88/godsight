import { ModeType } from './mechanics/modetype';
import { ScenarioCommand } from './scenariocommand';
import { ScenarioData } from './scenariodata';
import { z } from 'zod';

export const MODE_BAR_MAXIMUM = 100;

export const ModeBarChangedScenarioData = ScenarioData.extend({
  'cmd': z.literal(ScenarioCommand.MODE_BAR_CHANGED),
  'mode': z.coerce.string().transform((mode) => z.enum(ModeType).parse(mode)),
  'pos': z.number(),
  'gauge': z.number(),
});
