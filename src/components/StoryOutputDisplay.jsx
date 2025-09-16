import { useState } from 'react';
import { Coins, RefreshCw, Share2, BookOpen } from 'lucide-react';

const StoryOutputDisplay = ({ storyData, onMintNFT, onNewStory }) => {
  const [isMinting, setIsMinting] = useState(false);

  const handleMintNFT = async () => {
    setIsMinting(true);
    try {
      await onMintNFT();
    } finally {
      setIsMinting(false);
    }
  };

  const handleShare = () => {
    if (navigator.share) {
      navigator.share({
        title: `${storyData.characterName}'s Adventure`,
        text: storyData.story.substring(0, 100) + '...',
        url: window.location.href,
      });
    } else {
      navigator.clipboard.writeText(storyData.story);
      alert('Story copied to clipboard!');
    }
  };

  return (
    <div className="w-full max-w-sm mx-auto space-y-6">
      {/* Story Header */}
      <div className="text-center">
        <div className="flex items-center justify-center space-x-2 mb-2">
          <BookOpen className="h-5 w-5 text-accent" />
          <h2 className="text-xl font-bold text-text-primary">
            {storyData.characterName}'s Tale
          </h2>
        </div>
        <p className="text-text-secondary text-xs">
          Generated on {new Date(storyData.timestamp).toLocaleDateString()}
        </p>
      </div>

      {/* Story Content */}
      <div className="bg-surface border border-gray-700 rounded-lg shadow-card p-4">
        <div className="prose prose-sm max-w-none">
          <p className="text-text-primary leading-relaxed whitespace-pre-wrap">
            {storyData.story}
          </p>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="space-y-3">
        {/* Mint NFT Button */}
        <button
          onClick={handleMintNFT}
          disabled={isMinting || storyData.isNFTMinted}
          className="w-full bg-primary text-white py-3 px-6 rounded-md font-medium disabled:opacity-50 disabled:cursor-not-allowed hover:bg-primary/80 transition-colors duration-200 flex items-center justify-center space-x-2"
        >
          {isMinting ? (
            <>
              <div className="animate-spin rounded-full h-4 w-4 border-2 border-white border-t-transparent"></div>
              <span>Minting...</span>
            </>
          ) : storyData.isNFTMinted ? (
            <>
              <Coins className="h-4 w-4" />
              <span>NFT Minted!</span>
            </>
          ) : (
            <>
              <Coins className="h-4 w-4" />
              <span>Mint as NFT</span>
            </>
          )}
        </button>

        {/* Secondary Actions */}
        <div className="grid grid-cols-2 gap-3">
          <button
            onClick={handleShare}
            className="bg-surface border border-gray-700 text-text-primary py-2 px-4 rounded-md font-medium hover:bg-gray-700 transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <Share2 className="h-4 w-4" />
            <span>Share</span>
          </button>
          
          <button
            onClick={onNewStory}
            className="bg-surface border border-gray-700 text-text-primary py-2 px-4 rounded-md font-medium hover:bg-gray-700 transition-colors duration-200 flex items-center justify-center space-x-2"
          >
            <RefreshCw className="h-4 w-4" />
            <span>New Story</span>
          </button>
        </div>
      </div>

      {/* Story Metadata */}
      <div className="bg-surface/50 border border-gray-800 rounded-md p-3">
        <h3 className="text-sm font-medium text-text-primary mb-2">Story Details</h3>
        <div className="text-xs text-text-secondary space-y-1">
          <p><span className="font-medium">Character:</span> {storyData.characterName}</p>
          <p><span className="font-medium">Original Prompt:</span> {storyData.prompt}</p>
          <p><span className="font-medium">Word Count:</span> {storyData.story.split(' ').length} words</p>
        </div>
      </div>
    </div>
  );
};

export default StoryOutputDisplay;