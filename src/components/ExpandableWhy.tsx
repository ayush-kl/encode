import React, { useState } from 'react';

interface ExpandableWhyProps {
    title: string;
    content: {
        agreed: string;
        unclear: string;
        why: string;
    };
}

/**
 * ExpandableWhy: Shows detailed reasoning behind an insight on demand
 * Follows the product philosophy: reasoning visible but not forced
 */
export const ExpandableWhy: React.FC<ExpandableWhyProps> = ({ title, content }) => {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="mt-md space-y-sm">
            <button
                onClick={() => setIsOpen(!isOpen)}
                className="expandable-trigger flex items-center gap-xs"
            >
                <span>{isOpen ? '−' : '+'}</span>
                <span>Why {title}?</span>
            </button>

            {isOpen && (
                <div className="ml-md space-y-sm border-l-2 border-calm-200 pl-md text-sm">
                    <div>
                        <h4 className="font-medium text-calm-900">Generally agreed:</h4>
                        <p className="text-calm-600">{content.agreed}</p>
                    </div>
                    <div>
                        <h4 className="font-medium text-calm-900">What's less clear:</h4>
                        <p className="text-calm-600">{content.unclear}</p>
                    </div>
                    <div>
                        <h4 className="font-medium text-calm-900">Why we surfaced this:</h4>
                        <p className="text-calm-600">{content.why}</p>
                    </div>
                </div>
            )}
        </div>
    );
};
