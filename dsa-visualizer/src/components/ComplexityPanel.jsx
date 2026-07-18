import { ALGORITHMS } from '../algorithms/sortingAlgorithms.js';

export default function ComplexityPanel({ algorithmKey }) {
  const algo = ALGORITHMS[algorithmKey];

  return (
    <div className="complexity-panel">
      <h3>{algo.label} — complexity</h3>
      <table>
        <tbody>
          <tr>
            <td>Best case</td>
            <td>{algo.best}</td>
          </tr>
          <tr>
            <td>Average case</td>
            <td>{algo.average}</td>
          </tr>
          <tr>
            <td>Worst case</td>
            <td>{algo.worst}</td>
          </tr>
          <tr>
            <td>Space</td>
            <td>{algo.space}</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}
