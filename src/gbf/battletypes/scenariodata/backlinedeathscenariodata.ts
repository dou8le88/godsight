import z from 'zod';
import { ScenarioData } from './scenariodata';
import { ScenarioCommand } from './scenariocommand';
import { Actor } from './mechanics/actor';

export const BacklineDeathScenarioData = ScenarioData.extend({
  'cmd': z.literal(ScenarioCommand.BACKLINE_DEATH),
  'to': z.literal(Actor.PLAYER),
  'index': z.number(),
});
