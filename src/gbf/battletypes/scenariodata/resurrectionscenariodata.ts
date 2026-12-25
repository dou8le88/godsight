import { ScenarioData } from './scenariodata';
import { ScenarioCommand } from './scenariocommand';
import { Actor } from './mechanics/actor';
import { z } from 'zod';

export const ResurrectionScenarioData = ScenarioData.extend({
  'cmd': z.literal(ScenarioCommand.RESURRECTION),
  'to': z.enum(Actor).optional(),
  'pos': z.coerce.number(),
  'index': z.coerce.number().optional(),
  'performer': z.coerce.number().optional(),
  'name': z.string().optional(),
  'hp': z.coerce.number(),
  'hpmax': z.coerce.number(),
}).strip();
