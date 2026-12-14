/* ============================================================
 * VOLUNTEER APPLICATION API ROUTE
 * Server-side form handling with Supabase
 * ============================================================ */

import { NextRequest, NextResponse } from 'next/server';
import { submitVolunteerApplication } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const result = await submitVolunteerApplication(formData);

    if (result.success) {
      return NextResponse.json({ success: true, message: 'Application submitted successfully' });
    }

    return NextResponse.json(
      { success: false, error: result.error, demo: result.demo },
      { status: result.demo ? 200 : 500 }
    );
  } catch {
    return NextResponse.json(
      { success: false, error: 'Internal server error' },
      { status: 500 }
    );
  }
}