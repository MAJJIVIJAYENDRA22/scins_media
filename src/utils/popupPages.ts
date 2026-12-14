import { AnnouncementPopup, PopupPageKey } from '../types';

export interface PopupPageOption {
  key: PopupPageKey;
  label: string;
  description: string;
}

export const POPUP_PAGE_OPTIONS: PopupPageOption[] = [
  { key: 'home', label: 'Home', description: 'Main landing page (/)' },
  { key: 'conferences', label: 'Conferences', description: 'Conferences directory (/conferences)' },
  { key: 'conference_details', label: 'Conference Pages', description: 'Individual conference portals (/conferences/:slug)' },
  { key: 'registration', label: 'Conference Registration', description: 'Registration & pass selection (/register)' },
  { key: 'abstract_submission', label: 'Abstract Submission', description: 'Abstract submission portal (/abstract)' },
  { key: 'brochure', label: 'Brochure Download', description: 'Brochure download page (/brochure)' },
  { key: 'about', label: 'About Us', description: 'About page (/about)' },
  { key: 'contact', label: 'Contact Us', description: 'Contact page (/contact)' },
  { key: 'terms', label: 'Terms & Conditions', description: 'Terms & Conditions page (/terms)' }
];

export const VALID_POPUP_PAGE_KEYS = new Set<PopupPageKey>(
  POPUP_PAGE_OPTIONS.map(option => option.key)
);

/**
 * Resolves a browser route/path into a PopupPageKey, or null for non-public routes.
 */
export function resolvePopupPageKey(rawPath: string): PopupPageKey | null {
  if (!rawPath || typeof rawPath !== 'string') return 'home';
  const withoutHash = rawPath.split('#')[0];
  const withoutQuery = withoutHash.split('?')[0].trim().toLowerCase();
  const normalized =
    withoutQuery.length > 1 && withoutQuery.endsWith('/')
      ? withoutQuery.slice(0, -1)
      : withoutQuery || '/';

  if (
    normalized === '/admin' ||
    normalized.startsWith('/admin/') ||
    normalized === '/login' ||
    normalized === '/admin-login' ||
    normalized.startsWith('/checkout/')
  ) {
    return null;
  }

  if (normalized === '/' || normalized === '') return 'home';
  if (normalized === '/conferences') return 'conferences';
  if (normalized === '/about') return 'about';
  if (normalized === '/contact') return 'contact';
  if (normalized === '/terms' || normalized === '/terms-and-conditions') return 'terms';

  if (
    normalized === '/register' ||
    normalized === '/registration' ||
    normalized.startsWith('/register/')
  ) {
    return 'registration';
  }

  if (
    normalized === '/abstract' ||
    normalized === '/submit-abstract' ||
    normalized.startsWith('/abstract/') ||
    normalized.startsWith('/submit-abstract/')
  ) {
    return 'abstract_submission';
  }

  if (
    normalized === '/brochure' ||
    normalized === '/download-brochure' ||
    normalized.startsWith('/brochure/') ||
    normalized.startsWith('/download-brochure/')
  ) {
    return 'brochure';
  }

  if (normalized.startsWith('/conferences/')) {
    const parts = normalized.replace('/conferences/', '').split('/').filter(Boolean);
    const action = parts[1];
    if (action === 'register') return 'registration';
    if (action === 'abstract' || action === 'submit-abstract') return 'abstract_submission';
    if (action === 'brochure' || action === 'download-brochure') return 'brochure';
    return 'conference_details';
  }

  return null;
}

/**
 * Formats a Date into local calendar YYYY-MM-DD for inclusive schedule comparisons.
 */
export function getLocalIsoDate(date: Date = new Date()): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export type PopupScheduleStatus = 'disabled' | 'scheduled' | 'expired' | 'active';

/**
 * Evaluates a popup's live status given its enabled flag and optional date window.
 */
export function getPopupScheduleStatus(
  popup: Pick<AnnouncementPopup, 'enabled' | 'start_date' | 'expiry_date'>,
  now: Date = new Date()
): PopupScheduleStatus {
  if (!popup.enabled) return 'disabled';
  const today = getLocalIsoDate(now);
  const start = (popup.start_date || '').trim().slice(0, 10);
  const expiry = (popup.expiry_date || '').trim().slice(0, 10);

  if (start && today < start) return 'scheduled';
  if (expiry && today > expiry) return 'expired';
  return 'active';
}

export function isPopupActiveNow(
  popup: Pick<AnnouncementPopup, 'enabled' | 'start_date' | 'expiry_date'>,
  now: Date = new Date()
): boolean {
  return getPopupScheduleStatus(popup, now) === 'active';
}

/**
 * Validates that a popup CTA URL uses http(s) or an internal relative path.
 */
export function isSafePopupUrl(url?: string): boolean {
  if (!url || !url.trim()) return false;
  const trimmed = url.trim();
  if (trimmed.startsWith('/')) return !trimmed.startsWith('//');
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' || parsed.protocol === 'http:';
  } catch {
    return false;
  }
}
