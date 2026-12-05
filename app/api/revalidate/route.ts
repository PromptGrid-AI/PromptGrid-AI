import { NextRequest, NextResponse } from 'next/server';
import { revalidatePath } from 'next/cache';
import { timingSafeEqual } from 'crypto';

const VALID_CATEGORIES = new Set(['prompts', 'alternatives', 'fixes']);
const SLUG_REGEX = /^[a-z0-9-]+$/;

function verifyBearerToken(authHeader: string | null, secret: string | undefined): boolean {
  if (!authHeader || !secret) return false;
  const expected = `Bearer ${secret}`;
  const a = Buffer.from(authHeader, 'utf8');
  const b = Buffer.from(expected, 'utf8');
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function POST(request: NextRequest) {
  const authHeader = request.headers.get('authorization');
  const secret = process.env.REVALIDATION_SECRET_TOKEN;

  // Constant-time Bearer Secret Token check
  if (!verifyBearerToken(authHeader, secret)) {
    return NextResponse.json(
      { message: 'Unauthorized: Invalid secret token' },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    const { slug, category } = body;

    if (
      typeof slug !== 'string' ||
      typeof category !== 'string' ||
      !VALID_CATEGORIES.has(category) ||
      !SLUG_REGEX.test(slug)
    ) {
      return NextResponse.json(
        { message: 'Bad Request: Invalid slug or category parameter' },
        { status: 400 }
      );
    }

    // On-Demand ISR Invalidation
    revalidatePath(`/${category}/${slug}`);
    revalidatePath(`/${category}`);
    revalidatePath('/');
    revalidatePath('/sitemap.xml');

    return NextResponse.json({
      revalidated: true,
      path: `/${category}/${slug}`,
      timestamp: Date.now(),
    });
  } catch {
    return NextResponse.json(
      { message: 'Internal Server Error during revalidation' },
      { status: 500 }
    );
  }
}
