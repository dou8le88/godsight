export function MeterBar({
  currentMeter,
  maxMeter,
}: {
  currentMeter: number;
  maxMeter: number;
  animateResourceChange?: boolean;
}) {
  if (currentMeter > maxMeter) {
    console.error(
      `Detected current meter (${currentMeter}) > max (${maxMeter})`,
    );
  }

  const firstMeterBarPercent = Math.min(currentMeter, 100);
  const secondMeterBarPercent = currentMeter > 100 ? currentMeter - 100 : 0;

  return (
    <div className="avatar-resource-bar-wrapper">
      <div className={`resource-bar resource-meter player`}>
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
