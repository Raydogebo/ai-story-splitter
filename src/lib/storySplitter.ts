import type { SplitResult } from '@/types';
import { splitStoryWithAI } from './aiClient';
import { validateSplitResult, validateStoryInput } from './validation';

export interface SplitStoryResult {
  success: boolean;
  data?: SplitResult;
  error?: string;
}

export async function splitStory(story: string): Promise<SplitStoryResult> {
  console.log('[StorySplitter] Starting split operation');
  
  const inputError = validateStoryInput(story);
  if (inputError) {
    console.log('[StorySplitter] Input validation failed:', inputError);
    return {
      success: false,
      error: inputError,
    };
  }

  try {
    console.log('[StorySplitter] Calling AI service');
    const rawResponse = await splitStoryWithAI(story);
    
    console.log('[StorySplitter] Validating AI response');
    const validationResult = validateSplitResult(rawResponse);
    
    if (!validationResult.success) {
      console.error('[StorySplitter] Validation failed:', validationResult.error);
      return {
        success: false,
        error: validationResult.error || 'Не удалось валидировать ответ AI',
      };
    }

    console.log('[StorySplitter] Split operation completed successfully');
    console.log('[StorySplitter] Generated epic:', validationResult.data?.epic);
    console.log('[StorySplitter] Generated tasks:', validationResult.data?.tasks.length);

    return {
      success: true,
      data: validationResult.data,
    };

  } catch (error) {
    console.error('[StorySplitter] Unexpected error:', error);

    const errorMessage = error instanceof Error 
      ? error.message 
      : 'Произошла непредвиденная ошибка при обработке вашей user story';

    return {
      success: false,
      error: errorMessage,
    };
  }
}
