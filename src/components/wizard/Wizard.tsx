import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Home, Building2, Building, Home as BungalowIcon, Flame, Zap, Droplet, Settings, CheckCircle2, Check, ArrowRight, ArrowLeft, Loader2, User, Mail, Phone, MapPin, PoundSterling } from 'lucide-react';
import { sendLeadToSheet } from '../../lib/leadSheet';

interface WizardProps {
  /**
   * Set when the wizard is embedded partway down a page (e.g. the homepage
   * hero), so answering a step doesn't jump the visitor back to the top.
   */
  inline?: boolean;
}

const stepLabels = ['Property', 'Heating', 'Ownership', 'Mortgage', 'Your details'];

export const Wizard: React.FC<WizardProps> = ({ inline = false }) => {
  const [step, setStep] = useState(1);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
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
      formPayload.append('Property Type', formData.propertyType);
      formPayload.append('Heating Source', formData.heatingSource);
      formPayload.append('Ownership', formData.ownership);
      formPayload.append('Has Halifax/Barclays/Lloyds Mortgage', formData.hasMortgage);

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

  const totalSteps = 5;
  const [estLow, estHigh] = estimateAnnualSavings();
  // Enough answers to show a live estimate from step 3 onward.
  const showEstimate = step >= 3 && step <= totalSteps;

  // Lime-style "accent wash": a chosen row is simply tinted emerald rather than
  // flagged with a heavy border or coloured edge bar.
  const optionCard = (selected: boolean) =>
    `group/opt flex items-center gap-3 rounded-2xl border p-3 text-left transition-all duration-200 md:gap-4 md:p-4 ${
      selected
        ? 'border-emerald/30 bg-emerald-light'
        : 'border-slate-200 bg-white hover:border-emerald/40 hover:bg-slate-50'
    }`;

  const optionIcon = (selected: boolean) =>
    `flex h-9 w-9 shrink-0 items-center justify-center rounded-xl transition-colors md:h-11 md:w-11 ${
      selected
        ? 'bg-emerald text-white'
        : 'bg-slate-100 text-slate-400 group-hover/opt:bg-emerald-light group-hover/opt:text-emerald'
    }`;

  // Shared row styling for the larger text-only option rows (ownership etc.).
  const optionRow = (selected: boolean) =>
    `group/opt flex w-full items-center justify-between gap-4 rounded-2xl border p-4 text-left transition-all duration-200 md:p-5 ${
      selected
        ? 'border-emerald/30 bg-emerald-light'
        : 'border-slate-200 bg-white hover:border-emerald/40 hover:bg-slate-50'
    }`;

  const optionLabel = (selected: boolean) =>
    `flex-1 font-semibold transition-colors text-sm md:text-base ${
      selected ? 'text-primary-navy' : 'text-slate-600'
    }`;

  return (
    <div className={`w-full max-w-2xl mx-auto bg-white rounded-[1.5rem] md:rounded-3xl shadow-glass border border-slate-100 overflow-hidden relative flex flex-col ${inline ? 'h-[420px]' : 'h-[460px]'}`}>
      <div className="flex flex-1 flex-col p-4 sm:p-5 md:p-8">
        {/* Announce step changes to assistive tech */}
        <p className="sr-only" aria-live="polite">
          Step {step} of {totalSteps}: {step <= totalSteps ? stepLabels[step - 1] : 'Complete'}
        </p>

        {/* Progress header */}
        {step <= totalSteps && (
          <div className="mb-4 md:mb-6">
            <div className="mb-2.5 flex items-center justify-between gap-3">
              <div className="flex items-center gap-2">
                <span className="flex h-6 w-6 items-center justify-center rounded-full bg-primary-navy text-[11px] font-bold text-white md:h-7 md:w-7 md:text-xs">
                  {step}
                </span>
                <span className="text-xs font-semibold text-primary-navy md:text-sm">
                  {stepLabels[step - 1]}
                </span>
              </div>

              {showEstimate ? (
                <motion.span
                  key={`${estLow}-${estHigh}`}
                  initial={{ opacity: 0, y: -4 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-1 rounded-full bg-emerald-light px-2.5 py-1 text-[11px] font-bold text-emerald md:text-xs"
                >
                  <PoundSterling size={12} strokeWidth={2.5} />
                  Est. £{estLow.toLocaleString()}–£{estHigh.toLocaleString()}/yr
                </motion.span>
              ) : (
                <span className="text-[11px] font-medium text-slate-400 md:text-xs">
                  Step {step} of {totalSteps}
                </span>
              )}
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

        <div className="flex-1 min-h-0 overflow-y-auto">
          <AnimatePresence mode="wait">
            {/* STEP 1: Property Type */}
            {step === 1 && (
              <motion.div
                key="step1"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-lg md:text-2xl font-bold text-primary-navy mb-3 md:mb-6 tracking-tight">What type of property is it?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
                  {propertyTypes.map((type) => {
                    const selected = formData.propertyType === type.id;
                    return (
                      <button
                        key={type.id}
                        onClick={() => { updateForm('propertyType', type.id); nextStep(); }}
                        className={optionCard(selected)}
                      >
                        <span className={optionIcon(selected)}>
                          <type.icon className="w-4 h-4 md:w-5 md:h-5" />
                        </span>
                        <span className={optionLabel(selected)}>{type.label}</span>
                        <CheckCircle2
                          className={`h-5 w-5 shrink-0 text-emerald transition-opacity ${selected ? 'opacity-100' : 'opacity-0'}`}
                        />
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 2: Heating Source */}
            {step === 2 && (
              <motion.div
                key="step2"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-lg md:text-2xl font-bold text-primary-navy mb-3 md:mb-6 tracking-tight">What is your main heating source?</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 md:gap-4">
                  {heatingTypes.map((type) => {
                    const selected = formData.heatingSource === type.id;
                    return (
                      <button
                        key={type.id}
                        onClick={() => { updateForm('heatingSource', type.id); nextStep(); }}
                        className={optionCard(selected)}
                      >
                        <span className={optionIcon(selected)}>
                          <type.icon className="w-4 h-4 md:w-5 md:h-5" />
                        </span>
                        <span className={optionLabel(selected)}>{type.label}</span>
                        <CheckCircle2
                          className={`h-5 w-5 shrink-0 text-emerald transition-opacity ${selected ? 'opacity-100' : 'opacity-0'}`}
                        />
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {/* STEP 3: Ownership */}
            {step === 3 && (
              <motion.div
                key="step3"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-lg md:text-2xl font-bold text-primary-navy mb-3 md:mb-6 tracking-tight">Do you own the property?</h2>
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
              </motion.div>
            )}

            {/* STEP 4: Mortgage Question */}
            {step === 4 && (
              <motion.div
                key="step4"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-lg md:text-2xl font-bold text-primary-navy mb-3 md:mb-6 tracking-tight">Do you currently have a mortgage with Halifax, Barclays or Lloyds?</h2>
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
              </motion.div>
            )}

            {/* STEP 5: Contact Details */}
            {step === 5 && (
              <motion.div
                key="step5"
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                transition={{ duration: 0.3 }}
              >
                <h2 className="text-lg md:text-2xl font-bold text-primary-navy mb-1 md:mb-2 tracking-tight">Your Details</h2>
                <p className="text-xs md:text-base text-slate-600 mb-3 font-medium">Where should we send your eligibility results? We'll never share your details.</p>
                
                <form onSubmit={handleSubmit} className="grid grid-cols-1 gap-3 sm:grid-cols-2 md:gap-3">
                  <div className="contents">
                    <div className="space-y-1.5">
                      <label className="text-xs md:text-sm font-bold text-slate-500">First Name</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 md:pl-4 flex items-center pointer-events-none">
                          <User className="w-4 h-4 md:w-5 md:h-5 text-slate-400" />
                        </div>
                        <input 
                          type="text" 
                          required
                          value={formData.firstName}
                          onChange={(e) => updateForm('firstName', e.target.value)}
                          className="w-full pl-9 md:pl-11 pr-3 md:pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald/20 focus:border-emerald transition-all outline-none text-primary-navy font-medium text-sm md:text-base"
                          placeholder="John"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs md:text-sm font-bold text-slate-500">Last Name</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 md:pl-4 flex items-center pointer-events-none">
                          <User className="w-4 h-4 md:w-5 md:h-5 text-slate-400" />
                        </div>
                        <input 
                          type="text" 
                          required
                          value={formData.lastName}
                          onChange={(e) => updateForm('lastName', e.target.value)}
                          className="w-full pl-9 md:pl-11 pr-3 md:pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald/20 focus:border-emerald transition-all outline-none text-primary-navy font-medium text-sm md:text-base"
                          placeholder="Doe"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="space-y-1.5 md:space-y-2">
                    <label className="text-xs md:text-sm font-bold text-slate-500">Email Address</label>
                    <div className="relative">
                      <div className="absolute inset-y-0 left-0 pl-3 md:pl-4 flex items-center pointer-events-none">
                        <Mail className="w-4 h-4 md:w-5 md:h-5 text-slate-400" />
                      </div>
                      <input 
                        type="email" 
                        required
                        value={formData.email}
                        onChange={(e) => updateForm('email', e.target.value)}
                        className="w-full pl-9 md:pl-11 pr-3 md:pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald/20 focus:border-emerald transition-all outline-none text-primary-navy font-medium text-sm md:text-base"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="contents">
                    <div className="space-y-1.5">
                      <label className="text-xs md:text-sm font-bold text-slate-500">Phone Number</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 md:pl-4 flex items-center pointer-events-none">
                          <Phone className="w-4 h-4 md:w-5 md:h-5 text-slate-400" />
                        </div>
                        <input 
                          type="tel" 
                          required
                          value={formData.phone}
                          onChange={(e) => updateForm('phone', e.target.value)}
                          className="w-full pl-9 md:pl-11 pr-3 md:pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald/20 focus:border-emerald transition-all outline-none text-primary-navy font-medium text-sm md:text-base"
                          placeholder="07700 900000"
                        />
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-xs md:text-sm font-bold text-slate-500">Postcode</label>
                      <div className="relative">
                        <div className="absolute inset-y-0 left-0 pl-3 md:pl-4 flex items-center pointer-events-none">
                          <MapPin className="w-4 h-4 md:w-5 md:h-5 text-slate-400" />
                        </div>
                        <input 
                          type="text" 
                          required
                          value={formData.postcode}
                          onChange={(e) => updateForm('postcode', e.target.value)}
                          className="w-full pl-9 md:pl-11 pr-3 md:pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald/20 focus:border-emerald transition-all outline-none text-primary-navy font-medium uppercase text-sm md:text-base"
                          placeholder="M2 3DE"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="flex items-end">
                    <button 
                      type="submit" 
                      disabled={isSubmitting}
                      className="w-full bg-emerald text-white py-3 rounded-xl font-bold text-sm md:text-base transition-all shadow-[0_14px_34px_-12px_rgba(26,174,99,0.65)] hover:bg-emerald-600 hover:shadow-[0_18px_40px_-12px_rgba(26,174,99,0.75)] flex justify-center items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
                    >
                      {isSubmitting ? (
                        <><Loader2 className="animate-spin" size={20} /> Processing...</>
                      ) : (
                        <>Check My Eligibility <ArrowRight size={18} /></>
                      )}
                    </button>
                  </div>
                </form>
              </motion.div>
            )}

            {/* STEP 6: Success */}
            {step === 6 && (
              <motion.div
                key="step6"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                className="text-center py-1 md:py-2"
              >
                <div className="w-12 h-12 md:w-16 md:h-16 bg-emerald-light rounded-full flex items-center justify-center mx-auto mb-3 md:mb-4">
                  <CheckCircle2 className="w-7 h-7 md:w-9 md:h-9 text-emerald" />
                </div>
                <h2 className="text-lg md:text-2xl font-bold text-primary-navy mb-2 tracking-tight">Details Received!</h2>
                <p className="text-sm md:text-base text-slate-600 mb-4 font-medium max-w-md mx-auto">
                  Thank you, {formData.firstName}. Our funding specialists are reviewing your details and will be in touch shortly to confirm your eligibility.
                </p>

                <div className="mx-auto mb-4 max-w-md rounded-2xl border border-emerald/20 bg-emerald-light/40 p-4 text-left md:mb-5">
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
                  className="inline-flex bg-primary-navy text-white px-6 py-2.5 rounded-xl font-bold hover:bg-primary-dark transition-all text-sm md:text-base"
                >
                  Return to Homepage
                </a>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {/* Back navigation */}
        {step > 1 && step <= totalSteps && (
          <div className="mt-3 border-t border-slate-100 pt-4 flex justify-start">
            <button
              onClick={prevStep}
              className="-ml-2 flex items-center gap-2 rounded-xl px-3 py-2 text-sm font-semibold text-slate-500 transition-colors hover:bg-slate-50 hover:text-primary-navy"
            >
              <ArrowLeft size={16} /> Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
