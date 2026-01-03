import React from 'react';

interface VerdictCardProps {
    verdict: string;
    context?: string;
}

/**
 * VerdictCard: Calm, non-judgmental summary verdict
 * Uses probabilistic language: "seems", "may", "often"
 * Never says "you should" or "bad" - preserves user agency
 */
export const VerdictCard: React.FC<VerdictCardProps> = ({ verdict, context }) => {
    return (
        <div className="rounded-lg bg-calm-50 border border-calm-200 p-lg">
            <p className="text-lg text-calm-900">{verdict}</p>
            {context && (
                <p className="text-sm text-calm-600 mt-sm">{context}</p>
            )}
        </div>
    );
};
