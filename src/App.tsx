import { useIngredientAnalysis } from './hooks/useIngredientAnalysis';
import {
  InputScreen,
  LoadingState,
  ResultsScreen,
} from './components';
import './App.css';

/**
 * Main App: Orchestrates the insight generation workflow
 * Minimal UI, progressive disclosure, AI-native interface
 */
function App() {
  const { state, analyze, reset } = useIngredientAnalysis();

  return (
    <div className="bg-white">
      {state.status === 'idle' && (
        <InputScreen
          onAnalyze={analyze}
          isLoading={false}
        />
      )}

      {state.status === 'loading' && (
        <LoadingState message="Understanding ingredients..." />
      )}

      {state.status === 'results' && (
        <ResultsScreen
          ingredients={state.ingredients}
          verdict={state.verdict}
          verdictContext={state.verdictContext}
          insights={state.insights}
          onBack={reset}
        />
      )}

      {state.status === 'error' && (
        <div className="min-h-screen flex flex-col items-center justify-center gap-md px-sm">
          <div className="max-w-md">
            <h1 className="text-2xl font-light text-calm-900 mb-md">
              Something went wrong
            </h1>
            <p className="text-calm-600 mb-lg">
              {state.error || 'Unable to analyze ingredients'}
            </p>
            <button
              onClick={reset}
              className="btn-primary w-full"
            >
              Try again
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default App;
