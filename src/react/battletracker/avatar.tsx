import { Actor } from '../../gbf/battletypes/scenariodata/mechanics/actor';
import { GameElementHelper } from '../../gbf/battletypes/scenariodata/mechanics/element';
import { CharacterSnapshot } from '../../godsight/battletypes/battlesnapshot';
import { GodsightPartyMemberData } from '../../godsight/battletypes/partyformationdata';
import { GameLanguage } from '../../godsight/settings/godsightsettings';
import { useGodsightSettings } from '../../godsight/settings/usegodsightsettings';
import { HpBar } from './hpbar';
import { MeterBar } from './meterbar';

export default function Avatar({
  characterData,
  backline,
  showName,
  disableHpBarAnimation,
}: {
  characterData: GodsightPartyMemberData | CharacterSnapshot;
  backline?: boolean;
  showName?: boolean;
  disableHpBarAnimation?: boolean;
}) {
  const settings = useGodsightSettings();

  const avatarUrl = function (avatarId: string, isMC: boolean) {
    if (isMC) {
      return `https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img/sp/assets/leader/raid_normal/${avatarId}.jpg`;
    } else {
      return `https://prd-game-a-granbluefantasy.akamaized.net/assets_en/img/sp/assets/npc/raid_normal/${avatarId}.jpg`;
    }
  };

  const elementName = GameElementHelper.getPrettyElementName(
    characterData['element'],
  );

  return (
    <div
      className={
        'avatar-container' +
        (backline || !characterData['alive'] ? ' backline-or-dead' : '')
      }
    >
      {settings['enableImageLoading'] ? (
        <>
          <img
            className="portrait"
            src={avatarUrl(
              characterData['portraitImageId'],
              characterData['isMC'],
            )}
          />
          <div
            className={`element-icon icon-attribute-${characterData['element']}`}
          />
          <div className="mask" />
          {!characterData['alive'] ? (
            <div className="death-icon">💀</div>
          ) : (
            <></>
          )}
        </>
      ) : (
        <>
          <div className="portrait-noimage">
            {showName ? (
              <div
                className={
                  settings['gameLanguage'] == GameLanguage.JA
                    ? 'character-name jp'
                    : 'character-name'
                }
              >
                {characterData['name']}
              </div>
            ) : (
              <></>
            )}
          </div>
          <div
            className={`element-icon-noimage element ${elementName}`}
            title={elementName}
          >
            ⬤
          </div>
          <div className="mask" />
          {!characterData['alive'] ? (
            <div className="death-icon">💀</div>
          ) : (
            <></>
          )}
        </>
      )}
      <div className="resource-bar-container">
        <HpBar
          actor={Actor.PLAYER}
          currentHp={characterData['hp']}
          maxHp={characterData['hpMax']}
          animateHpChange={!disableHpBarAnimation}
        />
        <MeterBar
          currentMeter={characterData['meter']}
          maxMeter={characterData['meterMax']}
          animateResourceChange={!disableHpBarAnimation}
        />
      </div>
    </div>
  );
}
