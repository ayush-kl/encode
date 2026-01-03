import React from 'react';

interface LoadingStateProps {
    message?: string;
}

/**
 * LoadingState: Minimal loading indicator
 * One line of text, simple animation
 */
export const LoadingState: React.FC<LoadingStateProps> = ({
    message = 'Analyzing ingredients...'
}) => {
    return (
        <div className="flex flex-col items-center justify-center min-h-screen gap-md">
            <div className="animate-pulse">
                <div className="w-12 h-12 bg-calm-300 rounded-full"></div>
            </div>
            <p className="text-calm-600 font-light">{message}</p>
        </div>
    );
};
