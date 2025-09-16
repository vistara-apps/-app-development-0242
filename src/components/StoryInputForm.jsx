import { useState } from 'react';
import { Wand2, User, FileText, Settings } from 'lucide-react';

const StoryInputForm = ({ onGenerate, isLoading, error }) => {
  const [characterName, setCharacterName] = useState('');
  const [prompt, setPrompt] = useState('');
  const [tone, setTone] = useState('heroic');
  const [length, setLength] = useState('short');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!characterName.trim() || !prompt.trim()) return;
    
    onGenerate(characterName, prompt, { tone, length });
  };

  return (
    <div className="w-full max-w-sm mx-auto space-y-6">
      <div className="text-center mb-6">
        <h2 className="text-2xl font-bold text-text-primary mb-2">
          Create Your Story
        </h2>
        <p className="text-text-secondary text-sm">
          Enter your character details and let AI forge their legend
        </p>
      </div>

      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Character Name */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-medium text-text-primary">
            <User className="h-4 w-4" />
            <span>Character Name</span>
          </label>
          <input
            type="text"
            value={characterName}
            onChange={(e) => setCharacterName(e.target.value)}
            placeholder="e.g., Thorin the Bold"
            className="w-full px-3 py-2 bg-surface border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent"
            required
          />
        </div>

        {/* Story Prompt */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-medium text-text-primary">
            <FileText className="h-4 w-4" />
            <span>Story Prompt</span>
          </label>
          <textarea
            value={prompt}
            onChange={(e) => setPrompt(e.target.value)}
            placeholder="Describe what adventure or situation you want your character to experience..."
            rows={3}
            className="w-full px-3 py-2 bg-surface border border-gray-700 rounded-md text-text-primary placeholder-text-secondary focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent resize-none"
            required
          />
        </div>

        {/* Customizations */}
        <div className="space-y-2">
          <label className="flex items-center space-x-2 text-sm font-medium text-text-primary">
            <Settings className="h-4 w-4" />
            <span>Story Customization</span>
          </label>
          
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block text-xs text-text-secondary mb-1">Tone</label>
              <select
                value={tone}
                onChange={(e) => setTone(e.target.value)}
                className="w-full px-2 py-1 bg-surface border border-gray-700 rounded-sm text-text-primary text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="heroic">Heroic</option>
                <option value="mysterious">Mysterious</option>
                <option value="humorous">Humorous</option>
                <option value="dark">Dark</option>
              </select>
            </div>
            
            <div>
              <label className="block text-xs text-text-secondary mb-1">Length</label>
              <select
                value={length}
                onChange={(e) => setLength(e.target.value)}
                className="w-full px-2 py-1 bg-surface border border-gray-700 rounded-sm text-text-primary text-sm focus:outline-none focus:ring-1 focus:ring-primary"
              >
                <option value="short">Short</option>
                <option value="medium">Medium</option>
                <option value="long">Long</option>
              </select>
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="bg-red-900/20 border border-red-700 rounded-md p-3">
            <p className="text-red-400 text-sm">{error}</p>
          </div>
        )}

        {/* Generate Button */}
        <button
          type="submit"
          disabled={isLoading || !characterName.trim() || !prompt.trim()}
          className="w-full bg-accent text-bg py-3 px-6 rounded-md font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent/80 transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          {isLoading ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-bg border-t-transparent"></div>
              <span>Generating...</span>
            </>
          ) : (
            <>
              <Wand2 className="h-4 w-4" />
              <span>Generate Story</span>
            </>
          )}
        </button>
      </form>
    </div>
  );
};

export default StoryInputForm;