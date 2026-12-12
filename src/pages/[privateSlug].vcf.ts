import type { APIRoute, GetStaticPaths } from 'astro';
import { getPrivateVCardConfig } from '../data/profile';
import { serializeVCard } from '../utils/vcard';

export const getStaticPaths: GetStaticPaths = () => {
  const config = getPrivateVCardConfig();
  if (!config) {
    return [];
  }

  return [
    {
      params: { privateSlug: config.slug },
      props: { profile: config.profile },
    },
  ];
};

export const GET: APIRoute = ({ props }) => {
  const body = serializeVCard(props.profile);
  return new Response(body, {
    status: 200,
    headers: {
      'Content-Type': 'text/vcard; charset=utf-8',
      'Content-Disposition': 'attachment; filename="Dalton_Kutzen.vcf"',
    },
  });
};
