import { HurricanePrepInput } from '../logic/hurricanePrepCalculations';
interface Props { inputs: HurricanePrepInput; onInputChange: (inputs: Partial<HurricanePrepInput>) => void; }
export default function InputCard({ inputs, onInputChange }: Props) {
    return (
        <div className="card">
            <h2 style={{ fontSize: '1.25rem', fontWeight: 600, marginBottom: 'var(--space-4)' }}>Preparation Details</h2>
            <div className="input-grid">
                <div className="input-group">
                    <label htmlFor="homeSize">Home Size</label>
                    <select id="homeSize" value={inputs.homeSize} onChange={e => onInputChange({ homeSize: e.target.value as HurricanePrepInput['homeSize'] })}>
                        <option value="small">Small (under 1,500 sq ft)</option><option value="medium">Medium (1,500-2,500 sq ft)</option><option value="large">Large (2,500+ sq ft)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="prepLevel">Preparation Level</label>
                    <select id="prepLevel" value={inputs.prepLevel} onChange={e => onInputChange({ prepLevel: e.target.value as HurricanePrepInput['prepLevel'] })}>
                        <option value="basic">Basic (essentials only)</option><option value="standard">Standard (recommended)</option><option value="full">Full Hardening</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="shutters">Storm Shutters/Impact Windows</label>
                    <select id="shutters" value={inputs.shutters} onChange={e => onInputChange({ shutters: e.target.value as HurricanePrepInput['shutters'] })}>
                        <option value="no">No</option><option value="yes">Yes (install new)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="generator">Generator Prep</label>
                    <select id="generator" value={inputs.generator} onChange={e => onInputChange({ generator: e.target.value as HurricanePrepInput['generator'] })}>
                        <option value="no">No</option><option value="yes">Yes (purchase/service)</option>
                    </select>
                </div>
                <div className="input-group">
                    <label htmlFor="location">Location</label>
                    <select id="location" value={inputs.location} onChange={e => onInputChange({ location: e.target.value as HurricanePrepInput['location'] })}>
                        <option value="inland">Inland</option><option value="coastal">Coastal</option>
                    </select>
                </div>
            </div>
        </div>
    );
}
