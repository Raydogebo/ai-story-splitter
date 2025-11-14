import { generateText } from 'ai';
import { openai } from '@ai-sdk/openai';
import { SYSTEM_PROMPT, buildUserPrompt } from '@/config/prompts';

interface AIConfig {
  provider: string;
  model: string;
  apiKey?: string;
}

function getAIConfig(): AIConfig {
  const provider = process.env.AI_PROVIDER || 'openai';
  const model = process.env.AI_MODEL || 'gpt-4o-mini';
  
  let apiKey: string | undefined;
  
  switch (provider) {
    case 'openai':
      apiKey = process.env.OPENAI_API_KEY;
      break;
  }

  if (!apiKey) {
    throw new Error(
      `Missing API key for provider '${provider}'. ` +
      `Set ${provider.toUpperCase()}_API_KEY in .env.local`
    );
  }

  return { provider, model, apiKey };
}

function getModelInstance() {
  const config = getAIConfig();
  
  switch (config.provider) {
    case 'openai':
      return openai(config.model);    
    default:
      return openai(config.model);
  }
}

export async function splitStoryWithAI(story: string): Promise<string> {
  console.log('[AI Client] Initiating story split request');
  console.log('[AI Client] Story length:', story.length, 'characters');

  try {
    const model = getModelInstance();
    
    const startTime = Date.now();
 
    const result = await generateText({
      model,
      system: SYSTEM_PROMPT,
      prompt: buildUserPrompt(story),
      temperature: 0.3,  
      maxTokens: 2000,
    });

    const duration = Date.now() - startTime;
    console.log('[AI Client] Request completed in', duration, 'ms');
    console.log('[AI Client] Response length:', result.text.length, 'characters');
 
    if (result.usage) {
      console.log('[AI Client] Token usage:', {
        prompt: result.usage.promptTokens,
        completion: result.usage.completionTokens,
        total: result.usage.totalTokens,
      });
    }

    return result.text;

  } catch (error) {
    console.error('[AI Client] Error during API call:', error);
    
    if (error instanceof Error) {
      throw new Error(`AI service error: ${error.message}`);
    }
    
    throw new Error('Unknown error occurred while calling AI service');
  }
}
