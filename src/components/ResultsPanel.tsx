import { HurricanePrepResult } from '../logic/hurricanePrepCalculations';
interface ResultsPanelProps { result: HurricanePrepResult; }
export default function ResultsPanel({ result }: ResultsPanelProps) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const bg = result.totalCostHigh <= 2000 ? 'var(--color-positive)' : 'var(--color-negative)';
    return (
        <div className="results-panel" style={{ background: bg }}>
            <h2>Estimated Hurricane Preparation Cost</h2>
            <div className="hero-number">{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</div>
            <div className="hero-label">total preparation cost</div>
            <div className="secondary-results">
                <div className="secondary-stat"><div className="stat-value">{fmt(result.suppliesCost)}</div><div className="stat-label">Supplies</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.generatorCost)}</div><div className="stat-label">Generator</div></div>
                <div className="secondary-stat"><div className="stat-value">{fmt(result.avgPrepCost)}</div><div className="stat-label">Avg Prep Cost</div></div>
            </div>
        </div>
    );
}
