import { z } from 'zod';
import { ScenarioList } from './scenariolist';
import { FallbackCapableDownloadScenarioData } from './downloadscenariodata';
import { OmenType } from './scenariodata/mechanics/omentype';

export const GroupGaugeStatus = z.object({
  'value': z.coerce.number(),
  'ability_available': z.coerce.boolean(),
});

export const SummonData = z.object({
  'skill': z.string(),
  'comment': z.string(),
  /**
   * Summon cooldown.
   */
  'recast': z.coerce.number(),
});

export const Omen = z.object({
  'pos': z.coerce.number(),
  'special_skill_name': z.string(),
  'special_skill_type': z.enum(OmenType),
  'is_ct_max': z.boolean(),
  'is_target_all': z.boolean(),
  'is_auto_guard': z.boolean(),
  'special_skill_comment': z.string(),
  'interrupt_display_text': z.array(z.string()),
  'target_character_pos': z.array(z.number()).optional(),
});

export type Omen = z.infer<typeof Omen>;

export const BattleStatus = z.object({
  'turn': z.coerce.number(),
  'timer': z.coerce.number(),
  /**
   * Number of skill button presses in battle.
   * Increments every time a character skill is used via pressing its button.
   * Not present in solo battles.
   */
  'ability_turn': z.optional(z.coerce.number()),
  'group_gauge': z.optional(GroupGaugeStatus),
  'summon': z.array(SummonData),
  'supporter': z.optional(
    z.object({
      'recast': z.coerce.number(),
    }),
  ),
  'special_skill_indicate': z.array(Omen).optional(),
  'chain_burst_gauge': z.coerce.number().optional(),
});

export type BattleStatus = z.infer<typeof BattleStatus>;

export const GranblueBattleData = z.object({
  'scenario': ScenarioList,
  'status': z.optional(BattleStatus),
});

export type GranblueBattleData = z.infer<typeof GranblueBattleData>;

export const DownloadGranblueBattleData = GranblueBattleData.extend({
  'scenario': z.array(FallbackCapableDownloadScenarioData),
}).loose();
