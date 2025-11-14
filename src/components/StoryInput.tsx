'use client';

import { useState } from 'react';

interface StoryInputProps {
  onSubmit: (story: string) => void;
  isLoading: boolean;
}

export function StoryInput({ onSubmit, isLoading }: StoryInputProps) {
  const [story, setStory] = useState('');

  const handleSubmit = () => {
    if (story.trim()) {
      onSubmit(story);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.metaKey || e.ctrlKey) && e.key === 'Enter') {
      e.preventDefault();
      handleSubmit();
    }
  };

  return (
    <div className="space-y-4">
      <div>
        <label
          htmlFor="story-input"
          className="block text-sm font-medium text-gray-700 mb-2"
        >
          User story или большой текст с описанием фичи
        </label>
        <textarea
          id="story-input"
          value={story}
          onChange={(e) => setStory(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Введите user story здесь."
          className="w-full h-48 px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 resize-y font-mono text-sm"
          disabled={isLoading}
        />
      </div>

      <button
        onClick={handleSubmit}
        disabled={isLoading || !story.trim()}
        className="w-full px-6 py-3 bg-blue-600 text-white font-medium rounded-lg hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed transition-colors"
      >
        {isLoading ? 'Обработка...' : 'Разбить на задачи'}
      </button>
    </div>
  );
}
