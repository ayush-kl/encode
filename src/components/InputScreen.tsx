import React, { useState } from 'react';

interface InputScreenProps {
    onAnalyze: (ingredientText: string, apiKey?: string) => void;
    isLoading?: boolean;
}

const DEMO_SAMPLES = [
    {
        label: 'Healthy smoothie',
        ingredients: 'Banana, Greek yogurt, berries, oats, honey, almond milk'
    },
    {
        label: 'Energy drink',
        ingredients: 'Caffeine, taurine, B vitamins, sugar, artificial sweeteners'
    },
    {
        label: 'Salad dressing',
        ingredients: 'Olive oil, balsamic vinegar, garlic, salt, pepper'
    }
];

/**
 * InputScreen: Minimal UI with single primary CTA
 * Multiple input modes presented simply (not via complex forms)
 * White space heavy, cognitive load minimized
 */
export const InputScreen: React.FC<InputScreenProps> = ({ onAnalyze, isLoading = false }) => {
    const [input, setInput] = useState('');
    const [apiKey, setApiKey] = useState('');

    const handleAnalyze = () => {
        if (input.trim()) {
            onAnalyze(input, apiKey?.trim() || undefined);
        }
    };

    const handleDemoSelect = (sample: typeof DEMO_SAMPLES[0]) => {
        setInput(sample.ingredients);
    };

    return (
        <div className="min-h-screen bg-white flex flex-col items-center justify-center px-sm py-xl">
            <div className="max-w-2xl w-full space-y-xl">
                {/* Hero Section */}
                <div className="space-y-md text-center">
                    <h1 className="text-4xl font-light text-calm-900 tracking-tight">
                        inSight
                    </h1>
                    <p className="text-lg text-calm-600 font-light">
                        Understand your ingredients
                    </p>
                </div>

                {/* Input Area */}
                <div className="space-y-md">
                    <textarea
                        value={input}
                        onChange={(e) => setInput(e.target.value)}
                        placeholder="Paste an ingredient list, or try a demo below..."
                        className="w-full h-40 rounded-lg border border-calm-200 p-md font-sans text-calm-900 placeholder-calm-400 focus:outline-none focus:ring-2 focus:ring-calm-900"
                        disabled={isLoading}
                    />

                    <div className="space-y-sm">
                        <input
                            type="password"
                            value={apiKey}
                            onChange={(e) => setApiKey(e.target.value)}
                            placeholder="Optional OpenAI API key (paste for direct analysis)"
                            className="w-full rounded-lg border border-calm-200 p-sm text-sm text-calm-900 placeholder-calm-400"
                        />
                        <button
                            onClick={handleAnalyze}
                            disabled={!input.trim() || isLoading}
                            className="btn-primary w-full disabled:opacity-50 disabled:cursor-not-allowed"
                        >
                            {isLoading ? 'Analyzing...' : 'Show ingredients'}
                        </button>
                    </div>
                </div>

                {/* Demo Samples */}
                <div className="space-y-sm">
                    <p className="text-sm text-calm-500 text-center">Try a demo:</p>
                    <div className="grid grid-cols-1 gap-sm">
                        {DEMO_SAMPLES.map((sample) => (
                            <button
                                key={sample.label}
                                onClick={() => handleDemoSelect(sample)}
                                disabled={isLoading}
                                className="btn-secondary disabled:opacity-50 disabled:cursor-not-allowed text-left"
                            >
                                {sample.label}
                            </button>
                        ))}
                    </div>
                </div>

                {/* Footer note */}
                <p className="text-xs text-calm-400 text-center mt-xl">
                    Not medical advice. For specific health concerns, consult a healthcare provider.
                </p>
            </div>
        </div>
    );
};
