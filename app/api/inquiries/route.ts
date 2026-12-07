import { NextRequest, NextResponse } from 'next/server';

interface InquiryPayload {
  type?: 'contact' | 'craft-order';
  name?: string;
  phone?: string;
  service?: string;
  product?: string;
  quantityNotes?: string;
  message?: string;
}

export async function POST(req: NextRequest) {
  try {
    const body = (await req.json()) as InquiryPayload;
    const type = body.type === 'craft-order' ? 'craft-order' : 'contact';
    const phone = (body.phone || '').trim();
    const name = (body.name || '').trim();

    if (!phone || phone.replace(/[^0-9+]/g, '').length < 8) {
      return NextResponse.json(
        {
          error:
            'Veuillez saisir un numéro de téléphone ou WhatsApp valide (au moins 8 chiffres).',
        },
        { status: 400 }
      );
    }

    if (type === 'contact' && name.length < 2) {
      return NextResponse.json(
        { error: 'Veuillez indiquer votre nom complet.' },
        { status: 400 }
      );
    }

    const reference = `MYC-${Date.now().toString(36).toUpperCase()}`;

    return NextResponse.json({
      ok: true,
      reference,
      receivedAt: new Date().toISOString(),
      summary: {
        type,
        name: name || undefined,
        phone,
        service: body.service || undefined,
        product: body.product || undefined,
      },
    });
  } catch {
    return NextResponse.json(
      { error: 'Impossible de traiter la demande. Veuillez réessayer.' },
      { status: 400 }
    );
  }
}
