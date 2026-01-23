import { createUser } from '@/db/createUser';
import deleteUser from '@/db/deleteUser';
import { verifyWebhook } from '@clerk/nextjs/webhooks';
import { NextRequest } from 'next/server';

export async function POST(req: NextRequest) {
  try {
    const event = await verifyWebhook(req);
    const eventType = event.type;

    switch (eventType) {
      case 'user.created': {
        const email = event.data.email_addresses.find(
          (e) => e.id === event.data.primary_email_address_id,
        )?.email_address;

        if (!email) {
          console.error('No email found for user:', event.data.id);
          return new Response('No email address', { status: 400 });
        }

        console.log('email found');
        console.log('calling create user');
        await createUser({
          clerkUserId: event.data.id,
          firstName: event.data.first_name as string,
          lastName: event.data.last_name as string,
          email: email,
        });

        break;
      }
      case 'user.deleted': {
        if (event.data.id != null) {
          await deleteUser(event.data.id);
        }
      }
    }

    return new Response('Webhook received', { status: 200 });
  } catch (err) {
    console.error('Error verifying webhook:', err);
    return new Response('Error verifying webhook', { status: 400 });
  }
}
