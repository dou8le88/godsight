/**
 * The types of actions we want to actually track.
 * GBF categorizes actions more as a series of outcomes
 * that the game client plays like a video.
 * The actual actions we want to record and store and display in the panel
 * exclude some of these outcomes and combine others into one.
 */
export enum ActionType {
  /**
   * Used a skill, either manually or by automatically meeting conditions. It may buff, debuff, do damage, etc.
   */
  ACTIVATED_ABILITY = 'activated_ability',
  /**
   * Buff and debuff list changed.
   */
  CONDITION_CHANGED = 'status_changed',
  CA_METER_CHANGED = 'ca_meter_changed',
  CALLED_SUMMON = 'summon',
  BOSS_SPECIAL_ATTACK = 'boss_special',
  NORMAL_ATTACK_GROUP = 'normal_attack_group',
  NORMAL_ATTACK = 'normal_attack',
  CHARGED_ATTACK = 'charged_attack',
  CHAIN_BURST = 'chain_burst',
  /**
   * The player or the boss died.
   */
  DEATH = 'death',
  DAMAGE_DEALT = 'damage_dealt',
  DAMAGE_DEALT_MULTIHIT = 'damage_dealt_multihit',
  FATED_CHAIN_GAUGE = 'fated_chain_gauge_change',
  FORM_CHANGE = 'form_change',
  HEAL = 'heal',
  READIED_OMEN = 'readied_omen',
  REPLACED_CHARACTER = 'replaced_character',
  RESURRECTED = 'resurrected',
  RETREAT = 'retreat',
  STANDBY = 'standby',
  STAR_CHARACTER_RESCUE = 'star_character_rescue',
  SWITCHED_PARTIES = 'switched_parties',
  TURN_CHANGE = 'turn_change',
  /**
   * Full Elixir, Revival Potion
   */
  USED_REVIVAL_ITEM = 'used_revival_item',
  WINDOW_EFFECT = 'window_effect',
  OMEN_CANCELLED = 'omen_cancelled',
}
