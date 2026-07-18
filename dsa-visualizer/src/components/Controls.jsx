import { ALGORITHMS } from '../algorithms/sortingAlgorithms.js';

export default function Controls({
  algorithmKey,
  onAlgorithmChange,
  arraySize,
  onArraySizeChange,
  speed,
  onSpeedChange,
  onGenerateArray,
  onStart,
  onPause,
  onReset,
  isRunning,
  isPaused,
  comparisons,
  swaps,
}) {
  return (
    <div className="controls">
      <div className="controls__row">
        <label>
          Algorithm
          <select
            value={algorithmKey}
            onChange={(e) => onAlgorithmChange(e.target.value)}
            disabled={isRunning && !isPaused}
          >
            {Object.entries(ALGORITHMS).map(([key, algo]) => (
              <option key={key} value={key}>
                {algo.label}
              </option>
            ))}
          </select>
        </label>

        <label>
          Array size: {arraySize}
          <input
            type="range"
            min="5"
            max="80"
            value={arraySize}
            onChange={(e) => onArraySizeChange(Number(e.target.value))}
            disabled={isRunning && !isPaused}
          />
        </label>

        <label>
          Speed
          <input
            type="range"
            min="1"
            max="100"
            value={speed}
            onChange={(e) => onSpeedChange(Number(e.target.value))}
          />
        </label>
      </div>

      <div className="controls__row">
        <button onClick={onGenerateArray} disabled={isRunning && !isPaused}>
          New array
        </button>

        {!isRunning || isPaused ? (
          <button className="primary" onClick={onStart}>
            {isPaused ? 'Resume' : 'Start'}
          </button>
        ) : (
          <button className="primary" onClick={onPause}>
            Pause
          </button>
        )}

        <button onClick={onReset}>Reset</button>

        <div className="stats">
          <span>Comparisons: {comparisons}</span>
          <span>Swaps: {swaps}</span>
        </div>
      </div>
    </div>
  );
}
