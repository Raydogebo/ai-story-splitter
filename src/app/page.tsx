'use client';

import { useState } from 'react';
import { StoryInput } from '@/components/StoryInput';
import { ErrorAlert } from '@/components/ErrorAlert';
import { LoadingSpinner } from '@/components/LoadingSpinner';
import type { SplitResult, SplitStoryResponse } from '@/types';

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [result, setResult] = useState<SplitResult | null>(null);

  const handleSplitStory = async (story: string) => {
    setIsLoading(true);
    setError(null);
    setResult(null);

    try {
      const response = await fetch('/api/split-story', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ story }),
      });

      const data: SplitStoryResponse = await response.json();

      if (data.success && data.data) {
        setResult(data.data);
      } else {
        setError(data.error || 'Не удалось разбить user story');
      }
    } catch (err) {
      console.error('Error calling API:', err);
      setError('Ошибка сети. Пожалуйста, проверьте подключение и попробуйте снова.');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-blue-50">
      <div className="max-w-4xl mx-auto px-4 py-12">
        <header className="text-center mb-12">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">
            AI Story Splitter
          </h1>
        </header>
        <div className="bg-white rounded-xl shadow-lg p-8">
          <StoryInput onSubmit={handleSplitStory} isLoading={isLoading} />
          {isLoading && (
            <div className="mt-8">
              <LoadingSpinner />
            </div>
          )}
          {error && (
            <div className="mt-8">
              <ErrorAlert
                message={error}
                onDismiss={() => setError(null)}
              />
            </div>
          )}
          {result && !isLoading && (
            <div className="mt-8 pt-8 border-t border-gray-200">
              <div className="mb-4">
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Результат</h3>
              </div>
              
              <div className="relative">
                <pre className="bg-gray-900 text-green-400 rounded-lg p-6 overflow-x-auto text-sm font-mono whitespace-pre-wrap break-words">
                  {JSON.stringify(result, null, 2)}
                </pre>
              </div>
            </div>
          )}
        </div>
        <footer className="text-center mt-12 text-sm text-gray-500">
        </footer>
      </div>
    </div>
  );
}
