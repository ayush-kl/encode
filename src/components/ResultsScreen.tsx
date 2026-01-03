import React, { useState } from 'react';
import { VerdictCard } from './VerdictCard';
import { InsightPanel } from './InsightPanel';
import type { Insight } from './InsightPanel';

interface Alternative {
    name: string;
    ingredients: string;
    saferReason: string;
}

interface ResultsScreenProps {
    ingredients: string;
    verdict: string;
    verdictContext?: string;
    insights: Insight[];
    onBack: () => void;
}

/**
 * ResultsScreen: Progressive disclosure of insights
 * Verdict first, then 2-3 insights progressively revealed
 * One insight per visual section
 * Clear back button for new analysis
 * Includes a button to show safer alternative products
 */
export const ResultsScreen: React.FC<ResultsScreenProps> = ({
    ingredients,
    verdict,
    verdictContext,
    insights,
    onBack
}) => {
    const [showAlternatives, setShowAlternatives] = useState(false);

    // Generate safer alternatives based on ingredients
    const getSaferAlternatives = (): Alternative[] => {
        const alternatives: Alternative[] = [];
        const lowerIngredients = ingredients.toLowerCase();

        // Logic to suggest alternatives based on concerning ingredients
        if (lowerIngredients.includes('artificial sweetener') || lowerIngredients.includes('sugar')) {
            alternatives.push({
                name: 'Stevia-Sweetened Smoothie',
                ingredients: 'Banana, Greek yogurt, berries, oats, almond milk, stevia',
                saferReason: 'Replaces artificial sweeteners and excess sugar with natural stevia'
            });
        }

        if (lowerIngredients.includes('caffeine') || lowerIngredients.includes('taurine')) {
            alternatives.push({
                name: 'Natural Energy Smoothie',
                ingredients: 'Banana, almond butter, spinach, almond milk, honey, chia seeds',
                saferReason: 'Provides natural energy without caffeine or taurine'
            });
        }

        if (lowerIngredients.includes('energy drink')) {
            alternatives.push({
                name: 'Coconut Water Hydration',
                ingredients: 'Coconut water, fresh lime juice, sea salt, honey',
                saferReason: 'Natural hydration alternative with electrolytes'
            });
        }

        // General healthier alternatives
        if (alternatives.length === 0) {
            alternatives.push(
                {
                    name: 'Whole Food Smoothie',
                    ingredients: 'Fresh fruits, Greek yogurt, leafy greens, nuts, seeds',
                    saferReason: 'Whole food based with minimal processing'
                },
                {
                    name: 'Organic Wellness Drink',
                    ingredients: 'Organic coconut milk, dates, raw cacao, almonds, vanilla',
                    saferReason: 'Organic ingredients with no artificial additives'
                }
            );
        }

        return alternatives;
    };

    const alternatives = getSaferAlternatives();

    return (
        <div className="min-h-screen bg-white px-sm py-xl">
            <div className="max-w-2xl mx-auto space-y-xl">
                {/* Back button */}
                <button
                    onClick={onBack}
                    className="text-calm-600 hover:text-calm-900 text-sm font-medium transition-colors"
                >
                    ← Back to input
                </button>

                {/* Alternatives button */}
                <button
                    onClick={() => setShowAlternatives(!showAlternatives)}
                    className="px-md py-sm bg-calm-100 hover:bg-calm-200 text-calm-900 text-sm font-medium rounded-lg transition-colors border border-calm-300"
                >
                    {showAlternatives ? '✓ Hide alternatives' : '🔄 Show safer alternatives'}
                </button>

                {/* Ingredients recap */}
                <div className="space-y-sm">
                    <h2 className="text-calm-900 text-sm font-medium">Ingredients analyzed:</h2>
                    <p className="text-calm-600 text-sm italic">{ingredients}</p>
                </div>

                {/* Verdict */}
                <div>
                    <h2 className="text-calm-900 mb-md font-light text-lg">Summary</h2>
                    <VerdictCard verdict={verdict} context={verdictContext} />
                </div>

                {/* Insights (max 2-3) */}
                {insights.length > 0 && (
                    <div>
                        <h2 className="text-calm-900 mb-md font-light text-lg">Key insights</h2>
                        <div className="space-y-lg">
                            {insights.slice(0, 3).map((insight, idx) => (
                                <InsightPanel key={idx} insight={insight} />
                            ))}
                        </div>
                    </div>
                )}

                {/* Safer Alternatives Section */}
                {showAlternatives && alternatives.length > 0 && (
                    <div className="mt-lg border-t border-calm-200 pt-lg">
                        <h2 className="text-calm-900 mb-md font-light text-lg">Safer alternatives</h2>
                        <div className="space-y-md">
                            {alternatives.map((alt, idx) => (
                                <div key={idx} className="p-md bg-calm-50 rounded-lg border border-calm-200 hover:border-calm-400 transition-colors">
                                    <div className="flex items-start justify-between mb-sm">
                                        <h3 className="text-calm-900 font-medium text-sm flex-1">{alt.name}</h3>
                                        <span className="text-xs bg-green-100 text-green-700 px-md py-xs rounded-full ml-md whitespace-nowrap">Safer option</span>
                                    </div>
                                    <p className="text-calm-600 text-xs italic mb-md">{alt.ingredients}</p>
                                    <p className="text-calm-700 text-sm">
                                        <span className="font-medium">Why safer:</span> {alt.saferReason}
                                    </p>
                                </div>
                            ))}
                        </div>
                        <p className="text-xs text-calm-500 mt-md">
                            These alternatives are suggested based on your ingredient analysis. Consider your personal preferences and dietary needs when choosing.
                        </p>
                    </div>
                )}

                {/* Bottom disclaimer */}
                <div className="bg-calm-50 rounded-lg p-md border border-calm-200 mt-xl">
                    <p className="text-xs text-calm-600">
                        This analysis is informational only and not a substitute for professional medical advice.
                        Always consult a healthcare provider for personalized health guidance.
                    </p>
                </div>
            </div>
        </div>
    );
};
