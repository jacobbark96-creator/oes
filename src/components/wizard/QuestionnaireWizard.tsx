import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { 
  Building2, Home, ArrowRight, ArrowLeft, Loader2, CheckCircle2, 
  PoundSterling, FileText, Zap, ShieldCheck, Factory, Layers, Grid, 
  AlertTriangle, CreditCard, Receipt, Calendar, User, Heart, Home as HomeIcon,
  XCircle
} from 'lucide-react';

export const QuestionnaireWizard: React.FC = () => {
  const [stepIndex, setStepIndex] = useState(0);
  const [isSubmitting, setIsSubmitting] = useState(false);
  
  const [formData, setFormData] = useState({
    leadName: '',
    propertyType: '',
    monthlySpend: '',
    ownership: '',
    leaseLength: '',
    ownerPermission: '',
    electricPhase: '',
    roofMaterial: '',
    roofCondition: '',
    paymentOption: '',
    energySupplier: '',
    tariffName: '',
    unitRateDay: '',
    unitRateNight: '',
    annualConsumption: '',
    contractEndDate: '',
    birthYear: '',
    incomeBelow35k: '',
    hasDisabilities: '',
    socialHousing: '',
    nation: '',
    epcBand: '',
    receivesBenefits: '',
    declaration: false
  });

  const updateForm = (key: string, value: any) => {
    setFormData(prev => ({ ...prev, [key]: value }));
  };

  // Determine active steps based on answers
  const getSteps = () => {
    const steps = ['lead'];
    if (!formData.leadName) return steps;

    steps.push('type');
    if (!formData.propertyType) return steps;

    if (formData.propertyType === 'Commercial') {
      steps.push('spend', 'ownership');
      if (formData.ownership === 'Leased') {
        steps.push('lease');
      }
      steps.push('electric', 'roof_material', 'roof_condition', 'payment', 'bills_commercial', 'declaration');
    } else if (formData.propertyType === 'Residential') {
      steps.push('spend', 'bills_residential', 'funding', 'schemes', 'declaration');
    }
    return steps;
  };

  const steps = getSteps();
  const currentStepId = stepIndex < steps.length ? steps[stepIndex] : 'success';
  const totalSteps = steps.length;
  const progress = (stepIndex / totalSteps) * 100;

  const nextStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStepIndex(s => s + 1);
  };
  
  const prevStep = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    setStepIndex(s => s - 1);
  };

  // --- Funding scheme eligibility (residential only) ---
  const currentYear = new Date().getFullYear();
  const calculatedAge = formData.birthYear ? currentYear - parseInt(formData.birthYear) : null;

  const EPC_QUALIFYING_BANDS = ['D', 'E', 'F', 'G'];
  const NEST_EPC_BANDS = ['E', 'F', 'G'];

  const epcMissing = formData.epcBand === '' || formData.epcBand === 'Not known';
  const epcQualifies = EPC_QUALIFYING_BANDS.includes(formData.epcBand);
  const lowIncome = formData.incomeBelow35k === 'Yes';
  const onBenefits = formData.receivesBenefits === 'Yes';
  const healthProxy = formData.hasDisabilities === 'Yes';
  const socialHousing = formData.socialHousing === 'Yes';
  const elderly = calculatedAge !== null && calculatedAge >= 75;
  const nation = formData.nation;

  // Nest is tighter than ECO4: EPC E or below, or D where a health condition applies
  const nestEpcQualifies = NEST_EPC_BANDS.includes(formData.epcBand) || (formData.epcBand === 'D' && healthProxy);

  const epcReason = epcMissing
    ? 'EPC band not recorded — these schemes require a valid EPC of D–G'
    : epcQualifies
      ? `EPC band ${formData.epcBand} is within the D–G range these schemes target`
      : `EPC band ${formData.epcBand} — funding is only available for homes rated D or below`;

  const nestEpcReason = NEST_EPC_BANDS.includes(formData.epcBand)
    ? `EPC band ${formData.epcBand} — meets the E or below requirement`
    : formData.epcBand === 'D' && healthProxy
      ? 'EPC band D with a health condition — qualifies under that route'
      : epcMissing
        ? 'EPC band not recorded — Nest needs E or below, or D with a health condition'
        : `EPC band ${formData.epcBand} is too efficient for Nest`;

  const allSchemes = [
    {
      id: 'eco4',
      nations: ['England', 'Wales', 'Scotland'],
      name: 'ECO4',
      tagline: 'Free insulation, heating upgrades and solar PV. Scheme closes 31 December 2026.',
      eligible: !epcMissing && epcQualifies && (onBenefits || lowIncome || healthProxy),
      reasons: [
        epcReason,
        onBenefits ? 'Household receives a qualifying benefit — standard ECO4 route' : '',
        !onBenefits && lowIncome ? 'Low income — LA Flex Route 1 (council threshold is £31,000)' : '',
        !onBenefits && !lowIncome && healthProxy ? 'Disability or health condition — LA Flex Route 2 proxy' : '',
        !onBenefits && !lowIncome && !healthProxy ? 'No qualifying benefit, low income or health criteria recorded' : '',
      ].filter(Boolean),
      caveat: socialHousing
        ? 'LA Flex covers private-tenure homes — social housing is referred through the landlord.'
        : undefined,
    },
    {
      id: 'warm_homes',
      nations: ['England'],
      name: 'Warm Homes: Local Grant',
      tagline: 'Insulation and low-carbon heating for low-income households in England.',
      eligible: !epcMissing && epcQualifies && lowIncome,
      reasons: [
        epcReason,
        lowIncome
          ? 'Household income under £35k — within the £36,000 before-tax threshold'
          : 'Household income is not below the £36,000 threshold',
      ],
      caveat: undefined,
    },
    {
      id: 'nest',
      nations: ['Wales'],
      name: 'Nest — Welsh Government Warm Homes',
      tagline: 'Free whole-house improvements for lower-income households in Wales.',
      eligible: !socialHousing && (onBenefits || lowIncome) && nestEpcQualifies,
      reasons: [
        socialHousing ? 'Council and housing association tenants are not eligible' : '',
        onBenefits ? 'Household receives a means-tested benefit' : '',
        !onBenefits && lowIncome ? 'Low-income household route' : '',
        !onBenefits && !lowIncome ? 'Requires a means-tested benefit or a low-income household' : '',
        nestEpcReason,
      ].filter(Boolean),
      caveat: 'The home must be owned or privately rented.',
    },
    {
      id: 'hes',
      nations: ['Scotland'],
      name: 'Home Energy Scotland Grant and Loan',
      tagline: 'Up to £7,500 for clean heating and up to £7,500 for insulation. No means test.',
      eligible: true,
      reasons: [
        'Open to homeowners and private tenants in Scotland — no income test',
        'Up to £7,500 grant for a heat pump, plus an optional interest-free loan of up to £7,500',
        'Up to £7,500 for insulation, covering 75% of the cost',
        '£1,500 extra in rural and island areas',
      ],
      caveat: 'EPC-recommended basic insulation usually has to be installed first.',
    },
    {
      id: 'warmer_homes_scotland',
      nations: ['Scotland'],
      name: 'Warmer Homes Scotland',
      tagline: 'Fully funded heating and insulation for households in fuel poverty.',
      eligible: !socialHousing && (onBenefits || elderly) && epcQualifies,
      reasons: [
        socialHousing ? 'Social housing tenants are not eligible' : '',
        onBenefits ? 'Household receives a qualifying benefit' : '',
        !onBenefits && elderly ? 'Client is 75 or over' : '',
        !onBenefits && !elderly ? 'Requires a qualifying benefit, or someone 75+ with no working central heating' : '',
        epcMissing ? 'EPC band not recorded — the home must have a poor energy rating' : '',
        !epcMissing && !epcQualifies ? `EPC band ${formData.epcBand} is too efficient for this scheme` : '',
      ].filter(Boolean),
      caveat: 'Home must be the main residence, council tax band A–G, and 230m² or smaller.',
    },
    {
      id: 'bus',
      nations: ['England', 'Wales'],
      name: 'Boiler Upgrade Scheme',
      tagline: '£7,500 towards an air or ground source heat pump — no means test.',
      eligible: true,
      reasons: [
        'No income, benefits or EPC test applies',
        '£9,000 instead of £7,500 where the home is off the gas grid and heated by oil or LPG',
      ],
      caveat: 'Only where fossil-fuel heating is being replaced, and the property is not a new build.',
    },
  ];

  const schemes = allSchemes.filter(s => s.nations.includes(nation));

  const eligibleSchemeNames = schemes.filter(s => s.eligible).map(s => s.name);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.declaration) {
      alert("You must confirm the declaration to proceed.");
      return;
    }
    
    setIsSubmitting(true);
    
    try {
      const formPayload = new FormData();
      formPayload.append('_subject', `New Questionnaire Submission - ${formData.propertyType}`);
      formPayload.append('_captcha', 'false');
      formPayload.append('_template', 'table');
      
      // Append all relevant fields
      Object.entries(formData).forEach(([key, value]) => {
        if (value !== '' && value !== false) {
          // Format camelCase to Title Case for email readability
          const formattedKey = key.replace(/([A-Z])/g, ' $1').replace(/^./, str => str.toUpperCase());
          formPayload.append(formattedKey, String(value));
        }
      });

      // Record which schemes the wizard determined the client is eligible for
      if (formData.propertyType === 'Residential') {
        formPayload.append(
          'Eligible Schemes',
          eligibleSchemeNames.length ? eligibleSchemeNames.join(', ') : 'None identified'
        );
      }

      // Use mode: 'no-cors' for instant fire-and-forget submission to avoid the long waiting time
      fetch('https://formsubmit.co/bills@openenergyservices.co.uk', {
        method: 'POST',
        body: formPayload,
        mode: 'no-cors'
      }).then(() => {
        setIsSubmitting(false);
        nextStep(); // instantly go to success
      }).catch((error) => {
        console.error('Submission error:', error);
        setIsSubmitting(false);
        alert('There was an issue submitting the questionnaire. Please try again.');
      });
      
    } catch (error) {
      console.error('Submission error:', error);
      setIsSubmitting(false);
      alert('There was an issue submitting the questionnaire. Please try again.');
    }
  };

  return (
    <div className="w-full max-w-2xl mx-auto bg-white rounded-[1.5rem] md:rounded-3xl shadow-glass border border-slate-100 overflow-hidden relative min-h-[350px] md:min-h-[500px] my-6">
      {/* Progress Bar */}
      {currentStepId !== 'success' && (
        <div className="absolute top-0 left-0 w-full h-1.5 md:h-2 bg-slate-100">
          <motion.div 
            className="h-full bg-emerald"
            initial={{ width: 0 }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.5, ease: "easeInOut" }}
          />
        </div>
      )}

      <div className="p-4 sm:p-6 md:p-8">
        {currentStepId !== 'success' && (
          <div className="mb-4 md:mb-6 flex justify-between items-center">
            <p className="text-xs md:text-sm font-bold text-emerald tracking-wider uppercase">
              Step {stepIndex + 1} of {totalSteps}
            </p>
            <span className="text-xs font-semibold px-3 py-1 bg-slate-100 text-slate-500 rounded-full uppercase tracking-wider">
              Internal Rep Form
            </span>
          </div>
        )}

        <AnimatePresence mode="wait">
          {/* STEP 0: LEAD NAME */}
          {currentStepId === 'lead' && (
            <motion.div key="lead" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-4">Lead Name</h2>
              <div className="relative max-w-md">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <User className="w-5 h-5 text-slate-400" />
                </div>
                <input 
                  type="text" 
                  value={formData.leadName}
                  onChange={(e) => updateForm('leadName', e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald/20 focus:border-emerald transition-all outline-none text-primary-navy font-medium text-base md:text-lg"
                  placeholder="e.g. John Smith or Acme Corp"
                />
              </div>
              <button 
                onClick={nextStep}
                disabled={!formData.leadName}
                className="mt-6 bg-emerald text-white px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-600 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                Continue <ArrowRight size={18} />
              </button>
            </motion.div>
          )}

          {/* STEP 1: TYPE */}
          {currentStepId === 'type' && (
            <motion.div key="type" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-4">Property Type</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: 'Commercial', icon: Factory },
                  { id: 'Residential', icon: HomeIcon }
                ].map((type) => (
                  <button
                    key={type.id}
                    onClick={() => { updateForm('propertyType', type.id); nextStep(); }}
                    className={`flex items-center gap-4 p-5 rounded-2xl border-2 text-left transition-all duration-200 ${
                      formData.propertyType === type.id ? 'border-emerald bg-emerald-light/30' : 'border-slate-100 hover:border-emerald/30 hover:bg-slate-50'
                    }`}
                  >
                    <div className={`p-3 rounded-xl ${formData.propertyType === type.id ? 'bg-emerald text-white' : 'bg-white text-slate-400 shadow-sm'}`}>
                      <type.icon className="w-6 h-6" />
                    </div>
                    <span className={`font-semibold text-lg ${formData.propertyType === type.id ? 'text-primary-navy' : 'text-slate-600'}`}>{type.id}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP 2: SPEND */}
          {currentStepId === 'spend' && (
            <motion.div key="spend" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-4">Monthly Spend</h2>
              <div className="relative max-w-md">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <PoundSterling className="w-5 h-5 text-slate-400" />
                </div>
                <input 
                  type="number" 
                  value={formData.monthlySpend}
                  onChange={(e) => updateForm('monthlySpend', e.target.value)}
                  className="w-full pl-12 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald/20 focus:border-emerald transition-all outline-none text-primary-navy font-medium text-base md:text-lg"
                  placeholder="e.g. 500"
                />
              </div>
              <button 
                onClick={nextStep}
                disabled={!formData.monthlySpend}
                className="mt-6 bg-emerald text-white px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-600 transition-all disabled:opacity-50 flex items-center gap-2"
              >
                Continue <ArrowRight size={18} />
              </button>
            </motion.div>
          )}

          {/* STEP: OWNERSHIP (Commercial) */}
          {currentStepId === 'ownership' && (
            <motion.div key="ownership" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-4">Ownership</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {['Owned', 'Leased'].map((opt) => (
                  <button
                    key={opt}
                    onClick={() => { updateForm('ownership', opt); nextStep(); }}
                    className={`p-4 rounded-2xl border-2 text-center transition-all duration-200 ${
                      formData.ownership === opt ? 'border-emerald bg-emerald-light/30 text-primary-navy' : 'border-slate-100 hover:border-emerald/30 hover:bg-slate-50 text-slate-600'
                    }`}
                  >
                    <span className="font-semibold text-base">{opt}</span>
                  </button>
                ))}
              </div>
            </motion.div>
          )}

          {/* STEP: LEASE DETAILS (Commercial) */}
          {currentStepId === 'lease' && (
            <motion.div key="lease" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-4">Lease Details</h2>
              <div className="space-y-5 max-w-md">
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">How long left on lease? (Years)</label>
                  <input 
                    type="text" 
                    value={formData.leaseLength}
                    onChange={(e) => updateForm('leaseLength', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl focus:bg-white focus:ring-2 focus:ring-emerald/20 outline-none"
                    placeholder="e.g. 5"
                  />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Permission from the owner?</label>
                  <div className="flex gap-4">
                    {['Yes', 'No'].map(opt => (
                      <button
                        key={opt}
                        onClick={() => updateForm('ownerPermission', opt)}
                        className={`flex-1 py-3 rounded-xl border-2 font-semibold ${formData.ownerPermission === opt ? 'border-emerald bg-emerald-light/30 text-primary-navy' : 'border-slate-200 text-slate-500'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>
              </div>
                <button 
                  onClick={nextStep}
                  disabled={!formData.leaseLength || !formData.ownerPermission}
                  className="mt-6 bg-emerald text-white px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-600 transition-all disabled:opacity-50"
                >
                  Continue
                </button>
              </motion.div>
            )}

            {/* STEP: ELECTRIC PHASE (Commercial) */}
            {currentStepId === 'electric' && (
              <motion.div key="electric" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-4">Electric Phase</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['Three Phase', 'Single Phase'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => { updateForm('electricPhase', opt); nextStep(); }}
                      className={`p-4 rounded-2xl border-2 text-center transition-all duration-200 flex items-center justify-center gap-3 ${
                        formData.electricPhase === opt ? 'border-emerald bg-emerald-light/30 text-primary-navy' : 'border-slate-100 hover:border-emerald/30 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      <Zap className={formData.electricPhase === opt ? 'text-emerald' : 'text-slate-400'} size={20} />
                      <span className="font-semibold text-base">{opt}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP: ROOF MATERIAL (Commercial) */}
            {currentStepId === 'roof_material' && (
              <motion.div key="roof_material" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-4">Roof Material</h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 gap-3 md:gap-4">
                  {[
                    { id: 'Tile', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/1/14/Roof_tiles_in_a_house.jpg/800px-Roof_tiles_in_a_house.jpg' },
                    { id: 'Metal', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/d/d4/Standing_Seam_Metal_Roof.jpg/800px-Standing_Seam_Metal_Roof.jpg' },
                    { id: 'Fiber Cement', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/4/4e/Fibre_cement_roof_slates.jpg/800px-Fibre_cement_roof_slates.jpg' },
                    { id: 'Asbestos', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/0/07/Asbestos_roofing.jpg/800px-Asbestos_roofing.jpg' },
                    { id: 'Felt', img: 'https://upload.wikimedia.org/wikipedia/commons/thumb/6/6c/Flat_roof_with_bitumen_felt.jpg/800px-Flat_roof_with_bitumen_felt.jpg' }
                  ].map((mat) => (
                    <button
                      key={mat.id}
                      onClick={() => { updateForm('roofMaterial', mat.id); nextStep(); }}
                      className={`relative overflow-hidden rounded-2xl border-4 text-left transition-all duration-200 h-28 md:h-32 group ${
                        formData.roofMaterial === mat.id ? 'border-emerald' : 'border-transparent hover:border-emerald/30'
                      }`}
                    >
                      <img src={mat.img} alt={mat.id} className="absolute inset-0 w-full h-full object-cover transition-transform duration-500 group-hover:scale-110" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/30 to-transparent" />
                      <div className="absolute bottom-3 left-3 text-white font-bold text-sm md:text-base">
                        {mat.id}
                      </div>
                      {formData.roofMaterial === mat.id && (
                        <div className="absolute top-2 right-2 bg-emerald text-white rounded-full p-1">
                          <CheckCircle2 size={14} />
                        </div>
                      )}
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP: ROOF CONDITION (Commercial) */}
            {currentStepId === 'roof_condition' && (
              <motion.div key="roof_condition" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-4">Roof Condition</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {[
                  { id: 'Good', icon: ShieldCheck, color: 'text-emerald' },
                  { id: 'Cracks/Leaks', icon: AlertTriangle, color: 'text-amber-500' }
                ].map((opt) => (
                    <button
                      key={opt.id}
                      onClick={() => { updateForm('roofCondition', opt.id); nextStep(); }}
                      className={`p-4 rounded-2xl border-2 text-center transition-all duration-200 flex flex-col items-center justify-center gap-3 ${
                        formData.roofCondition === opt.id ? 'border-emerald bg-emerald-light/30' : 'border-slate-100 hover:bg-slate-50'
                      }`}
                    >
                      <opt.icon className={`w-6 h-6 md:w-8 md:h-8 ${opt.color}`} />
                      <span className="font-semibold text-base text-primary-navy">{opt.id}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP: PAYMENT OPTION (Commercial) */}
            {currentStepId === 'payment' && (
              <motion.div key="payment" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-4">Payment Options</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  {['CAPEX', 'Finance'].map((opt) => (
                    <button
                      key={opt}
                      onClick={() => { updateForm('paymentOption', opt); nextStep(); }}
                      className={`p-5 rounded-2xl border-2 text-center transition-all duration-200 flex flex-col items-center gap-3 ${
                        formData.paymentOption === opt ? 'border-emerald bg-emerald-light/30 text-primary-navy' : 'border-slate-100 hover:border-emerald/30 hover:bg-slate-50 text-slate-600'
                      }`}
                    >
                      <CreditCard className={formData.paymentOption === opt ? 'text-emerald' : 'text-slate-400'} size={28} />
                      <span className="font-bold text-lg">{opt}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* STEP: BILLS (Commercial) */}
            {currentStepId === 'bills_commercial' && (
              <motion.div key="bills_commercial" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
                <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-4">Bill Details</h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Energy Supplier</label>
                  <input type="text" value={formData.energySupplier} onChange={(e) => updateForm('energySupplier', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald/20" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Tariff Name</label>
                  <input type="text" value={formData.tariffName} onChange={(e) => updateForm('tariffName', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald/20" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Unit Rate Day (p/kWh)</label>
                  <input type="text" value={formData.unitRateDay} onChange={(e) => updateForm('unitRateDay', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald/20" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Unit Rate Night (p/kWh)</label>
                  <input type="text" value={formData.unitRateNight} onChange={(e) => updateForm('unitRateNight', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald/20" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Annual Consumption (kWh)</label>
                  <input type="text" value={formData.annualConsumption} onChange={(e) => updateForm('annualConsumption', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald/20" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Contract End Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-3 top-3.5 w-5 h-5 text-slate-400 pointer-events-none" />
                    <input type="date" value={formData.contractEndDate} onChange={(e) => updateForm('contractEndDate', e.target.value)} className="w-full pl-10 pr-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald/20" />
                  </div>
                </div>
              </div>
              <button onClick={nextStep} className="bg-emerald text-white px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-600 transition-all flex items-center gap-2 mt-4">
                Continue <ArrowRight size={18} />
              </button>
            </motion.div>
          )}

          {/* STEP: BILLS (Residential) */}
          {currentStepId === 'bills_residential' && (
            <motion.div key="bills_residential" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-4">Energy Details</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-5">
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Energy Supplier</label>
                  <input type="text" value={formData.energySupplier} onChange={(e) => updateForm('energySupplier', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald/20" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Tariff Name</label>
                  <input type="text" value={formData.tariffName} onChange={(e) => updateForm('tariffName', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald/20" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Unit Rate Day (p/kWh)</label>
                  <input type="text" value={formData.unitRateDay} onChange={(e) => updateForm('unitRateDay', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald/20" />
                </div>
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Unit Rate Night (p/kWh)</label>
                  <input type="text" value={formData.unitRateNight} onChange={(e) => updateForm('unitRateNight', e.target.value)} className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald/20" />
                </div>
              </div>
              <button onClick={nextStep} className="bg-emerald text-white px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-600 transition-all flex items-center gap-2 mt-4">
                Continue <ArrowRight size={18} />
              </button>
            </motion.div>
          )}

          {/* STEP: FUNDING ELIGIBILITY (Residential) */}
          {currentStepId === 'funding' && (
            <motion.div key="funding" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-4">Funding Eligibility</h2>
              <div className="space-y-4 max-w-lg mb-6">
                
                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">Property Nation</label>
                  <div className="grid grid-cols-3 gap-3">
                    {['England', 'Wales', 'Scotland'].map(opt => (
                      <button
                        key={opt}
                        onClick={() => updateForm('nation', opt)}
                        className={`py-2.5 rounded-xl border-2 font-semibold text-sm ${formData.nation === opt ? 'border-emerald bg-emerald-light/30 text-primary-navy' : 'border-slate-200 text-slate-500'}`}
                      >
                        {opt}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2 flex justify-between">
                    <span>Client Birth Year</span>
                    {calculatedAge && <span className="text-emerald font-bold bg-emerald-light/50 px-2 py-0.5 rounded">Age: {calculatedAge}</span>}
                  </label>
                  <select 
                    value={formData.birthYear} 
                    onChange={(e) => updateForm('birthYear', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald/20 font-medium"
                  >
                    <option value="">Select Year</option>
                    {Array.from({length: 100}, (_, i) => currentYear - i).map(year => (
                      <option key={year} value={year}>{year}</option>
                    ))}
                  </select>
                </div>

                {[
                  { key: 'incomeBelow35k', label: 'Is household income below £35k?' },
                  { key: 'hasDisabilities', label: 'Does the client have any disabilities?' },
                  { key: 'socialHousing', label: 'Is the client in social housing?' },
                  { key: 'receivesBenefits', label: 'Does the household receive a qualifying benefit?' }
                ].map(q => (
                  <div key={q.key}>
                    <label className="block text-sm font-bold text-slate-500 mb-2">{q.label}</label>
                    <div className="flex gap-4">
                      {['Yes', 'No'].map(opt => (
                        <button
                          key={opt}
                          onClick={() => updateForm(q.key, opt)}
                          className={`flex-1 py-2.5 rounded-xl border-2 font-semibold ${formData[q.key as keyof typeof formData] === opt ? 'border-emerald bg-emerald-light/30 text-primary-navy' : 'border-slate-200 text-slate-500'}`}
                        >
                          {opt}
                        </button>
                      ))}
                    </div>
                  </div>
                ))}

                <div>
                  <label className="block text-sm font-bold text-slate-500 mb-2">EPC Rating</label>
                  <select
                    value={formData.epcBand}
                    onChange={(e) => updateForm('epcBand', e.target.value)}
                    className="w-full px-4 py-3 bg-slate-50 border border-slate-200 rounded-xl outline-none focus:ring-2 focus:ring-emerald/20 font-medium"
                  >
                    <option value="">Select band</option>
                    {['A', 'B', 'C', 'D', 'E', 'F', 'G', 'Not known'].map(band => (
                      <option key={band} value={band}>
                        {band === 'Not known' ? 'Not known / no EPC' : `Band ${band}`}
                      </option>
                    ))}
                  </select>
                </div>

              </div>
              <button
                onClick={nextStep}
                disabled={!formData.nation}
                className="bg-emerald text-white px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-600 transition-all flex items-center gap-2 disabled:opacity-50"
              >
                Continue <ArrowRight size={18} />
              </button>
            </motion.div>
          )}

          {/* STEP: FUNDING SCHEMES (Residential) */}
          {currentStepId === 'schemes' && (
            <motion.div key="schemes" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-1">Funding Schemes</h2>
              <p className="text-xs md:text-sm text-slate-500 mb-5">
                Based on the answers given for this property. Review these with the client before submitting.
              </p>

              <div className="space-y-3">
                {schemes.map(scheme => (
                  <div
                    key={scheme.id}
                    className={`rounded-2xl border-2 p-4 ${scheme.eligible ? 'border-emerald bg-emerald-light/20' : 'border-slate-200 bg-slate-50'}`}
                  >
                    <div className="flex items-start gap-3">
                      <div className={`mt-0.5 w-6 h-6 rounded-full flex items-center justify-center shrink-0 ${scheme.eligible ? 'bg-emerald text-white' : 'bg-slate-300 text-white'}`}>
                        {scheme.eligible ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
                      </div>
                      <div className="min-w-0 flex-1">
                        <div className="flex flex-wrap items-center gap-2">
                          <h3 className="font-bold text-primary-navy text-base md:text-lg">{scheme.name}</h3>
                          <span className={`text-[10px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full ${scheme.eligible ? 'bg-emerald text-white' : 'bg-slate-200 text-slate-600'}`}>
                            {scheme.eligible ? 'Likely eligible' : 'Not eligible'}
                          </span>
                        </div>
                        <p className="text-xs md:text-sm text-slate-500 mt-1">{scheme.tagline}</p>
                        <ul className="mt-2 space-y-1">
                          {scheme.reasons.map((reason, i) => (
                            <li key={i} className="flex gap-2 text-xs md:text-sm text-slate-600">
                              <span className="text-slate-300">•</span>
                              <span>{reason}</span>
                            </li>
                          ))}
                        </ul>
                        {scheme.caveat && (
                          <p className="mt-2 text-xs font-medium text-amber-600">{scheme.caveat}</p>
                        )}
                      </div>
                    </div>
                  </div>
                ))}
              </div>

              <div className="mt-4 rounded-xl bg-slate-50 border border-slate-200 p-3">
                <p className="text-xs text-slate-500">
                  Indicative only. Final eligibility is confirmed by the installer's survey and the energy supplier's decision.
                </p>
              </div>

              <button onClick={nextStep} className="mt-5 bg-emerald text-white px-6 py-2.5 rounded-xl font-bold hover:bg-emerald-600 transition-all flex items-center gap-2">
                Continue <ArrowRight size={18} />
              </button>
            </motion.div>
          )}

          {/* STEP: DECLARATION */}
          {currentStepId === 'declaration' && (
            <motion.div key="declaration" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.3 }}>
              <h2 className="text-xl md:text-2xl font-bold text-primary-navy mb-4">Final Declaration</h2>
              
              <div 
                className={`p-5 rounded-2xl border-2 cursor-pointer transition-all ${formData.declaration ? 'border-emerald bg-emerald-light/20' : 'border-slate-200 hover:border-emerald/30'}`}
                onClick={() => updateForm('declaration', !formData.declaration)}
              >
                <div className="flex items-start gap-4">
                  <div className={`mt-0.5 w-6 h-6 rounded border-2 flex items-center justify-center shrink-0 ${formData.declaration ? 'border-emerald bg-emerald' : 'border-slate-300'}`}>
                    {formData.declaration && <CheckCircle2 className="w-4 h-4 text-white" />}
                  </div>
                  <p className="font-medium text-slate-700 text-sm md:text-base leading-relaxed">
                    "I confirm that I have checked the unit on Google earth and confirmed with the client the address on CRM is correct"
                  </p>
                </div>
              </div>

              <div className="mt-6">
                <button 
                  onClick={handleSubmit} 
                  disabled={isSubmitting || !formData.declaration}
                  className="w-full bg-primary-navy text-white py-3 md:py-4 rounded-xl font-bold text-base md:text-lg hover:bg-primary-dark transition-all shadow-soft flex justify-center items-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <><Loader2 className="animate-spin" size={20} /> Submitting...</>
                  ) : (
                    <>Submit Questionnaire <CheckCircle2 size={20} /></>
                  )}
                </button>
              </div>
            </motion.div>
          )}

          {/* STEP: SUCCESS */}
          {currentStepId === 'success' && (
            <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="text-center py-8 md:py-12">
              <div className="w-16 h-16 md:w-20 md:h-20 bg-emerald-light rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                <CheckCircle2 className="w-8 h-8 md:w-10 md:h-10 text-emerald" />
              </div>
              <h2 className="text-2xl md:text-3xl font-bold text-primary-navy mb-4">Successfully Submitted</h2>
              <p className="text-base md:text-lg text-slate-600 mb-8 max-w-md mx-auto">
                The questionnaire data has been securely emailed to bills@openenergyservices.co.uk.
              </p>
              <button 
                onClick={() => window.location.reload()}
                className="bg-slate-100 text-slate-600 px-6 py-2.5 rounded-xl font-bold hover:bg-slate-200 transition-all"
              >
                Start New Questionnaire
              </button>
            </motion.div>
          )}

        </AnimatePresence>

        {/* Navigation Buttons (Bottom) */}
        {stepIndex > 0 && currentStepId !== 'success' && (
          <div className="mt-10 pt-6 border-t border-slate-100 flex justify-start">
            <button 
              onClick={prevStep}
              className="flex items-center gap-2 text-slate-500 font-bold hover:text-primary-navy transition-colors px-4 py-2 bg-slate-50 rounded-lg hover:bg-slate-100"
            >
              <ArrowLeft size={18} /> Back
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
