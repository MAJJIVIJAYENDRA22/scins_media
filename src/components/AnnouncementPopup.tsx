import React, { useEffect, useRef, useState } from 'react';
import { X, ArrowUpRight, Megaphone } from 'lucide-react';
import { AnnouncementPopup as AnnouncementPopupType } from '../types';
import { api } from '../services/api';
import {
  isPopupActiveNow,
  isSafePopupUrl,
  resolvePopupPageKey
} from '../utils/popupPages';

interface AnnouncementPopupProps {
  currentPath: string;
  onNavigate?: (path: string) => void;
}

const SESSION_STORAGE_KEY = 'scins_dismissed_popups_v1';

function getDismissedPopupIds(): Set<number> {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return new Set();
    const raw = window.sessionStorage.getItem(SESSION_STORAGE_KEY);
    if (!raw) return new Set();
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return new Set();
    return new Set(parsed.map(Number).filter(n => Number.isFinite(n)));
  } catch {
    return new Set();
  }
}

function markPopupDismissed(popupId: number): void {
  try {
    if (typeof window === 'undefined' || !window.sessionStorage) return;
    const dismissed = getDismissedPopupIds();
    dismissed.add(Number(popupId));
    window.sessionStorage.setItem(SESSION_STORAGE_KEY, JSON.stringify(Array.from(dismissed)));
  } catch {
    // Ignore storage quota or private mode restrictions
  }
}

export const AnnouncementPopup: React.FC<AnnouncementPopupProps> = ({
  currentPath,
  onNavigate
}) => {
  const [activePopup, setActivePopup] = useState<AnnouncementPopupType | null>(null);
  const [isVisible, setIsVisible] = useState(false);
  const fetchSeqRef = useRef(0);

  const loadForPath = async (targetPath: string) => {
    const pageKey = resolvePopupPageKey(targetPath);
    if (!pageKey) {
      setActivePopup(null);
      setIsVisible(false);
      return;
    }

    const seq = ++fetchSeqRef.current;
    try {
      const popups = await api.getActivePopups(targetPath);
      if (seq !== fetchSeqRef.current) return;

      const list = Array.isArray(popups) ? popups : [];
      const dismissed = getDismissedPopupIds();
      const now = new Date();

      const nextPopup = list.find(
        p =>
          p &&
          Array.isArray(p.pages) &&
          p.pages.includes(pageKey) &&
          isPopupActiveNow(p, now) &&
          !dismissed.has(Number(p.id))
      ) || null;

      setActivePopup(nextPopup);
      setIsVisible(Boolean(nextPopup));
    } catch {
      if (seq === fetchSeqRef.current) {
        setActivePopup(null);
        setIsVisible(false);
      }
    }
  };

  useEffect(() => {
    loadForPath(currentPath);
  }, [currentPath]);

  useEffect(() => {
    const handleRefresh = () => {
      loadForPath(currentPath);
    };
    window.addEventListener('scinsmedia:popups_updated', handleRefresh);
    return () => window.removeEventListener('scinsmedia:popups_updated', handleRefresh);
  }, [currentPath]);

  useEffect(() => {
    if (!isVisible || !activePopup) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleDismiss();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isVisible, activePopup]);

  const handleDismiss = () => {
    if (activePopup) {
      markPopupDismissed(activePopup.id);
    }
    setIsVisible(false);
    setActivePopup(null);
  };

  if (!isVisible || !activePopup) return null;

  const hasValidLink = Boolean(activePopup.link_url && isSafePopupUrl(activePopup.link_url));
  const isInternalLink = hasValidLink && activePopup.link_url.trim().startsWith('/');

  return (
    <div
      id="website-announcement-popup-backdrop"
      role="dialog"
      aria-modal="true"
      aria-labelledby="website-announcement-popup-title"
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-xs animate-in fade-in duration-200"
      onClick={handleDismiss}
    >
      <div
        id="website-announcement-popup-card"
        className="relative w-full max-w-md bg-white rounded-3xl shadow-2xl border border-slate-200/90 overflow-hidden animate-in fade-in zoom-in-95 duration-200"
        onClick={e => e.stopPropagation()}
      >
        {/* Top Accent Strip */}
        <div className="h-1.5 w-full bg-gradient-to-r from-[#0A2540] via-[#0E7490] to-teal-500" />

        {/* Close Button */}
        <button
          type="button"
          onClick={handleDismiss}
          aria-label="Close announcement"
          className="absolute top-4 right-4 p-2 rounded-full text-slate-400 hover:text-slate-700 hover:bg-slate-100 transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Body */}
        <div className="p-6 sm:p-7 space-y-4">
          <div className="inline-flex items-center space-x-2 px-3 py-1 rounded-full bg-teal-50 border border-teal-200/80 text-[#0E7490] text-[11px] font-bold uppercase tracking-wider font-mono">
            <Megaphone className="w-3.5 h-3.5 shrink-0" />
            <span>Announcement</span>
          </div>

          <div className="space-y-2.5 pr-4">
            <h2
              id="website-announcement-popup-title"
              className="text-lg sm:text-xl font-bold text-slate-900 font-display leading-snug"
            >
              {activePopup.heading}
            </h2>
            <p className="text-xs sm:text-sm text-slate-600 leading-relaxed whitespace-pre-line">
              {activePopup.content}
            </p>
          </div>

          {hasValidLink && (
            <div className="pt-2 flex flex-wrap items-center justify-between gap-3 border-t border-slate-100">
              <a
                href={activePopup.link_url.trim()}
                target={isInternalLink ? undefined : '_blank'}
                rel={isInternalLink ? undefined : 'noopener noreferrer'}
                onClick={(e) => {
                  markPopupDismissed(activePopup.id);
                  if (isInternalLink && onNavigate && !e.ctrlKey && !e.metaKey && e.button === 0) {
                    e.preventDefault();
                    setIsVisible(false);
                    setActivePopup(null);
                    onNavigate(activePopup.link_url.trim());
                  } else {
                    setIsVisible(false);
                    setActivePopup(null);
                  }
                }}
                className="inline-flex items-center space-x-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-[#0A2540] to-[#0E7490] hover:opacity-95 text-white text-xs sm:text-sm font-semibold shadow-sm transition-all cursor-pointer"
              >
                <span>{activePopup.link_text || 'Learn More'}</span>
                <ArrowUpRight className="w-4 h-4 shrink-0" />
              </a>

              <button
                type="button"
                onClick={handleDismiss}
                className="px-3 py-2 text-xs font-semibold text-slate-500 hover:text-slate-800 transition-colors cursor-pointer"
              >
                Dismiss
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
