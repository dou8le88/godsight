import { GodsightBattleData } from '../../godsight/battletypes/battledata';
import Avatar from './avatar';
import Turn from './turn';

export function TurnTracker({
  battleData,
}: {
  battleData: GodsightBattleData | undefined;
}) {
  if (!battleData) {
    return <div>No battle data available yet.</div>;
  } else {
    const frontliners = battleData['party']['frontline'].map(
      (partyMemberIndex) => battleData['party']['members'][partyMemberIndex],
    );

    const backliners = battleData['party']['backline'].map(
      (partyMemberIndex) => battleData['party']['members'][partyMemberIndex],
    );

    const turns = Object.keys(battleData['turnData'])
      .map((turnNumber) => Number(turnNumber))
      .reverse();

    return (
      <>
        <div className="party-container">
          {frontliners.map((char) => {
            if (char) {
              return (
                <Avatar
                  key={char['characterId']}
                  characterData={char}
                  showName
                />
              );
            } else {
              return <></>;
            }
          })}
          {backliners.length > 0 ? (
            <div className="frontline-backline-divider"></div>
          ) : (
            <></>
          )}
          {backliners.map((char) => {
            if (char) {
              return (
                <Avatar
                  key={char['characterId']}
                  characterData={char}
                  backline
                  showName
                />
              );
            } else {
              return <></>;
            }
          })}
        </div>
        <div className="turn-container">
          {turns.length > 0 ? (
            <>
              {turns.map((turnNumber) => {
                return (
                  <Turn
                    key={turnNumber}
                    turnData={battleData['turnData'][turnNumber]}
                    turnNumber={Number(turnNumber)}
                  />
                );
              })}
            </>
          ) : (
            <>No turn data available.</>
          )}
        </div>
      </>
    );
  }
}
