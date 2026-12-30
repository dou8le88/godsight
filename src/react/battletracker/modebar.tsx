import { ModeType } from '../../gbf/battletypes/scenariodata/mechanics/modetype';

export function ModeBar({
  mode,
  modeBar,
}: {
  mode: ModeType;
  modeBar: number;
}) {
  return (
    <div className="mode-bar-wrapper">
      <div className="resource-bar boss mode">
        <div className="dynamic-resource-bar-wrapper">
          <div
            className="current-resource"
            style={{
              'width': `${modeBar}%`,
            }}
          ></div>
          {mode == ModeType.OVERDRIVE ? (
            <div className="mode-type overdrive">OVERDRIVE</div>
          ) : mode == ModeType.BREAK ? (
            <div className="mode-type break">BREAK!</div>
          ) : (
            <></>
          )}
        </div>
      </div>
    </div>
  );
}
