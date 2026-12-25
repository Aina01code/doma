const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const ALLOWED_SERVICES = new Set([
  'Landscape design',
  'Garden maintenance',
  'Hardscaping',
  'Not sure yet',
]);

type ContactPayload = {
  name?: unknown;
  email?: unknown;
  phone?: unknown;
  service?: unknown;
  message?: unknown;
  website?: unknown;
};

function clean(value: unknown, maxLength: number): string {
  return typeof value === 'string' ? value.trim().slice(0, maxLength) : '';
}

export async function POST(request: Request) {
  const contentType = request.headers.get('content-type') ?? '';
  if (!contentType.toLowerCase().includes('application/json')) {
    return Response.json({ message: 'Please submit the enquiry using the form.' }, { status: 415 });
  }

  const origin = request.headers.get('origin');
  const host = request.headers.get('host');
  if (origin && host) {
    try {
      if (new URL(origin).host !== host) {
        return Response.json({ message: 'This request could not be accepted.' }, { status: 403 });
      }
    } catch {
      return Response.json({ message: 'This request could not be accepted.' }, { status: 403 });
    }
  }

  let payload: ContactPayload;
  try {
    const body: unknown = await request.json();
    if (!body || typeof body !== 'object' || Array.isArray(body)) {
      return Response.json({ message: 'Please check the form and try again.' }, { status: 400 });
    }
    payload = body as ContactPayload;
  } catch {
    return Response.json({ message: 'Please check the form and try again.' }, { status: 400 });
  }

  // Quietly accept bot submissions without sending them.
  if (clean(payload.website, 200)) {
    return Response.json({ message: 'Thank you. Your enquiry has been sent.' });
  }

  const name = clean(payload.name, 100);
  const email = clean(payload.email, 254).toLowerCase();
  const phone = clean(payload.phone, 30);
  const service = clean(payload.service, 80);
  const message = clean(payload.message, 2000);

  if (
    name.length < 2 ||
    !EMAIL_PATTERN.test(email) ||
    !ALLOWED_SERVICES.has(service) ||
    message.length < 10 ||
    (phone.length > 0 && !/^[+()\d\s.-]{7,30}$/.test(phone))
  ) {
    return Response.json({ message: 'Please complete the required fields with valid information.' }, { status: 400 });
  }

  const apiKey = process.env.RESEND_API_KEY;
  const destination = process.env.CONTACT_TO_EMAIL;
  const sender = process.env.CONTACT_FROM_EMAIL;

  if (!apiKey || !destination || !sender) {
    return Response.json(
      { message: 'The enquiry form is not connected yet. Your details have not been sent. Please try again later.' },
      { status: 503 },
    );
  }

  const text = [
    'New GreenScape website enquiry',
    '',
    'Name: ' + name,
    'Email: ' + email,
    'Phone: ' + (phone || 'Not provided'),
    'Service: ' + service,
    '',
    'Project details:',
    message,
  ].join('\n');

  try {
    const response = await fetch('https://api.resend.com/emails', {
      method: 'POST',
      headers: {
        Authorization: 'Bearer ' + apiKey,
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        from: sender,
        to: [destination],
        reply_to: email,
        subject: 'GreenScape enquiry: ' + service,
        text,
      }),
    });

    if (!response.ok) {
      return Response.json(
        { message: 'We could not send your enquiry right now. Your details are still in the form; please try again.' },
        { status: 502 },
      );
    }

    return Response.json({ message: 'Thank you. Your enquiry has been sent. We’ll be in touch.' });
  } catch {
    return Response.json(
      { message: 'We could not connect to the mail service. Your details are still in the form; please try again.' },
      { status: 502 },
    );
  }
}