/* ============================================================
 * PARTNERSHIP ENQUIRY API ROUTE
 * ============================================================ */

import { NextRequest, NextResponse } from 'next/server';
import { submitPartnershipEnquiry } from '@/lib/supabase/server';

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const result = await submitPartnershipEnquiry(formData);

    if (result.success) {
      return NextResponse.json({ success: true, message: 'Enquiry submitted successfully' });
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