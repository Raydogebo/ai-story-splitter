
import { NextRequest, NextResponse } from 'next/server';
import { splitStory } from '@/lib/storySplitter';
import type { SplitStoryRequest, SplitStoryResponse } from '@/types';

export async function POST(request: NextRequest) {
  console.log('[API] Received split-story request');
  
  try {
    const body: SplitStoryRequest = await request.json();
    
    if (!body.story || typeof body.story !== 'string') {
      console.log('[API] Invalid request: missing or invalid story field');
      return NextResponse.json(
        {
          success: false,
          error: 'Неверный запрос: поле "story" обязательно и должно быть строкой',
        } as SplitStoryResponse,
        { status: 400 }
      );
    }
    const result = await splitStory(body.story);
    const statusCode = result.success ? 200 : 400;

    console.log('[API] Returning response with status:', statusCode);
    
    return NextResponse.json(result as SplitStoryResponse, {
      status: statusCode,
    });

  } catch (error) {
    console.error('[API] Unhandled error:', error);
    
    return NextResponse.json(
      {
        success: false,
        error: 'Внутренняя ошибка сервера. Пожалуйста, попробуйте позже.',
      } as SplitStoryResponse,
      { status: 500 }
    );
  }
}
