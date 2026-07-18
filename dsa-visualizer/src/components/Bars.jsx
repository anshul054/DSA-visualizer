export default function Bars({ array, comparing, sortedIndices, maxValue }) {
  return (
    <div className="bars">
      {array.map((value, idx) => {
        const isComparing = comparing.includes(idx);
        const isSorted = sortedIndices.includes(idx);
        const heightPct = (value / maxValue) * 100;

        return (
          <div
            key={idx}
            className={`bar ${isComparing ? 'bar--comparing' : ''} ${
              isSorted ? 'bar--sorted' : ''
            }`}
            style={{ height: `${heightPct}%` }}
            title={value}
          >
            {array.length <= 30 && <span className="bar__label">{value}</span>}
          </div>
        );
      })}
    </div>
  );
}
