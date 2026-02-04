import { HurricanePrepResult, HurricanePrepInput } from '../logic/hurricanePrepCalculations';
interface Props { result: HurricanePrepResult; inputs: HurricanePrepInput; }
export default function BreakdownTable({ result, inputs }: Props) {
    const fmt = (v: number) => new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD', minimumFractionDigits: 0, maximumFractionDigits: 0 }).format(v);
    const prepLabels: Record<string, string> = { basic: 'Basic', standard: 'Standard', full: 'Full Hardening' };
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Cost Breakdown</h2>
            <table><thead><tr><th>Category</th><th style={{ textAlign: 'right' }}>Cost</th></tr></thead>
            <tbody>
                <tr><td>Preparation Level</td><td style={{ textAlign: 'right' }}>{prepLabels[inputs.prepLevel]}</td></tr>
                <tr><td>Location</td><td style={{ textAlign: 'right' }}>{inputs.location === 'coastal' ? 'Coastal' : 'Inland'}</td></tr>
                <tr style={{ borderTop: '2px solid var(--color-border)' }}><td>Emergency Supplies</td><td style={{ textAlign: 'right' }}>{fmt(result.suppliesCost)}</td></tr>
                {result.shuttersCost > 0 && <tr><td>Storm Shutters</td><td style={{ textAlign: 'right' }}>{fmt(result.shuttersCost)}</td></tr>}
                {result.generatorCost > 0 && <tr><td>Generator</td><td style={{ textAlign: 'right' }}>{fmt(result.generatorCost)}</td></tr>}
                <tr><td>Misc (fuel, plywood, etc.)</td><td style={{ textAlign: 'right' }}>{fmt(result.miscCost)}</td></tr>
                <tr style={{ fontWeight: 700, fontSize: '1.1rem', color: result.totalCostHigh <= 2000 ? 'var(--color-positive)' : 'var(--color-negative)' }}><td>Total Prep Cost</td><td style={{ textAlign: 'right' }}>{fmt(result.totalCostLow)} – {fmt(result.totalCostHigh)}</td></tr>
            </tbody></table>
        </div>
    );
}
