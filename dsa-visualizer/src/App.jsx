import { useState, useRef, useCallback, useEffect } from 'react';
import Bars from './components/Bars.jsx';
import Controls from './components/Controls.jsx';
import ComplexityPanel from './components/ComplexityPanel.jsx';
import { ALGORITHMS } from './algorithms/sortingAlgorithms.js';

function generateRandomArray(size) {
  return Array.from({ length: size }, () => Math.floor(Math.random() * 95) + 5);
}

export default function App() {
  const [algorithmKey, setAlgorithmKey] = useState('bubble');
  const [arraySize, setArraySize] = useState(25);
  const [speed, setSpeed] = useState(60);
  const [array, setArray] = useState(() => generateRandomArray(25));
  const [comparing, setComparing] = useState([]);
  const [sortedIndices, setSortedIndices] = useState([]);
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [comparisons, setComparisons] = useState(0);
  const [swaps, setSwaps] = useState(0);

  const generatorRef = useRef(null);
  const timeoutRef = useRef(null);

  const maxValue = Math.max(...array, 1);

  const resetStats = useCallback(() => {
    setComparisons(0);
    setSwaps(0);
    setComparing([]);
    setSortedIndices([]);
  }, []);

  const handleGenerateArray = useCallback(() => {
    clearTimeout(timeoutRef.current);
    generatorRef.current = null;
    setIsRunning(false);
    setIsPaused(false);
    resetStats();
    setArray(generateRandomArray(arraySize));
  }, [arraySize, resetStats]);

  const handleReset = useCallback(() => {
    clearTimeout(timeoutRef.current);
    generatorRef.current = null;
    setIsRunning(false);
    setIsPaused(false);
    resetStats();
  }, [resetStats]);

  // Regenerate a fresh array whenever size changes (only while not running)
  useEffect(() => {
    if (!isRunning) {
      setArray(generateRandomArray(arraySize));
      resetStats();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [arraySize]);

  const step = useCallback(() => {
    if (!generatorRef.current) return;
    const { value, done } = generatorRef.current.next();

    if (done) {
      setIsRunning(false);
      setIsPaused(false);
      return;
    }

    setArray(value.array);
    setComparing(value.comparing || []);
    setSortedIndices(value.sortedIndices || []);
    setComparisons((c) => c + 1);
    if (value.swapped) setSwaps((s) => s + 1);

    const delayMs = 505 - speed * 5; // speed 1 -> slow, speed 100 -> fast
    timeoutRef.current = setTimeout(step, Math.max(delayMs, 5));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [speed]);

  const handleStart = useCallback(() => {
    if (!generatorRef.current) {
      generatorRef.current = ALGORITHMS[algorithmKey].fn(array);
      resetStats();
    }
    setIsRunning(true);
    setIsPaused(false);
    step();
  }, [algorithmKey, array, resetStats, step]);

  const handlePause = useCallback(() => {
    clearTimeout(timeoutRef.current);
    setIsPaused(true);
  }, []);

  useEffect(() => {
    return () => clearTimeout(timeoutRef.current);
  }, []);

  return (
    <div className="app">
      <header className="app__header">
        <h1>DSA Sorting Visualizer</h1>
        <p className="app__subtitle">
          Step-by-step visualization of classic sorting algorithms, built with React
        </p>
      </header>

      <Controls
        algorithmKey={algorithmKey}
        onAlgorithmChange={(key) => {
          setAlgorithmKey(key);
          handleReset();
        }}
        arraySize={arraySize}
        onArraySizeChange={setArraySize}
        speed={speed}
        onSpeedChange={setSpeed}
        onGenerateArray={handleGenerateArray}
        onStart={handleStart}
        onPause={handlePause}
        onReset={handleReset}
        isRunning={isRunning}
        isPaused={isPaused}
        comparisons={comparisons}
        swaps={swaps}
      />

      <div className="visual-area">
        <Bars
          array={array}
          comparing={comparing}
          sortedIndices={sortedIndices}
          maxValue={maxValue}
        />
      </div>

      <ComplexityPanel algorithmKey={algorithmKey} />
    </div>
  );
}
