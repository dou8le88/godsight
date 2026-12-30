export function FatedChainBar({
  currentMeter,
  maxMeter,
}: {
  currentMeter: number;
  maxMeter: number;
}) {
  if (currentMeter > maxMeter) {
    console.error(`Detected current FC (${currentMeter}) > max (${maxMeter})`);
  }

  const firstMeterBarPercent = Math.min(currentMeter, 100);
  const secondMeterBarPercent = currentMeter > 100 ? currentMeter - 100 : 0;

  return (
    <div className="fated-chain-bar-wrapper">
      <div className="fated-chain-label">FC</div>
      <div
        className={`resource-bar resource-meter player resource-fated-chain`}
      >
        <div className="dynamic-resource-bar-wrapper">
          <div
            className="current-resource"
            style={{
              width: `${firstMeterBarPercent}%`,
            }}
          ></div>
          <div
            className="excess-resource"
            style={{
              width: `${secondMeterBarPercent}%`,
            }}
          ></div>
        </div>
        <div className="resource-percent">{currentMeter}%</div>
      </div>
    </div>
  );
}
