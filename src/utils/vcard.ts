import fs from 'node:fs';
import path from 'node:path';
import type { VCardProfile } from '../data/profile';

/**
 * Escape special characters per RFC 6350 / vCard 3.0.
 */
export function escapeVCardValue(value: string): string {
  return value
    .replace(/\\/g, '\\\\')
    .replace(/\r\n|\r|\n/g, '\\n')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,');
}

/**
 * Fold a vCard content line to 75 UTF-8 octets per RFC 6350 §3.2.
 */
function foldVCardLine(line: string): string {
  const encoder = new TextEncoder();
  if (encoder.encode(line).length <= 75) {
    return line;
  }

  const chunks: string[] = [];
  let current = '';
  let maxBytes = 75;

  for (const ch of line) {
    const candidate = current + ch;
    if (encoder.encode(candidate).length > maxBytes) {
      chunks.push(current);
      current = ` ${ch}`;
      maxBytes = 75;
    } else {
      current = candidate;
    }
  }

  if (current) {
    chunks.push(current);
  }

  return chunks.join('\r\n');
}

/**
 * Serialize a VCardProfile into an RFC-compliant vCard 3.0 payload with CRLF line endings.
 */
export function serializeVCard(profile: VCardProfile): string {
  const lines: string[] = [
    'BEGIN:VCARD',
    'VERSION:3.0',
    'PRODID:-//card.kutzen.org//vCard 3.0//EN',
    `UID:${escapeVCardValue(profile.uid)}`,
    `FN:${escapeVCardValue(profile.fullName)}`,
    `N:${escapeVCardValue(profile.lastName)};${escapeVCardValue(profile.firstName)};;;`,
    `ORG:${escapeVCardValue(profile.organization)}`,
    `TITLE:${escapeVCardValue(profile.title)}`,
  ];

  if (profile.role) {
    lines.push(`ROLE:${escapeVCardValue(profile.role)}`);
  }

  lines.push(`EMAIL;TYPE=INTERNET,PREF:${escapeVCardValue(profile.email)}`);

  if (profile.phone) {
    lines.push(`TEL;TYPE=CELL,VOICE:${escapeVCardValue(profile.phone)}`);
  }

  if (profile.city || profile.region || profile.country) {
    lines.push(
      `ADR;TYPE=WORK:;;;${escapeVCardValue(profile.city ?? '')};${escapeVCardValue(profile.region ?? '')};;${escapeVCardValue(profile.country ?? '')}`
    );
  }

  lines.push(`URL;TYPE=WORK:${escapeVCardValue(profile.website)}`);
  if (profile.resumeUrl) {
    lines.push(`URL;TYPE=Resume:${escapeVCardValue(profile.resumeUrl)}`);
  }
  if (profile.cvUrl) {
    lines.push(`URL;TYPE=CV:${escapeVCardValue(profile.cvUrl)}`);
  }

  for (const social of profile.socialProfiles ?? []) {
    lines.push(`X-SOCIALPROFILE;TYPE=${escapeVCardValue(social.type)}:${escapeVCardValue(social.url)}`);
  }

  if (profile.categories?.length) {
    lines.push(`CATEGORIES:${profile.categories.map(escapeVCardValue).join(',')}`);
  }

  if (profile.photoPath) {
    const absPath = path.resolve(process.cwd(), profile.photoPath);
    if (fs.existsSync(absPath)) {
      const b64 = fs.readFileSync(absPath).toString('base64');
      lines.push(`PHOTO;ENCODING=b;TYPE=JPEG:${b64}`);
    }
  }

  if (profile.note) {
    lines.push(`NOTE:${escapeVCardValue(profile.note)}`);
  }

  lines.push(`REV:${new Date().toISOString()}`);
  lines.push('END:VCARD');

  return `${lines.map(foldVCardLine).join('\r\n')}\r\n`;
}
