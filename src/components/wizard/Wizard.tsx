import React, { useState } from 'react';
import { Home, Building2, Building, Home as BungalowIcon, Store, Warehouse, Factory, Utensils, Flame, Zap, Droplet, Settings, CheckCircle2, Check, ArrowRight, ArrowLeft, Loader2, User, Mail, Phone, MapPin, PoundSterling, Info, Upload, FileText, ExternalLink } from 'lucide-react';
import { sendLeadToSheet } from '../../lib/leadSheet';

interface WizardProps {
  /**
   * Set when the wizard is embedded partway down a page (e.g. the homepage
   * hero), so answering a step doesn't jump the visitor back to the top.
   */
  inline?: boolean;
}

const stepLabels = ['Type', 'Bill', 'Property', 'Heating', 'Ownership', 'Mortgage', 'Your details'];

// The final "your details" step; the bill-upload shortcut jumps straight here.
const DETAILS_STEP = 7;
const TOTAL_STEPS = 7;

// Common UK suppliers. We can't pull readings without a supplier OAuth
// partnership, so each button opens the supplier's own login in a new tab and
// the visitor returns here to carry on.
const energySuppliers = [
  { name: 'British Gas', url: 'https://www.britishgas.co.uk' },
  { name: 'Octopus Energy', url: 'https://octopus.energy' },
  { name: 'EDF Energy', url: 'https://www.edfenergy.com' },
  { name: 'E.ON Next', url: 'https://www.eonnext.com' },
  { name: 'OVO Energy', url: 'https://www.ovoenergy.com' },
  { name: 'ScottishPower', url: 'https://www.scottishpower.co.uk' },
  { name: 'Utilita', url: 'https://www.utilita.co.uk' },
  { name: 'So Energy', url: 'https://so.energy' },
];

