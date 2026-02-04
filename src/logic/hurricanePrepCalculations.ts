export interface HurricanePrepInput {
    homeSize: 'small' | 'medium' | 'large';
    prepLevel: 'basic' | 'standard' | 'full';
    shutters: 'no' | 'yes';
    generator: 'no' | 'yes';
    location: 'inland' | 'coastal';
}

export interface HurricanePrepResult {
    totalCostLow: number;
    totalCostHigh: number;
    suppliesCost: number;
    shuttersCost: number;
    generatorCost: number;
    miscCost: number;
    avgPrepCost: number;
}

export const defaultValues: HurricanePrepInput = {
    homeSize: 'medium',
    prepLevel: 'standard',
    shutters: 'no',
    generator: 'no',
    location: 'coastal'
};

export function calculateHurricanePrep(input: HurricanePrepInput): HurricanePrepResult {
    const prepCosts: Record<string, number> = { basic: 250, standard: 600, full: 1500 };
    const sizeMultiplier: Record<string, number> = { small: 0.7, medium: 1.0, large: 1.5 };
    const locationMultiplier: Record<string, number> = { inland: 0.8, coastal: 1.0 };

    const baseCost = prepCosts[input.prepLevel];
    const suppliesCost = Math.round(baseCost * sizeMultiplier[input.homeSize] * locationMultiplier[input.location]);

    // Shutters: $15-25 per sq ft of window, estimate ~150 sq ft for medium home
    const windowArea = input.homeSize === 'small' ? 100 : input.homeSize === 'medium' ? 150 : 220;
    const shuttersCost = input.shutters === 'yes' ? Math.round(windowArea * 20) : 0;

    // Generator: $500 portable, $3000-8000 whole house
    const generatorCost = input.generator === 'yes' ? (input.prepLevel === 'full' ? 5000 : 800) : 0;

    // Misc: sandbags, fuel, plywood
    const miscCost = Math.round(suppliesCost * 0.3);

    const totalBase = suppliesCost + shuttersCost + generatorCost + miscCost;
    const totalCostLow = Math.round(totalBase * 0.85);
    const totalCostHigh = Math.round(totalBase * 1.15);
    const avgPrepCost = 1200;

    return {
        totalCostLow,
        totalCostHigh,
        suppliesCost,
        shuttersCost,
        generatorCost,
        miscCost,
        avgPrepCost
    };
}
