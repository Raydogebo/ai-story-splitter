import { z } from 'zod';
import type { SplitResult } from '@/types';
 
const TaskSchema = z.object({
  title: z.string().min(1, 'Название задачи не может быть пустым'),
  complexity: z.number().int().min(1).max(5),
});
 
const SplitResultSchema = z.object({
  epic: z.string().min(1, 'Название эпика не может быть пустым').max(100),
  tasks: z.array(TaskSchema).min(1, 'Должна быть хотя бы одна задача'),
});
 
export interface ValidationResult {
  success: boolean;
  data?: SplitResult;
  error?: string;
}
 
function extractJSON(text: string): string {
   
  const codeBlockMatch = text.match(/```(?:json)?\s*(\{[\s\S]*\})\s*```/);
  if (codeBlockMatch) {
    return codeBlockMatch[1];
  }
 
  const jsonMatch = text.match(/\{[\s\S]*\}/);
  if (jsonMatch) {
    return jsonMatch[0];
  }

  return text.trim();
}
 
export function validateSplitResult(jsonString: string): ValidationResult {
  try {
    console.log('[Validation] Received response of length:', jsonString.length);
 
    const extractedJSON = extractJSON(jsonString);
 
    let parsed: unknown;
    try {
      parsed = JSON.parse(extractedJSON);
    } catch (parseError) {
      console.error('[Validation] JSON parse error:', parseError);
      return {
        success: false,
        error: 'Неверный формат JSON. Модель не вернула валидный JSON.',
      };
    }
 
    const validationResult = SplitResultSchema.safeParse(parsed);

    if (!validationResult.success) {
      console.error('[Validation] Schema validation failed:', validationResult.error.errors);
    
      const firstError = validationResult.error.errors[0];
      const errorMessage = firstError 
        ? `Неверная структура ответа: ${firstError.path.join('.')} - ${firstError.message}`
        : 'Ответ не соответствует ожидаемой схеме';

      return {
        success: false,
        error: errorMessage,
      };
    }

    console.log('[Validation] Successfully validated response with', 
                validationResult.data.tasks.length, 'tasks');

    return {
      success: true,
      data: validationResult.data,
    };

  } catch (error) {
    console.error('[Validation] Unexpected error:', error);
    return {
      success: false,
      error: error instanceof Error ? error.message : 'Неизвестная ошибка валидации',
    };
  }
}

export function validateStoryInput(story: string): string | null {
  const trimmed = story.trim();
  
  if (trimmed.length === 0) {
    return 'user story не может быть пустой';
  }
  
  if (trimmed.length < 10) {
    return 'user story слишком короткая. Пожалуйста, добавьте больше деталей.';
  }
  
  if (trimmed.length > 10000) {
    return 'user story слишком длинная. Пожалуйста, сократите до 10,000 символов.';
  }
  
  return null;
}
