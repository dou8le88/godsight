import {
  useDeferredValue,
  useEffect,
  useEffectEvent,
  useRef,
  useState,
} from 'react';
import { GodsightBattleData } from '../../godsight/battletypes/battledata';
import Avatar from './avatar';
import { BattleHeader } from './battleheader';
import Turn from './turn';
import { GodsightBattleSnapshot } from '../../godsight/battletypes/battlesnapshot';
import { FatedChainBar } from './fatedchainbar';

function ScrollAwareBattleHeader({
  battleData,
  scrollContainerRef,
}: {
  battleData: GodsightBattleData;
  scrollContainerRef: React.RefObject<HTMLDivElement | null>;
}) {
  const maybeOldBattleData = useDeferredValue(battleData);

  const [displayedSnapshot, setDisplayedSnapshot] = useState<
    GodsightBattleSnapshot | undefined
  >(undefined);

  const [scrolledActionId, setScrolledActionId] = useState<string | undefined>(
    undefined,
  );

  const [scrolledActionOffset, setScrolledActionOffset] = useState<
    number | undefined
  >(undefined);

  useEffect(() => {
    const scrollContainer = scrollContainerRef.current;
    if (!scrollContainer) {
      return;
    }

    const updateDisplayedSnapshot = () => {
      if (scrollContainer.scrollTop === 0) {
        setDisplayedSnapshot(undefined);
        setScrolledActionId(undefined);
        setScrolledActionOffset(undefined);
        return;
      }

      const turnActionTop = scrollContainer.getBoundingClientRect().top;
      const actions = scrollContainer.querySelectorAll(
        '.turn[open] .action-container',
      );
      const firstVisibleAction = Array.from(actions)
        .map((child) => ({
          elt: child,
          rect: child.getBoundingClientRect(),
        }))
        .filter((child) => child.rect.top >= turnActionTop)
        .sort((a, b) => a.rect.top - b.rect.top)[0];

      if (!firstVisibleAction) {
        return;
      }

      const actionId = firstVisibleAction.elt.getAttribute('data-action-id');
      if (!actionId) {
        return;
      }

      setScrolledActionId(actionId);
      setScrolledActionOffset(firstVisibleAction.rect.top - turnActionTop);

      const [turnNumberString, actionIndexString] = actionId.split(':');
      let turnNumber = Number(turnNumberString);
      let actionIndex = Number(actionIndexString);
      let currentTurn = battleData['turnData'][turnNumber];
      let currentAction = currentTurn['turnActions'][actionIndex];
      let snapshot: GodsightBattleSnapshot | undefined = undefined;

      do {
        snapshot = currentAction.getBattleStateSnapshot();
        if (snapshot === undefined) {
          actionIndex--;
          if (actionIndex < 0) {
            turnNumber--;
            if (turnNumber < 0) {
              break;
            }
            currentTurn = battleData['turnData'][turnNumber];
            if (currentTurn) {
              actionIndex = currentTurn['turnActions'].length - 1;
            }
          }
          if (currentTurn) {
            currentAction = currentTurn['turnActions'][actionIndex];
          }
        }
      } while (snapshot === undefined && currentTurn !== undefined);

      setDisplayedSnapshot(snapshot ?? battleData['battleStartSnapshot']);
    };

    scrollContainer.addEventListener('scroll', updateDisplayedSnapshot);
    return () =>
      scrollContainer.removeEventListener('scroll', updateDisplayedSnapshot);
  }, [battleData, scrollContainerRef]);

  const frontliners = displayedSnapshot
    ? displayedSnapshot['characters'].filter((c) => !c['backline'])
    : battleData['party']['frontline'].map(
        (partyMemberIndex) => battleData['party']['members'][partyMemberIndex],
      );

  const backliners = displayedSnapshot
    ? displayedSnapshot['characters'].filter((c) => c['backline'])
    : battleData['party']['backline'].map(
        (partyMemberIndex) => battleData['party']['members'][partyMemberIndex],
      );

  const restoreScrollPosition = useEffectEvent(() => {
    if (!scrollContainerRef.current) {
      return;
    }

    if (maybeOldBattleData['raidId'] !== battleData['raidId']) {
      scrollContainerRef.current.scroll({ top: 0 });
    } else if (
      scrolledActionId !== undefined &&
      scrolledActionOffset !== undefined
    ) {
      const action = scrollContainerRef.current.querySelector(
        `.action-container[data-action-id="${scrolledActionId}"]`,
      );
      if (action) {
        const actionRect = action.getBoundingClientRect();
        const containerRect =
          scrollContainerRef.current.getBoundingClientRect();
        const scrollPosition =
          actionRect.top -
          containerRect.top +
          scrollContainerRef.current.scrollTop -
          scrolledActionOffset;

        scrollContainerRef.current.scrollTo({
          top: scrollPosition,
          behavior: 'auto',
        });
      }
    }
  });

  useEffect(() => {
    restoreScrollPosition();
  }, [battleData]);

  const fatedChainData = displayedSnapshot || battleData;

  return (
    <>
      <BattleHeader
        battleData={battleData}
        snapshotOverride={displayedSnapshot}
      />
      <div className="party-container">
        {frontliners.map((char) => {
          if (char) {
            return (
              <Avatar
                key={char['characterId']}
                characterData={char}
                showName
                disableHpBarAnimation={displayedSnapshot !== undefined}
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
      {fatedChainData['maxFatedChainGauge'] > 0 ? (
        <FatedChainBar
          currentMeter={fatedChainData['fatedChainGauge']}
          maxMeter={fatedChainData['maxFatedChainGauge']}
        />
      ) : (
        <></>
      )}
    </>
  );
}

export function TurnTracker({
  battleData,
}: {
  battleData: GodsightBattleData;
}) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const turns = Object.keys(battleData['turnData'])
    .map((turnNumber) => Number(turnNumber))
    .reverse();

  return (
    <>
      <ScrollAwareBattleHeader
        battleData={battleData}
        scrollContainerRef={scrollContainerRef}
      />
      <div
        className="turn-container"
        ref={scrollContainerRef}
      >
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
