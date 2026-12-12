import type { APIRoute } from 'astro';
import { PUBLIC_PROFILE } from '../data/profile';
import { serializeVCard } from '../utils/vcard';

export const GET: APIRoute = () => {
  const body = serializeVCard(PUBLIC_PROFILE);
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'attachment; filename="Dalton_Kutzen.vcf"',
    },
  });
};
