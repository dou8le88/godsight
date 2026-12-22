import { useEffect, useRef, useState } from 'react';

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

  const [matchingActions, setMatchingActions] = useState([] as Element[]);
  const [currentActionIndex, setCurrentActionIndex] = useState(-1);

  function getMatchingActions() {
    const newMatchingActions: Element[] = [];
    const allActions = document.querySelectorAll(
      '.action-container, .battle-summary-container, .stats-list.searchable',
    );
    allActions.forEach((container) => {
      if (container.checkVisibility()) {
        const regex = new RegExp(RegExp.escape(query.query), 'i');
        if (query.query != '' && regex.test(container.textContent)) {
          newMatchingActions.push(container);
        }
      }
    });

    newMatchingActions.sort((a, b) => {
      const aRect = a.getBoundingClientRect();
      const bRect = b.getBoundingClientRect();

      return aRect.top - bRect.top;
    });
    return newMatchingActions;
  }

  function clearSearchClassName(className: string): string {
    return className.replace(' highlighted', '').replace(' selected', '');
  }

  useEffect(() => {
    // clear any old search data
    matchingActions.forEach((container) => {
      container.className = clearSearchClassName(container.className);
    });
    const newMatchingActions = getMatchingActions();

    if (newMatchingActions.length > 0) {
      const firstInOrBelowViewIndex = newMatchingActions.findIndex(
        (container) => {
          const rect = container.getBoundingClientRect();
          return (
            rect.top >= 0 && rect.left >= 0 //&&
            //rect.bottom <= (window.innerHeight || document.documentElement.clientHeight) && /* or $(window).height() */
            //rect.right <= (window.innerWidth || document.documentElement.clientWidth) /* or $(window).width() */
          );
        },
      );

      newMatchingActions.forEach((container, index) => {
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

    // eslint-disable-next-line react-hooks/set-state-in-effect
    setMatchingActions(newMatchingActions);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [query]);

  useEffect(() => {
    if (currentActionIndex >= 0 && matchingActions.length) {
      const matchingAction = matchingActions[currentActionIndex];
      if (matchingAction) {
        if (document.body.contains(matchingAction)) {
          matchingAction.scrollIntoView({
            'block': 'nearest',
          });
          matchingActions.forEach((action) => {
            action.className =
              clearSearchClassName(action.className) + ' highlighted';
          });
          // eslint-disable-next-line react-hooks/immutability
          matchingAction.className =
            clearSearchClassName(matchingAction.className) +
            ' highlighted selected';
        } else {
          // eslint-disable-next-line react-hooks/set-state-in-effect
          setQuery({ query: query.query });
        }
      }
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [currentActionIndex, matchingActions]);

  function selectNext() {
    if (matchingActions.length) {
      const newIndex = (currentActionIndex + 1) % matchingActions.length;
      if (newIndex == currentActionIndex) {
        matchingActions[currentActionIndex]?.scrollIntoView({
          'block': 'nearest',
        });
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
        matchingActions[currentActionIndex]?.scrollIntoView({
          'block': 'nearest',
        });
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
              matchingActions.some((a) => !document.body.contains(a)) ||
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
