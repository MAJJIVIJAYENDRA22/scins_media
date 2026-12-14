import React, { useState, useEffect, useMemo, useRef } from 'react';
import {
  CreditCard,
  ShieldCheck,
  CheckCircle2,
  ArrowRight,
  ArrowLeft,
  Sparkles,
  Building,
  Calendar,
  MapPin,
  Globe,
  User,
  Mail,
  Lock,
  Download,
  Printer,
  AlertCircle,
  Hotel,
  X
} from 'lucide-react';
import confetti from 'canvas-confetti';
import { Conference, RegistrationCategory } from '../types';
import { INITIAL_CONFERENCES, REGISTRATION_CATEGORIES } from '../data/initialData';
import { api } from '../services/api';
import { StripePaymentSection } from '../components/StripePaymentSection';
import { isConferenceCompleted, sortConferencesDynamically, formatDisplayDate, formatDateRange } from '../utils/dateUtils';
import { getTierSchedules, getCategoryTierPrice, CURRENCY_SYMBOLS, getCurrencySymbol, getAvailableCurrenciesForConference } from '../utils/pricingTiers';

interface RegistrationPageProps {
  initialConferenceSlug?: string;
  initialCategoryId?: number;
  lockConference?: boolean;
  conference?: Conference;
  onNavigate?: (path: string) => void;
  onSelectConference?: (slug: string) => void;
  isModal?: boolean;
  onClose?: () => void;
}

// Helpers for conference date and location formatting
export const getConferenceDates = (c?: Conference): string => {
  if (!c) return '';
  if (c.start_date && c.end_date) {
    return formatDateRange(c.start_date, c.end_date);
  }
  if ((c as any).dates_label) return (c as any).dates_label;
  if ((c as any).dates) return (c as any).dates;
  return formatDisplayDate(c.start_date || c.end_date) || '';
};

export const getConferenceLocation = (c?: Conference): string => {
  if (!c) return '';
  if ((c as any).location) return (c as any).location;
  const parts = [c.city, c.country].filter(Boolean);
  if (parts.length > 0) return parts.join(', ');
  return c.venue || '';
};

// Check if registration is open and accepted for a conference
export const checkRegistrationAvailability = (conf?: Conference): { available: boolean; reason?: string } => {
  if (!conf || !conf.id) {
    return { available: false, reason: 'Please select an active scientific congress.' };
  }
  if (conf.status === 'archived') {
    return { available: false, reason: 'This conference has been archived and is no longer accepting delegate registrations.' };
  }
  if (conf.status === 'draft') {
    return { available: false, reason: 'This conference is in preparation and registrations are not yet open.' };
  }
  if (conf.settings && conf.settings.registration_enabled === false) {
    return { available: false, reason: 'Online registration is currently closed for this congress by the organizers.' };
  }
  if (isConferenceCompleted(conf)) {
    return { available: false, reason: 'This conference has already concluded. Registrations are closed.' };
  }
  return { available: true };
};

export const isEligibleRegistrationConference = (conf?: Conference): conf is Conference => {
  return Boolean(conf && conf.id && checkRegistrationAvailability(conf).available);
};

