import { Actor } from '../../gbf/battletypes/scenariodata/mechanics/actor';
import { OmenType } from '../../gbf/battletypes/scenariodata/mechanics/omentype';
import { ModeType } from '../../gbf/battletypes/scenariodata/mechanics/modetype';
import { GodsightBattleData } from '../../godsight/battletypes/battledata';
import {
  BossSnapshot,
  GodsightBattleSnapshot,
} from '../../godsight/battletypes/battlesnapshot';
import { GodsightBossData } from '../../godsight/battletypes/bossdata';
import { StatsUpdateHelper } from '../../godsight/battletypes/stats';
import { useGodsightSettings } from '../../godsight/settings/usegodsightsettings';
import { ChargeDiamonds } from './chargediamonds';
import { HpBar } from './hpbar';
import { ModeBar } from './modebar';

export function BattleHeader({
  battleData,
  snapshotOverride,
}: {
  battleData: GodsightBattleData;
  snapshotOverride?: GodsightBattleSnapshot;
}) {
  const settings = useGodsightSettings();

  const bossName =
    snapshotOverride !== undefined
      ? snapshotOverride['bosses'][0]['name']
      : battleData['boss'][0]['name'];

  const currentWave =
    snapshotOverride !== undefined
      ? snapshotOverride['wave']
      : battleData['currentWave'];
  const waveCount =
    battleData['totalWaves'] > 1
      ? ` (${currentWave}/${battleData['totalWaves']})`
      : '';

  const isMissingAbilities =
    battleData['abilityTurns'].length <
    (battleData['abilityTurns'].at(-1) || 0) + 1;
  const isMissingFinishedTurns: boolean =
    battleData['turnsWithSkippedOrRecordedAttackActions'].length <
    battleData['currentTurn'] - 1;
  const failedToParseActions = battleData['skippedActionsDueToParseErrors'];
  const totalDamage = StatsUpdateHelper.getTotalDamage(
    battleData['battleStats']['generalStats'],
  ).totalDamage;

  const initialDpmDivisor =
    (battleData['lastUpdated'] - battleData['firstRecorded']) / 1000 / 60;
  const dpmDivisor = initialDpmDivisor > 1 ? initialDpmDivisor : 1;

  let missingInfoWarningText =
    'Missing battle data detected. The stats and actions shown may not match the ingame battle log due to the following errors:';

  if (isMissingAbilities) {
    missingInfoWarningText +=
      ' One or more missing ability uses were detected.';
  }
  if (isMissingFinishedTurns) {
    missingInfoWarningText += ' Some turns are missing an "Attack" action.';
  }
  if (failedToParseActions) {
    missingInfoWarningText +=
      ' Some battle actions failed schema validation (this is a bug with the extension, please report it).';
  }

  const omen = snapshotOverride ? snapshotOverride['omen'] : battleData['omen'];

  const allBosses = snapshotOverride?.['bosses'] || battleData['boss'];

  return (
    <div className="battle-metadata">
      <div className="boss-name">
        Vs. {bossName}
        {waveCount}{' '}
        {isMissingAbilities ||
        isMissingFinishedTurns ||
        failedToParseActions ? (
          <span
            className="missing-info-warning"
            title={missingInfoWarningText}
          >
            ⚠
          </span>
        ) : (
          <></>
        )}
      </div>
      {allBosses.map((boss: BossSnapshot | GodsightBossData, idx) => (
        <div
          className="boss-stat-wrapper"
          key={idx}
        >
          <HpBar
            currentHp={boss['hpCurrent']}
            maxHp={boss['hpMax']}
            actor={Actor.BOSS}
            animateHpChange={snapshotOverride === undefined}
          />
          <ChargeDiamonds
            currentDiamonds={boss['currentDiamonds']}
            maxDiamonds={boss['maxDiamonds']}
            omen={omen}
            inBreak={allBosses.some((boss) => boss['mode'] === ModeType.BREAK)}
          />
          {boss['displayModeBar'] ? (
            <ModeBar
              mode={boss['mode']}
              modeBar={boss['modeBar']}
            />
          ) : (
            <></>
          )}
        </div>
      ))}
      {settings['displayDPM'] ? (
        <div className="dpm-calculation">
          {Math.round(totalDamage / dpmDivisor).toLocaleString()} DPM
        </div>
      ) : (
        <></>
      )}
      {omen ? (
        <div
          className="omen"
          title={omen['description']}
        >
          <div className={`omen-icon type-${omen['type']}`}>
            {omen['type'] == OmenType.STANCE ? '⚔' : '❆'}
          </div>
          <div className="omen-name">{omen['name']}</div>
          <div className="cancel-conditions">
            {omen['cancelConditions'].map((condition) => (
              <div
                key={condition}
                className="condition"
              >
                {condition}
              </div>
            ))}
          </div>
        </div>
      ) : (
        <></>
      )}
    </div>
  );
}
