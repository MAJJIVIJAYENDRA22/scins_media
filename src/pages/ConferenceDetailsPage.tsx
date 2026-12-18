import React, { useState, useEffect, useRef, useMemo } from 'react';
import {
  Calendar,
  MapPin,
  Clock,
  Download,
  FileText,
  CheckCircle2,
  ChevronRight,
  ChevronLeft,
  ExternalLink,
  Search,
  ArrowLeft,
  CreditCard,
  BookOpen,
  Presentation,
  X
} from 'lucide-react';
import {
  Conference,
  CommitteeMember,
  Speaker,
  Session,
  RegistrationCategory
} from '../types';
import {
  INITIAL_CONFERENCES,
  SCHEDULE_ITEMS,
  REGISTRATION_CATEGORIES,
  SPONSORS,
  MEDIA_PARTNERS
} from '../data/initialData';
import { AbstractSubmissionModal } from '../components/AbstractSubmissionModal';
import { RegistrationModal } from '../components/RegistrationModal';
import { ProposalSubmissionModal } from '../components/ProposalSubmissionModal';
import { BrochureEnquiryModal } from '../components/BrochureEnquiryModal';
import { CommitteeModal } from '../components/CommitteeModal';
import { SessionDetailModal } from '../components/SessionDetailModal';
import { ScientificSessionsSection } from '../components/ScientificSessionsSection';
import { ConferenceContactSection, hasSecretariatData } from '../components/ConferenceContactSection';
import { sortByStartTime } from '../utils/timeUtils';
import { formatDisplayDate, formatDateRange } from '../utils/dateUtils';
import { api } from '../services/api';
import { setConferenceDetailSeo } from '../utils/seo';
import { getCategoryCurrencyPrice, getCurrencySymbol, getAvailableCurrenciesForConference } from '../utils/pricingTiers';

interface ConferenceDetailsPageProps {
  conference?: Conference;
  onNavigate?: (path: string) => void;
  onSelectConference?: (slug: string) => void;
  activeAction?: string;
  initialCategoryId?: number;
  autoOpenAbstract?: boolean;
}

