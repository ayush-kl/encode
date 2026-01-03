import React from 'react';
import { ExpandableWhy } from './ExpandableWhy';

export interface Insight {
    title: string;
    description: string;
    context?: string; // "If consumed occasionally vs frequently"
    uncertainty: string; // Explicit uncertainty disclosure
    reasoning: {
        agreed: string;
        unclear: string;
        why: string;
    };
}

interface InsightPanelProps {
    insight: Insight;
}

/**
 * InsightPanel: Single insight with on-demand reasoning
 * Progressive disclosure: insight first, reasoning on demand
 * One insight per visual section (per product philosophy)
 */
export const InsightPanel: React.FC<InsightPanelProps> = ({ insight }) => {
    return (
        <div className="insight-card space-y-sm">
            <div>
                <h3 className="text-calm-900 font-medium">{insight.title}</h3>
                <p className="text-calm-700 mt-xs">{insight.description}</p>
            </div>

            {insight.context && (
                <div className="bg-white rounded p-sm border-l-4 border-calm-400">
                    <p className="text-sm text-calm-600 italic">{insight.context}</p>
                </div>
            )}

            <div className="bg-white rounded p-sm">
                <p className="text-xs text-calm-500">
                    ℹ️ <span className="italic">{insight.uncertainty}</span>
                </p>
            </div>

            <ExpandableWhy
                title={insight.title.toLowerCase()}
                content={insight.reasoning}
            />
        </div>
    );
};
