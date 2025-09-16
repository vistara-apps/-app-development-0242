import { useState } from 'react';
import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: import.meta.env.VITE_OPENAI_API_KEY || 'your-openai-api-key-here',
  baseURL: "https://openrouter.ai/api/v1",
  dangerouslyAllowBrowser: true,
});

export function useStoryGeneration() {
  const [isGenerating, setIsGenerating] = useState(false);
  const [error, setError] = useState(null);

  const generateStory = async (characterName, prompt, customizations = {}) => {
    setIsGenerating(true);
    setError(null);

    try {
      const { tone = 'heroic', length = 'short' } = customizations;
      
      const lengthGuide = {
        short: '150-200 words',
        medium: '250-350 words',
        long: '400-500 words'
      };

      const systemPrompt = `You are a master fantasy storyteller specializing in creating engaging narratives for NFT characters. Write a ${tone} story about ${characterName} based on the user's prompt. 

Guidelines:
- Target length: ${lengthGuide[length]}
- Tone: ${tone}
- Make it vivid and immersive
- Include sensory details and emotions
- Create a complete narrative arc
- Make the character feel unique and memorable
- Use fantasy/adventure themes
- End with a satisfying conclusion`;

      const completion = await openai.chat.completions.create({
        model: 'google/gemini-2.0-flash-001',
        messages: [
          { role: 'system', content: systemPrompt },
          { role: 'user', content: `Write a story about ${characterName}: ${prompt}` }
        ],
        max_tokens: length === 'long' ? 600 : length === 'medium' ? 400 : 250,
        temperature: 0.8,
      });

      const story = completion.choices[0]?.message?.content;
      
      if (!story) {
        throw new Error('Failed to generate story');
      }

      return story.trim();
    } catch (err) {
      console.error('Story generation error:', err);
      setError(err.message || 'Failed to generate story. Please try again.');
      throw err;
    } finally {
      setIsGenerating(false);
    }
  };

  return {
    generateStory,
    isGenerating,
    error
  };
}