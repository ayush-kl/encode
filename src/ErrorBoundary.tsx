import React from 'react';

interface State {
    hasError: boolean;
    error?: Error | null;
}

export class ErrorBoundary extends React.Component<React.PropsWithChildren<{}>, State> {
    constructor(props: React.PropsWithChildren<{}>) {
        super(props);
        this.state = { hasError: false, error: null };
    }

    static getDerivedStateFromError(error: Error) {
        return { hasError: true, error };
    }

    componentDidCatch(error: Error, info: any) {
        // eslint-disable-next-line no-console
        console.error('Uncaught error in app:', error, info);
    }

    render() {
        if (this.state.hasError) {
            return (
                <div style={{ padding: 24 }}>
                    <h1 style={{ fontSize: 20, marginBottom: 12 }}>App error</h1>
                    <pre style={{ whiteSpace: 'pre-wrap', color: '#7a1f1f' }}>{String(this.state.error)}</pre>
                    <p style={{ marginTop: 12 }}>Open the browser console for fuller details.</p>
                </div>
            );
        }

        return this.props.children as React.ReactElement;
    }
}