export const ConferenceDetailsPage: React.FC<ConferenceDetailsPageProps> = ({
  conference: initialConference = INITIAL_CONFERENCES[0],
  onNavigate,
  onSelectConference,
  activeAction,
  initialCategoryId,
  autoOpenAbstract = false
}) => {
  const [activeConf, setActiveConf] = useState<Conference>(initialConference);

  useEffect(() => {
    setActiveConf(initialConference);
  }, [initialConference]);

  // Reactive URL slug synchronization: fetch fresh full conference if slug differs
  useEffect(() => {
    if (typeof window !== 'undefined') {
      const path = window.location.pathname || '';
      if (path.startsWith('/conferences/')) {
        const slug = path.replace('/conferences/', '').split('/')[0].split('?')[0].split('#')[0];
        if (slug && (!activeConf || activeConf.slug !== slug)) {
          api.getConferenceBySlug(slug)
            .then(res => {
              if (res) setActiveConf(res);
            })
            .catch(err => {
              console.warn('Could not load conference by slug:', err);
            });
        }
      }
    }
  }, [initialConference.slug]);

  // Smoothly scroll to target hash section on mount if present in URL
  useEffect(() => {
    if (typeof window !== 'undefined' && window.location.hash) {
      const hash = window.location.hash.slice(1);
      const tryScroll = (retries = 6) => {
        const el = document.getElementById(hash);
        if (el) {
          el.scrollIntoView({ behavior: 'smooth' });
        } else if (retries > 0) {
          setTimeout(() => tryScroll(retries - 1), 120);
        }
      };
      setTimeout(() => tryScroll(6), 150);
    }
  }, []);

  const conference = activeConf || initialConference;

  // Real-time SEO Meta Tag & Structured Data Reflection
  useEffect(() => {
    if (conference) {
      setConferenceDetailSeo(conference);
    }
  }, [conference]);

  // Active states
  const [activeDay, setActiveDay] = useState<'Day 1' | 'Day 2'>('Day 1');

  // Dynamic countdown timer state
  const [timeLeft, setTimeLeft] = useState({
    days: 0,
    hours: 0,
    minutes: 0,
    seconds: 0
  });

  useEffect(() => {
    const calculateTimeLeft = () => {
      const difference = +new Date(conference.start_date) - +new Date();
      let timeLeft = {
        days: 0,
        hours: 0,
        minutes: 0,
        seconds: 0
      };

      if (difference > 0) {
        timeLeft = {
          days: Math.floor(difference / (1000 * 60 * 60 * 24)),
          hours: Math.floor((difference / (1000 * 60 * 60)) % 24),
          minutes: Math.floor((difference / 1000 / 60) % 60),
          seconds: Math.floor((difference / 1000) % 60)
        };
      }
      return timeLeft;
    };

    setTimeLeft(calculateTimeLeft());
    const timer = setInterval(() => {
      setTimeLeft(calculateTimeLeft());
    }, 1000);

    return () => clearInterval(timer);
  }, [conference.start_date]);

  // Modals
  const [isAbstractModalOpen, setIsAbstractModalOpen] = useState(false);
  const [isRegisterModalOpen, setIsRegisterModalOpen] = useState(false);
  const [selectedRegisterCategoryId, setSelectedRegisterCategoryId] = useState<number | undefined>(undefined);
  const [isProposalModalOpen, setIsProposalModalOpen] = useState(false);
  const [isBrochureEnquiryModalOpen, setIsBrochureEnquiryModalOpen] = useState(false);
  const [selectedCommitteeMember, setSelectedCommitteeMember] = useState<CommitteeMember | null>(null);
  const [selectedSpeaker, setSelectedSpeaker] = useState<Speaker | null>(null);
  const [selectedSessionModal, setSelectedSessionModal] = useState<Session | null>(null);

  // Deep-link & Action URL synchronization (browser refresh, direct links, popstate)
  useEffect(() => {
    if (initialCategoryId) {
      setSelectedRegisterCategoryId(initialCategoryId);
    }
  }, [initialCategoryId]);

  useEffect(() => {
    if (activeAction === 'download-brochure' || activeAction === 'brochure') {
      setIsBrochureEnquiryModalOpen(true);
      setIsAbstractModalOpen(false);
      setIsRegisterModalOpen(false);
    } else if (activeAction === 'submit-abstract' || activeAction === 'abstract' || autoOpenAbstract) {
      setIsAbstractModalOpen(true);
      setIsBrochureEnquiryModalOpen(false);
      setIsRegisterModalOpen(false);
    } else if (activeAction === 'register') {
      if (initialCategoryId) {
        setSelectedRegisterCategoryId(initialCategoryId);
      }
      setIsRegisterModalOpen(true);
      setIsBrochureEnquiryModalOpen(false);
      setIsAbstractModalOpen(false);
    } else if (!activeAction) {
      if (typeof window !== 'undefined') {
        const urlParams = new URLSearchParams(window.location.search);
        if (urlParams.get('session_id') || urlParams.get('payment_status')) {
          setIsRegisterModalOpen(true);
          return;
        }
      }
      setIsBrochureEnquiryModalOpen(false);
      setIsAbstractModalOpen(false);
      setIsRegisterModalOpen(false);
    }
  }, [activeAction, initialCategoryId, autoOpenAbstract, conference.id, conference.slug]);

  // Open action modal and update URL without page reload
  const handleOpenAction = (action: 'download-brochure' | 'submit-abstract' | 'register', catId?: number) => {
    const slug = conference.slug;
    const targetUrl = catId ? `/conferences/${slug}/register/${catId}` : `/conferences/${slug}/${action}`;

    if (action === 'download-brochure') {
      setIsBrochureEnquiryModalOpen(true);
      setIsAbstractModalOpen(false);
      setIsRegisterModalOpen(false);
    } else if (action === 'submit-abstract') {
      setIsAbstractModalOpen(true);
      setIsBrochureEnquiryModalOpen(false);
      setIsRegisterModalOpen(false);
    } else if (action === 'register') {
      if (catId) setSelectedRegisterCategoryId(catId);
      setIsRegisterModalOpen(true);
      setIsBrochureEnquiryModalOpen(false);
      setIsAbstractModalOpen(false);
    }

    if (onNavigate) {
      onNavigate(targetUrl);
    } else if (typeof window !== 'undefined') {
      window.history.pushState({}, '', targetUrl);
    }
  };

  // Close action modal and restore base conference URL without page reload
  const handleCloseAction = () => {
    setIsBrochureEnquiryModalOpen(false);
    setIsAbstractModalOpen(false);
    setIsRegisterModalOpen(false);

    const baseConfUrl = `/conferences/${conference.slug}`;
    if (onNavigate) {
      onNavigate(baseConfUrl);
    } else if (typeof window !== 'undefined') {
      window.history.pushState({}, '', baseConfUrl);
    }
  };

  // Direct Stripe payment gateway redirect for Registration Categories
  const [redirectingCatId, setRedirectingCatId] = useState<number | null>(null);

  const handleRegisterAndPay = async (cat: RegistrationCategory) => {
    // 1. If category has a custom live payment link (and not a placeholder scins_ link), redirect directly
    const customLink = (cat.payment_gateway_link || '').trim();
    if (customLink.startsWith('http') && !customLink.includes('scins_c') && !customLink.includes('scins_pkg_')) {
      window.location.href = customLink;
      return;
    }

    // 2. Otherwise create Stripe checkout session immediately with user's selected currency and redirect to Stripe
    try {
      setRedirectingCatId(cat.id);
      const curPrice = getCategoryCurrencyPrice(cat, selectedCurrency);
      const fee = curPrice ? Number(curPrice.early_bird_price || curPrice.price) : (Number(cat.early_bird_fee || cat.price || cat.standard_fee) || 499);
      const res = await api.createStripeCheckoutSession({
        conference_id: conference.id,
        conference_title: conference.title,
        category_name: cat.name,
        amount: fee,
        currency: selectedCurrency,
        return_url: window.location.origin + `/conferences/${conference.slug}`
      });

      const checkoutData = (res as any)?.data || res;
      if (checkoutData?.url) {
        window.location.href = checkoutData.url;
      } else {
        handleOpenAction('register', cat.id);
      }
    } catch (err) {
      console.error('Direct checkout session creation error, opening registration modal:', err);
      handleOpenAction('register', cat.id);
    } finally {
      setRedirectingCatId(null);
    }
  };

  // Interactive 2-item scroll/carousel state (1. Welcome Address, 2. Industry Exhibitors)
  const carouselScrollRef = useRef<HTMLDivElement>(null);
  const [carouselIndex, setCarouselIndex] = useState(0);
  const [isCarouselHovered, setIsCarouselHovered] = useState(false);

  // Single-line Registration Categories horizontal scroll state
  const pricingScrollRef = useRef<HTMLDivElement>(null);
  const [canScrollPricingLeft, setCanScrollPricingLeft] = useState(false);
  const [canScrollPricingRight, setCanScrollPricingRight] = useState(false);

  const updatePricingScrollControls = () => {
    const el = pricingScrollRef.current;
    if (!el) return;
    setCanScrollPricingLeft(el.scrollLeft > 4);
    setCanScrollPricingRight(el.scrollLeft + el.clientWidth < el.scrollWidth - 4);
  };

  const scrollPricingCards = (direction: 'left' | 'right') => {
    const el = pricingScrollRef.current;
    if (!el) return;
    const step = Math.max(280, Math.round(el.clientWidth * 0.75));
    el.scrollBy({ left: direction === 'left' ? -step : step, behavior: 'smooth' });
  };

  const carouselItems = useMemo(() => {
    const items: Array<{
      id: string;
      badge: string;
      sectionTitle: string;
      heading: string;
      message: string;
      speakerName: string;
      speakerRole: string;
      speakerTitle: string;
      image: string;
      footerText: string;
      ctaLabel: string | null;
      ctaAction: (() => void) | null;
    }> = [];

    const hasWelcome = Boolean(
      conference.welcome_message?.trim() ||
      conference.welcome_speaker_name?.trim()
    );

    if (hasWelcome) {
      items.push({
        id: 'welcome-address',
        badge: 'Welcome Address',
        sectionTitle: 'Welcome Address',
        heading: conference.welcome_heading?.trim() || 'Welcome Address',
        message: conference.welcome_message?.trim() || '',
        speakerName: conference.welcome_speaker_name?.trim() || 'Conference Chair',
        speakerRole: conference.welcome_speaker_role?.trim() || 'Conference Chair',
        speakerTitle: conference.welcome_speaker_title?.trim() || '',
        image: conference.welcome_speaker_image?.trim() || 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80',
        footerText: conference.welcome_footer_text?.trim() || (conference.city ? `Join us in ${conference.city} to collaborate, innovate, and drive scientific excellence forward.` : ''),
        ctaLabel: null,
        ctaAction: null
      });
    }

    const hasExhibitors = Boolean(
      conference.exhibitor_message?.trim() ||
      conference.exhibitor_image?.trim() ||
      (conference.exhibitor_speaker_name?.trim() && conference.exhibitor_speaker_name !== 'Confirmed Industry Exhibitors')
    );

    if (hasExhibitors) {
      items.push({
        id: 'industry-exhibitors',
        badge: 'Industry Exhibitors',
        sectionTitle: 'Industry Exhibitors',
        heading: conference.exhibitor_heading?.trim() || 'Industry Exhibitors & Technology Showcase',
        message: conference.exhibitor_message?.trim() || '',
        speakerName: conference.exhibitor_speaker_name?.trim() || 'Confirmed Industry Exhibitors',
        speakerRole: conference.exhibitor_speaker_role?.trim() || 'Platinum & Gold Partners',
        speakerTitle: conference.exhibitor_speaker_title?.trim() || 'Main Exhibition Hall & Innovation Pavilions',
        image: conference.exhibitor_image?.trim() || 'https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=500&q=80',
        footerText: conference.exhibitor_footer_text?.trim() || 'Live demonstrations and commercial partner consultations scheduled throughout the congress.',
        ctaLabel: 'View Partner Directory',
        ctaAction: () => {
          const el = document.getElementById('partners-section');
          el?.scrollIntoView({ behavior: 'smooth' });
        }
      });
    }

    return items;
  }, [conference]);

  const scrollToSlide = (idx: number) => {
    if (!carouselScrollRef.current || carouselItems.length <= 1) return;
    const container = carouselScrollRef.current;
    container.scrollTo({ left: idx * container.clientWidth, behavior: 'smooth' });
    setCarouselIndex(idx);
  };

  const handleCarouselScroll = () => {
    if (!carouselScrollRef.current || carouselItems.length <= 1) return;
    const container = carouselScrollRef.current;
    const width = container.clientWidth || 1;
    const newIndex = Math.round(container.scrollLeft / width);
    if (newIndex >= 0 && newIndex < carouselItems.length && newIndex !== carouselIndex) {
      setCarouselIndex(newIndex);
    }
  };

  // Auto-scroll carousel every 7s when not hovered and multiple items
  useEffect(() => {
    if (isCarouselHovered || carouselItems.length <= 1) return;
    const timer = setInterval(() => {
      setCarouselIndex(prev => {
        const next = (prev + 1) % carouselItems.length;
        if (carouselScrollRef.current) {
          carouselScrollRef.current.scrollTo({
            left: next * carouselScrollRef.current.clientWidth,
            behavior: 'smooth'
          });
        }
        return next;
      });
    }, 7000);
    return () => clearInterval(timer);
  }, [isCarouselHovered, carouselItems.length]);

  // Filter Schedule by active day and conference, arranged chronologically by Start Time
  const daySchedule = useMemo(() => {
    const rawSchedule = conference.schedule && conference.schedule.length > 0
      ? conference.schedule
      : (conference.id === 1 ? SCHEDULE_ITEMS : []);
    const forConf = rawSchedule.filter(
      item => (item.conference_id ? item.conference_id === conference.id : true) &&
        (item.day_label === activeDay || (activeDay === 'Day 1' ? item.day_number === 1 : item.day_number === 2))
    );
    return sortByStartTime(forConf);
  }, [conference.id, conference.schedule, activeDay]);

  // Categories strictly isolated for this conference
  const categories = useMemo(() => {
    const confCategories = conference.categories && conference.categories.length > 0
      ? conference.categories
      : (REGISTRATION_CATEGORIES.filter(c => c.conference_id === conference.id).length > 0
        ? REGISTRATION_CATEGORIES.filter(c => c.conference_id === conference.id)
        : REGISTRATION_CATEGORIES.slice(0, 4).map(c => ({ ...c, id: Number(`${conference.id}${c.id}`), conference_id: conference.id })));
    const list = confCategories;
    return list.map(c => {
      const stdPrice = Number(c.price ?? c.standard_fee ?? c.industry_price ?? c.tier3_price ?? 799);
      const earlyPrice = Number(c.early_bird_price ?? c.early_bird_fee ?? c.academic_price ?? c.tier1_price ?? (stdPrice > 100 ? stdPrice - 100 : stdPrice));
      return {
        ...c,
        code: c.code || `PASS-${c.id}`,
        price: stdPrice,
        standard_fee: stdPrice,
        tier3_price: stdPrice,
        early_bird_price: earlyPrice,
        early_bird_fee: earlyPrice,
        tier1_price: earlyPrice,
        currency_prices: c.currency_prices,
        benefits: (c.benefits && c.benefits.length > 0)
          ? c.benefits
          : (c.features && c.features.length > 0)
            ? c.features
            : [
              'Access to all scientific sessions & keynotes',
              'Conference kit, badge & printed abstracts book',
              'Daily organic networking luncheon & coffee breaks',
              'Official Certificate of Attendance / Presentation'
            ]
      };
    });
  }, [conference.categories, conference.id]);

  // Multi-currency selection for conference packages
  const availableCurrencies = useMemo(() => {
    return getAvailableCurrenciesForConference(categories);
  }, [categories]);

  const [selectedCurrency, setSelectedCurrency] = useState<string>('USD');

  useEffect(() => {
    if (availableCurrencies.length > 0 && !availableCurrencies.includes(selectedCurrency)) {
      setSelectedCurrency(availableCurrencies[0]);
    }
  }, [availableCurrencies, selectedCurrency]);

  useEffect(() => {
    const raf = requestAnimationFrame(updatePricingScrollControls);
    window.addEventListener('resize', updatePricingScrollControls);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', updatePricingScrollControls);
    };
  }, [categories, selectedCurrency]);

  // Organizing Committee strictly isolated for this conference from database records
  const committeeMembers = useMemo(() => {
    const list = Array.isArray(conference.committee) ? [...conference.committee] : [];
    return list.sort((a, b) => (Number(a.display_order) || 0) - (Number(b.display_order) || 0));
  }, [conference.committee]);

  // Keynote Speakers for this conference
  const speakersList = useMemo(() => {
    return (conference.speakers && conference.speakers.length > 0)
      ? conference.speakers
      : [];
  }, [conference.speakers]);

  // Corporate Sponsors strictly isolated for this conference
  const sponsorsList = useMemo(() => {
    return (conference.sponsors && conference.sponsors.length > 0)
      ? conference.sponsors
      : (SPONSORS.filter(s => s.conference_id === conference.id).length > 0
        ? SPONSORS.filter(s => s.conference_id === conference.id)
        : (conference.id === 1 ? SPONSORS : []));
  }, [conference.sponsors, conference.id]);

  // Media Partners strictly isolated for this conference
  const mediaPartnersList = useMemo(() => {
    return (conference.media_partners && conference.media_partners.length > 0)
      ? conference.media_partners
      : (MEDIA_PARTNERS.filter(m => m.conference_id === conference.id).length > 0
        ? MEDIA_PARTNERS.filter(m => m.conference_id === conference.id)
        : (conference.id === 1 ? MEDIA_PARTNERS : []));
  }, [conference.media_partners, conference.id]);

  const getDayDateLabel = (day: 'Day 1' | 'Day 2') => {
    try {
      if (day === 'Day 1' && conference.start_date) {
        return formatDisplayDate(conference.start_date);
      }
      if (day === 'Day 2' && conference.end_date) {
        return formatDisplayDate(conference.end_date);
      }
    } catch {
      // fallback
    }
    return day === 'Day 1' ? (formatDisplayDate(conference.start_date) || 'Day 1') : (formatDisplayDate(conference.end_date) || 'Day 2');
  };

  const hasVenueData = Boolean(
    conference.venue?.trim() ||
    conference.venue_address?.trim() ||
    conference.venue_description?.trim() ||
    conference.venue_photo?.trim() ||
    conference.venue_maps_url?.trim()
  );

  const navSections = [
    { id: 'about-section', label: 'About Congress' },
    ...(committeeMembers.length > 0 ? [{ id: 'committee-section', label: 'Committee' }] : []),
    ...(speakersList.length > 0 ? [{ id: 'speakers-section', label: 'Speakers' }] : []),
    { id: 'sessions-section', label: 'Scientific Sessions' },
    { id: 'schedule-section', label: 'Schedule' },
    ...(hasVenueData ? [{ id: 'venue-section', label: 'Venue' }] : [])
  ];

  return (
    <div id="conference-detail-page" className="min-h-screen bg-[#F8FAFC] text-slate-900 overflow-x-clip pt-0">
      {/* 1. TOP HERO BANNER & CONFERENCE HERO BLOCK */}
      <section className="relative bg-slate-950 text-white overflow-hidden py-12 sm:py-16 lg:py-20 border-b border-slate-800">
        <div className="absolute inset-0 opacity-25 pointer-events-none">
          <img
            src={conference.hero_image}
            alt={conference.title}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/95 to-slate-950/80" />
        </div>

        {/* Ambient teal glow */}
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-teal-500/10 rounded-full blur-3xl pointer-events-none" />

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Conference Hero Block: 2-column desktop layout, stacked mobile layout */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left Column: Items 1 to 5 */}
            <div className="lg:col-span-7 space-y-4">
              {/* 1. Conference Short Name / Acronym Badge */}
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-bold uppercase tracking-wider bg-teal-500 text-slate-950 px-3 py-1 rounded-full shadow-sm">
                  {conference.short_title || conference.conference_code || conference.title}
                </span>
              </div>

              {/* 2. Conference Title with Logo — logo floats left, first line sits beside it, wrapped lines continue full-width under the logo */}
              <div>
                <img
                  src={conference.logo_url || conference.hero_image || '/favicon.png'}
                  alt={`${conference.short_title || conference.title} logo`}
                  className="w-11 h-11 sm:w-14 sm:h-14 rounded-xl object-cover border border-slate-700 bg-white shrink-0 float-left mr-3 mb-1"
                />
                <h1 className="text-3xl sm:text-4xl lg:text-5xl font-bold font-display text-white tracking-tight leading-tight">
                  {conference.title}
                </h1>
                <div className="clear-both" />
              </div>

              {/* 3. Theme */}
              <p className="text-sm sm:text-base text-teal-100 font-medium leading-relaxed">
                <span className="text-teal-400 font-semibold">Theme:</span> {conference.theme}
              </p>

              {/* 4. Date + Venue */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-1 text-xs sm:text-sm text-slate-300">
                <div className="flex items-center space-x-2.5 bg-slate-900/85 border border-slate-800 p-3 rounded-2xl">
                  <Calendar className="w-4 h-4 text-teal-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="text-slate-400 block text-[9px] uppercase font-bold tracking-wider">Dates</span>
                    <span className="font-semibold text-white truncate block">{formatDateRange(conference.start_date, conference.end_date, ' to ')}</span>
                  </div>
                </div>

                <div className="flex items-center space-x-2.5 bg-slate-900/85 border border-slate-800 p-3 rounded-2xl">
                  <MapPin className="w-4 h-4 text-teal-400 flex-shrink-0" />
                  <div className="min-w-0">
                    <span className="text-slate-400 block text-[9px] uppercase font-bold tracking-wider">Venue & Location</span>
                    <span className="font-semibold text-white truncate block">{conference.venue || `${conference.city}, ${conference.country}`}</span>
                  </div>
                </div>
              </div>

              {/* 5. Countdown — directly below Date & Venue */}
              <div className="pt-2 space-y-2">
                <div className="flex items-center space-x-2">
                  <span className="text-[10px] font-bold uppercase tracking-wider text-teal-400 bg-teal-950/60 px-2.5 py-0.5 rounded border border-teal-800">
                    Congress Starts In
                  </span>
                </div>

                <div className="flex items-center space-x-2 sm:space-x-3">
                  {[
                    { label: 'Days', value: timeLeft.days },
                    { label: 'Hours', value: timeLeft.hours },
                    { label: 'Minutes', value: timeLeft.minutes },
                    { label: 'Seconds', value: timeLeft.seconds }
                  ].map((unit, idx) => (
                    <div key={idx} className="flex items-center">
                      <div className="bg-slate-900/90 border border-slate-800 rounded-2xl px-3.5 py-2.5 sm:px-4 sm:py-3 min-w-[62px] sm:min-w-[72px] text-center shadow-lg">
                        <span className="block text-xl sm:text-2xl font-extrabold font-mono text-teal-400 leading-none">
                          {String(unit.value).padStart(2, '0')}
                        </span>
                        <span className="block text-[8px] sm:text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-1">
                          {unit.label}
                        </span>
                      </div>
                      {idx < 3 && (
                        <span className="text-lg sm:text-xl font-bold text-slate-700 ml-2 sm:ml-3 select-none">:</span>
                      )}
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Column: 6. Right-side CTA buttons */}
            <div className="lg:col-span-5 w-full">
              <div className="flex flex-col gap-3 w-full max-w-md mx-auto lg:max-w-none p-6 sm:p-7 rounded-3xl bg-slate-900/80 border border-slate-800 shadow-2xl backdrop-blur-md">
                {/* Download Brochure */}
                <button
                  type="button"
                  onClick={() => handleOpenAction('download-brochure')}
                  className="w-full py-3.5 px-4 bg-slate-950/80 hover:bg-slate-800 text-white border border-slate-700/80 font-semibold rounded-2xl text-xs sm:text-sm transition-all flex items-center justify-center space-x-2 shadow-xs group cursor-pointer"
                >
                  <Download className="w-4 h-4 text-teal-300 group-hover:scale-110 transition-transform shrink-0" />
                  <span>Download Brochure</span>
                </button>

                {/* Submit Abstract */}
                <button
                  type="button"
                  onClick={() => handleOpenAction('submit-abstract')}
                  className="w-full py-3.5 px-4 bg-slate-950/80 hover:bg-slate-800 text-white border border-slate-700/80 font-semibold rounded-2xl text-xs sm:text-sm transition-all flex items-center justify-center space-x-2 shadow-xs group cursor-pointer"
                >
                  <FileText className="w-4 h-4 text-teal-400 group-hover:scale-110 transition-transform shrink-0" />
                  <span>Submit Abstract</span>
                </button>

                {/* Register Now */}
                <button
                  type="button"
                  onClick={() => handleOpenAction('register')}
                  className="w-full py-3.5 px-4 bg-teal-500 hover:bg-teal-400 text-slate-950 font-bold rounded-2xl text-xs sm:text-sm shadow-lg shadow-teal-500/20 transition-all flex items-center justify-center space-x-2 hover:scale-[1.02] cursor-pointer"
                >
                  <CreditCard className="w-4 h-4 shrink-0" />
                  <span>Register Now</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. STICKY IN-PAGE SECTION NAVIGATION */}
      <nav
        id="conference-sticky-navbar"
        aria-label="Conference Section Navigation"
        className="sticky top-0 z-30 bg-white border-b border-slate-200/90 shadow-xs transition-all duration-200"
      >
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-center justify-between h-14 sm:h-16 overflow-x-auto scrollbar-none gap-4">
          {/* Navigation Items (Standardized ~16px font-size, 600 font-weight, ~24px line-height) */}
          <div className="flex items-center space-x-1 sm:space-x-2 md:space-x-3 lg:space-x-4 shrink-0 py-1">
            {navSections.map(sec => (
              <button
                key={sec.id}
                type="button"
                onClick={() => {
                  const el = document.getElementById(sec.id);
                  el?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="px-3 py-1.5 rounded-xl text-[16px] font-semibold leading-[24px] text-slate-700 hover:text-[#0E7490] hover:bg-slate-100/80 transition-colors cursor-pointer shrink-0 whitespace-nowrap"
              >
                {sec.label}
              </button>
            ))}
          </div>

          {/* Action Buttons: Download Brochure, Submit Abstract, Register, Contact Us */}
          <div className="flex items-center space-x-2 sm:space-x-3 shrink-0 ml-4">
            <button
              type="button"
              onClick={() => handleOpenAction('download-brochure')}
              className="px-5 py-2 bg-[#0A2540] hover:bg-[#0E7490] text-white rounded-xl text-[16px] font-semibold leading-[24px] transition-colors cursor-pointer shadow-xs whitespace-nowrap"
            >
              Download Brochure
            </button>
            <button
              type="button"
              onClick={() => handleOpenAction('submit-abstract')}
              className="px-5 py-2 bg-[#0A2540] hover:bg-[#0E7490] text-white rounded-xl text-[16px] font-semibold leading-[24px] transition-colors cursor-pointer shadow-xs whitespace-nowrap"
            >
              Submit Abstract
            </button>
            <button
              type="button"
              onClick={() => handleOpenAction('register')}
              className="px-5 py-2 bg-[#0A2540] hover:bg-[#0E7490] text-white rounded-xl text-[16px] font-semibold leading-[24px] transition-colors cursor-pointer shadow-xs whitespace-nowrap"
            >
              Register
            </button>
            {hasSecretariatData(conference) ? (
              <button
                type="button"
                onClick={() => {
                  const el = document.getElementById('contact-section');
                  if (el) {
                    el.scrollIntoView({ behavior: 'smooth' });
                  }
                }}
                className="px-5 py-2 border border-teal-600/40 text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-xl text-[16px] font-semibold leading-[24px] transition-colors cursor-pointer shadow-xs whitespace-nowrap"
              >
                Contact Us
              </button>
            ) : (
              <button
                type="button"
                onClick={() => (onNavigate ? onNavigate('/contact') : undefined)}
                className="px-5 py-2 border border-teal-600/40 text-teal-800 bg-teal-50 hover:bg-teal-100 rounded-xl text-[16px] font-semibold leading-[24px] transition-colors cursor-pointer shadow-xs whitespace-nowrap"
              >
                Contact Us
              </button>
            )}
          </div>
        </div>
      </nav>

      {/* 3. ABOUT CONFERENCE SECTION */}
      <section id="about-section" className="scroll-mt-20 py-16 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-7 space-y-5">
            <h2 className="text-2xl sm:text-3xl font-bold text-slate-900 font-display">
              {conference.about_heading || 'Accelerating Sustainable Polymer Innovations & Industrial Decarbonization'}
            </h2>
            <p className="text-slate-700 text-sm leading-relaxed">
              {conference.detailed_about || conference.description}
            </p>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 pt-2">
              {(conference.about_highlights && conference.about_highlights.length > 0
                ? conference.about_highlights
                : [
                  'Over 450+ physical attendees from 48 nations',
                  '20 specialized scientific tracks & breakout rooms',
                  'Elsevier Scopus-indexed special issue publication',
                  'Direct B2B technology transfer & venture showcase'
                ]
              ).map((point, idx) => (
                <div key={idx} className="flex items-center text-xs font-medium text-slate-700 bg-slate-50 p-3 rounded-xl border border-slate-200">
                  <CheckCircle2 className="w-4 h-4 text-teal-600 mr-2 flex-shrink-0" />
                  <span>{point}</span>
                </div>
              ))}
            </div>
          </div>

          {(() => {
            const fallbackGallery = [
              'https://images.unsplash.com/photo-1581091226825-a6a2a5aee158?auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1532094349884-543bc11b234d?auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1507668077129-56e32842fceb?auto=format&fit=crop&w=600&q=80',
              'https://images.unsplash.com/photo-1524178232363-1fb2b075b655?auto=format&fit=crop&w=600&q=80'
            ];
            const legacyGallery = (conference.gallery && conference.gallery.length > 0)
              ? conference.gallery.map(g => g.image_url)
              : [];
            const gallery = [0, 1, 2, 3].map(i => {
              return conference.gallery_images?.[i] || legacyGallery[i] || fallbackGallery[i];
            });
            return (
              <div className="lg:col-span-5 grid grid-cols-2 gap-3">
                <img
                  src={gallery[0]}
                  alt="Scientific Lab"
                  className="w-full h-44 object-cover rounded-2xl shadow border border-slate-200"
                />
                <img
                  src={gallery[1]}
                  alt="Chemical Testing"
                  className="w-full h-44 object-cover rounded-2xl shadow border border-slate-200 mt-4"
                />
                <img
                  src={gallery[2]}
                  alt="Conference Auditorium"
                  className="w-full h-44 object-cover rounded-2xl shadow border border-slate-200"
                />
                <img
                  src={gallery[3]}
                  alt="Scientific Poster Session"
                  className="w-full h-44 object-cover rounded-2xl shadow border border-slate-200 mt-4"
                />
              </div>
            );
          })()}
        </div>
      </section>

      {/* 4. WELCOME ADDRESS & INDUSTRY EXHIBITORS SCROLL SECTION */}
      {carouselItems.length > 0 && (
        <section
          id="welcome-section"
          onMouseEnter={() => setIsCarouselHovered(true)}
          onMouseLeave={() => setIsCarouselHovered(false)}
          className="py-16 bg-slate-950 text-white border-y border-slate-800 relative overflow-hidden group/welcome"
        >
          {/* Subtle background glow */}
          <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-[500px] h-[500px] bg-teal-500/5 rounded-full blur-[120px] pointer-events-none" />

          {/* Navigation Controls Header */}
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 mb-6 flex items-center justify-between">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 rounded-full bg-teal-400 animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-widest text-teal-400">
                {carouselItems[carouselIndex]?.sectionTitle || carouselItems[0]?.sectionTitle}
              </span>
            </div>

            {carouselItems.length > 1 && (
              <div className="flex items-center space-x-2">
                <button
                  onClick={() => scrollToSlide(Math.max(0, carouselIndex - 1))}
                  disabled={carouselIndex === 0}
                  aria-label="Previous Item"
                  className="w-8 h-8 rounded-full bg-slate-900/90 border border-slate-700/80 text-white flex items-center justify-center hover:bg-teal-600 hover:border-teal-500 disabled:opacity-30 disabled:hover:bg-slate-900/90 disabled:hover:border-slate-700/80 transition-all cursor-pointer disabled:cursor-not-allowed shadow"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <span className="text-xs font-mono text-slate-400 px-1">
                  {carouselIndex + 1} / {carouselItems.length}
                </span>
                <button
                  onClick={() => scrollToSlide(Math.min(carouselItems.length - 1, carouselIndex + 1))}
                  disabled={carouselIndex === carouselItems.length - 1}
                  aria-label="Next Item"
                  className="w-8 h-8 rounded-full bg-slate-900/90 border border-slate-700/80 text-white flex items-center justify-center hover:bg-teal-600 hover:border-teal-500 disabled:opacity-30 disabled:hover:bg-slate-900/90 disabled:hover:border-slate-700/80 transition-all cursor-pointer disabled:cursor-not-allowed shadow"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </div>

          {/* Smooth horizontal interactive scroll container */}
          <div
            ref={carouselScrollRef}
            onScroll={handleCarouselScroll}
            className={`flex ${carouselItems.length > 1 ? 'overflow-x-auto snap-x snap-mandatory scrollbar-none touch-pan-x scroll-smooth' : ''} relative z-10`}
          >
            {carouselItems.map((item) => (
              <div
                key={item.id}
                className="min-w-full w-full shrink-0 snap-center max-w-7xl mx-auto px-4 sm:px-6 lg:px-8"
              >
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
                  {/* Left side: Speaker / Showcase Photo */}
                  <div className="lg:col-span-4 flex flex-col items-center lg:items-end text-center lg:text-right space-y-4">
                    <div className="relative group">
                      <div className="absolute inset-0 bg-gradient-to-tr from-teal-500 to-emerald-500 rounded-3xl blur opacity-30 group-hover:opacity-40 transition-opacity" />
                      <div className="relative w-56 h-64 sm:w-64 sm:h-72 rounded-3xl overflow-hidden border-2 border-teal-500/50 shadow-2xl flex-shrink-0 bg-slate-900 flex items-center justify-center">
                        <img
                          src={item.image}
                          alt={item.speakerName}
                          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                      </div>
                    </div>
                    <div className="space-y-1">
                      <h4 className="text-lg font-bold text-white font-display">
                        {item.speakerName}
                      </h4>
                      <p className="text-xs text-teal-400 font-semibold uppercase tracking-wider">
                        {item.speakerRole}
                      </p>
                      <p className="text-[11px] text-slate-400 leading-relaxed max-w-xs">
                        {item.speakerTitle}
                      </p>
                    </div>
                  </div>

                  {/* Right side: Text */}
                  <div className="lg:col-span-8 space-y-6">
                    <div className="inline-flex items-center space-x-2 bg-teal-950/60 border border-teal-800/80 px-3 py-1 rounded-full text-xs font-bold text-teal-300">
                      <span>{item.badge}</span>
                    </div>

                    <h3 className="text-3xl sm:text-4xl font-bold font-display text-white tracking-tight">
                      {item.heading}
                    </h3>

                    <div className="relative">
                      {/* Big decorative quote mark */}
                      <span className="absolute -left-6 -top-6 text-7xl font-serif text-teal-500/10 pointer-events-none">“</span>
                      <p className="text-slate-300 text-sm sm:text-base leading-relaxed italic pr-6 whitespace-pre-line relative z-10">
                        {item.message}
                      </p>
                    </div>

                    <div className="pt-4 border-t border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                      <div className="text-xs text-slate-400">
                        {item.footerText}
                      </div>
                      {item.ctaLabel && item.ctaAction && (
                        <button
                          onClick={item.ctaAction}
                          className="inline-flex items-center space-x-1.5 text-xs font-semibold text-teal-400 hover:text-teal-300 bg-teal-950/60 hover:bg-teal-900/60 border border-teal-800/80 px-3.5 py-1.5 rounded-full transition-colors w-fit shrink-0 cursor-pointer"
                        >
                          <span>{item.ctaLabel}</span>
                          <ChevronRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Slide indicator dots (Only when more than 1 item) */}
          {carouselItems.length > 1 && (
            <div className="flex items-center justify-center space-x-2 mt-8 relative z-10">
              {carouselItems.map((_, idx) => (
                <button
                  key={idx}
                  onClick={() => scrollToSlide(idx)}
                  aria-label={`Go to slide ${idx + 1}`}
                  className={`transition-all duration-300 rounded-full cursor-pointer ${idx === carouselIndex
                    ? 'w-7 h-2 bg-teal-400'
                    : 'w-2 h-2 bg-slate-700 hover:bg-slate-500'
                    }`}
                />
              ))}
            </div>
          )}
        </section>
      )}

      {/* 5. ORGANIZING COMMITTEE MEMBERS */}
      {committeeMembers.length > 0 && (
        <section id="committee-section" className="scroll-mt-20 py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
            <div>
              <h2 className="text-3xl font-bold text-slate-900 font-display mt-2">
                {conference.committee_heading || 'Organizing Committee & Chairs'}
              </h2>
              <p className="text-xs text-slate-500 mt-1">
                {conference.committee_description || 'Distinguished faculty overseeing peer review, sessions, and academic proceedings.'}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {committeeMembers.map(member => (
              <div
                key={member.id}
                onClick={() => setSelectedCommitteeMember(member)}
                className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden hover:border-[#0E7490] hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
              >
                <div className="p-6 text-center space-y-3">
                  <img
                    src={member.photo_url}
                    alt={member.name}
                    className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-teal-500/50 shadow group-hover:scale-105 transition-transform"
                  />
                  <div>
                    <span className="text-[10px] font-bold uppercase text-[#0E7490] bg-teal-50 border border-teal-100 px-2.5 py-0.5 rounded-full inline-block">
                      {member.committee_role}
                    </span>
                    <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0E7490] mt-1.5 transition-colors font-display">
                      {member.name}
                    </h3>
                    <p className="text-xs text-slate-600 mt-0.5 font-medium">{member.designation}</p>
                    <p className="text-xs text-slate-500 font-medium">{member.institution}</p>
                  </div>
                </div>

                <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-[#0E7490] font-semibold">
                  <span>View Full Academic Profile</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                </div>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* 5B. KEYNOTE SPEAKERS & FACULTY */}
      {speakersList.length > 0 && (
        <section id="speakers-section" className="scroll-mt-20 py-16 bg-slate-50 border-y border-slate-200/80">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-10">
              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-[#0E7490] bg-teal-50 px-3 py-1 rounded-full border border-teal-100 inline-block mb-2">
                  {conference.speakers_badge || 'Distinguished Faculty'}
                </span>
                <h2 className="text-3xl font-bold text-slate-900 font-display">
                  {conference.speakers_heading || 'Keynote Speakers'}
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  {conference.speakers_description || 'World-leading scientists, clinical investigators, and industry pioneers delivering keynote addresses.'}
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {speakersList.map(speaker => (
                <div
                  key={speaker.id}
                  onClick={() => setSelectedSpeaker(speaker)}
                  className="bg-white rounded-3xl border border-slate-200/90 overflow-hidden hover:border-[#0E7490] hover:shadow-xl transition-all cursor-pointer group flex flex-col justify-between"
                >
                  <div className="p-6 text-center space-y-3">
                    <img
                      src={speaker.photo_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                      alt={speaker.name}
                      className="w-24 h-24 rounded-full mx-auto object-cover border-2 border-teal-500/50 shadow group-hover:scale-105 transition-transform"
                    />
                    <div>
                      {speaker.talk_title && (
                        <span className="text-[10px] font-bold text-[#0E7490] bg-teal-50 border border-teal-100 px-2.5 py-0.5 rounded-full inline-block line-clamp-1">
                          Keynote
                        </span>
                      )}
                      <h3 className="text-base font-bold text-slate-900 group-hover:text-[#0E7490] mt-1.5 transition-colors font-display">
                        {speaker.name}
                      </h3>
                      <p className="text-xs text-slate-600 mt-0.5 font-medium">{speaker.designation}</p>
                      <p className="text-xs text-slate-500 font-medium">{speaker.institution}</p>
                    </div>
                  </div>

                  <div className="px-6 py-3 bg-slate-50 border-t border-slate-100 flex items-center justify-between text-xs text-[#0E7490] font-semibold">
                    <span>View Biography & Talk</span>
                    <ChevronRight className="w-4 h-4 group-hover:translate-x-0.5 transition-transform" />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* 6. DYNAMIC SCIENTIFIC SESSIONS & BREAKOUT TRACKS */}
      <ScientificSessionsSection
        conferenceId={conference.id}
        initialSessions={conference.sessions}
        onSelectSession={(session) => setSelectedSessionModal(session)}
      />

      {/* 8. 2-DAY INTERACTIVE SCHEDULE & PLANNER */}
      <section id="schedule-section" className="scroll-mt-20 py-20 bg-white border-y border-slate-200/90">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Program Flow Header / Top Area: Heading + Day 1 & Day 2 Selector */}
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-8 border-b border-slate-100">
            <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-6">
              <div>
                <h2 className="text-3xl font-bold text-slate-900 font-display mt-1">
                  Schedule
                </h2>
              </div>

              {/* Day 1 and Day 2 Buttons: Top Header Area in ALL layouts, beside/below Schedule heading */}
              <div className="flex items-center space-x-2 pt-1 sm:pt-4">
                {(['Day 1', 'Day 2'] as const).map(day => (
                  <button
                    key={day}
                    type="button"
                    onClick={() => setActiveDay(day)}
                    className={`px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all cursor-pointer shadow-xs ${activeDay === day
                      ? 'bg-[#0A2540] text-white shadow-md'
                      : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                  >
                    {day} ({getDayDateLabel(day)})
                  </button>
                ))}
              </div>
            </div>
          </div>

          {/* Schedule List & Image 50/50 Split Layout */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-center">
            {/* Left side: Schedule List */}
            <div className="space-y-3 w-full">
              {daySchedule.map(item => (
                <div
                  key={item.id}
                  className="p-4 sm:p-5 rounded-2xl bg-slate-50 border border-slate-200/90 flex items-center gap-4 hover:bg-teal-50/40 transition-colors"
                >
                  <div className="w-28 sm:w-32 flex-shrink-0 flex items-center justify-center">
                    <span className="inline-block text-[11px] font-bold uppercase bg-slate-200 text-slate-800 px-2.5 py-1 rounded font-mono tracking-wide whitespace-nowrap">
                      {item.start_time} – {item.end_time}
                    </span>
                  </div>
                  <div className="flex-1 min-w-0 text-left">
                    <h4 className="text-sm font-bold text-slate-900 leading-snug font-display">{item.title}</h4>
                  </div>
                </div>
              ))}
            </div>

            {/* Right side: Conference-related image/visual */}
            <div className="space-y-4 sticky top-40">
              <div className="relative group overflow-hidden rounded-3xl border border-slate-200 shadow-lg aspect-[4/3]">
                <img
                  src={conference.program_image || conference.gallery_images?.[1] || conference.gallery?.[1]?.image_url || conference.gallery?.[0]?.image_url || conference.hero_image}
                  alt="Scientific Program Flow"
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent" />
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <span className="text-[10px] font-bold uppercase tracking-wider bg-[#14B8A6] text-slate-950 px-2.5 py-0.5 rounded-full font-semibold">
                    Scientific Presentation Hall
                  </span>
                  <h4 className="text-sm font-bold text-white font-display">
                    Oral Keynotes, Poster Sessions & Panel Q&As
                  </h4>
                </div>
              </div>
              <div className="bg-slate-50 border border-slate-200/90 rounded-3xl p-5 space-y-3">
                <h4 className="text-xs font-bold uppercase tracking-wider text-slate-700 font-display">Session Formats</h4>
                <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-600">
                  <div className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]" />
                    <span>Plenary Keynotes</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]" />
                    <span>Oral Track Sessions</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]" />
                    <span>Poster Presentations</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <div className="w-1.5 h-1.5 rounded-full bg-[#14B8A6]" />
                    <span>Exhibitor Demos</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 9. CONGRESS VENUE & LOCATION SECTION */}
      {hasVenueData && (
        <section id="venue-section" className="scroll-mt-20 py-20 bg-slate-50 border-b border-slate-200/90">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            {/* Section Header */}
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 mb-10 border-b border-slate-200">
              <div>
                <div className="flex items-center space-x-2">
                  <span className="text-[11px] font-bold uppercase tracking-wider bg-teal-100 text-teal-800 px-3 py-1 rounded-full font-mono">
                    Congress Location & Venue
                  </span>
                  {(conference.city || conference.country) && (
                    <span className="text-xs text-slate-500 font-medium">
                      {[conference.city, conference.country].filter(Boolean).join(', ')}
                    </span>
                  )}
                </div>
                <h2 className="text-3xl font-bold text-slate-900 font-display mt-2">
                  Venue & Destination
                </h2>
              </div>
              {conference.venue_maps_url ? (
                <a
                  href={conference.venue_maps_url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 bg-slate-900 hover:bg-teal-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-all self-start sm:self-auto cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-teal-300" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              ) : (conference.venue || conference.venue_address || conference.city) ? (
                <a
                  href={`https://maps.google.com/?q=${encodeURIComponent([conference.venue, conference.venue_address, conference.city, conference.country].filter(Boolean).join(' '))}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center space-x-2 px-5 py-2.5 bg-slate-900 hover:bg-teal-700 text-white rounded-xl text-xs sm:text-sm font-bold shadow-xs hover:shadow-md transition-all self-start sm:self-auto cursor-pointer"
                >
                  <MapPin className="w-4 h-4 text-teal-300" />
                  <span>Open in Google Maps</span>
                  <ExternalLink className="w-3.5 h-3.5 opacity-80" />
                </a>
              ) : null}
            </div>

            {/* 2-Column Responsive Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              {/* Left Column: Venue Details, Photo & Amenities */}
              <div className="lg:col-span-5 space-y-6">
                {/* Venue Card */}
                <div className="bg-white rounded-3xl border border-slate-200/90 p-6 sm:p-7 shadow-xs space-y-5">
                  <div>
                    <div className="text-[11px] font-bold uppercase tracking-wider text-teal-700 font-mono">
                      Official Congress Facility
                    </div>
                    <h3 className="text-xl sm:text-2xl font-bold text-slate-900 font-display mt-1 leading-snug">
                      {conference.venue || conference.venue_address || [conference.city, conference.country].filter(Boolean).join(', ') || 'Congress Venue'}
                    </h3>
                  </div>

                  {/* Venue Address */}
                  <div className="flex items-start space-x-3 p-4 bg-slate-50 border border-slate-200/80 rounded-2xl">
                    <MapPin className="w-5 h-5 text-teal-600 shrink-0 mt-0.5" />
                    <div className="text-xs sm:text-sm text-slate-700 leading-relaxed font-medium">
                      {conference.venue_address || `${conference.city}, ${conference.country}`}
                    </div>
                  </div>

                  {/* Description */}
                  {conference.venue_description && (
                    <p className="text-xs sm:text-sm text-slate-600 leading-relaxed">
                      {conference.venue_description}
                    </p>
                  )}

                  {/* Amenities / Key Badges */}
                  <div className="pt-2 border-t border-slate-100">
                    <div className="text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-3">
                      Facility Highlights
                    </div>
                    <div className="grid grid-cols-2 gap-2.5 text-xs text-slate-700">
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-teal-500 shrink-0" />
                        <span>Auditorium Plenaries</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-teal-500 shrink-0" />
                        <span>Breakout Session Halls</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-teal-500 shrink-0" />
                        <span>High-Speed WiFi</span>
                      </div>
                      <div className="flex items-center space-x-2">
                        <div className="w-2 h-2 rounded-full bg-teal-500 shrink-0" />
                        <span>Transit Connected</span>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Venue Photo / Exterior Image (only displayed if specifically uploaded for this conference) */}
                {Boolean(conference.venue_photo?.trim()) && (
                  <div className="relative overflow-hidden rounded-3xl border border-slate-200 shadow-md aspect-[16/10] group">
                    <img
                      src={conference.venue_photo}
                      alt={conference.venue || 'Congress Venue Photo'}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-transparent to-transparent pointer-events-none" />
                    <div className="absolute bottom-4 left-5 right-5 text-white">
                      <div className="text-[10px] font-bold uppercase tracking-wider bg-teal-500 text-slate-950 px-2.5 py-0.5 rounded-full inline-block font-semibold">
                        Venue Exterior & Grounds
                      </div>
                      <div className="text-sm font-bold text-white mt-1 drop-shadow-xs font-display">
                        {conference.venue || [conference.city, conference.country].filter(Boolean).join(', ')}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Right Column: Google Maps Interactive Embed */}
              <div className="lg:col-span-7 space-y-4">
                <div className="bg-white rounded-3xl border border-slate-200/90 p-3 sm:p-4 shadow-xs overflow-hidden">
                  <div className="relative w-full h-[450px] sm:h-[500px] lg:h-[560px] rounded-2xl overflow-hidden bg-slate-100 border border-slate-200">
                    <iframe
                      title="Conference Venue Location Map"
                      width="100%"
                      height="100%"
                      style={{ border: 0 }}
                      loading="lazy"
                      allowFullScreen
                      referrerPolicy="no-referrer-when-downgrade"
                      src={`https://maps.google.com/maps?q=${encodeURIComponent(`${conference.venue || ''} ${conference.venue_address || conference.city || ''} ${conference.country || ''}`)}&t=&z=14&ie=UTF8&iwloc=&output=embed`}
                    />
                  </div>
                  <div className="flex items-center justify-between px-3 py-2 text-xs text-slate-500">
                    <span className="flex items-center space-x-1.5">
                      <MapPin className="w-3.5 h-3.5 text-teal-600" />
                      <span>Interactive Map • {conference.city}, {conference.country}</span>
                    </span>
                    <a
                      href={conference.venue_maps_url || `https://maps.google.com/?q=${encodeURIComponent(`${conference.venue || ''} ${conference.venue_address || conference.city || ''}`)}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-teal-700 hover:text-teal-900 font-bold flex items-center space-x-1 transition-colors"
                    >
                      <span>View Larger Map</span>
                      <ExternalLink className="w-3 h-3" />
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 10. REGISTRATION PRICING SECTION */}
      <section id="registration-section" className="scroll-mt-24 sm:scroll-mt-28 py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-8">
          <h2 className="text-3xl font-bold text-slate-900 font-display mt-2">
            Registration Categories
          </h2>
          <p className="text-xs text-slate-500 mt-1">
            Early bird pricing active through June 30, 2026. Instant confirmation & formal invoice provided.
          </p>
        </div>

        {/* Currency Selector Pills & Scroll Controls */}
        <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
          <div className="flex-1 hidden sm:block" />
          {availableCurrencies.length > 0 && (
            <div className="flex flex-wrap items-center justify-center gap-2 mx-auto">
              <span className="text-xs font-semibold text-slate-500 mr-1">Select Currency:</span>
              {availableCurrencies.map(curr => {
                const sym = getCurrencySymbol(curr);
                const isActive = selectedCurrency === curr;
                return (
                  <button
                    key={curr}
                    type="button"
                    onClick={() => setSelectedCurrency(curr)}
                    className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all cursor-pointer flex items-center space-x-1.5 ${isActive
                      ? 'bg-[#0A2540] text-white shadow-sm ring-2 ring-teal-500/30'
                      : 'bg-white hover:bg-slate-100 text-slate-700 border border-slate-200'
                      }`}
                  >
                    <span>{curr}</span>
                    <span className={isActive ? 'text-teal-300' : 'text-slate-400'}>({sym})</span>
                  </button>
                );
              })}
            </div>
          )}

          <div className="flex-1 flex items-center justify-end space-x-2">
            {(canScrollPricingLeft || canScrollPricingRight) && (
              <>
                <button
                  type="button"
                  onClick={() => scrollPricingCards('left')}
                  disabled={!canScrollPricingLeft}
                  aria-label="Scroll registration categories left"
                  className="w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-[#0A2540] hover:text-white hover:border-[#0A2540] disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-slate-700 disabled:hover:border-slate-200 transition-all cursor-pointer disabled:cursor-not-allowed shadow-2xs"
                >
                  <ChevronLeft className="w-4 h-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollPricingCards('right')}
                  disabled={!canScrollPricingRight}
                  aria-label="Scroll registration categories right"
                  className="w-8 h-8 rounded-full bg-white border border-slate-200 text-slate-700 flex items-center justify-center hover:bg-[#0A2540] hover:text-white hover:border-[#0A2540] disabled:opacity-35 disabled:hover:bg-white disabled:hover:text-slate-700 disabled:hover:border-slate-200 transition-all cursor-pointer disabled:cursor-not-allowed shadow-2xs"
                >
                  <ChevronRight className="w-4 h-4" />
                </button>
              </>
            )}
          </div>
        </div>

        <div
          ref={pricingScrollRef}
          onScroll={updatePricingScrollControls}
          className="flex flex-nowrap gap-5 overflow-x-auto snap-x snap-mandatory scroll-smooth touch-pan-x pb-4"
        >
          {categories
            .filter(cat => cat.is_active !== false)
            .sort((a, b) => (a.display_order ?? 0) - (b.display_order ?? 0))
            .map(cat => {
              const curPrice = getCategoryCurrencyPrice(cat, selectedCurrency);
              const curSym = getCurrencySymbol(selectedCurrency);
              const isConfigured = curPrice !== null;

              return (
                <div
                  key={cat.id}
                  className="w-[270px] sm:w-[285px] lg:w-[calc((100%-3.75rem)/4)] min-w-[265px] shrink-0 snap-start bg-white rounded-3xl border border-slate-200/90 hover:border-[#0E7490] hover:shadow-xl transition-all p-6 flex flex-col justify-between"
                >
                  <div className="space-y-4">
                    <div>
                      <div className="flex items-center justify-between gap-1">
                        <h3 className="text-base font-bold text-slate-900 font-display">{cat.name}</h3>
                        {cat.is_popular && (
                          <span className="text-[10px] font-bold bg-[#0E7490] text-white px-2 py-0.5 rounded-full shrink-0">
                            Popular
                          </span>
                        )}
                      </div>
                      {cat.description && (
                        <p className="text-xs text-slate-500 mt-1 line-clamp-2">{cat.description}</p>
                      )}
                      <div className="mt-3">
                        {isConfigured ? (
                          <div className="flex items-baseline space-x-2">
                            <span className="text-3xl font-extrabold text-[#0A2540] font-display">
                              {curSym}{curPrice.early_bird_price ?? curPrice.price}
                            </span>
                            <span className="text-xs text-slate-400 line-through">
                              {curSym}{curPrice.price} {selectedCurrency}
                            </span>
                          </div>
                        ) : (
                          <div className="text-xs text-amber-700 bg-amber-50 border border-amber-200 px-2.5 py-1.5 rounded-lg font-medium">
                            Price not configured for {selectedCurrency}
                          </div>
                        )}
                      </div>
                    </div>

                    <div className="pt-4 border-t border-slate-100 space-y-2">
                      {cat.benefits.map((b, bIdx) => (
                        <div key={bIdx} className="flex items-start text-xs text-slate-600">
                          <CheckCircle2 className="w-3.5 h-3.5 text-[#0E7490] mr-2 flex-shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="pt-6">
                    <button
                      id={`register-pay-pkg-${cat.id}`}
                      disabled={!isConfigured || redirectingCatId === cat.id}
                      onClick={() => handleRegisterAndPay(cat)}
                      className="w-full py-2.5 bg-[#0A2540] hover:bg-[#0E7490] text-white rounded-xl text-xs font-semibold transition-colors shadow-xs cursor-pointer flex items-center justify-center space-x-1.5 group disabled:opacity-40 disabled:cursor-not-allowed"
                      title={isConfigured ? `Register and pay for ${cat.name}` : `Price not configured for ${selectedCurrency}`}
                    >
                      {redirectingCatId === cat.id ? (
                        <>
                          <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin inline-block" />
                          <span>Redirecting to Payment Gateway...</span>
                        </>
                      ) : !isConfigured ? (
                        <span>Unavailable in {selectedCurrency}</span>
                      ) : (
                        <>
                          <span>Register & Pay ({selectedCurrency})</span>
                          <ExternalLink className="w-3.5 h-3.5 group-hover:translate-x-0.5 transition-transform" />
                        </>
                      )}
                    </button>
                  </div>
                </div>
              );
            })}
        </div>
      </section>

      {/* 11. SPONSORS & PARTNERS (SIDE-BY-SIDE AUTO-SCROLLING CAROUSELS) */}
      {(sponsorsList.length > 0 || mediaPartnersList.length > 0) && (
        <section id="partners-section" className="scroll-mt-[150px] lg:scroll-mt-[180px] py-14 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border-t border-slate-200">
          <div className="grid grid-cols-1 md:grid-cols-2 divide-y md:divide-y-0 md:divide-x divide-slate-200">
            {/* Left Column: Corporate & Industrial Partners */}
            <div className="pb-8 md:pb-0 md:pr-6 lg:pr-8 overflow-hidden">
              <div className="text-center mb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Corporate & Industrial Partners
                </span>
              </div>
              {/* Carousel Container with edge gradient masks */}
              <div className="relative overflow-hidden group">
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10 pointer-events-none" />

                <div
                  className="overflow-x-auto scrollbar-none touch-pan-x flex"
                  tabIndex={0}
                  aria-label="Corporate & Industrial Partners Carousel"
                >
                  <div className="flex items-center space-x-4 animate-marquee py-1 px-2 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
                    {(() => {
                      const list = sponsorsList.length > 0
                        ? [...sponsorsList, ...sponsorsList, ...sponsorsList, ...sponsorsList]
                        : [];
                      return list.map((s, idx) => {
                        const card = (
                          <div
                            key={`sponsor-${s.id}-${idx}`}
                            className="bg-white rounded-xl border border-slate-200 shadow-2xs flex items-center justify-center overflow-hidden hover:shadow-sm hover:border-slate-300 transition-all w-[140px] h-[64px] shrink-0"
                          >
                            <img
                              src={s.logo_url}
                              alt={s.name || s.company_name}
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                              loading="lazy"
                            />
                          </div>
                        );
                        return s.website ? (
                          <a key={`sponsor-link-${s.id}-${idx}`} href={s.website} target="_blank" rel="noopener noreferrer" className="shrink-0">
                            {card}
                          </a>
                        ) : card;
                      });
                    })()}
                  </div>
                </div>
              </div>
            </div>

            {/* Right Column: Global Media & Academic Publishing Partners */}
            <div className="pt-8 md:pt-0 md:pl-6 lg:pl-8 overflow-hidden">
              <div className="text-center mb-5">
                <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
                  Global Media & Academic Publishing Partners
                </span>
              </div>
              {/* Carousel Container with edge gradient masks */}
              <div className="relative overflow-hidden group">
                <div className="absolute left-0 top-0 bottom-0 w-8 bg-gradient-to-r from-[#F8FAFC] to-transparent z-10 pointer-events-none" />
                <div className="absolute right-0 top-0 bottom-0 w-8 bg-gradient-to-l from-[#F8FAFC] to-transparent z-10 pointer-events-none" />

                <div
                  className="overflow-x-auto scrollbar-none touch-pan-x flex"
                  tabIndex={0}
                  aria-label="Global Media & Academic Publishing Partners Carousel"
                >
                  <div className="flex items-center space-x-4 animate-marquee py-1 px-2 group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]">
                    {(() => {
                      const list = mediaPartnersList.length > 0
                        ? [...mediaPartnersList, ...mediaPartnersList, ...mediaPartnersList, ...mediaPartnersList]
                        : [];
                      return list.map((m, idx) => {
                        const card = (
                          <div
                            key={`media-${m.id}-${idx}`}
                            className="bg-white rounded-xl border border-slate-200 shadow-2xs flex items-center justify-center overflow-hidden hover:shadow-sm hover:border-slate-300 transition-all w-[140px] h-[64px] shrink-0"
                          >
                            <img
                              src={m.logo_url}
                              alt={m.name}
                              className="w-full h-full object-cover transition-transform duration-300 hover:scale-105"
                              loading="lazy"
                            />
                          </div>
                        );
                        return m.website ? (
                          <a key={`media-link-${m.id}-${idx}`} href={m.website} target="_blank" rel="noopener noreferrer" className="shrink-0">
                            {card}
                          </a>
                        ) : card;
                      });
                    })()}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>
      )}

      {/* 9. CONTACT US FORM SECTION */}
      {hasSecretariatData(conference) && (
        <ConferenceContactSection conference={conference} />
      )}

      {/* CONDENSED CONFERENCE FOOTER (kept short, no lengthy about-us text) */}
      <footer className="bg-[#0A192F] text-slate-300 py-8 border-t border-slate-800">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs">
          <span className="text-slate-400">
            © {new Date().getFullYear()} SCINS Media. {conference.short_title || conference.title}.
          </span>
          <div className="flex flex-wrap items-center gap-4">
            <a href="mailto:scinsmedia@gmail.com" className="text-teal-400 hover:text-teal-300 transition-colors">
              scinsmedia@gmail.com
            </a>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <button
              type="button"
              onClick={() => (onNavigate ? onNavigate('/conferences') : undefined)}
              className="text-slate-400 hover:text-teal-300 transition-colors cursor-pointer"
            >
              All Conferences
            </button>
            <span className="text-slate-600 hidden sm:inline">•</span>
            <a
              href="/terms-and-conditions"
              onClick={(e) => {
                if (!e.ctrlKey && !e.metaKey && e.button === 0 && onNavigate) {
                  e.preventDefault();
                  onNavigate('/terms-and-conditions');
                }
              }}
              className="text-slate-400 hover:text-teal-300 transition-colors cursor-pointer"
            >
              Terms & Conditions
            </a>
          </div>
        </div>
      </footer>


      {/* MODALS */}
      <AbstractSubmissionModal
        isOpen={isAbstractModalOpen}
        onClose={handleCloseAction}
        conference={conference}
      />

      <RegistrationModal
        isOpen={isRegisterModalOpen}
        onClose={handleCloseAction}
        conference={conference}
        initialCategoryId={selectedRegisterCategoryId}
        onNavigate={onNavigate}
      />

      <ProposalSubmissionModal
        isOpen={isProposalModalOpen}
        onClose={() => setIsProposalModalOpen(false)}
        defaultConferenceId={conference.id}
      />

      <BrochureEnquiryModal
        isOpen={isBrochureEnquiryModalOpen}
        onClose={handleCloseAction}
        conference={conference}
      />

      <CommitteeModal
        member={selectedCommitteeMember}
        onClose={() => setSelectedCommitteeMember(null)}
      />

      {/* Speaker Detail Modal */}
      {selectedSpeaker && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/60 backdrop-blur-xs">
          <div className="bg-white rounded-3xl max-w-md w-full p-6 shadow-2xl relative border border-slate-100">
            <button
              onClick={() => setSelectedSpeaker(null)}
              className="absolute top-4 right-4 p-2 text-slate-400 hover:text-slate-600 rounded-full hover:bg-slate-100 transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
            <div className="text-center space-y-4">
              <img
                src={selectedSpeaker.photo_url || 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=400&q=80'}
                alt={selectedSpeaker.name}
                className="w-28 h-28 rounded-full mx-auto object-cover border-4 border-teal-500/20 shadow-md"
              />
              <div>
                <h3 className="text-xl font-bold text-slate-900 font-display">{selectedSpeaker.name}</h3>
                <p className="text-xs text-slate-600 font-medium">{selectedSpeaker.designation}</p>
                <p className="text-xs text-slate-500">{selectedSpeaker.institution}</p>
              </div>
              {selectedSpeaker.talk_title && (
                <div className="bg-teal-50/70 border border-teal-100/80 rounded-xl p-3 text-left">
                  <span className="text-[10px] font-bold uppercase text-[#0E7490] block mb-1">Keynote Talk Title:</span>
                  <p className="text-xs text-slate-800 font-medium">"{selectedSpeaker.talk_title}"</p>
                </div>
              )}
              {selectedSpeaker.bio && (
                <div className="text-left text-xs text-slate-600 leading-relaxed max-h-48 overflow-y-auto border-t border-slate-100 pt-3">
                  <p>{selectedSpeaker.bio}</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      <SessionDetailModal
        session={selectedSessionModal}
        onClose={() => setSelectedSessionModal(null)}
        onSubmitAbstractForSession={() => handleOpenAction('submit-abstract')}
      />
    </div>
  );
};
