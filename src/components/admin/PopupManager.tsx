import React, { useEffect, useMemo, useState } from 'react';
import {
  Megaphone,
  Plus,
  Edit2,
  Trash2,
  X,
  Check,
  Calendar,
  Link as LinkIcon,
  ExternalLink,
  Search,
  Globe,
  AlertCircle,
  CheckCircle2,
  Power
} from 'lucide-react';
import { AnnouncementPopup, PopupPageKey } from '../../types';
import { api } from '../../services/api';
import {
  POPUP_PAGE_OPTIONS,
  getPopupScheduleStatus,
  isSafePopupUrl,
  PopupScheduleStatus
} from '../../utils/popupPages';
import { DeleteConfirmModal } from './DeleteConfirmModal';
import { formatDisplayDate } from '../../utils/dateUtils';

interface PopupFormState {
  heading: string;
  content: string;
  link_text: string;
  link_url: string;
  pages: PopupPageKey[];
  enabled: boolean;
  start_date: string;
  expiry_date: string;
}

const EMPTY_FORM: PopupFormState = {
  heading: '',
  content: '',
  link_text: '',
  link_url: '',
  pages: ['home'],
  enabled: true,
  start_date: '',
  expiry_date: ''
};

const STATUS_BADGE_MAP: Record<PopupScheduleStatus, { label: string; className: string }> = {
  active: {
    label: 'Active',
    className: 'bg-emerald-50 text-emerald-800 border-emerald-200'
  },
  scheduled: {
    label: 'Scheduled',
    className: 'bg-sky-50 text-sky-800 border-sky-200'
  },
  expired: {
    label: 'Expired',
    className: 'bg-amber-50 text-amber-800 border-amber-200'
  },
  disabled: {
    label: 'Disabled',
    className: 'bg-slate-100 text-slate-600 border-slate-200'
  }
};

