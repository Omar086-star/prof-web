// app/api/translate/route.ts
import { NextResponse } from 'next/server';
import OpenAI from 'openai';

// ممكن تخليها Edge إذا بدك
// export const runtime = 'edge';

function getOpenAI() {
  const apiKey = process.env.OPENAI_API_KEY;
  if (!apiKey) {
    throw new Error('OPENAI_API_KEY missing');
  }
  return new OpenAI({ apiKey });
}

type Body = {
  text: string;
  target?: 'ar' | 'fr' | 'en';
};

export async function POST(req: Request) {
  try {
    const { text, target = 'ar' } = (await req.json()) as Body;
    if (!text?.trim()) {
      return NextResponse.json({ error: 'text is required' }, { status: 400 });
    }

    const openai = getOpenAI();

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini', // استخدم أي موديل مفعّل عندك
      messages: [
        {
          role: 'system',
          content:
            'You are a translator. Return only the translated text without notes.',
        },
        {
          role: 'user',
          content: `Translate to ${target}: """${text}"""`,
        },
      ],
      temperature: 0.2,
    });

    const translation =
      completion.choices[0]?.message?.content?.toString().trim() || '';

    return NextResponse.json({ translation });
  } catch (err: any) {
    console.error('[translate] error:', err);
    const msg =
      typeof err?.message === 'string' ? err.message : 'Internal Server Error';
    return NextResponse.json({ error: msg }, { status: 500 });
  }
}

// (اختياري) للسماح بالـ preflight إذا بتستدعيها من دومين تاني
export async function OPTIONS() {
  return NextResponse.json({}, { status: 200 });
}
