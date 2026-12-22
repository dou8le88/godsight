import { useEffect, useEffectEvent, useRef, useState } from 'react';
import { identity } from '../../util/functional';

const debounceTime = 100;
let debounceId = 0;

/**
 * This thing abuses incomplete React dep lists and breaks
 * all sorts of rules, it should probably be refactored.
 */
export default function SearchHandler() {
  const [visible, setVisible] = useState(false);
  const [query, setQuery] = useState({ query: '' });

  const searchRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    const listener = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === 'f') {
        e.preventDefault();
        e.stopImmediatePropagation();

        if (!visible) {
          setVisible(true);
          const newQuery = window.getSelection()?.toString() || '';
          setQuery({ query: newQuery });
          if (searchRef.current) {
            searchRef.current.value = newQuery;
          }
        } else {
          const currentSelection = window.getSelection()?.toString();
          if (currentSelection && currentSelection.length > 0) {
            if (searchRef.current) {
              setQuery({ query: currentSelection });
              searchRef.current.value = currentSelection;
              searchRef.current.focus();
              searchRef.current.select();
            }
          } else {
            searchRef.current?.focus();
            searchRef.current?.select();
          }
        }
      }
    };

    window.addEventListener('keydown', listener, true);

    return () => {
      window.removeEventListener('keydown', listener, true);
    };
  }, [visible, query]);

  useEffect(() => {
    if (visible && searchRef.current) {
      searchRef.current.focus();
    }
  }, [visible]);

  function setQueryDebounced(newQuery: string) {
    if (debounceId) {
      clearTimeout(debounceId);
    }

    debounceId = setTimeout(() => {
      setQuery({ query: newQuery || '' });
    }, debounceTime);
  }

  const [matchingActions, setMatchingActions] = useState([] as string[]);
  const [currentActionIndex, setCurrentActionIndex] = useState(-1);

  function getMatchingActions() {
    const newMatchingActions: string[] = [];
    const allActions = document.querySelectorAll('.action-container');
    allActions.forEach((container) => {
      if (container.checkVisibility()) {
        const regex = new RegExp(RegExp.escape(query.query), 'i');
        if (query.query != '' && regex.test(container.textContent)) {
          const attr = container.getAttribute('data-action-id');
          if (attr) {
            newMatchingActions.push(attr);
          }
        }
      }
    });

    newMatchingActions.sort((a, b) => {
      const [aTurnNumberString, aActionNumberString] = a.split(':');
      const [bTurnNumberString, bActionNumberString] = b.split(':');

      const [aTurnNumber, aActionNumber] = [
        Number(aTurnNumberString),
        Number(aActionNumberString),
      ];
      const [bTurnNumber, bActionNumber] = [
        Number(bTurnNumberString),
        Number(bActionNumberString),
      ];

      const aSortIndex = aTurnNumber * 10000 + aActionNumber;
      const bSortIndex = bTurnNumber * 10000 + bActionNumber;

      return bSortIndex - aSortIndex;
    });
    return newMatchingActions;
  }

  function clearSearchClassName(className: string): string {
    return className.replace(' highlighted', '').replace(' selected', '');
  }

  const updateMatchingActions = useEffectEvent(() => {
    const allActions = document.querySelectorAll('.action-container');

    // clear any old search data
    allActions.forEach((container) => {
      container.className = clearSearchClassName(container.className);
    });
    const newMatchingActions = getMatchingActions();

    const newMatchingActionElements = newMatchingActions
      .map((actionId) =>
        document.querySelector(
          `.action-container[data-action-id="${actionId}"]`,
        ),
      )
      .filter(identity) as Element[];

    if (newMatchingActionElements.length > 0) {
      const firstInOrBelowViewIndex = newMatchingActionElements.findIndex(
        (container) => {
          const rect = container.getBoundingClientRect();
          return rect.top >= 0 && rect.left >= 0;
        },
      );

      newMatchingActionElements.forEach((container, index) => {
        if (firstInOrBelowViewIndex == index) {
          container.className =
            clearSearchClassName(container.className) + ' highlighted selected';
          setCurrentActionIndex(index);
        } else {
          container.className =
            clearSearchClassName(container.className) + ' highlighted';
        }
      });
    }

    setMatchingActions(newMatchingActions);
  });

  useEffect(() => {
    // Preferring a minimal-performance-impact synchronous state
    // update here rather than a refactor to make the search handler
    // more aware of actions, at least for now.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    updateMatchingActions();
  }, [query]);

  const updateHighlightedActions = useEffectEvent(() => {
    if (currentActionIndex >= 0 && matchingActions.length) {
      const matchingActionId = matchingActions[currentActionIndex];
      if (matchingActionId) {
        const matchingAction = document.querySelector(
          `.action-container[data-action-id="${matchingActionId}"]`,
        );
        if (matchingAction && document.body.contains(matchingAction)) {
          matchingAction.scrollIntoView({
            'block': 'nearest',
          });
          matchingActions.forEach((actionId) => {
            const action = document.querySelector(
              `.action-container[data-action-id="${actionId}"]`,
            );
            if (action) {
              action.className =
                clearSearchClassName(action.className) + ' highlighted';
            }
          });

          matchingAction.className =
            clearSearchClassName(matchingAction.className) +
            ' highlighted selected';
        } else {
          setQuery({ query: query.query });
        }
      }
    }
  });

  useEffect(() => {
    // Preferring a minimal-performance-impact synchronous state
    // update here rather than a refactor to make the search handler
    // more aware of actions, at least for now.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    updateHighlightedActions();
  }, [currentActionIndex, matchingActions]);

  function selectNext() {
    if (matchingActions.length) {
      const newIndex = (currentActionIndex + 1) % matchingActions.length;
      if (newIndex == currentActionIndex) {
        const currentMatchingActionId = matchingActions[currentActionIndex];
        if (currentMatchingActionId) {
          const currentMatchingAction = document.querySelector(
            `.action-container[data-action-id="${currentMatchingActionId}"]`,
          );
          currentMatchingAction?.scrollIntoView({
            'block': 'nearest',
          });
        }
      } else {
        setCurrentActionIndex(newIndex);
      }
    }
  }

  function selectPrevious() {
    if (matchingActions.length) {
      const newIndex =
        currentActionIndex - 1 < 0
          ? matchingActions.length - 1
          : currentActionIndex - 1;
      if (newIndex == currentActionIndex) {
        const currentMatchingActionId = matchingActions[currentActionIndex];
        if (currentMatchingActionId) {
          const currentMatchingAction = document.querySelector(
            `.action-container[data-action-id="${currentMatchingActionId}"]`,
          );
          currentMatchingAction?.scrollIntoView({
            'block': 'nearest',
          });
        }
      } else {
        setCurrentActionIndex(newIndex);
      }
    }
  }

  useEffect(() => {
    function escapeHandler(e: KeyboardEvent) {
      if (
        e.key == 'Escape' &&
        !document.querySelector('.config-window') &&
        visible &&
        searchRef.current
      ) {
        e.preventDefault();
        e.stopImmediatePropagation();
        setQuery({ query: '' });
        setVisible(false);
      }
    }

    window.addEventListener('keydown', escapeHandler, true);

    return () => {
      window.removeEventListener('keydown', escapeHandler, true);
    };
  }, [visible]);

  return (
    <div
      id="custom-search-container"
      style={{ 'display': visible ? 'flex' : 'none' }}
    >
      <div className="search-icon">🔎︎</div>
      <input
        id="custom-search-input"
        ref={searchRef}
        type="search"
        placeholder="Search Godsight"
        onInput={(e) => setQueryDebounced(e.currentTarget.value)}
        onKeyDown={(e) => {
          if (e.key == 'Enter') {
            if (
              matchingActions.some(
                (actionId) =>
                  !document.querySelector(
                    `.action-container[data-action-id="${actionId}"]`,
                  ),
              ) ||
              getMatchingActions().length != matchingActions.length
            ) {
              setQueryDebounced(query.query);
            } else {
              if (e.shiftKey) {
                selectPrevious();
              } else {
                selectNext();
              }
            }
          }
        }}
      />
      <div id="custom-search-result">
        {matchingActions.length > 0 ? (
          <>
            {Math.min(currentActionIndex + 1, matchingActions.length)} of{' '}
            {matchingActions.length}
          </>
        ) : (
          <></>
        )}
      </div>
      <div className="button-container">
        <div
          className="button"
          onClick={() => selectPrevious()}
        >
          ⮝
        </div>
        <div
          className="button"
          onClick={() => selectNext()}
        >
          ⮟
        </div>
        <div
          className="button"
          onClick={() => {
            setVisible(false);
            setQuery({ query: '' });
          }}
        >
          X
        </div>
      </div>
    </div>
  );
}
