import { BattleAction } from '../../godsight/battletypes/battleaction';
import { useGodsightSettings } from '../../godsight/settings/usegodsightsettings';
import React from 'react';

function Action({
  action,
  idx,
  actionId,
}: {
  action: BattleAction;
  idx: number;
  actionId: string;
}) {
  const settings = useGodsightSettings();

  return (
    <div
      className="action-container"
      data-action-id={actionId}
    >
      {action.getDescription(idx, settings)}
    </div>
  );
}

export default React.memo(Action);
