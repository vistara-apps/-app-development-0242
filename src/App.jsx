import { useState } from 'react';
import AppShell from './components/AppShell';
import StoryInputForm from './components/StoryInputForm';
import StoryOutputDisplay from './components/StoryOutputDisplay';
import { useStoryGeneration } from './hooks/useStoryGeneration';
import { usePaymentContext } from './hooks/usePaymentContext';

function App() {
  const [currentView, setCurrentView] = useState('input'); // 'input', 'output', 'payment'
  const [storyData, setStoryData] = useState(null);
  const [isPaid, setIsPaid] = useState(false);
  
  const { generateStory, isGenerating, error } = useStoryGeneration();
  const { createSession } = usePaymentContext();

  const handleStoryGenerate = async (characterName, prompt, customizations) => {
    try {
      const story = await generateStory(characterName, prompt, customizations);
      setStoryData({
        characterName,
        prompt,
        story,
        timestamp: new Date().toISOString(),
        isNFTMinted: false
      });
      setCurrentView('payment');
    } catch (err) {
      console.error('Story generation failed:', err);
    }
  };

  const handlePayment = async () => {
    try {
      await createSession();
      setIsPaid(true);
      setCurrentView('output');
    } catch (err) {
      console.error('Payment failed:', err);
    }
  };

  const handleNewStory = () => {
    setCurrentView('input');
    setStoryData(null);
    setIsPaid(false);
  };

  const handleMintNFT = async () => {
    // NFT minting logic would go here
    console.log('Minting NFT for story:', storyData);
    setStoryData(prev => ({ ...prev, isNFTMinted: true }));
  };

  return (
    <AppShell>
      {currentView === 'input' && (
        <StoryInputForm 
          onGenerate={handleStoryGenerate}
          isLoading={isGenerating}
          error={error}
        />
      )}
      
      {currentView === 'payment' && storyData && (
        <div className="w-full max-w-sm mx-auto p-6 space-y-6">
          <div className="text-center">
            <h2 className="text-xl font-bold text-text-primary mb-2">
              Story Generated!
            </h2>
            <p className="text-text-secondary text-sm mb-4">
              Pay to unlock your custom story for "{storyData.characterName}"
            </p>
            <div className="bg-surface border border-gray-700 rounded-md p-4 mb-6">
              <p className="text-text-secondary text-sm">
                {storyData.story.substring(0, 100)}...
              </p>
            </div>
            <button
              onClick={handlePayment}
              className="w-full bg-primary text-white py-3 px-6 rounded-md font-medium hover:bg-primary/80 transition-colors duration-200"
            >
              Pay $0.001 to Unlock Story
            </button>
          </div>
        </div>
      )}
      
      {currentView === 'output' && storyData && isPaid && (
        <StoryOutputDisplay 
          storyData={storyData}
          onMintNFT={handleMintNFT}
          onNewStory={handleNewStory}
        />
      )}
    </AppShell>
  );
}

export default App;