export const Wizard: React.FC<WizardProps> = ({ inline = false }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [billFile, setBillFile] = useState<File | null>(null);
  const [showSuppliers, setShowSuppliers] = useState(false);

  const [formData, setFormData] = useState({
    propertyCategory: '',
    propertyType: '',
    heatingSource: '',
    ownership: '',
    hasMortgage: '',
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    postcode: ''
  });

  const updateForm = (key: string, value: string) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  const nextStep = () => {
    if (!inline) window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep(s => s + 1);
  };

  const prevStep = () => {
    if (!inline) window.scrollTo({ top: 0, behavior: 'smooth' });
    setStep(s => s - 1);
  };

  // Illustrative annual saving range, derived from the answers given so far.
  const estimateAnnualSavings = (): [number, number] => {
    const baseByProperty: Record<string, [number, number]> = {
      detached: [380, 620],
      'semi-detached': [300, 500],
      terraced: [240, 420],
      flat: [160, 300],
      bungalow: [280, 460],
    };
    const heatingMultiplier: Record<string, number> = {
      gas: 1,
      electric: 1.25,
      oil: 1.15,
      'heat-pump': 0.7,
      other: 0.9,
    };
    const [low, high] = baseByProperty[formData.propertyType] ?? [240, 420];
    const multiplier = heatingMultiplier[formData.heatingSource] ?? 1;
    const round = (n: number) => Math.round((n * multiplier) / 10) * 10;
    return [round(low), round(high)];
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formPayload = new FormData();
      formPayload.append('_subject', `New Eligibility Lead from ${formData.firstName} ${formData.lastName}`);
      formPayload.append('_captcha', 'false');
      formPayload.append('_template', 'table');
      formPayload.append('First Name', formData.firstName);
      formPayload.append('Last Name', formData.lastName);
      formPayload.append('Email', formData.email);
      formPayload.append('Phone', formData.phone);
      formPayload.append('Postcode', formData.postcode);
      formPayload.append('Property Category', formData.propertyCategory);
      formPayload.append('Property Type', formData.propertyType);
      formPayload.append('Heating Source', formData.heatingSource);
      formPayload.append('Ownership', formData.ownership);
      formPayload.append('Has Halifax/Barclays/Lloyds Mortgage', formData.hasMortgage);
      formPayload.append('Bill Uploaded', billFile ? `${billFile.name} (attached separately)` : 'No');

      const response = await fetch('https://formsubmit.co/ajax/jake@openenergyservices.co.uk', {
        method: 'POST',
        body: formPayload,
        headers: {
            'Accept': 'application/json'
        }
      });

      const result = await response.json();
      if (!result.success) {
        throw new Error('Form submission failed');
      }

      // Mirror the lead into the shared Google Sheet so it reaches the CRM the
      // same way the Facebook leads do.
      sendLeadToSheet({
        name: `${formData.firstName} ${formData.lastName}`.trim(),
        phone: formData.phone,
        email: formData.email,
        postcode: formData.postcode,
        propertyCategory: formData.propertyCategory,
        propertyType: formData.propertyType,
        heatingSource: formData.heatingSource,
        ownership: formData.ownership,
        hasMortgage: formData.hasMortgage,
        source: 'Website - Eligibility',
      });

      // Track conversions
      if (typeof window !== 'undefined') {
        if ((window as any).fbq) {
          (window as any).fbq('track', 'Lead');
        }
        // Pushed to dataLayer so Google Tag Manager can trigger GA4 and Google Ads
        const dl = ((window as any).dataLayer = (window as any).dataLayer || []);
        dl.push({ event: 'generate_lead' });
      }

      setIsSubmitting(false);
      nextStep();
    } catch (error) {
      console.error('Submission error:', error);
      setIsSubmitting(false);
      alert('There was an issue submitting your details. Please try again.');
    }
  };

  const propertyTypes = [
    { id: 'detached', label: 'Detached', icon: Home },
    { id: 'semi-detached', label: 'Semi-detached', icon: Building2 },
    { id: 'terraced', label: 'Terraced', icon: Building },
    { id: 'flat', label: 'Flat / Apartment', icon: Building2 },
    { id: 'bungalow', label: 'Bungalow', icon: BungalowIcon },
  ];

  // Commercial premises, so step 3 always matches the category from step 1.
  const commercialPropertyTypes = [
    { id: 'office', label: 'Office', icon: Building2 },
    { id: 'retail', label: 'Retail / Shop', icon: Store },
    { id: 'warehouse', label: 'Warehouse', icon: Warehouse },
    { id: 'industrial', label: 'Industrial', icon: Factory },
    { id: 'hospitality', label: 'Hospitality', icon: Utensils },
    { id: 'other', label: 'Other', icon: CheckCircle2 },
  ];

  const heatingTypes = [
    { id: 'gas', label: 'Gas Boiler', icon: Flame },
    { id: 'electric', label: 'Electric', icon: Zap },
    { id: 'oil', label: 'Oil / LPG', icon: Droplet },
    { id: 'heat-pump', label: 'Heat Pump', icon: Settings },
    { id: 'other', label: 'Other', icon: CheckCircle2 },
  ];

  const ownershipTypes = [
    { id: 'homeowner', label: 'Homeowner (Live here)' },
    { id: 'landlord', label: 'Landlord (Rent it out)' },
    { id: 'tenant', label: 'Tenant (Rent from landlord)' },
  ];

  const totalSteps = TOTAL_STEPS;
  const [estLow, estHigh] = estimateAnnualSavings();
  // Enough answers to show a live estimate once the property and heating
  // questions are behind us (skipped for bill-upload visitors).
  const showEstimate = step >= 5 && step <= totalSteps && !!formData.propertyType;

  // Option cards: white, hairline border and a modest radius. Selection simply
  // switches the border/icon to the brand green rather than adding chrome.
  const optionCard = (selected: boolean) =>
    `group/opt flex min-h-[2.75rem] items-center gap-2.5 rounded-lg border bg-white px-3 py-3.5 text-left transition-colors duration-150 sm:gap-3 sm:px-4 sm:py-3.5 ${
      selected
        ? 'border-emerald bg-emerald-light'
        : 'border-slate-200 shadow-[0_1px_2px_rgba(14,35,65,0.04)] hover:border-emerald/50 hover:bg-slate-50'
    }`;

  const optionIcon = (selected: boolean) =>
    `shrink-0 transition-colors ${
      selected ? 'text-emerald' : 'text-primary-navy group-hover/opt:text-emerald'
    }`;

  // Shared row styling for the larger text-only option rows (ownership etc.).
  const optionRow = (selected: boolean) =>
    `group/opt flex w-full items-center justify-between gap-4 rounded-lg border px-4 py-4 text-left transition-colors duration-150 ${
      selected
        ? 'border-emerald bg-emerald-light'
        : 'border-slate-200 bg-white hover:border-emerald/50 hover:bg-slate-50'
    }`;

  const optionLabel = (selected: boolean) =>
    `min-w-0 flex-1 text-[14px] font-semibold tracking-tight transition-colors sm:text-[15px] ${
      selected ? 'text-primary-navy' : 'text-slate-600 group-hover/opt:text-primary-navy'
    }`;

  // Compact tiles on the bill step: icon above the label on narrow screens,
  // side by side once there's room.
  const billTile = (selected: boolean) =>
    `group/opt flex flex-col items-start gap-2 rounded-lg border bg-white p-3 text-left transition-colors duration-150 sm:flex-row sm:items-center sm:gap-2.5 ${
      selected
        ? 'border-emerald bg-emerald-light'
        : 'border-slate-200 shadow-[0_1px_2px_rgba(14,35,65,0.04)] hover:border-emerald/50 hover:bg-slate-50'
    }`;

  const questionClass = 'mb-4 text-xl font-bold tracking-tight text-primary-navy md:mb-5 md:text-[1.55rem]';

  return (
    <div
      className={`relative mx-auto flex w-full max-w-2xl flex-col overflow-hidden rounded-xl border border-slate-200 bg-white shadow-[0_40px_90px_-45px_rgba(14,35,65,0.5)] ${
        inline ? 'md:h-[430px]' : 'md:h-[470px]'
      }`}
    >
      <div className="flex min-h-0 flex-1 flex-col p-5 sm:p-6 md:p-7">
        {/* Announce step changes to assistive tech */}
        <p className="sr-only" aria-live="polite">
          Step {step} of {totalSteps}: {step <= totalSteps ? stepLabels[step - 1] : 'Complete'}
        </p>

        {/* Progress header */}
        {step <= totalSteps && (
          <div className="mb-5">
            <div className="mb-3 flex items-baseline justify-between gap-3">
              <span className="flex items-baseline gap-2">
                <span className="text-[15px] font-bold leading-none text-emerald">
                  {String(step).padStart(2, '0')}
                </span>
                <span className="text-[15px] font-bold uppercase leading-none tracking-[0.16em] text-primary-navy">
                  {stepLabels[step - 1]}
                </span>
              </span>
              <span className="text-[11px] font-semibold uppercase leading-none tracking-[0.16em] text-slate-400">
                Step {step} of {totalSteps}
              </span>
            </div>
            <div
              className="flex gap-1.5"
              role="progressbar"
              aria-valuemin={1}
              aria-valuemax={totalSteps}
              aria-valuenow={step}
              aria-label="Eligibility progress"
            >
              {Array.from({ length: totalSteps }).map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 flex-1 rounded-full transition-colors duration-300 ${
                    i < step ? 'bg-emerald' : 'bg-slate-200'
                  }`}
                />
              ))}
            </div>
          </div>
        )}

        <div className="min-h-0 flex-1 pr-0.5 md:flex md:flex-col md:overflow-y-auto">
          {/* STEP 1: Commercial or residential */}
          {step === 1 && (
            <div>
              <h2 className={questionClass}>Is this a commercial or residential property?</h2>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {[
                  { id: 'commercial', label: 'Commercial', icon: Building2 },
                  { id: 'residential', label: 'Residential', icon: Home },
                ].map((type) => {
                  const selected = formData.propertyCategory === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => {
                        // Switching category invalidates any property type already chosen.
                        updateForm('propertyType', '');
                        updateForm('propertyCategory', type.id);
                        nextStep();
                      }}
                      className={optionCard(selected)}
                    >
                      <type.icon className={`h-[22px] w-[22px] ${optionIcon(selected)}`} strokeWidth={1.75} />
                      <span className={optionLabel(selected)}>{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 2: Bill upload shortcut */}
          {step === 2 && (
            <div className="space-y-3.5 md:my-auto">
              <h2 className="text-lg font-bold leading-snug tracking-tight text-primary-navy md:text-xl">
                Skip all of the questions, upload a bill to go straight to your results
              </h2>

              {/* Two routes in: attach a bill, or pick a supplier to log in to */}
              {!showSuppliers ? (
                <>
                  <div className="grid grid-cols-2 gap-3">
                    <label className={`${billTile(!!billFile)} cursor-pointer`}>
                      <input
                        type="file"
                        accept=".pdf,image/*"
                        className="sr-only"
                        onChange={(e) => setBillFile(e.target.files?.[0] ?? null)}
                      />
                      <span
                        className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-lg transition-colors ${
                          billFile ? 'bg-emerald text-white' : 'bg-emerald-light text-emerald'
                        }`}
                      >
                        {billFile ? <FileText className="h-[20px] w-[20px]" strokeWidth={1.9} /> : <Upload className="h-[20px] w-[20px]" strokeWidth={1.9} />}
                      </span>
                      <span className="min-w-0">
                        <span className={`block text-[13px] font-bold ${billFile ? 'text-primary-navy' : 'text-slate-600'}`}>
                          {billFile ? 'Bill attached' : 'Upload a bill'}
                        </span>
                        <span className="block truncate text-[11px] text-slate-500">
                          {billFile ? billFile.name : 'PDF or photo'}
                        </span>
                      </span>
                    </label>

                    <button type="button" onClick={() => setShowSuppliers(true)} className={billTile(false)}>
                      <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-slate-100 text-slate-500 transition-colors group-hover/opt:text-emerald">
                        <ExternalLink className="h-[20px] w-[20px]" strokeWidth={1.9} />
                      </span>
                      <span className="min-w-0">
                        <span className="block text-[13px] font-bold text-slate-600">Log in to supplier</span>
                        <span className="block text-[11px] text-slate-500">Pull details across</span>
                      </span>
                    </button>
                  </div>

                  <button
                    type="button"
                    disabled={!billFile}
                    onClick={() => setStep(DETAILS_STEP)}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald py-3 text-sm font-bold text-white shadow-[0_14px_34px_-12px_rgba(26,174,99,0.65)] transition-all hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-50"
                  >
                    Get my results <ArrowRight size={18} />
                  </button>
                </>
              ) : (
                <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <p className="text-[12px] font-semibold text-primary-navy">
                      Choose your supplier to open their secure login
                    </p>
                    <button
                      type="button"
                      onClick={() => setShowSuppliers(false)}
                      className="-mr-1 flex shrink-0 items-center gap-1 rounded-md px-1.5 py-1 text-[11px] font-bold text-slate-500 transition-colors hover:text-primary-navy"
                    >
                      <ArrowLeft size={12} /> Back
                    </button>
                  </div>
                  <div className="grid grid-cols-2 gap-2 md:grid-cols-3">
                    {energySuppliers.map((supplier) => (
                      <a
                        key={supplier.name}
                        href={supplier.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-1 rounded-md border border-slate-200 bg-white px-2 py-2 text-[12px] font-semibold text-slate-600 transition-colors hover:border-emerald/50 hover:text-primary-navy"
                      >
                        <span className="min-w-0 truncate">{supplier.name}</span>
                        <ExternalLink size={13} className="shrink-0 text-slate-400" />
                      </a>
                    ))}
                  </div>
                  <p className="mt-2 text-[11px] leading-relaxed text-slate-400">
                    Opens in a new tab — come back here afterwards to continue.
                  </p>
                </div>
              )}

              <button
                type="button"
                onClick={nextStep}
                className="flex w-full items-center justify-center gap-1.5 rounded-lg border border-slate-200 bg-white py-2.5 text-[13px] font-semibold text-slate-600 transition-colors hover:border-emerald/50 hover:text-primary-navy"
              >
                Answer a few quick questions instead <ArrowRight size={15} />
              </button>
            </div>
          )}

          {/* STEP 3: Property Type */}
          {step === 3 && (
            <div>
              <h2 className={questionClass}>
                {formData.propertyCategory === 'commercial' ? 'What type of premises is it?' : 'What type of property is it?'}
              </h2>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {(formData.propertyCategory === 'commercial' ? commercialPropertyTypes : propertyTypes).map((type) => {
                  const selected = formData.propertyType === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => { updateForm('propertyType', type.id); nextStep(); }}
                      className={optionCard(selected)}
                    >
                      <type.icon className={`h-[22px] w-[22px] ${optionIcon(selected)}`} strokeWidth={1.75} />
                      <span className={optionLabel(selected)}>{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 4: Heating Source */}
          {step === 4 && (
            <div>
              <h2 className={questionClass}>What is your main heating source?</h2>
              <div className="grid grid-cols-2 gap-2.5 sm:gap-3">
                {heatingTypes.map((type) => {
                  const selected = formData.heatingSource === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => { updateForm('heatingSource', type.id); nextStep(); }}
                      className={optionCard(selected)}
                    >
                      <type.icon className={`h-[22px] w-[22px] ${optionIcon(selected)}`} strokeWidth={1.75} />
                      <span className={optionLabel(selected)}>{type.label}</span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 5: Ownership */}
          {step === 5 && (
            <div>
              <h2 className={questionClass}>Do you own the property?</h2>
              <div className="space-y-2 md:space-y-3">
                {ownershipTypes.map((type) => {
                  const selected = formData.ownership === type.id;
                  return (
                    <button
                      key={type.id}
                      onClick={() => { updateForm('ownership', type.id); nextStep(); }}
                      className={optionRow(selected)}
                    >
                      <span className={optionLabel(selected)}>{type.label}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                          selected ? 'border-emerald bg-emerald text-white' : 'border-slate-300'
                        }`}
                      >
                        {selected && <Check size={14} strokeWidth={3} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 6: Mortgage Question */}
          {step === 6 && (
            <div>
              <h2 className={questionClass}>Do you currently have a mortgage with Halifax, Barclays or Lloyds?</h2>
              <div className="space-y-2 md:space-y-3">
                {[
                  { id: 'yes', label: 'Yes' },
                  { id: 'no', label: 'No' }
                ].map((type) => {
                  const selected = formData.hasMortgage === type.label;
                  return (
                    <button
                      key={type.id}
                      onClick={() => { updateForm('hasMortgage', type.label); nextStep(); }}
                      className={optionRow(selected)}
                    >
                      <span className={optionLabel(selected)}>{type.label}</span>
                      <span
                        className={`flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 transition-colors ${
                          selected ? 'border-emerald bg-emerald text-white' : 'border-slate-300'
                        }`}
                      >
                        {selected && <Check size={14} strokeWidth={3} />}
                      </span>
                    </button>
                  );
                })}
              </div>
            </div>
          )}

          {/* STEP 7: Contact Details */}
          {step === 7 && (
            <div>
              <h2 className="mb-1 hidden text-xl font-bold tracking-tight text-primary-navy md:block md:text-[1.55rem]">Your Details</h2>
              <p className="mb-5 text-[14px] font-medium text-slate-500 sm:text-sm">Where should we send your eligibility results? We'll never share your details.</p>

              <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2">
                <div className="contents">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">First Name</label>
                    <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <User className="h-[18px] w-[18px] text-slate-400" />
                      </div>
                      <input
                        type="text"
                        required
                        autoComplete="given-name"
                        autoCapitalize="words"
                        value={formData.firstName}
                        onChange={(e) => updateForm('firstName', e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-9 pr-3 md:py-2.5 text-sm font-medium text-primary-navy outline-none transition-all focus:border-emerald focus:bg-white focus:ring-2 focus:ring-emerald/20"
                        placeholder="John"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Last Name</label>
                    <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <User className="h-[18px] w-[18px] text-slate-400" />
                      </div>
                      <input
                        type="text"
                        required
                        autoComplete="family-name"
                        autoCapitalize="words"
                        value={formData.lastName}
                        onChange={(e) => updateForm('lastName', e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-9 pr-3 md:py-2.5 text-sm font-medium text-primary-navy outline-none transition-all focus:border-emerald focus:bg-white focus:ring-2 focus:ring-emerald/20"
                        placeholder="Doe"
                      />
                    </div>
                  </div>
                </div>

                <div className="space-y-1.5">
                  <label className="text-xs font-bold text-slate-500">Email Address</label>
                  <div className="relative">
                    <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                      <Mail className="h-[18px] w-[18px] text-slate-400" />
                    </div>
                    <input
                      type="email"
                      required
                      autoComplete="email"
                      inputMode="email"
                      value={formData.email}
                      onChange={(e) => updateForm('email', e.target.value)}
                      className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-9 pr-3 md:py-2.5 text-sm font-medium text-primary-navy outline-none transition-all focus:border-emerald focus:bg-white focus:ring-2 focus:ring-emerald/20"
                      placeholder="john@example.com"
                    />
                  </div>
                </div>

                <div className="contents">
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Phone Number</label>
                    <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <Phone className="h-[18px] w-[18px] text-slate-400" />
                      </div>
                      <input
                        type="tel"
                        required
                        autoComplete="tel"
                        inputMode="tel"
                        value={formData.phone}
                        onChange={(e) => updateForm('phone', e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-9 pr-3 md:py-2.5 text-sm font-medium text-primary-navy outline-none transition-all focus:border-emerald focus:bg-white focus:ring-2 focus:ring-emerald/20"
                        placeholder="07700 900000"
                      />
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="text-xs font-bold text-slate-500">Postcode</label>
                    <div className="relative">
                      <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-3">
                        <MapPin className="h-[18px] w-[18px] text-slate-400" />
                      </div>
                      <input
                        type="text"
                        required
                        autoComplete="postal-code"
                        autoCapitalize="characters"
                        value={formData.postcode}
                        onChange={(e) => updateForm('postcode', e.target.value)}
                        className="w-full rounded-lg border border-slate-200 bg-slate-50 py-3 pl-9 pr-3 md:py-2.5 text-sm font-medium uppercase text-primary-navy outline-none transition-all focus:border-emerald focus:bg-white focus:ring-2 focus:ring-emerald/20"
                        placeholder="M2 3DE"
                      />
                    </div>
                  </div>
                </div>

                <div className="flex items-end">
                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="flex w-full items-center justify-center gap-2 rounded-lg bg-emerald py-3.5 text-sm font-bold text-white shadow-[0_14px_34px_-12px_rgba(26,174,99,0.65)] transition-all hover:bg-emerald-600 disabled:cursor-not-allowed disabled:opacity-70 md:py-3"
                  >
                    {isSubmitting ? (
                      <><Loader2 className="animate-spin" size={20} /> Processing...</>
                    ) : (
                      <>Check My Eligibility <ArrowRight size={18} /></>
                    )}
                  </button>
                </div>
              </form>
            </div>
          )}

          {/* STEP 8: Success */}
          {step === 8 && (
            <div className="py-1 text-center md:py-2">
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-emerald-light md:mb-4 md:h-16 md:w-16">
                <CheckCircle2 className="h-7 w-7 text-emerald md:h-9 md:w-9" />
              </div>
              <h2 className="mb-2 text-xl font-bold tracking-tight text-primary-navy md:text-[1.55rem]">Details Received!</h2>
              <p className="mx-auto mb-4 max-w-md text-sm font-medium text-slate-600 md:text-base">
                Thank you, {formData.firstName}. Our funding specialists are reviewing your details and will be in touch shortly to confirm your eligibility.
              </p>

              <div className="mx-auto mb-4 max-w-md rounded-lg border border-emerald/20 bg-emerald-light/40 p-4 text-left md:mb-5">
                <p className="text-[11px] font-bold uppercase tracking-[0.18em] text-emerald">
                  Your estimated annual saving
                </p>
                <p className="mt-1 text-xl font-bold text-primary-navy md:text-2xl">
                  £{estLow.toLocaleString()} – £{estHigh.toLocaleString()}
                </p>
                <p className="mt-2 text-xs leading-relaxed text-slate-500">
                  An illustrative estimate based on your answers. Actual savings depend on your usage, tariff and the upgrades installed.
                </p>
                {formData.hasMortgage === 'Yes' && (
                  <p className="mt-3 border-t border-emerald/20 pt-3 text-xs font-semibold text-primary-navy">
                    You may also qualify for up to £2,000 mortgage cashback with Lloyds, Halifax or Barclays.
                  </p>
                )}
              </div>

              <a
                href="/"
                className="inline-flex rounded-lg bg-primary-navy px-6 py-2.5 text-sm font-bold text-white transition-all hover:bg-primary-dark md:text-base"
              >
                Return to Homepage
              </a>
            </div>
          )}
        </div>

        {/* Footer: reassurance, progress context and back navigation */}
        {step <= totalSteps && (
          <div className="mt-4 flex items-center justify-between gap-3 border-t border-slate-100 pt-3.5">
            {step > 1 ? (
              <button
                onClick={prevStep}
                className="-ml-1.5 flex items-center gap-1.5 rounded-md px-2 py-2 text-[13px] font-semibold text-slate-500 transition-colors hover:text-primary-navy md:px-1.5 md:py-1"
              >
                <ArrowLeft size={14} /> Back
              </button>
            ) : (
              <p className="flex min-w-0 items-center gap-2 text-[13px] text-slate-500">
                <Info size={15} className="shrink-0 text-slate-400" />
                <span className="truncate">A few quick questions. No obligation.</span>
              </p>
            )}

            {showEstimate && (
              <span className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-light px-2.5 py-1 text-[11px] font-bold text-emerald">
                <PoundSterling size={12} strokeWidth={2.5} />
                Est. £{estLow.toLocaleString()}–£{estHigh.toLocaleString()}/yr
              </span>
            )}
          </div>
        )}
      </div>
    </div>
  );
};