export const PopupManager: React.FC = () => {
  const [popups, setPopups] = useState<AnnouncementPopup[]>([]);
  const [isLoading, setIsLoading] = useState<boolean>(true);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [statusFilter, setStatusFilter] = useState<'all' | PopupScheduleStatus>('all');
  const [toastMessage, setToastMessage] = useState<string | null>(null);
  const [errorBanner, setErrorBanner] = useState<string | null>(null);

  const [isModalOpen, setIsModalOpen] = useState<boolean>(false);
  const [editingPopup, setEditingPopup] = useState<AnnouncementPopup | null>(null);
  const [formData, setFormData] = useState<PopupFormState>(EMPTY_FORM);
  const [formError, setFormError] = useState<string | null>(null);
  const [isSaving, setIsSaving] = useState<boolean>(false);
  const [deletingPopup, setDeletingPopup] = useState<AnnouncementPopup | null>(null);

  const showToast = (msg: string) => {
    setToastMessage(msg);
    setTimeout(() => setToastMessage(null), 3500);
  };

  const notifyPublicPopupsUpdated = () => {
    try {
      window.dispatchEvent(new CustomEvent('scinsmedia:popups_updated'));
    } catch {
      // Ignore environments without CustomEvent support
    }
  };

  const loadPopups = async () => {
    setIsLoading(true);
    setErrorBanner(null);
    try {
      const res = await api.getPopups();
      setPopups(Array.isArray(res) ? res : []);
    } catch (err: any) {
      setErrorBanner(err?.message || 'Could not load announcement popups from server.');
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    loadPopups();
  }, []);

  const openCreateModal = () => {
    setEditingPopup(null);
    setFormData(EMPTY_FORM);
    setFormError(null);
    setIsModalOpen(true);
  };

  const openEditModal = (popup: AnnouncementPopup) => {
    setEditingPopup(popup);
    setFormData({
      heading: popup.heading || '',
      content: popup.content || '',
      link_text: popup.link_text || '',
      link_url: popup.link_url || '',
      pages: Array.isArray(popup.pages) && popup.pages.length > 0 ? [...popup.pages] : ['home'],
      enabled: Boolean(popup.enabled),
      start_date: popup.start_date ? String(popup.start_date).slice(0, 10) : '',
      expiry_date: popup.expiry_date ? String(popup.expiry_date).slice(0, 10) : ''
    });
    setFormError(null);
    setIsModalOpen(true);
  };

  const togglePageSelection = (pageKey: PopupPageKey) => {
    setFormData(prev => {
      const exists = prev.pages.includes(pageKey);
      const nextPages = exists
        ? prev.pages.filter(p => p !== pageKey)
        : [...prev.pages, pageKey];
      return { ...prev, pages: nextPages };
    });
  };

  const handleSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setFormError(null);

    if (!formData.heading.trim()) {
      setFormError('Please enter a popup heading.');
      return;
    }
    if (!formData.content.trim()) {
      setFormError('Please enter the main announcement content.');
      return;
    }
    if (formData.pages.length === 0) {
      setFormError('Please select at least one page destination.');
      return;
    }
    if (formData.link_url.trim() && !isSafePopupUrl(formData.link_url)) {
      setFormError('Hyperlink URL must start with https://, http://, or /.');
      return;
    }
    if (formData.link_text.trim() && !formData.link_url.trim()) {
      setFormError('Please enter a Hyperlink URL when Hyperlink Text is specified.');
      return;
    }
    if (formData.start_date && formData.expiry_date && formData.expiry_date < formData.start_date) {
      setFormError('Expiry Date cannot be earlier than Start Date.');
      return;
    }

    setIsSaving(true);
    try {
      const payload: Partial<AnnouncementPopup> = {
        heading: formData.heading.trim(),
        content: formData.content.trim(),
        link_text: formData.link_text.trim(),
        link_url: formData.link_url.trim(),
        pages: formData.pages,
        enabled: formData.enabled,
        start_date: formData.start_date || undefined,
        expiry_date: formData.expiry_date || undefined
      };

      if (editingPopup) {
        const updated = await api.updatePopup(editingPopup.id, payload);
        setPopups(prev => prev.map(p => (p.id === editingPopup.id ? updated : p)));
        showToast(`Updated announcement "${updated.heading}".`);
      } else {
        const created = await api.createPopup(payload);
        setPopups(prev => [created, ...prev]);
        showToast(`Created announcement "${created.heading}".`);
      }

      notifyPublicPopupsUpdated();
      setIsModalOpen(false);
      setEditingPopup(null);
    } catch (err: any) {
      setFormError(err?.message || 'Failed to save announcement popup.');
    } finally {
      setIsSaving(false);
    }
  };

  const handleToggleEnabled = async (popup: AnnouncementPopup) => {
    try {
      const updated = await api.togglePopup(popup.id, !popup.enabled);
      setPopups(prev => prev.map(p => (p.id === popup.id ? updated : p)));
      notifyPublicPopupsUpdated();
      showToast(`Popup "${updated.heading}" ${updated.enabled ? 'enabled' : 'disabled'}.`);
    } catch (err: any) {
      setErrorBanner(err?.message || 'Failed to toggle popup status.');
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingPopup) return;
    try {
      await api.deletePopup(deletingPopup.id);
      setPopups(prev => prev.filter(p => p.id !== deletingPopup.id));
      notifyPublicPopupsUpdated();
      showToast(`Deleted popup "${deletingPopup.heading}".`);
      setDeletingPopup(null);
    } catch (err: any) {
      setErrorBanner(err?.message || 'Failed to delete popup.');
    }
  };

  const filteredPopups = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return popups.filter(popup => {
      const status = getPopupScheduleStatus(popup);
      if (statusFilter !== 'all' && status !== statusFilter) return false;
      if (!q) return true;
      return (
        popup.heading.toLowerCase().includes(q) ||
        popup.content.toLowerCase().includes(q) ||
        (popup.link_text || '').toLowerCase().includes(q) ||
        (popup.link_url || '').toLowerCase().includes(q)
      );
    });
  }, [popups, searchQuery, statusFilter]);

  const pageLabelMap = useMemo(() => {
    const map = new Map<PopupPageKey, string>();
    POPUP_PAGE_OPTIONS.forEach(opt => map.set(opt.key, opt.label));
    return map;
  }, []);

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-bold text-slate-900 font-display flex items-center space-x-2">
            <Megaphone className="w-5 h-5 text-teal-700" />
            <span>Website Announcement Popups</span>
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Create and schedule announcement popups targeted to specific website pages.
          </p>
        </div>

        <button
          type="button"
          onClick={openCreateModal}
          className="inline-flex items-center space-x-2 px-4 py-2.5 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer self-start sm:self-auto"
        >
          <Plus className="w-4 h-4" />
          <span>New Announcement Popup</span>
        </button>
      </div>

      {/* Feedback Banners */}
      {toastMessage && (
        <div className="p-3 rounded-xl bg-teal-50 border border-teal-200 text-teal-900 text-xs font-semibold flex items-center space-x-2">
          <CheckCircle2 className="w-4 h-4 text-teal-700 shrink-0" />
          <span>{toastMessage}</span>
        </div>
      )}

      {errorBanner && (
        <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center justify-between">
          <div className="flex items-center space-x-2">
            <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
            <span>{errorBanner}</span>
          </div>
          <button
            type="button"
            onClick={loadPopups}
            className="px-2.5 py-1 bg-rose-600 text-white rounded-lg text-[11px] font-bold cursor-pointer"
          >
            Retry
          </button>
        </div>
      )}

      {/* Search & Status Filters */}
      <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-2xs flex flex-col sm:flex-row sm:items-center justify-between gap-3">
        <div className="relative flex-1 max-w-md">
          <Search className="w-4 h-4 text-slate-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={e => setSearchQuery(e.target.value)}
            placeholder="Search popups by heading, text, or link..."
            className="w-full pl-9 pr-3 py-2 text-xs bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:border-teal-600 focus:outline-none"
          />
        </div>

        <div className="flex flex-wrap items-center gap-1.5">
          {(['all', 'active', 'scheduled', 'expired', 'disabled'] as const).map(status => (
            <button
              key={status}
              type="button"
              onClick={() => setStatusFilter(status)}
              className={`px-3 py-1.5 rounded-lg text-[11px] font-bold capitalize transition-colors cursor-pointer ${
                statusFilter === status
                  ? 'bg-teal-800 text-white'
                  : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
              }`}
            >
              {status}
            </button>
          ))}
        </div>
      </div>

      {/* Popups List */}
      {isLoading ? (
        <div className="space-y-3">
          {[1, 2].map(n => (
            <div key={n} className="bg-white border border-slate-200 rounded-2xl p-5 animate-pulse space-y-3">
              <div className="h-4 w-56 bg-slate-200 rounded" />
              <div className="h-3 w-full max-w-xl bg-slate-100 rounded" />
              <div className="flex gap-2">
                <div className="h-5 w-20 bg-slate-100 rounded-full" />
                <div className="h-5 w-24 bg-slate-100 rounded-full" />
              </div>
            </div>
          ))}
        </div>
      ) : filteredPopups.length === 0 ? (
        <div className="bg-white border border-dashed border-slate-300 rounded-3xl p-10 text-center space-y-3">
          <Megaphone className="w-9 h-9 text-slate-300 mx-auto" />
          <h4 className="text-sm font-bold text-slate-800">
            {popups.length === 0 ? 'No Announcement Popups Configured' : 'No Matching Popups'}
          </h4>
          <p className="text-xs text-slate-500 max-w-md mx-auto">
            {popups.length === 0
              ? 'Create your first popup announcement to highlight deadlines, new congresses, or registration offers on selected pages.'
              : 'Try adjusting your search query or status filter.'}
          </p>
          {popups.length === 0 && (
            <button
              type="button"
              onClick={openCreateModal}
              className="inline-flex items-center space-x-1.5 px-4 py-2 bg-teal-800 hover:bg-teal-900 text-white rounded-xl text-xs font-bold cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Create Announcement Popup</span>
            </button>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredPopups.map(popup => {
            const status = getPopupScheduleStatus(popup);
            const badge = STATUS_BADGE_MAP[status];
            return (
              <div
                key={popup.id}
                className="bg-white border border-slate-200 rounded-2xl p-5 shadow-2xs hover:border-slate-300 transition-colors space-y-3"
              >
                <div className="flex flex-col sm:flex-row sm:items-start justify-between gap-3">
                  <div className="space-y-1.5 flex-1 min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className={`text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded-full border ${badge.className}`}>
                        {badge.label}
                      </span>
                      <h4 className="text-sm font-bold text-slate-900 font-display">
                        {popup.heading}
                      </h4>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed whitespace-pre-line">
                      {popup.content}
                    </p>
                  </div>

                  {/* Actions */}
                  <div className="flex items-center space-x-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleToggleEnabled(popup)}
                      className={`inline-flex items-center space-x-1.5 px-3 py-1.5 rounded-xl text-xs font-bold border transition-colors cursor-pointer ${
                        popup.enabled
                          ? 'bg-emerald-50 text-emerald-800 border-emerald-200 hover:bg-emerald-100'
                          : 'bg-slate-100 text-slate-600 border-slate-200 hover:bg-slate-200'
                      }`}
                      title={popup.enabled ? 'Disable popup' : 'Enable popup'}
                    >
                      <Power className="w-3.5 h-3.5" />
                      <span>{popup.enabled ? 'Enabled' : 'Disabled'}</span>
                    </button>

                    <button
                      type="button"
                      onClick={() => openEditModal(popup)}
                      className="p-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 transition-colors cursor-pointer"
                      aria-label="Edit popup"
                    >
                      <Edit2 className="w-3.5 h-3.5" />
                    </button>

                    <button
                      type="button"
                      onClick={() => setDeletingPopup(popup)}
                      className="p-2 rounded-xl bg-rose-50 hover:bg-rose-100 text-rose-700 transition-colors cursor-pointer"
                      aria-label="Delete popup"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>

                {/* Metadata Footer */}
                <div className="pt-3 border-t border-slate-100 flex flex-col md:flex-row md:items-center justify-between gap-2.5 text-[11px] text-slate-500">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="inline-flex items-center space-x-1 text-slate-600 font-semibold mr-1">
                      <Globe className="w-3.5 h-3.5 text-teal-700" />
                      <span>Pages:</span>
                    </span>
                    {(popup.pages || []).map(pageKey => (
                      <span
                        key={pageKey}
                        className="px-2 py-0.5 rounded-md bg-teal-50 text-teal-900 border border-teal-200/70 font-medium"
                      >
                        {pageLabelMap.get(pageKey) || pageKey}
                      </span>
                    ))}
                  </div>

                  <div className="flex flex-wrap items-center gap-3 shrink-0">
                    {popup.link_url && (
                      <span className="inline-flex items-center space-x-1 text-teal-800 font-medium">
                        <LinkIcon className="w-3 h-3" />
                        <span>{popup.link_text || 'Learn More'}</span>
                        <span className="text-slate-400">({popup.link_url})</span>
                      </span>
                    )}
                    <span className="inline-flex items-center space-x-1 font-mono">
                      <Calendar className="w-3 h-3 text-slate-400" />
                      <span>
                        {popup.start_date ? formatDisplayDate(popup.start_date) : 'Immediate'}
                        {' → '}
                        {popup.expiry_date ? formatDisplayDate(popup.expiry_date) : 'No Expiry'}
                      </span>
                    </span>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}

      {/* Create / Edit Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/65 backdrop-blur-xs overflow-y-auto"
          onClick={() => !isSaving && setIsModalOpen(false)}
        >
          <div
            className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border border-slate-200 overflow-hidden my-6"
            onClick={e => e.stopPropagation()}
          >
            <div className="px-6 py-4 bg-slate-50 border-b border-slate-200 flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <Megaphone className="w-4 h-4 text-teal-700" />
                <h4 className="text-sm font-bold text-slate-900 font-display">
                  {editingPopup ? 'Edit Announcement Popup' : 'Create Announcement Popup'}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => !isSaving && setIsModalOpen(false)}
                className="p-1.5 rounded-lg text-slate-400 hover:text-slate-700 hover:bg-slate-200/70 cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            <form onSubmit={handleSave} className="p-6 space-y-5 max-h-[82vh] overflow-y-auto">
              {formError && (
                <div className="p-3 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs font-semibold flex items-center space-x-2">
                  <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                  <span>{formError}</span>
                </div>
              )}

              {/* Heading */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Popup Heading <span className="text-rose-600">*</span>
                </label>
                <input
                  type="text"
                  value={formData.heading}
                  onChange={e => setFormData(prev => ({ ...prev, heading: e.target.value }))}
                  placeholder="e.g., Early Bird Registration Closing Soon!"
                  className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 focus:outline-none"
                />
              </div>

              {/* Main Content */}
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  Main Content <span className="text-rose-600">*</span>
                </label>
                <textarea
                  rows={3}
                  value={formData.content}
                  onChange={e => setFormData(prev => ({ ...prev, content: e.target.value }))}
                  placeholder="Write a concise announcement message for visitors..."
                  className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 focus:outline-none"
                />
              </div>

              {/* Hyperlink Text & URL */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Hyperlink Text
                  </label>
                  <input
                    type="text"
                    value={formData.link_text}
                    onChange={e => setFormData(prev => ({ ...prev, link_text: e.target.value }))}
                    placeholder="e.g., Register Now"
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Hyperlink URL
                  </label>
                  <input
                    type="text"
                    value={formData.link_url}
                    onChange={e => setFormData(prev => ({ ...prev, link_url: e.target.value }))}
                    placeholder="https://... or /register"
                    className="w-full bg-white border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 focus:outline-none"
                  />
                </div>
              </div>

              {/* Page Destinations (Multi-Select) */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="block text-xs font-bold text-slate-700">
                    Page Destinations <span className="text-rose-600">*</span>
                  </label>
                  <div className="flex items-center space-x-2 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, pages: POPUP_PAGE_OPTIONS.map(o => o.key) }))}
                      className="text-teal-700 hover:underline font-semibold cursor-pointer"
                    >
                      Select All
                    </button>
                    <span className="text-slate-300">|</span>
                    <button
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, pages: [] }))}
                      className="text-slate-500 hover:underline font-semibold cursor-pointer"
                    >
                      Clear
                    </button>
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                  {POPUP_PAGE_OPTIONS.map(opt => {
                    const checked = formData.pages.includes(opt.key);
                    return (
                      <button
                        key={opt.key}
                        type="button"
                        onClick={() => togglePageSelection(opt.key)}
                        className={`flex items-start space-x-2.5 p-2.5 rounded-xl border text-left transition-colors cursor-pointer ${
                          checked
                            ? 'bg-teal-50 border-teal-300 text-teal-950'
                            : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                        }`}
                      >
                        <span
                          className={`w-4 h-4 rounded flex items-center justify-center shrink-0 mt-0.5 border ${
                            checked
                              ? 'bg-teal-700 border-teal-700 text-white'
                              : 'bg-white border-slate-300'
                          }`}
                        >
                          {checked && <Check className="w-3 h-3" />}
                        </span>
                        <span className="min-w-0">
                          <span className="block text-xs font-bold leading-tight">{opt.label}</span>
                          <span className="block text-[10px] text-slate-500">{opt.description}</span>
                        </span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Schedule Dates & Enable Toggle */}
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 items-end">
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Start Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={formData.start_date}
                    onChange={e => setFormData(prev => ({ ...prev, start_date: e.target.value }))}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 focus:outline-none"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-slate-700 mb-1">
                    Expiry Date (Optional)
                  </label>
                  <input
                    type="date"
                    value={formData.expiry_date}
                    min={formData.start_date || undefined}
                    onChange={e => setFormData(prev => ({ ...prev, expiry_date: e.target.value }))}
                    className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs text-slate-900 focus:ring-2 focus:ring-teal-500/20 focus:border-teal-600 focus:outline-none"
                  />
                </div>
                <div>
                  <button
                    type="button"
                    onClick={() => setFormData(prev => ({ ...prev, enabled: !prev.enabled }))}
                    className={`w-full flex items-center justify-center space-x-2 px-3.5 py-2.5 rounded-xl border text-xs font-bold transition-colors cursor-pointer ${
                      formData.enabled
                        ? 'bg-emerald-50 border-emerald-300 text-emerald-800'
                        : 'bg-slate-100 border-slate-300 text-slate-600'
                    }`}
                  >
                    <Power className="w-3.5 h-3.5" />
                    <span>{formData.enabled ? 'Popup Enabled' : 'Popup Disabled'}</span>
                  </button>
                </div>
              </div>

              {/* Compact Live Preview */}
              {(formData.heading.trim() || formData.content.trim()) && (
                <div className="bg-slate-50 border border-slate-200 rounded-2xl p-4 space-y-2">
                  <span className="text-[10px] font-mono font-bold uppercase tracking-wider text-slate-400 block">
                    Live Popup Preview
                  </span>
                  <div className="bg-white border border-slate-200 rounded-2xl p-4 shadow-xs space-y-2">
                    <div className="text-sm font-bold text-slate-900 font-display">
                      {formData.heading || 'Popup Heading'}
                    </div>
                    <p className="text-xs text-slate-600 whitespace-pre-line">
                      {formData.content || 'Announcement content will appear here.'}
                    </p>
                    {formData.link_url.trim() && (
                      <div className="pt-1">
                        <span className="inline-flex items-center space-x-1.5 px-3.5 py-1.5 rounded-lg bg-[#0A2540] text-white text-xs font-semibold">
                          <span>{formData.link_text.trim() || 'Learn More'}</span>
                          <ExternalLink className="w-3 h-3" />
                        </span>
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Form Actions */}
              <div className="pt-3 border-t border-slate-200 flex items-center justify-end space-x-2">
                <button
                  type="button"
                  onClick={() => setIsModalOpen(false)}
                  disabled={isSaving}
                  className="px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  disabled={isSaving}
                  className="px-5 py-2 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-50"
                >
                  {isSaving ? 'Saving...' : editingPopup ? 'Save Changes' : 'Create Popup'}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Delete Confirmation */}
      <DeleteConfirmModal
        isOpen={Boolean(deletingPopup)}
        onClose={() => setDeletingPopup(null)}
        onConfirm={handleConfirmDelete}
        title="Delete Announcement Popup"
        message={`Are you sure you want to permanently delete "${deletingPopup?.heading}"?`}
      />
    </div>
  );
};
