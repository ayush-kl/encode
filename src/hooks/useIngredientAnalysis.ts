import { useState, useCallback } from 'react';
import { analyzeIngredients } from '../utils/aiReasoning';
import type { Insight } from '../components';

export interface AnalysisState {
    status: 'idle' | 'loading' | 'results' | 'error';
    ingredients: string;
    verdict: string;
    verdictContext?: string;
    insights: Insight[];
    error?: string;
}

/**
 * useIngredientAnalysis: Manages the analysis workflow
 * Handles loading state, error handling, and results
 */
export function useIngredientAnalysis() {
    const [state, setState] = useState<AnalysisState>({
        status: 'idle',
        ingredients: '',
        verdict: '',
        insights: []
    });

    const analyze = useCallback(async (ingredientText: string, apiKey?: string) => {
        setState(prev => ({ ...prev, status: 'loading' }));

        try {
            const result = await analyzeIngredients(ingredientText as string, apiKey);
            setState({
                status: 'results',
                ingredients: ingredientText,
                verdict: result.verdict,
                verdictContext: result.verdictContext,
                insights: result.insights
            });
        } catch (err) {
            setState(prev => ({
                ...prev,
                status: 'error',
                error: err instanceof Error ? err.message : 'Analysis failed'
            }));
        }
    }, []);

    const reset = useCallback(() => {
        setState({
            status: 'idle',
            ingredients: '',
            verdict: '',
            insights: []
        });
    }, []);

    return { state, analyze, reset };
}
