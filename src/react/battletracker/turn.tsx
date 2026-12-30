import { TurnData } from '../../godsight/battletypes/turndata';
import Action from './action';
import { StatsShower } from './statsshower';

export default function Turn({
  turnData,
  turnNumber,
}: {
  turnData: TurnData;
  turnNumber: number;
}) {
  return (
    <details
      className="turn"
      open={true}
    >
      <summary className="turn-counter">Turn {turnNumber}</summary>

      <div className="turn-action-container">
        {turnData['turnActions'].map((action, idx) => {
          if (action.isNonEmptyAction()) {
            return (
              <Action
                key={idx}
                idx={idx}
                action={action}
                actionId={`${turnNumber}:${idx}`}
              />
            );
          } else {
            return (
              <div
                key={idx}
                className="empty-action"
              ></div>
            );
          }
        })}
      </div>
      <StatsShower
        stats={turnData['turnStats']}
        forTurn
      />
    </details>
  );
}
