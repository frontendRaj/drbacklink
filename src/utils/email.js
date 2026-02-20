export const CONTACT_EMAIL = 'rajdesigner025@gmail.com';

export function openEmailDraft({ subject, lines, to = CONTACT_EMAIL }) {
  const body = encodeURIComponent(lines.filter(Boolean).join('\n'));
  const encodedSubject = encodeURIComponent(subject);
  window.location.href = `mailto:${to}?subject=${encodedSubject}&body=${body}`;
}
