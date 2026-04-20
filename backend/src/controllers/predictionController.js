exports.predictGrowth = (req, res) => {
    try {
        const { price_growth, demand, infra_score } = req.body;
        
        // Define simple feature weights (merged from FastAPI)
        const weight_price = 0.3;
        const weight_demand = 0.5;
        const weight_infra = 0.2;
        
        // Calculate linear weighted sum
        const raw_score = (price_growth * weight_price) + (demand * weight_demand) + (infra_score * weight_infra);
        
        // Keep output strictly clamped between 0 - 100
        const growth_score = Math.max(0.0, Math.min(100.0, raw_score));
        
        // Return formatted JSON response matching previous structure
        return res.json({
            success: true,
            growth_score: parseFloat(growth_score.toFixed(2)),
            inputs_used: {
                price_growth,
                demand,
                infra_score
            }
        });
    } catch (error) {
        res.status(500).json({ success: false, error: error.message });
    }
};