export const RegistrationPage: React.FC<RegistrationPageProps> = ({
  initialConferenceSlug,
  initialCategoryId,
  lockConference = false,
  conference,
  onNavigate = (_path: string) => { },
  onSelectConference,
  isModal = false,
  onClose
}) => {
  const [conferences, setConferences] = useState<Conference[]>(() => {
    if (conference && isEligibleRegistrationConference(conference)) {
      return [conference];
    }
    return [];
  });
  const [isLoadingConferences, setIsLoadingConferences] = useState<boolean>(true);
  const fetchSeqRef = useRef<number>(0);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [selectionError, setSelectionError] = useState<string | null>(null);
  const [dynamicCategories, setDynamicCategories] = useState<RegistrationCategory[] | null>(null);
  const [isLoadingCategories, setIsLoadingCategories] = useState<boolean>(false);
  const [categoriesError, setCategoriesError] = useState<string | null>(null);
  const [paymentError, setPaymentError] = useState<string | null>(null);

  // Extract slug/ID from URL pathname if not explicitly passed as prop
  const routeSlug = useMemo(() => {
    if (conference?.slug) return conference.slug;
    if (initialConferenceSlug) return initialConferenceSlug;
    if (typeof window !== 'undefined') {
      const path = window.location.pathname || '';
      if (path.startsWith('/conferences/')) {
        const parts = path.replace('/conferences/', '').split('/');
        return parts[0]?.split('?')[0]?.split('#')[0] || undefined;
      }
      if (path.startsWith('/register/')) {
        const parts = path.replace('/register/', '').split('/');
        return parts[0]?.split('?')[0]?.split('#')[0] || undefined;
      }
    }
    return undefined;
  }, [initialConferenceSlug, conference?.slug]);

  const isLocked = Boolean(lockConference || conference || initialConferenceSlug || routeSlug);

  const [selectedConferenceId, setSelectedConferenceId] = useState<number>(() => {
    if (conference && isEligibleRegistrationConference(conference)) {
      return conference.id;
    }
    return 0;
  });
  const [step, setStep] = useState(1);
  const [submitting, setSubmitting] = useState(false);
  const [registrationId, setRegistrationId] = useState<string | null>(null);
  const [isVerifyingSession, setIsVerifyingSession] = useState<boolean>(false);

  // Check for return from Stripe Checkout redirect
  useEffect(() => {
    if (typeof window === 'undefined') return;
    const urlParams = new URLSearchParams(window.location.search);
    const sessionId = urlParams.get('session_id');
    const regId = urlParams.get('registration_id');
    const paymentStatusParam = urlParams.get('payment_status') || urlParams.get('status');

    if (sessionId && paymentStatusParam === 'success') {
      setIsVerifyingSession(true);
      setStep(4);
      api.verifyStripePaymentSession({ session_id: sessionId, registration_id: regId || undefined })
        .then((res: any) => {
          const verifiedData = res?.data || res;
          if (verifiedData) {
            setPaymentResult({
              transaction_id: verifiedData.transaction_id || sessionId,
              receipt_id: verifiedData.receipt_id || `REC-STRIPE-${sessionId.slice(-6).toUpperCase()}`,
              status: 'completed',
              created_at: verifiedData.created_at || new Date().toISOString()
            });
            if (verifiedData.registration) {
              const reg = verifiedData.registration;
              setRegistrationId(reg.registration_id);
              setFormData(prev => ({
                ...prev,
                first_name: reg.first_name || prev.first_name,
                last_name: reg.last_name || prev.last_name,
                email: reg.email || prev.email,
                phone: reg.phone || prev.phone,
                country: reg.country || prev.country,
                institution: reg.institution || prev.institution,
                billing_address: reg.billing_address || prev.billing_address
              }));
              if (reg.conference_id) {
                setSelectedConferenceId(reg.conference_id);
              }
            } else if (regId) {
              setRegistrationId(regId);
            }
            try {
              confetti({ particleCount: 100, spread: 80, origin: { y: 0.6 } });
            } catch (_) {}
          }
        })
        .catch((err: any) => {
          console.error('Payment session verification error:', err);
          setPaymentError(err?.message || 'Payment verification could not be completed with the payment gateway. Please check your card statement or contact support.');
          setStep(2);
        })
        .finally(() => {
          setIsVerifyingSession(false);
          // Clean URL parameters safely to avoid duplicate verification on reload
          window.history.replaceState({}, '', window.location.pathname);
        });
    } else if (paymentStatusParam === 'cancelled') {
      setPaymentError('Payment checkout was cancelled. Your details are saved—you can review and click "Register & Pay" below to retry.');
      setStep(2);
      if (regId) {
        setRegistrationId(regId);
      }
      window.history.replaceState({}, '', window.location.pathname);
    }
  }, []);

  // Currency Selection (display + charge currency for the registration table)
  const [currency, setCurrency] = useState<string>('USD');
  const sym = getCurrencySymbol(currency);

  // Payment States
  const [paymentGateway, setPaymentGateway] = useState<'stripe' | 'paypal' | 'wire'>('stripe');
  const [cardHolder, setCardHolder] = useState('');
  const [cardNumber, setCardNumber] = useState('');
  const [cardExpiry, setCardExpiry] = useState('');
  const [cardCvc, setCardCvc] = useState('');
  const [cardPostal, setCardPostal] = useState('75008');
  const [paymentResult, setPaymentResult] = useState<{
    transaction_id: string;
    receipt_id: string;
    status: string;
    created_at: string;
  } | null>(null);

  // Form Fields
  const [formData, setFormData] = useState({
    first_name: '',
    last_name: '',
    email: '',
    phone: '',
    country: 'United States',
    institution: '',
    billing_address: '',
    department: '',
    designation: 'Professor',
    attendance_mode: 'In-Person' as 'In-Person' | 'Virtual',
    accommodation_required: false,
    meal_preference: 'Standard'
  });

  // Load live eligible upcoming conferences dynamically from database/API
  const loadConferencesData = async () => {
    const seq = ++fetchSeqRef.current;
    setIsLoadingConferences(true);
    setLoadError(null);

    try {
      const res = await api.getConferences();
      if (seq !== fetchSeqRef.current) return;

      const rawList = Array.isArray(res) ? res : [];
      let eligible = sortConferencesDynamically(rawList.filter(isEligibleRegistrationConference));

      if (conference && isEligibleRegistrationConference(conference) && !eligible.some(c => c.id === conference.id)) {
        eligible = sortConferencesDynamically([conference, ...eligible]);
      }

      const targetSlug = routeSlug;
      if (targetSlug) {
        const found = eligible.find(c => c.slug === targetSlug || String(c.id) === targetSlug);
        if (found) {
          setConferences(eligible);
          setSelectedConferenceId(found.id);
          return;
        }

        const rawMatch = rawList.find(c => c.slug === targetSlug || String(c.id) === targetSlug);
        if (!rawMatch) {
          try {
            const conf = await api.getConferenceBySlug(targetSlug);
            if (seq !== fetchSeqRef.current) return;
            if (conf && isEligibleRegistrationConference(conf)) {
              const nextEligible = sortConferencesDynamically([
                conf,
                ...eligible.filter(c => c.id !== conf.id)
              ]);
              setConferences(nextEligible);
              setSelectedConferenceId(conf.id);
              return;
            }
          } catch {
            // Fall through when locked slug lookup fails or is unavailable
          }
        }

        if (isLocked) {
          setConferences(eligible);
          setSelectedConferenceId(0);
          return;
        }
      }

      if (rawList.length === 0) {
        eligible = sortConferencesDynamically(INITIAL_CONFERENCES.filter(isEligibleRegistrationConference));
        if (conference && isEligibleRegistrationConference(conference) && !eligible.some(c => c.id === conference.id)) {
          eligible = sortConferencesDynamically([conference, ...eligible]);
        }
      }

      setConferences(eligible);
      setSelectedConferenceId(prev => {
        if (prev && eligible.some(c => c.id === prev)) return prev;
        return eligible[0]?.id || 0;
      });
    } catch (err) {
      if (seq !== fetchSeqRef.current) return;
      console.warn('API error loading conferences:', err);
      setLoadError('Unable to load live conferences from the database. Displaying cached records.');
      let fallbackEligible = sortConferencesDynamically(INITIAL_CONFERENCES.filter(isEligibleRegistrationConference));
      if (conference && isEligibleRegistrationConference(conference) && !fallbackEligible.some(c => c.id === conference.id)) {
        fallbackEligible = sortConferencesDynamically([conference, ...fallbackEligible]);
      }
      setConferences(fallbackEligible);
      setSelectedConferenceId(prev => {
        if (prev && fallbackEligible.some(c => c.id === prev)) return prev;
        return fallbackEligible[0]?.id || 0;
      });
    } finally {
      if (seq === fetchSeqRef.current) {
        setIsLoadingConferences(false);
      }
    }
  };

  useEffect(() => {
    loadConferencesData();
  }, [routeSlug]);

  // Synchronize when conference prop updates
  useEffect(() => {
    if (conference && isEligibleRegistrationConference(conference)) {
      setConferences(prev => {
        const filteredPrev = prev.filter(isEligibleRegistrationConference);
        const idx = filteredPrev.findIndex(c => c.id === conference.id || c.slug === conference.slug);
        if (idx >= 0) {
          const next = [...filteredPrev];
          next[idx] = conference;
          return next;
        }
        return sortConferencesDynamically([conference, ...filteredPrev]);
      });
      setSelectedConferenceId(conference.id);
    }
  }, [conference]);

  // Synchronize when initialCategoryId changes
  useEffect(() => {
    if (initialCategoryId) {
      setCategoryQuantities({ [initialCategoryId]: 1 });
    }
  }, [initialCategoryId]);

  const eligibleConferences = useMemo(() => {
    return sortConferencesDynamically(conferences.filter(isEligibleRegistrationConference));
  }, [conferences]);

  const activeConference = useMemo(() => {
    if (eligibleConferences.length === 0) return undefined;
    if (isLocked && routeSlug) {
      return eligibleConferences.find(c => c.slug === routeSlug || String(c.id) === routeSlug);
    }
    return eligibleConferences.find(c => c.id === selectedConferenceId) || eligibleConferences[0];
  }, [eligibleConferences, selectedConferenceId, isLocked, routeSlug]);

  const activeAvailability = useMemo(() => {
    return checkRegistrationAvailability(activeConference);
  }, [activeConference]);

  // Dynamically load delegate passes and prices whenever active conference changes
  useEffect(() => {
    if (!activeConference?.id) return;
    setSelectionError(null);
    setCategoriesError(null);
    setIsLoadingCategories(true);

    const confId = Number(activeConference.id);

    // If conference object already includes populated categories for this conference, use them
    const embeddedCats = activeConference.categories && activeConference.categories.length > 0
      ? activeConference.categories
          .filter(c => !c.conference_id || Number(c.conference_id) === confId)
          .map(c => ({ ...c, conference_id: confId }))
      : [];
    if (embeddedCats.length > 0) {
      setDynamicCategories(embeddedCats);
      setIsLoadingCategories(false);
      return;
    }

    let active = true;
    api.getRegistrationCategories(confId)
      .then(cats => {
        if (!active) return;
        const validCats = Array.isArray(cats)
          ? cats
              .filter(c => !c.conference_id || Number(c.conference_id) === confId)
              .map(c => ({ ...c, conference_id: confId }))
          : [];
        if (validCats.length > 0) {
          setDynamicCategories(validCats);
        } else if (activeConference.categories && activeConference.categories.length > 0) {
          setDynamicCategories(activeConference.categories.map(c => ({ ...c, conference_id: confId })));
        } else {
          const staticCats = REGISTRATION_CATEGORIES.filter(c => Number(c.conference_id) === confId);
          setDynamicCategories(
            staticCats.length > 0
              ? staticCats
              : REGISTRATION_CATEGORIES.slice(0, 4).map(c => ({ ...c, id: Number(`${confId}${c.id}`), conference_id: confId }))
          );
        }
      })
      .catch((err) => {
        if (!active) return;
        console.warn('API error loading registration categories for conf', confId, err);
        // Fallback strictly to static categories belonging to THIS conference
        const staticCats = REGISTRATION_CATEGORIES.filter(c => Number(c.conference_id) === confId);
        setDynamicCategories(
          staticCats.length > 0
            ? staticCats
            : (activeConference.categories || REGISTRATION_CATEGORIES.slice(0, 4).map(c => ({ ...c, id: Number(`${confId}${c.id}`), conference_id: confId })))
        );
      })
      .finally(() => {
        if (active) setIsLoadingCategories(false);
      });

    return () => {
      active = false;
    };
  }, [activeConference?.id]);

  const categoriesList = useMemo(() => {
    const confId = Number(activeConference?.id);
    if (!confId) return [];

    let rawCats: RegistrationCategory[] = [];
    if (dynamicCategories !== null && dynamicCategories.length > 0) {
      rawCats = dynamicCategories
        .filter(c => !c.conference_id || Number(c.conference_id) === confId)
        .map(c => ({ ...c, conference_id: confId }));
      if (rawCats.length === 0) rawCats = dynamicCategories.map(c => ({ ...c, conference_id: confId }));
    } else if (activeConference?.categories && activeConference.categories.length > 0) {
      rawCats = activeConference.categories
        .filter(c => !c.conference_id || Number(c.conference_id) === confId)
        .map(c => ({ ...c, conference_id: confId }));
      if (rawCats.length === 0) rawCats = activeConference.categories.map(c => ({ ...c, conference_id: confId }));
    } else {
      const filteredStatic = REGISTRATION_CATEGORIES.filter(c => Number(c.conference_id) === confId);
      rawCats = filteredStatic.length > 0
        ? filteredStatic
        : REGISTRATION_CATEGORIES.slice(0, 4).map(c => ({ ...c, id: Number(`${confId}${c.id}`), conference_id: confId }));
    }

    return rawCats
      .filter(c => c.is_active !== false)
      .map((c, idx) => {
        const stdPrice = Number(c.tier3_price ?? c.price ?? c.standard_fee ?? c.industry_price ?? 799);
        const earlyPrice = Number(c.tier1_price ?? c.early_bird_price ?? c.early_bird_fee ?? c.academic_price ?? (stdPrice > 100 ? stdPrice - 100 : stdPrice));
        const midPrice = Number(c.tier2_price ?? Math.round((earlyPrice + stdPrice) / 2));
        return {
          ...c,
          id: c.id || (idx + 1),
          conference_id: confId,
          price: stdPrice,
          standard_fee: stdPrice,
          tier3_price: stdPrice,
          early_bird_price: earlyPrice,
          early_bird_fee: earlyPrice,
          tier1_price: earlyPrice,
          tier2_price: midPrice,
          currency_prices: c.currency_prices,
          tier1_label: c.tier1_label || activeConference?.tier1_name || 'Early Bird Price',
          tier2_label: c.tier2_label || activeConference?.tier2_name || 'First Call Price',
          tier3_label: c.tier3_label || activeConference?.tier3_name || 'Final Call Registration',
          tier1_start_date: c.tier1_start_date || activeConference?.tier1_start_date || '',
          tier1_end_date: c.tier1_end_date || activeConference?.tier1_end_date || activeConference?.early_bird_deadline || '',
          tier2_start_date: c.tier2_start_date || activeConference?.tier2_start_date || '',
          tier2_end_date: c.tier2_end_date || activeConference?.tier2_end_date || '',
          tier3_start_date: c.tier3_start_date || activeConference?.tier3_start_date || '',
          tier3_end_date: c.tier3_end_date || activeConference?.tier3_end_date || activeConference?.registration_deadline || '',
          benefits: (c.benefits && c.benefits.length > 0)
            ? c.benefits
            : [
              'Full access to all 20 scientific sessions & poster halls',
              'Official delegate badge & printed abstracts handbook',
              'Complimentary organic luncheon & coffee networking breaks',
              'Certificate of Presentation / Continuing Education credits'
            ]
        };
      });
  }, [activeConference, dynamicCategories]);

  // Dynamically available currencies configured for this conference
  const availableCurrencies = useMemo(() => {
    const list = getAvailableCurrenciesForConference(categoriesList);
    return list.length > 0 ? list : ['USD', 'EUR', 'GBP'];
  }, [categoriesList]);

  useEffect(() => {
    if (availableCurrencies.length > 0 && !availableCurrencies.includes(currency)) {
      setCurrency(availableCurrencies[0]);
    }
  }, [availableCurrencies, currency]);

  // Dynamic Registration Pricing & Early Bird Schedules with Automatic Tier Switching
  const tierSchedules = useMemo(() => {
    return getTierSchedules(activeConference, categoriesList);
  }, [activeConference, categoriesList]);

  // Ticket quantities for each category (default: 0)
  const [categoryQuantities, setCategoryQuantities] = useState<Record<number, number>>(() => {
    if (initialCategoryId) {
      return { [initialCategoryId]: 1 };
    }
    return {};
  });

  const getCategoryLimit = (cat: RegistrationCategory): number => {
    if (cat.max_quantity && cat.max_quantity > 0) return cat.max_quantity;
    if (cat.available_slots && cat.available_slots > 0) return cat.available_slots;
    return 20; // Default sensible maximum purchase limit per category
  };

  const handleIncreaseQuantity = (cat: RegistrationCategory) => {
    if (!activeAvailability.available) {
      alert(activeAvailability.reason || 'Registrations are currently closed for this conference.');
      return;
    }
    const maxLimit = getCategoryLimit(cat);
    const currentQty = categoryQuantities[cat.id] || 0;
    if (currentQty >= maxLimit) {
      alert(`Maximum ticket purchase limit of ${maxLimit} reached for ${cat.name}.`);
      return;
    }
    setCategoryQuantities(prev => ({
      ...prev,
      [cat.id]: (prev[cat.id] || 0) + 1
    }));
    setSelectionError(null);
  };

  const handleDecreaseQuantity = (cat: RegistrationCategory) => {
    setCategoryQuantities(prev => {
      const currentQty = prev[cat.id] || 0;
      if (currentQty <= 1) {
        const next = { ...prev };
        delete next[cat.id];
        return next;
      }
      return {
        ...prev,
        [cat.id]: currentQty - 1
      };
    });
  };

  const handleQuantityInputChange = (cat: RegistrationCategory, valueStr: string) => {
    if (!activeAvailability.available) return;
    const parsed = parseInt(valueStr, 10);
    const maxLimit = getCategoryLimit(cat);
    if (isNaN(parsed) || parsed <= 0) {
      setCategoryQuantities(prev => {
        const next = { ...prev };
        delete next[cat.id];
        return next;
      });
    } else {
      const newQty = Math.min(parsed, maxLimit);
      setCategoryQuantities(prev => ({
        ...prev,
        [cat.id]: newQty
      }));
      setSelectionError(null);
    }
  };

  // Accommodation State (Admin-Configured Rates & Dynamic Hotel Selection)
  const [accommodationRequired, setAccommodationRequired] = useState(false);
  const [accommodationDays, setAccommodationDays] = useState(3);
  const [selectedHotel, setSelectedHotel] = useState<string>(() => activeConference?.hotel_name || 'Official Partner 4-Star Congress Hotel');
  const [checkInDate, setCheckInDate] = useState<string>(() => activeConference?.start_date || '2026-06-15');
  const [checkOutDate, setCheckOutDate] = useState<string>(() => activeConference?.end_date || '2026-06-18');

  // Synchronize configured hotel and dates dynamically whenever activeConference changes
  useEffect(() => {
    if (activeConference) {
      if (activeConference.hotel_name) {
        setSelectedHotel(activeConference.hotel_name);
      }
      if (activeConference.start_date && activeConference.end_date) {
        setCheckInDate(activeConference.start_date);
        setCheckOutDate(activeConference.end_date);
        const start = new Date(activeConference.start_date).getTime();
        const end = new Date(activeConference.end_date).getTime();
        if (!isNaN(start) && !isNaN(end) && end > start) {
          const nights = Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24)));
          setAccommodationDays(nights);
        }
      }
    }
  }, [activeConference?.id, activeConference?.hotel_name, activeConference?.start_date, activeConference?.end_date]);

  // Recalculate nights when checkInDate or checkOutDate changes
  const handleCheckInChange = (newIn: string) => {
    setCheckInDate(newIn);
    if (newIn && checkOutDate) {
      const start = new Date(newIn).getTime();
      const end = new Date(checkOutDate).getTime();
      if (!isNaN(start) && !isNaN(end) && end > start) {
        setAccommodationDays(Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24))));
      } else if (newIn) {
        // Push checkout date by accommodationDays
        const d = new Date(newIn);
        d.setDate(d.getDate() + (accommodationDays || 1));
        setCheckOutDate(d.toISOString().split('T')[0]);
      }
    }
  };

  const handleCheckOutChange = (newOut: string) => {
    setCheckOutDate(newOut);
    if (checkInDate && newOut) {
      const start = new Date(checkInDate).getTime();
      const end = new Date(newOut).getTime();
      if (!isNaN(start) && !isNaN(end) && end > start) {
        setAccommodationDays(Math.max(1, Math.round((end - start) / (1000 * 60 * 60 * 24))));
      }
    }
  };

  const handleSelectNights = (nights: number) => {
    setAccommodationDays(nights);
    if (checkInDate) {
      const d = new Date(checkInDate);
      d.setDate(d.getDate() + nights);
      setCheckOutDate(d.toISOString().split('T')[0]);
    }
  };

  // Synchronize category quantities when categoriesList changes: clear invalid passes
  useEffect(() => {
    if (categoriesList.length > 0) {
      setCategoryQuantities(prev => {
        const next: Record<number, number> = {};
        let hasAny = false;
        categoriesList.forEach(c => {
          if (prev[c.id] && prev[c.id] > 0) {
            next[c.id] = prev[c.id];
            hasAny = true;
          }
        });
        if (hasAny) return next;
        if (initialCategoryId && categoriesList.some(c => c.id === initialCategoryId)) {
          return { [initialCategoryId]: 1 };
        }
        // Default quantity is 0 for all categories
        return {};
      });
    } else {
      setCategoryQuantities({});
    }
  }, [categoriesList, initialCategoryId]);

  // Selected categories list (only those with quantity > 0)
  const selectedCategories = useMemo(() => {
    return categoriesList.filter(c => (categoryQuantities[c.id] || 0) > 0);
  }, [categoriesList, categoryQuantities]);

  const totalTicketsCount = useMemo(() => {
    return Object.values(categoryQuantities).reduce((acc: number, q: number) => acc + (Number(q) || 0), 0);
  }, [categoryQuantities]);

  const primaryCat = selectedCategories[0] || categoriesList[0];

  // Admin-configured accommodation rate per night
  const adminAccommodationRate = Number(activeConference?.accommodation_price_per_day) || 120;
  const accommodationRatePerDay = adminAccommodationRate;
  const accommodationTotal = accommodationRequired ? accommodationDays * accommodationRatePerDay : 0;

  // Breakdown items with admin-configured prices, selected quantities, and category subtotals based on active tier
  const categoryItems = useMemo(() => {
    return selectedCategories.map(cat => {
      const unitFee = getCategoryTierPrice(cat, tierSchedules.activeTier, currency);
      const qty = categoryQuantities[cat.id] || 0;
      const subtotal = unitFee * qty;
      return {
        id: cat.id,
        name: cat.name,
        basePrice: unitFee,
        price: unitFee, // unit price
        quantity: qty,
        subtotal: subtotal,
        tier: tierSchedules.activeTier,
        tierName: tierSchedules.activeTierName
      };
    });
  }, [selectedCategories, categoryQuantities, currency, tierSchedules]);

  const passesSubtotal = categoryItems.reduce((acc, item) => acc + item.subtotal, 0);
  const totalAmount = passesSubtotal + accommodationTotal;

  const toggleCategorySelection = (cat: RegistrationCategory) => {
    const currentQty = categoryQuantities[cat.id] || 0;
    if (currentQty > 0) {
      setCategoryQuantities(prev => {
        const next = { ...prev };
        delete next[cat.id];
        return next;
      });
    } else {
      if (!activeAvailability.available) {
        alert(activeAvailability.reason || 'Registrations are currently closed for this conference.');
        return;
      }
      setCategoryQuantities(prev => ({
        ...prev,
        [cat.id]: 1
      }));
      setSelectionError(null);
    }
  };

  const handleNext = () => {
    if (step === 1) {
      if (!selectedConferenceId || !activeConference) {
        setSelectionError('Please select a scientific congress from the dropdown before continuing.');
        return;
      }
      if (!activeAvailability.available) {
        setSelectionError(activeAvailability.reason || 'This conference is not currently accepting registrations.');
        return;
      }
      if (totalTicketsCount === 0 || categoryItems.length === 0) {
        setSelectionError('Please select at least one ticket before continuing (minimum quantity 1).');
        return;
      }
      setSelectionError(null);
      setStep(2);
    }
  };

  const handleProceedToPayment = async () => {
    if (!selectedConferenceId || !activeConference) {
      setSelectionError('Please select a scientific congress from the dropdown before continuing.');
      setStep(1);
      return;
    }
    if (!activeAvailability.available) {
      alert(activeAvailability.reason || 'This conference is not currently accepting registrations.');
      return;
    }
    if (totalTicketsCount === 0 || categoryItems.length === 0) {
      setSelectionError('Please select at least one ticket before continuing (minimum quantity 1).');
      setStep(1);
      return;
    }
    if (
      !formData.first_name.trim() ||
      !formData.last_name.trim() ||
      !formData.email.trim() ||
      !formData.phone.trim() ||
      !(formData.billing_address || formData.institution).trim() ||
      !formData.country.trim()
    ) {
      alert('Please complete all required fields (First Name, Last Name, Email, Phone, Country, Billing Address) before proceeding.');
      return;
    }

    setSubmitting(true);
    setPaymentError(null);

    try {
      const combinedCategoryName = categoryItems
        .map(c => `${c.quantity > 1 ? `${c.quantity}x ` : ''}${c.name}`)
        .join(' + ') || 'Delegate Pass';

      // 1. Create and save registration order securely on backend with status pending
      const regRes = await api.createRegistration({
        conference_id: activeConference.id,
        conference_title: activeConference.title,
        category_id: primaryCat?.id || 1,
        category_name: combinedCategoryName,
        tier_applied: tierSchedules.activeTier,
        tier_name: tierSchedules.activeTierName,
        selected_categories: categoryItems.map(c => ({
          id: c.id,
          name: c.name,
          price: c.price,
          quantity: c.quantity,
          subtotal: c.subtotal,
          tier: c.tier,
          tier_name: c.tierName,
          currency: currency
        })),
        first_name: formData.first_name.trim(),
        last_name: formData.last_name.trim(),
        email: formData.email.trim(),
        phone: formData.phone.trim(),
        country: formData.country.trim(),
        billing_address: (formData.billing_address || formData.institution).trim(),
        institution: (formData.billing_address || formData.institution).trim(),
        department: formData.department.trim(),
        designation: formData.designation,
        attendance_mode: formData.attendance_mode,
        accommodation_required: accommodationRequired,
        accommodation_days: accommodationRequired ? accommodationDays : 0,
        accommodation_rate: accommodationRatePerDay,
        accommodation_amount: accommodationTotal,
        hotel_name: accommodationRequired ? selectedHotel : undefined,
        check_in_date: accommodationRequired ? checkInDate : undefined,
        check_out_date: accommodationRequired ? checkOutDate : undefined,
        meal_preference: formData.meal_preference,
        amount: totalAmount,
        currency: currency,
        payment_status: 'pending',
        registration_status: 'pending'
      });

      const newRegId = regRes.registration_id;
      setRegistrationId(newRegId);

      // 2. Generate payment session using configured Stripe payment gateway
      const checkoutRes: any = await api.createStripeCheckoutSession({
        registration_id: newRegId,
        conference_id: activeConference.id,
        conference_title: activeConference.title,
        category_name: combinedCategoryName,
        delegate_name: `${formData.first_name} ${formData.last_name}`.trim(),
        delegate_email: formData.email.trim(),
        amount: totalAmount,
        currency: currency,
        return_url: window.location.origin + window.location.pathname
      });

      const checkoutData = checkoutRes?.data || checkoutRes;
      if (checkoutData?.url) {
        // Automatically redirect immediately to the payment gateway
        window.location.href = checkoutData.url;
      } else {
        throw new Error('No checkout URL received from payment gateway.');
      }
    } catch (err: any) {
      console.error('Registration/payment processing failed:', err);
      setPaymentError(err?.message || 'Payment gateway connection failed. Please verify configuration.');
      setSubmitting(false);
    }
  };

  return (
    <div className={isModal ? "text-slate-900 font-sans" : "min-h-screen bg-slate-50 text-slate-900 pt-8 sm:pt-12 pb-10 px-4 sm:px-6 lg:px-8 font-sans"}>
      <div className={isModal ? "space-y-6" : "max-w-4xl mx-auto space-y-6"}>
        {/* Top Header Card (Shown only on standalone registration page, omitted inside individual conference page modal) */}
        {!isModal && (
          <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-xs flex flex-col sm:flex-row sm:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl font-bold font-display text-slate-900">
                Conference Registration & Payment
              </h1>
              <p className="text-xs text-slate-500 mt-1 max-w-xl">
                Register for upcoming scientific congresses, select delegate passes, and complete verified checkout.
              </p>
            </div>

            <button
              type="button"
              onClick={() => {
                if (onClose) {
                  onClose();
                } else if (onNavigate) {
                  onNavigate(initialConferenceSlug ? `/conferences/${initialConferenceSlug}` : '/conferences');
                }
              }}
              className="self-start sm:self-auto px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl text-xs font-semibold transition-colors cursor-pointer"
            >
              &larr; {initialConferenceSlug ? 'Back to Conference' : 'All Conferences'}
            </button>
          </div>
        )}

        {/* Stepper Header (Shown only on standalone registration page, omitted inside individual conference page modal) */}
        {!isModal && step < 4 && (
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-2xs">
            <div className="grid grid-cols-2 gap-2 text-center text-xs">
              <div className={`p-2 rounded-xl transition-colors ${step === 1 ? 'bg-teal-50 font-bold text-teal-900 border border-teal-200' : 'text-slate-500'}`}>
                1. Select Pass & Congress
              </div>
              <div className={`p-2 rounded-xl transition-colors ${step >= 2 ? 'bg-teal-50 font-bold text-teal-900 border border-teal-200' : 'text-slate-500'}`}>
                2. Billing Information
              </div>
            </div>
          </div>
        )}

        {/* Main Content Box */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-slate-200 shadow-sm space-y-6">
          {/* STEP 1: Select Conference & Pass Category */}
          {step === 1 && (
            <div className="space-y-6 animate-in fade-in">
              {isLoadingConferences ? (
                <div className="space-y-6 animate-pulse" aria-busy="true" aria-label="Loading upcoming conferences">
                  {!isLocked && (
                    <div className="space-y-2">
                      <div className="flex items-center justify-between">
                        <div className="h-3.5 w-36 bg-slate-200 rounded" />
                        <span className="text-[11px] text-teal-700 font-medium flex items-center space-x-1">
                          <span className="w-2.5 h-2.5 border-2 border-teal-600 border-t-transparent rounded-full animate-spin inline-block mr-1" />
                          Loading congresses...
                        </span>
                      </div>
                      <div className="h-11 w-full bg-slate-100 border border-slate-200 rounded-xl" />
                    </div>
                  )}

                  {/* Conference Banner Skeleton */}
                  <div className="bg-slate-900/90 rounded-2xl p-5 space-y-2.5">
                    <div className="h-3 w-28 bg-teal-400/30 rounded" />
                    <div className="h-4 w-3/4 max-w-md bg-slate-700 rounded" />
                    <div className="flex items-center gap-4 pt-1">
                      <div className="h-3 w-36 bg-slate-700/80 rounded" />
                      <div className="h-3 w-28 bg-slate-700/80 rounded" />
                    </div>
                  </div>

                  {/* Currency Selector Skeleton */}
                  <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
                    <div className="h-6 w-48 bg-slate-200 rounded" />
                    <div className="flex items-center gap-3">
                      <div className="h-10 w-32 bg-slate-200 rounded-full" />
                      <div className="h-10 w-32 bg-slate-200 rounded-full" />
                      <div className="h-10 w-32 bg-slate-200 rounded-full" />
                    </div>
                  </div>

                  {/* Categories Table Skeleton */}
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <div className="h-3.5 w-64 bg-slate-200 rounded" />
                      <div className="h-5 w-28 bg-slate-200 rounded-full" />
                    </div>
                    <div className="rounded-2xl border border-slate-200 overflow-hidden">
                      <div className="h-12 bg-slate-200/80" />
                      <div className="divide-y divide-slate-100 p-4 space-y-3">
                        <div className="h-10 bg-slate-100 rounded-xl" />
                        <div className="h-10 bg-slate-100 rounded-xl" />
                        <div className="h-10 bg-slate-100 rounded-xl" />
                      </div>
                    </div>
                  </div>
                </div>
              ) : !activeConference ? (
                <div className="space-y-4">
                  {loadError && (
                    <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs text-rose-800 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>{loadError}</span>
                      </div>
                      <button
                        type="button"
                        onClick={loadConferencesData}
                        className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        Retry
                      </button>
                    </div>
                  )}
                  <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-2xl space-y-3">
                    <AlertCircle className="w-8 h-8 text-slate-400 mx-auto" />
                    <h3 className="text-sm font-bold text-slate-800">No Upcoming Conferences Open for Registration</h3>
                    <p className="text-xs text-slate-500 max-w-md mx-auto">
                      There are currently no active upcoming scientific congresses accepting delegate registrations. Please check back soon or view our full conference calendar.
                    </p>
                    <div className="pt-1 flex items-center justify-center gap-2">
                      <button
                        type="button"
                        onClick={() => {
                          if (onClose) onClose();
                          else onNavigate('/conferences');
                        }}
                        className="px-4 py-2 bg-teal-800 hover:bg-teal-900 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer"
                      >
                        Browse All Conferences
                      </button>
                    </div>
                  </div>
                </div>
              ) : (
                <>
              {/* Mandatory Select Conference Dropdown (Unchanged for general registration gateway, omitted on individual conference pages) */}
              {!isLocked && (
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <label htmlFor="select-conference" className="block text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                      Select Conference <span className="text-rose-600 font-bold">*</span>
                    </label>
                  </div>

                  {loadError && (
                    <div className="bg-rose-50 border border-rose-200 rounded-xl p-3 text-xs text-rose-800 flex items-center justify-between">
                      <div className="flex items-center space-x-2">
                        <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                        <span>{loadError}</span>
                      </div>
                      <button
                        type="button"
                        onClick={loadConferencesData}
                        className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[11px] font-bold transition-colors cursor-pointer"
                      >
                        Retry
                      </button>
                    </div>
                  )}

                  <div className="relative">
                    <select
                      id="select-conference"
                      value={activeConference.id || ''}
                      onChange={e => {
                        const newId = Number(e.target.value);
                        setSelectedConferenceId(newId);
                        setSelectionError(null);
                        setCategoriesError(null);
                        setDynamicCategories(null);
                        setCategoryQuantities({});
                      }}
                      className={`w-full bg-slate-50 border rounded-xl px-4 py-3 text-xs text-slate-900 font-semibold focus:bg-white focus:outline-none transition-colors cursor-pointer ${selectionError
                          ? 'border-rose-400 ring-1 ring-rose-400'
                          : 'border-slate-200 focus:border-teal-600'
                        }`}
                    >
                      <option value="" disabled>-- Select an Upcoming Scientific Congress --</option>
                      {eligibleConferences.map(c => {
                        const dates = getConferenceDates(c);
                        const loc = getConferenceLocation(c);
                        const details = [dates, loc].filter(Boolean).join(' • ');
                        const label = details ? `${c.title} (${details})` : c.title;
                        return (
                          <option key={c.id} value={c.id}>
                            {label}
                          </option>
                        );
                      })}
                    </select>
                  </div>

                  {selectionError && (
                    <p className="text-xs text-rose-600 font-semibold flex items-center space-x-1.5 mt-1">
                      <AlertCircle className="w-3.5 h-3.5 shrink-0" />
                      <span>{selectionError}</span>
                    </p>
                  )}
                </div>
              )}

              {/* Conference Banner Details */}
              <div className="bg-slate-900 text-white rounded-2xl p-5 shadow-xs flex flex-wrap items-center justify-between gap-4">
                <div className="space-y-1">
                  <div className="flex items-center space-x-2">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-teal-400 font-bold">
                      {activeConference.short_title || activeConference.featured_badge || activeConference.conference_code || 'Scientific Congress'}
                    </span>
                  </div>
                  <h3 className="text-sm font-bold text-white">{activeConference.title}</h3>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-300 pt-1">
                    {getConferenceDates(activeConference) && (
                      <span className="flex items-center space-x-1">
                        <Calendar className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                        <span>{getConferenceDates(activeConference)}</span>
                      </span>
                    )}
                    {getConferenceLocation(activeConference) && (
                      <span className="flex items-center space-x-1">
                        <MapPin className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                        <span>{getConferenceLocation(activeConference)}</span>
                      </span>
                    )}
                  </div>
                </div>
              </div>

              {/* Currency Selector */}
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 pt-1">
                <h3 className="text-lg font-extrabold text-slate-800 tracking-tight whitespace-nowrap">
                  CHOOSE YOUR CURRENCY
                </h3>
                <div className="flex items-center justify-center md:justify-end gap-3 flex-wrap sm:flex-nowrap">
                  {availableCurrencies.map(cur => (
                    <button
                      key={cur}
                      type="button"
                      onClick={() => setCurrency(cur)}
                      className="flex items-center justify-between gap-4 pl-4 pr-2 py-2 rounded-full text-white text-sm font-semibold cursor-pointer transition-transform hover:scale-[1.02] shadow-xs shrink-0"
                      style={{ background: 'linear-gradient(90deg, #0A2540 0%, #0E7490 100%)', minWidth: '130px' }}
                    >
                      <span>{cur === 'EUR' ? 'EURO (€)' : `${cur} (${getCurrencySymbol(cur)})`}</span>
                      <span
                        className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${currency === cur ? 'border-teal-300' : 'border-white/70'
                          }`}
                      >
                        {currency === cur && <span className="w-3 h-3 rounded-full bg-teal-300" />}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              {/* Registration Categories Multi-Selection Table */}
              <div className="space-y-3">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-1">
                  <label className="block text-xs font-bold uppercase tracking-wider text-slate-700 font-mono">
                    Select Registration Categories (Select One or More)
                  </label>
                  <span className="text-[11px] text-teal-800 font-semibold bg-teal-50 px-2.5 py-0.5 rounded-full border border-teal-200 self-start sm:self-auto">
                    {totalTicketsCount} {totalTicketsCount === 1 ? 'Ticket Selected' : 'Tickets Selected'}
                    {selectedCategories.length > 0 ? ` (${selectedCategories.length} ${selectedCategories.length === 1 ? 'Category' : 'Categories'})` : ''}
                  </span>
                </div>

                {isLoadingCategories ? (
                  <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                    <div className="w-6 h-6 border-2 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto" />
                    <p className="text-xs text-slate-500 font-medium">Loading delegate passes and tier pricing for this congress...</p>
                  </div>
                ) : categoriesError ? (
                  <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-center justify-between text-xs text-rose-800">
                    <div className="flex items-center space-x-2">
                      <AlertCircle className="w-4 h-4 text-rose-600 shrink-0" />
                      <span>{categoriesError}</span>
                    </div>
                    <button
                      type="button"
                      onClick={() => {
                        setDynamicCategories(null);
                        setIsLoadingCategories(true);
                        setCategoriesError(null);
                        api.getRegistrationCategories(activeConference.id)
                          .then(cats => {
                            const validCats = Array.isArray(cats)
                              ? cats.filter(c => Number(c.conference_id) === Number(activeConference.id))
                              : [];
                            setDynamicCategories(validCats);
                          })
                          .catch(() => setCategoriesError('Failed to reload categories.'))
                          .finally(() => setIsLoadingCategories(false));
                      }}
                      className="px-2.5 py-1 bg-rose-600 hover:bg-rose-700 text-white rounded-lg text-[11px] font-bold cursor-pointer"
                    >
                      Retry
                    </button>
                  </div>
                ) : categoriesList.length === 0 ? (
                  <div className="p-8 text-center bg-slate-50 border border-slate-200 rounded-2xl space-y-2">
                    <AlertCircle className="w-6 h-6 text-slate-400 mx-auto" />
                    <p className="text-xs font-semibold text-slate-700">No registration categories are currently available for this congress.</p>
                    <p className="text-[11px] text-slate-500">Please select another conference or contact the Secretariat for registration inquiries.</p>
                  </div>
                ) : (
                  <div className="space-y-3">
                    {/* Dynamic Pricing Tier Announcement Banner */}
                    <div className={`p-3.5 rounded-2xl border flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs ${
                      tierSchedules.activeTier === 'tier1'
                        ? 'bg-emerald-50/80 border-emerald-300 text-emerald-950'
                        : tierSchedules.activeTier === 'tier2'
                        ? 'bg-teal-50/80 border-teal-300 text-teal-950'
                        : 'bg-slate-100/90 border-slate-300 text-slate-900'
                    }`}>
                      <div className="flex items-center space-x-2.5">
                        <Sparkles className={`w-4 h-4 shrink-0 ${
                          tierSchedules.activeTier === 'tier1' ? 'text-emerald-600' : tierSchedules.activeTier === 'tier2' ? 'text-teal-600' : 'text-slate-600'
                        }`} />
                        <div>
                          <span className="font-bold">
                            {tierSchedules.activeTier === 'tier1' && 'Early Bird Promotional Pricing is Active!'}
                            {tierSchedules.activeTier === 'tier2' && 'First Call Promotional Pricing is Active!'}
                            {tierSchedules.activeTier === 'tier3' && 'Final Call Standard Registration is Active!'}
                          </span>
                          <span className="text-[11px] block text-slate-600 mt-0.5">
                            {tierSchedules.activeTier === 'tier1' && (tierSchedules.tier1.endDate ? `Register on or before ${formatDisplayDate(tierSchedules.tier1.endDate)} to secure early bird discount rates.` : 'Discounted Early Bird rates automatically applied at checkout.')}
                            {tierSchedules.activeTier === 'tier2' && (tierSchedules.tier2.endDate ? `Early Bird has closed. First Call promotional pricing applies until ${formatDisplayDate(tierSchedules.tier2.endDate)}.` : 'First Call rates automatically applied at checkout.')}
                            {tierSchedules.activeTier === 'tier3' && 'Promotional pricing periods have ended. Standard delegate registration rates now apply.'}
                          </span>
                        </div>
                      </div>
                      <div className="flex items-center space-x-1.5 shrink-0 self-start sm:self-auto">
                        <span className="text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full bg-white border border-slate-200 shadow-2xs font-mono text-slate-800">
                          Active Tier: {tierSchedules.activeTierName}
                        </span>
                      </div>
                    </div>

                    <div className="overflow-x-auto rounded-2xl border border-slate-200 shadow-xs">
                      <table className="w-full min-w-[620px] md:min-w-full text-xs border-collapse">
                        <thead>
                          <tr className="bg-gradient-to-r from-slate-800 to-teal-900 text-white">
                            <th className="text-left font-bold uppercase tracking-wider px-4 py-3">Category / Pass Tier</th>
                            
                            {/* Early Bird Price Header */}
                            <th className={`text-center font-bold uppercase tracking-wider px-2 md:px-3 py-3 w-28 md:w-32 hidden md:table-cell transition-all ${
                              tierSchedules.activeTier === 'tier1' ? 'bg-teal-950/60 ring-2 ring-emerald-400/50' : ''
                            }`}>
                              <div className="flex flex-col items-center">
                                <span className="text-xs">Early Bird Price</span>
                                {tierSchedules.tier1.endDate && (
                                  <span className="text-[10px] font-normal opacity-80 lowercase whitespace-nowrap">
                                    until {formatDisplayDate(tierSchedules.tier1.endDate)}
                                  </span>
                                )}
                                <div className="mt-1">
                                  {tierSchedules.tier1.status === 'active' ? (
                                    <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-sans whitespace-nowrap">
                                      Active Rate
                                    </span>
                                  ) : tierSchedules.tier1.status === 'expired' ? (
                                    <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-slate-700 text-slate-300 font-sans whitespace-nowrap">
                                      Expired
                                    </span>
                                  ) : (
                                    <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30 font-sans whitespace-nowrap">
                                      Scheduled
                                    </span>
                                  )}
                                </div>
                              </div>
                            </th>

                            {/* First Call Price Header */}
                            <th className={`text-center font-bold uppercase tracking-wider px-2 md:px-3 py-3 w-28 md:w-32 hidden md:table-cell transition-all ${
                              tierSchedules.activeTier === 'tier2' ? 'bg-teal-950/60 ring-2 ring-emerald-400/50' : ''
                            }`}>
                              <div className="flex flex-col items-center">
                                <span className="text-xs">First Call Price</span>
                                {tierSchedules.tier2.endDate && (
                                  <span className="text-[10px] font-normal opacity-80 lowercase whitespace-nowrap">
                                    until {formatDisplayDate(tierSchedules.tier2.endDate)}
                                  </span>
                                )}
                                <div className="mt-1">
                                  {tierSchedules.tier2.status === 'active' ? (
                                    <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-sans whitespace-nowrap">
                                      Active Rate
                                    </span>
                                  ) : tierSchedules.tier2.status === 'expired' ? (
                                    <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-slate-700 text-slate-300 font-sans whitespace-nowrap">
                                      Expired
                                    </span>
                                  ) : (
                                    <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-amber-400/20 text-amber-200 border border-amber-300/30 font-sans whitespace-nowrap">
                                      Scheduled
                                    </span>
                                  )}
                                </div>
                              </div>
                            </th>

                            {/* Final Call Registration Header */}
                            <th className={`text-center font-bold uppercase tracking-wider px-2 md:px-3 py-3 w-32 md:w-36 transition-all ${
                              tierSchedules.activeTier === 'tier3' ? 'bg-teal-950/70 ring-2 ring-emerald-400/50' : 'bg-teal-950/30'
                            }`}>
                              <div className="flex flex-col items-center">
                                <span className="text-xs">Final Call Registration</span>
                                <span className="text-[10px] font-normal opacity-80">Standard</span>
                                <div className="mt-1">
                                  {tierSchedules.activeTier === 'tier3' ? (
                                    <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-emerald-400 text-slate-950 font-sans whitespace-nowrap">
                                      Active Rate
                                    </span>
                                  ) : tierSchedules.tier3.status === 'expired' ? (
                                    <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-slate-700 text-slate-300 font-sans whitespace-nowrap">
                                      Expired
                                    </span>
                                  ) : (
                                    <span className="text-[9px] uppercase font-bold tracking-wider px-1.5 py-0.5 rounded-full bg-slate-700/60 text-slate-300 font-sans whitespace-nowrap">
                                      Scheduled
                                    </span>
                                  )}
                                </div>
                              </div>
                            </th>

                            <th className="text-center font-bold uppercase tracking-wider px-2 py-3 w-28 md:w-30">
                              Quantity
                            </th>
                            <th className="text-right font-bold uppercase tracking-wider px-3 md:px-4 py-3 w-24 md:w-28">
                              Subtotal
                            </th>
                          </tr>
                        </thead>
                        <tbody>
                          {categoriesList.map((cat, idx) => {
                            const qty = categoryQuantities[cat.id] || 0;
                            const isSelected = qty > 0;
                            const t1 = getCategoryTierPrice(cat, 'tier1', currency);
                            const t2 = getCategoryTierPrice(cat, 'tier2', currency);
                            const t3 = getCategoryTierPrice(cat, 'tier3', currency);
                            const activeRate = getCategoryTierPrice(cat, tierSchedules.activeTier, currency);
                            const subtotal = activeRate * qty;
                            const maxLimit = getCategoryLimit(cat);

                            return (
                              <tr
                                key={cat.id}
                                onClick={() => {
                                  if (qty === 0) {
                                    toggleCategorySelection(cat);
                                  }
                                }}
                                className={`border-t border-slate-200 transition-colors ${isSelected
                                    ? 'bg-teal-50/90 font-semibold'
                                    : idx % 2 === 0 ? 'bg-white hover:bg-slate-50' : 'bg-slate-50/60 hover:bg-teal-50/40'
                                  }`}
                              >
                                <td className="px-4 py-3 align-middle">
                                  <label
                                    className="flex items-center space-x-3 cursor-pointer select-none"
                                    onClick={e => e.stopPropagation()}
                                  >
                                    <input
                                      type="checkbox"
                                      aria-label={`Select ${cat.name}`}
                                      checked={isSelected}
                                      onChange={() => {
                                        toggleCategorySelection(cat);
                                      }}
                                      className="w-4 h-4 text-teal-700 rounded border-slate-300 focus:ring-teal-600 cursor-pointer shrink-0"
                                    />
                                    <div>
                                      <span className="font-bold text-slate-900 block">{cat.name}</span>
                                      {cat.description && (
                                        <span className="text-[11px] text-slate-500 font-normal line-clamp-1">{cat.description}</span>
                                      )}
                                    </div>
                                  </label>
                                </td>

                                {/* Tier 1 Cell */}
                                <td className={`px-2 md:px-3 py-3 text-center align-middle hidden md:table-cell ${
                                  tierSchedules.activeTier === 'tier1' ? 'bg-emerald-50/50 font-bold' : ''
                                }`}>
                                  {tierSchedules.activeTier === 'tier1' ? (
                                    <span className="font-extrabold text-teal-800 text-sm">{sym}{t1}</span>
                                  ) : tierSchedules.tier1.status === 'expired' ? (
                                    <span className="text-slate-400 line-through decoration-slate-300">{sym}{t1}</span>
                                  ) : (
                                    <span className="text-slate-500">{sym}{t1}</span>
                                  )}
                                </td>

                                {/* Tier 2 Cell */}
                                <td className={`px-2 md:px-3 py-3 text-center align-middle hidden md:table-cell ${
                                  tierSchedules.activeTier === 'tier2' ? 'bg-emerald-50/50 font-bold' : ''
                                }`}>
                                  {tierSchedules.activeTier === 'tier2' ? (
                                    <span className="font-extrabold text-teal-800 text-sm">{sym}{t2}</span>
                                  ) : tierSchedules.tier2.status === 'expired' ? (
                                    <span className="text-slate-400 line-through decoration-slate-300">{sym}{t2}</span>
                                  ) : (
                                    <span className="text-slate-500">{sym}{t2}</span>
                                  )}
                                </td>

                                {/* Tier 3 Cell */}
                                <td className={`px-2 md:px-3 py-3 text-center align-middle ${
                                  tierSchedules.activeTier === 'tier3' ? 'bg-emerald-50/60 font-bold' : 'bg-slate-50/30'
                                }`}>
                                  {tierSchedules.activeTier === 'tier3' ? (
                                    <span className="font-extrabold text-teal-800 text-sm">{sym}{t3}</span>
                                  ) : (
                                    <span className="text-slate-500">{sym}{t3}</span>
                                  )}
                                </td>

                                <td className="px-2 py-3 text-center align-middle" onClick={e => e.stopPropagation()}>
                                  <div className="inline-flex items-center bg-white border border-slate-300 rounded-xl shadow-2xs overflow-hidden">
                                    <button
                                      type="button"
                                      aria-label={`Decrease ${cat.name} quantity`}
                                      disabled={qty === 0}
                                      onClick={() => handleDecreaseQuantity(cat)}
                                      className="w-8 h-8 flex items-center justify-center text-slate-600 hover:text-slate-900 hover:bg-slate-100 disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors text-base font-bold select-none cursor-pointer"
                                    >
                                      −
                                    </button>
                                    <input
                                      type="number"
                                      min="0"
                                      max={maxLimit}
                                      value={qty}
                                      onChange={e => handleQuantityInputChange(cat, e.target.value)}
                                      className="w-10 h-8 text-center text-xs font-bold font-mono text-slate-900 bg-transparent border-x border-slate-200 focus:outline-none focus:bg-teal-50/50 [appearance:textfield] [&::-webkit-outer-spin-button]:appearance-none [&::-webkit-inner-spin-button]:appearance-none"
                                      aria-label={`${cat.name} quantity`}
                                    />
                                    <button
                                      type="button"
                                      aria-label={`Increase ${cat.name} quantity`}
                                      disabled={qty >= maxLimit}
                                      onClick={() => handleIncreaseQuantity(cat)}
                                      className="w-8 h-8 flex items-center justify-center text-teal-700 hover:text-teal-900 hover:bg-teal-50 disabled:opacity-30 disabled:hover:bg-transparent disabled:cursor-not-allowed transition-colors text-base font-bold select-none cursor-pointer"
                                    >
                                      +
                                    </button>
                                  </div>
                                </td>
                                <td className="px-3 md:px-4 py-3 text-right align-middle">
                                  <span className={`font-mono text-xs font-bold ${isSelected ? 'text-teal-900 font-extrabold text-sm' : 'text-slate-400'}`}>
                                    {sym}{subtotal}
                                  </span>
                                </td>
                              </tr>
                            );
                          })}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}

                {/* Benefits of selected categories */}
                {selectedCategories.length > 0 && (
                  <div className="space-y-1.5 pt-1">
                    <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 font-mono">
                      Included Privileges ({selectedCategories.map(c => c.name).join(', ')}):
                    </span>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 text-[11px] text-slate-600 bg-slate-50 border border-slate-200 rounded-2xl p-4">
                      {Array.from(new Set(selectedCategories.flatMap(c => c.benefits || []))).slice(0, 6).map((b, i) => (
                        <li key={i} className="flex items-start space-x-1.5">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-600 flex-shrink-0 mt-0.5" />
                          <span>{b}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                )}
              </div>

              {/* Accommodation Option (Admin-Configured Rates & Official Hotel Selection) */}
              <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-xs space-y-4">
                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start space-x-3">
                    <input
                      type="checkbox"
                      id="accommodation-checkbox"
                      checked={accommodationRequired}
                      onChange={e => setAccommodationRequired(e.target.checked)}
                      className="w-5 h-5 mt-0.5 text-teal-700 rounded border-slate-300 focus:ring-teal-600 cursor-pointer"
                    />
                    <div>
                      <label htmlFor="accommodation-checkbox" className="text-sm font-bold text-slate-900 cursor-pointer flex items-center space-x-2">
                        <span>Accommodation</span>
                        <span className="text-[11px] font-mono font-bold bg-teal-50 text-teal-800 border border-teal-200 px-2 py-0.5 rounded-full">
                          {sym}{accommodationRatePerDay} {currency} / night
                        </span>
                      </label>
                      <p className="text-xs text-slate-500 mt-0.5">
                        Accommodation charges are automatically calculated based on the selected accommodation type, nightly rate, and number of nights.
                      </p>
                    </div>
                  </div>
                </div>

                {accommodationRequired && (
                  <div className="pt-4 border-t border-slate-100 space-y-4 animate-in fade-in">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                      {/* Check-in Date */}
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                          Check-In Date:
                        </label>
                        <input
                          type="date"
                          value={checkInDate}
                          onChange={e => handleCheckInChange(e.target.value)}
                          className="w-full text-xs font-semibold bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white cursor-pointer"
                        />
                      </div>

                      {/* Check-out Date */}
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                          Check-Out Date:
                        </label>
                        <input
                          type="date"
                          min={checkInDate}
                          value={checkOutDate}
                          onChange={e => handleCheckOutChange(e.target.value)}
                          className="w-full text-xs font-semibold bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white cursor-pointer"
                        />
                      </div>

                      {/* Number of Nights */}
                      <div>
                        <label className="text-xs font-bold text-slate-700 block mb-1">
                          Calculated Nights:
                        </label>
                        <div className="flex items-center space-x-1">
                          <input
                            type="number"
                            min="1"
                            max="30"
                            value={accommodationDays}
                            onChange={e => handleSelectNights(Math.max(1, Number(e.target.value) || 1))}
                            className="w-full text-xs font-bold font-mono text-center bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-slate-900 focus:outline-none focus:ring-2 focus:ring-teal-600 focus:bg-white"
                          />
                          <span className="text-xs font-semibold text-slate-500 whitespace-nowrap px-1">nights</span>
                        </div>
                      </div>
                    </div>

                    {/* Quick Duration Buttons and Summary */}
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-2">
                      <div className="flex items-center space-x-1.5 flex-wrap gap-y-1">
                        <span className="text-[11px] font-semibold text-slate-500 mr-1">Quick Select:</span>
                        {[1, 2, 3, 4, 5, 6].map(days => (
                          <button
                            key={days}
                            type="button"
                            onClick={() => handleSelectNights(days)}
                            className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${accommodationDays === days
                                ? 'bg-teal-800 text-white shadow-xs'
                                : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                              }`}
                          >
                            {days}n
                          </button>
                        ))}
                      </div>

                      <div className="text-left sm:text-right bg-slate-50 p-2.5 rounded-xl border border-slate-200 shrink-0">
                        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500 block">Total Accommodation Cost</span>
                        <span className="text-sm font-mono font-bold text-slate-800">
                          {accommodationDays} Nights × {sym}{accommodationRatePerDay} = <span className="text-teal-800 text-base">{sym}{accommodationTotal} {currency}</span>
                        </span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* Clear Price Breakdown Card */}
              <div className="bg-slate-900 text-white rounded-3xl p-6 shadow-xl border border-slate-800 space-y-4">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div className="flex items-center space-x-2">
                    <Sparkles className="w-4 h-4 text-teal-400" />
                    <h4 className="text-sm font-bold font-display uppercase tracking-wider text-teal-300">
                      Selected Registration Summary & Price Breakdown
                    </h4>
                  </div>
                  <span className="text-xs font-mono bg-teal-950 text-teal-400 border border-teal-800 px-2.5 py-0.5 rounded-full">
                    {totalTicketsCount} {totalTicketsCount === 1 ? 'Ticket' : 'Tickets'}{accommodationRequired ? ' + Hotel' : ''}
                  </span>
                </div>

                <div className="space-y-2.5 text-xs">
                  {/* Selected Categories */}
                  <div className="space-y-1.5">
                    <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                      Registration Passes ({totalTicketsCount} {totalTicketsCount === 1 ? 'Ticket' : 'Tickets'})
                    </span>
                    {categoryItems.map(item => (
                      <div key={item.id} className="flex items-center justify-between py-1.5 border-b border-slate-800/60">
                        <div className="flex items-center space-x-2">
                          <CheckCircle2 className="w-3.5 h-3.5 text-teal-400 shrink-0" />
                          <span className="font-semibold text-slate-200">{item.name}</span>
                          <span className="text-[11px] font-mono font-bold bg-teal-950 text-teal-300 border border-teal-800/80 px-2 py-0.5 rounded-md">
                            {item.quantity} × {sym}{item.price}
                          </span>
                        </div>
                        <span className="font-mono font-bold text-white text-sm">{sym}{item.subtotal} {currency}</span>
                      </div>
                    ))}
                  </div>

                  {/* Accommodation */}
                  {accommodationRequired && (
                    <div className="pt-2 border-t border-slate-800/80 space-y-1">
                      <span className="text-[10px] font-mono uppercase tracking-wider text-slate-400 font-bold block">
                        Hotel Accommodation
                      </span>
                      <div className="flex items-start justify-between py-1">
                        <div className="flex items-start space-x-2">
                          <Hotel className="w-4 h-4 text-teal-400 shrink-0 mt-0.5" />
                          <div>
                            <div className="font-semibold text-slate-100">{accommodationDays} {accommodationDays === 1 ? 'Night' : 'Nights'} Accommodation</div>
                            <div className="text-[11px] text-slate-400">
                              {formatDateRange(checkInDate, checkOutDate, ' to ')} • @ {sym}{accommodationRatePerDay}/night
                            </div>
                          </div>
                        </div>
                        <span className="font-mono font-bold text-white text-sm shrink-0">+{sym}{accommodationTotal} {currency}</span>
                      </div>
                    </div>
                  )}

                  {/* Grand Total Row */}
                  <div className="pt-3 border-t border-slate-700 flex items-center justify-between text-base">
                    <div>
                      <span className="font-bold text-white block">Grand Total Due</span>
                      <span className="text-[11px] text-slate-400">Combined total using admin-configured rates</span>
                    </div>
                    <div className="text-right">
                      <span className="text-2xl font-black font-mono text-teal-300">
                        {sym}{totalAmount} <span className="text-sm font-semibold">{currency}</span>
                      </span>
                    </div>
                  </div>
                </div>
              </div>
                </>
              )}
            </div>
          )}

          {/* Payment Session Verification Loading */}
          {isVerifyingSession && (
            <div className="text-center py-16 space-y-4 animate-in fade-in">
              <div className="w-12 h-12 border-3 border-teal-600 border-t-transparent rounded-full animate-spin mx-auto" />
              <h3 className="text-lg font-bold text-slate-900 font-display">Verifying Payment with Stripe...</h3>
              <p className="text-xs text-slate-500 max-w-md mx-auto">
                Please wait while we securely verify your checkout payment with Stripe and issue your official delegate registration receipt.
              </p>
            </div>
          )}

          {/* STEP 2: Billing Information */}
          {step === 2 && !isVerifyingSession && (
            <div className="space-y-4 animate-in fade-in">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-bold font-display text-slate-900">
                  Delegate Profile & Billing Information
                </h3>
                <span className="text-[11px] text-slate-500 font-mono">
                  Order Total: <strong className="text-teal-800">{sym}{totalAmount} {currency}</strong>
                </span>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">First Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Dr. Arthur"
                    value={formData.first_name}
                    onChange={e => setFormData({ ...formData, first_name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-teal-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Last Name *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pendelton"
                    value={formData.last_name}
                    onChange={e => setFormData({ ...formData, last_name: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-teal-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Email Address *</label>
                  <input
                    type="email"
                    required
                    placeholder="e.g. a.pendelton@mit.edu"
                    value={formData.email}
                    onChange={e => setFormData({ ...formData, email: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-teal-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Phone Number *</label>
                  <input
                    type="tel"
                    required
                    placeholder="e.g. +1 617 555 0192"
                    value={formData.phone}
                    onChange={e => setFormData({ ...formData, phone: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-teal-600"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Billing Address *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. 77 Massachusetts Ave, Cambridge, MA 02139"
                    value={formData.billing_address || formData.institution}
                    onChange={e => setFormData({ ...formData, billing_address: e.target.value, institution: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-teal-600"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-slate-700 mb-1">Country *</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. United States, Germany, Japan"
                    value={formData.country}
                    onChange={e => setFormData({ ...formData, country: e.target.value })}
                    className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:bg-white focus:outline-none focus:border-teal-600"
                  />
                </div>
              </div>



              {paymentError && (
                <div className="p-4 bg-rose-50 border border-rose-200 rounded-2xl flex items-start space-x-3 text-xs text-rose-800 animate-in fade-in">
                  <AlertCircle className="w-5 h-5 text-rose-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    <div className="font-bold text-rose-900">Payment Notice</div>
                    <div className="leading-relaxed">{paymentError}</div>
                  </div>
                </div>
              )}

              <div className="p-3 bg-teal-50 border border-teal-200 rounded-xl flex items-center space-x-2 text-xs text-teal-900">
                <ShieldCheck className="w-4 h-4 text-teal-600 shrink-0" />
                <span>Encrypted checkout. Clicking "Register & Pay" will immediately redirect you to the configured Stripe gateway to complete payment securely.</span>
              </div>
            </div>
          )}

          {/* STEP 4: Success & Official Receipt */}
          {step === 4 && !isVerifyingSession && (
            <div className="text-center py-6 space-y-4 animate-in zoom-in-95">
              <div className="w-16 h-16 rounded-full bg-teal-100 text-teal-600 flex items-center justify-center mx-auto shadow-inner">
                <CheckCircle2 className="w-10 h-10" />
              </div>

              <div>
                <span className="text-xs font-bold uppercase tracking-wider text-teal-800 bg-teal-50 border border-teal-200 px-3 py-1 rounded-full">
                  Confirmed & Paid
                </span>
                <h2 className="text-2xl font-bold font-display text-slate-900 mt-2">
                  Delegate Registration Confirmed!
                </h2>
                <p className="text-xs text-slate-500 mt-1">
                  Welcome to {activeConference?.title || 'the Scientific Congress'}. Your pass and official tax receipt are ready.
                </p>
              </div>

              {/* Printable Official Receipt */}
              <div className="bg-slate-900 text-white p-6 rounded-3xl max-w-lg mx-auto shadow-xl text-left space-y-3 font-sans border border-slate-800">
                <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                  <div>
                    <span className="text-[10px] font-mono uppercase text-teal-400 font-bold block">SCINS MEDIA INTERNATIONAL</span>
                    <h4 className="text-sm font-bold text-white">{activeConference?.short_title || activeConference?.title || 'Scientific Congress'}</h4>
                  </div>
                  <span className="text-xs font-mono font-bold bg-teal-950 text-teal-400 border border-teal-800 px-2 py-0.5 rounded">
                    PAID
                  </span>
                </div>

                <div className="grid grid-cols-2 gap-3 text-xs">
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Registration ID</span>
                    <span className="font-mono font-bold text-teal-300 text-sm select-all">
                      {registrationId || 'SCINS-REG-2026-88120'}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Transaction ID</span>
                    <span className="font-mono text-slate-300 text-xs select-all">
                      {paymentResult?.transaction_id || `TXN-${Date.now().toString(36).toUpperCase()}`}
                    </span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Delegate Name</span>
                    <span className="text-slate-200 font-semibold">{formData.first_name} {formData.last_name}</span>
                  </div>
                  <div className="col-span-2 bg-slate-900/60 p-3 rounded-xl border border-slate-800">
                    <span className="text-[10px] text-slate-400 uppercase font-mono block mb-1.5">Registered Passes & Options</span>
                    <div className="space-y-1">
                      {categoryItems.map(c => (
                        <div key={c.id} className="flex items-center justify-between text-xs text-slate-200">
                          <span>{c.quantity > 1 ? `${c.quantity}× ` : ''}{c.name} Pass (@ {sym}{c.price})</span>
                          <span className="font-mono text-teal-300 font-semibold">{sym}{c.subtotal} {currency}</span>
                        </div>
                      ))}
                      {accommodationRequired && accommodationDays > 0 && (
                        <div className="flex items-center justify-between text-xs text-slate-200 pt-1 border-t border-slate-800">
                          <span>🏨 Accommodation ({accommodationDays} Nights: {formatDateRange(checkInDate, checkOutDate, ' to ')})</span>
                          <span className="font-mono text-teal-300 font-semibold">+{sym}{accommodationTotal} {currency}</span>
                        </div>
                      )}
                    </div>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Organization</span>
                    <span className="text-slate-300 truncate block">{formData.institution || formData.billing_address}, {formData.country}</span>
                  </div>
                  <div>
                    <span className="text-[10px] text-slate-400 uppercase font-mono block">Combined Total Paid</span>
                    <span className="text-teal-300 font-bold text-base font-mono">{sym}{totalAmount} {currency}</span>
                  </div>
                </div>

                <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono">
                  <span>Gateway: STRIPE</span>
                  <span>Date: {formatDisplayDate(new Date())}</span>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-2 flex flex-wrap justify-center gap-3">
                <button
                  type="button"
                  onClick={() => window.print()}
                  className="px-5 py-2.5 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded-xl text-xs font-semibold flex items-center space-x-2 transition-colors cursor-pointer"
                >
                  <Printer className="w-4 h-4" />
                  <span>Print Receipt</span>
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (onClose) onClose();
                    else onNavigate('/');
                  }}
                  className="px-6 py-2.5 bg-teal-800 hover:bg-teal-900 text-white rounded-xl text-xs font-semibold transition-colors cursor-pointer shadow-xs"
                >
                  {isModal ? 'Close & Return to Conference' : 'Back to Homepage'}
                </button>
              </div>
            </div>
          )}

          {/* Navigation Controls */}
          {step < 3 && !isVerifyingSession && !(step === 1 && (isLoadingConferences || !activeConference)) && (
            <div className="pt-4 border-t border-slate-200 flex items-center justify-between">
              {step > 1 ? (
                <button
                  type="button"
                  onClick={() => setStep(s => s - 1)}
                  disabled={submitting}
                  className="flex items-center space-x-1.5 px-4 py-2 rounded-xl text-xs font-semibold text-slate-600 hover:bg-slate-100 transition-colors cursor-pointer disabled:opacity-50"
                >
                  <ArrowLeft className="w-4 h-4" />
                  <span>Back</span>
                </button>
              ) : (
                <div />
              )}

              {step === 1 ? (
                <button
                  type="button"
                  onClick={handleNext}
                  disabled={step === 1 && (!activeAvailability.available || isLoadingCategories || categoriesList.length === 0 || totalTicketsCount === 0)}
                  className="flex items-center space-x-1.5 px-6 py-2.5 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-semibold shadow-xs transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span>Continue</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              ) : (
                <button
                  type="button"
                  id="register-and-pay-btn"
                  onClick={handleProceedToPayment}
                  disabled={submitting}
                  className="flex items-center space-x-2 px-6 py-2.5 rounded-xl bg-teal-800 hover:bg-teal-900 text-white text-xs font-bold shadow-xs transition-colors cursor-pointer disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <span className="w-3.5 h-3.5 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      <span>Redirecting to Payment Gateway...</span>
                    </>
                  ) : (
                    <>
                      <ShieldCheck className="w-4 h-4" />
                      <span>Register & Pay ({sym}{totalAmount} {currency})</span>
                      <ArrowRight className="w-4 h-4" />
                    </>
                  )}
                </button>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
