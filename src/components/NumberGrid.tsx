
type Props = {
  chosen: number[];
  onToggle: (n: number) => void;
  hits?: Set<number>;
  locked?: boolean;
};
function pad(n: number) { return n.toString().padStart(2, '0'); }

export default function NumberGrid({ chosen, onToggle, hits, locked }: Props) {
  const chosenSet = new Set(chosen);
  return (
    <div className="grid grid-cols-10 gap-2">
      {Array.from({ length: 80 }, (_, i) => i + 1).map(n => {
        const selected = chosenSet.has(n);
        const isHit = hits?.has(n);
        const classes = [
          "num",
          selected ? "num-chosen" : "",
          isHit ? "num-hit" : (selected ? "" : (hits ? "num-miss" : ""))
        ].join(" ").trim();
        return (
          <div
            key={n}
            className={classes}
            onClick={() => !locked && onToggle(n)}
            role="button"
            aria-pressed={selected}
            title={selected ? 'Escolhida' : 'Disponível'}
          >
            {pad(n)}
          </div>
        );
      })}
    </div>
  );
}
