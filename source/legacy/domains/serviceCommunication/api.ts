import { publicRequest } from '@/shared/api/public';
import type { ContactInquiry, ServiceNotice } from './types';

export async function getPublicServiceNotices() {
  const notices = await publicRequest<ServiceNotice[] | { items: ServiceNotice[] }>('service-notices');
  return Array.isArray(notices) ? notices : notices.items;
}

export function createPublicContactInquiry(body: {
  title: string;
  sender_name: string;
  sender_email: string;
  body: string;
}) {
  return publicRequest<ContactInquiry>('contact-inquiries', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(body),
  });
}
