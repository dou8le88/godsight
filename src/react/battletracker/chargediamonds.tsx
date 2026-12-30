import { UNREASONABLE_MAX_CHARGE_DIAMONDS } from '../../godsight/battletypes/bossdata';
import { GodsightOmen } from '../../godsight/battletypes/omen';
import { range } from '../../util/range';

export function ChargeDiamonds({
  currentDiamonds,
  maxDiamonds,
  omen,
  inBreak,
}: {
  currentDiamonds: number;
  maxDiamonds: number;
  omen: GodsightOmen | undefined;
  inBreak: boolean;
}) {
  let diamonds: string[] = [];
  if (maxDiamonds < UNREASONABLE_MAX_CHARGE_DIAMONDS) {
    // Diamondless enemies get their max diamonds set to meme numbers like 9999
    // Realistically no enemy has more than like 10.
    diamonds = range(1, maxDiamonds).map((_val, idx) =>
      idx < currentDiamonds ? 'filled' : 'empty',
    );
  }

  let extraClasses = '';
  if (omen) {
    if (!omen['readiedByMaxDiamonds']) {
      extraClasses += ' yellow';
    }
  }
  if (inBreak) {
    extraClasses += ' break';
  }

  return (
    <div className={`charge-diamond-wrapper`}>
      {diamonds.map((diamondClass, idx) => (
        <div
          key={idx}
          className={`charge-diamond ${diamondClass} ${extraClasses}`}
        ></div>
      ))}
    </div>
  );
}
