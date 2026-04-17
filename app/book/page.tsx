"use client";

import React, { useState } from 'react';
import Image from 'next/image';
import { 
  WashingMachine, 
  MapPin, 
  Calendar, 
  Clock, 
  ArrowLeft, 
  ArrowRight, 
  CheckCircle2, 
  CreditCard,
  ShieldCheck
} from 'lucide-react';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';

const SERVICES = [
  { id: 'wash-fold', name: 'Wash & Fold', price: 80, unit: 'kg' },
  { id: 'dry-clean', name: 'Dry Clean', price: 150, unit: 'item' },
  { id: 'ironing', name: 'Ironing', price: 50, unit: 'item' },
  { id: 'premium', name: 'Premium Wash', price: 120, unit: 'kg' },
];

const TIME_SLOTS = [
  '09:00 AM - 11:00 AM',
  '11:00 AM - 01:00 PM',
  '01:00 PM - 03:00 PM',
  '03:00 PM - 05:00 PM',
  '05:00 PM - 07:00 PM',
];

export default function BookingPage() {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    service: '',
    weight: '1',
    pickupDate: '',
    pickupTime: '',
    address: '',
    notes: '',
    promoCode: '',
    paymentMethod: 'Cash on Delivery',
    receiptImage: '',
    logisticsMethod: 'delivery', // 'delivery' or 'store'
  });
  
  const [discount, setDiscount] = useState(0);
  const [deliveryFee, setDeliveryFee] = useState(50);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const selectedService = SERVICES.find(s => s.id === formData.service);
  const basePrice = selectedService ? selectedService.price * parseFloat(formData.weight || '0') : 0;
  
  // Dynamic delivery fee based on method
  const currentDeliveryFee = formData.logisticsMethod === 'delivery' ? 50 : 0;
  const totalPrice = basePrice + currentDeliveryFee - discount;

  const nextStep = () => setStep(prev => prev + 1);
  const prevStep = () => setStep(prev => prev - 1);

  const applyPromoCode = () => {
    if (formData.promoCode === 'FIRST10') {
      setDiscount(basePrice * 0.1);
      alert('Promo Applied: 10% Discount!');
    } else if (formData.promoCode === 'FREEDEL') {
      setDeliveryFee(0);
      alert('Promo Applied: Free Delivery!');
    } else {
      alert('Invalid Promo Code');
    }
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setFormData({ ...formData, receiptImage: reader.result as string });
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    try {
      const res = await fetch('/api/bookings', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          service: selectedService?.name,
          price: basePrice,
          deliveryFee: currentDeliveryFee,
          discount,
          total: totalPrice,
          logisticsMethod: formData.logisticsMethod,
          pickupDate: new Date(formData.pickupDate),
        }),
      });

      if (res.ok) {
        setIsSuccess(true);
      } else {
        alert('Something went wrong. Please try again.');
      }
    } catch (error) {
      console.error(error);
      alert('Error submitting booking.');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isSuccess) {
    return (
      <div className="min-h-screen pt-32 pb-20 flex items-center justify-center bg-background">
        <div className="max-w-md w-full bg-white rounded-[3rem] p-16 text-center shadow-2xl border border-gray-100 animate-in zoom-in duration-500">
          <div className="w-24 h-24 bg-accent/10 text-accent rounded-[2rem] flex items-center justify-center mx-auto mb-10">
            <CheckCircle2 className="h-12 w-12" />
          </div>
          <h2 className="text-4xl font-black mb-4 text-gray-900 leading-tight tracking-tighter">Salamat sa inyong Order!</h2>
          <p className="text-gray-500 font-medium mb-10 leading-relaxed">
            {formData.logisticsMethod === 'delivery' 
              ? 'Naka-queue na ang inyong pickup. Susunduin namin ang inyong labada sa itinakdang oras.' 
              : 'Hihintayin namin kayo sa aming shop para sa inyong drop-off. See you there!'}
          </p>
          <Button onClick={() => window.location.href = '/'} className="w-full py-5 rounded-2xl shadow-xl shadow-primary/20">
            Bumalik sa Home
          </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 pb-20 bg-background font-sans">
      {/* Visual Banner */}
      <div className="relative h-64 md:h-80 w-full mb-12 overflow-hidden">
        <Image 
          src="/images/booking-banner.png" 
          alt="Clean Linens"
          fill
          className="object-cover opacity-60"
          priority
        />
        <div className="absolute inset-0 bg-gradient-to-b from-background via-transparent to-background" />
        <div className="absolute inset-0 flex items-center justify-center">
          <div className="text-center">
            <h1 className="text-5xl md:text-7xl font-black text-gray-900 tracking-tighter mb-4 translate-y-4">Confirm Order</h1>
            <p className="text-gray-500 font-bold uppercase tracking-[0.3em] text-[10px] sm:text-xs">Professional Grade Laundry Logistics</p>
          </div>
        </div>
      </div>

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Progress Bar */}
        <div className="mb-12">
          <div className="flex justify-between items-end mb-6">
            <div className="hidden sm:block">
              <span className="text-primary font-black text-xs uppercase tracking-widest">Step {step} of 5</span>
              <div className="text-2xl font-black text-gray-900 leading-none mt-1">
                {step === 1 && 'Piliin ang Service'}
                {step === 2 && (formData.logisticsMethod === 'delivery' ? 'I-schedule ang Pickup' : 'I-schedule ang Drop-off')}
                {step === 3 && 'Details ng Logistics'}
                {step === 4 && 'Payment at Promo'}
                {step === 5 && 'I-review ang Order'}
              </div>
            </div>
            <div className="sm:hidden">
              <span className="text-primary font-black text-xs uppercase tracking-widest">Step {step}/5</span>
            </div>
          </div>
          <div className="h-3 w-full bg-white rounded-full overflow-hidden shadow-sm border border-gray-100">
            <div 
              className="h-full bg-primary transition-all duration-700 ease-out" 
              style={{ width: `${(step / 5) * 100}%` }}
            />
          </div>
        </div>


        <div className="bg-white rounded-[2.5rem] shadow-2xl overflow-hidden border border-gray-100">
          <div className="p-10 md:p-16">
            
            {/* Step 1: Service Selection */}
            {step === 1 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  {SERVICES.map((s) => (
                    <button
                      key={s.id}
                      onClick={() => setFormData({ ...formData, service: s.id })}
                      className={`
                        group p-8 rounded-3xl border-2 text-left transition-all duration-300
                        ${formData.service === s.id ? 'border-primary bg-primary/5 shadow-inner' : 'border-gray-50 hover:border-primary/20 hover:bg-gray-50/50'}
                      `}
                    >
                      <div className={`
                        w-14 h-14 rounded-2xl flex items-center justify-center mb-6 transition-colors
                        ${formData.service === s.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400 group-hover:bg-primary/10 group-hover:text-primary'}
                      `}>
                        <WashingMachine className="h-7 w-7" />
                      </div>
                      <h3 className="text-xl font-black mb-2 text-gray-900">{s.name}</h3>
                      <p className="text-primary font-black text-sm uppercase tracking-wider">₱{s.price} / {s.unit}</p>
                    </button>
                  ))}
                </div>
                
                {formData.service && (
                  <div className="bg-gray-50 p-8 rounded-3xl border border-gray-100 space-y-6">
                    <div className="flex justify-between items-center">
                      <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">
                        {selectedService?.unit === 'kg' ? 'Weight Estimation (kg)' : 'Number of Items'}
                      </label>
                      <span className="text-3xl font-black text-primary">
                        {formData.weight} <span className="text-xs font-bold text-gray-400 uppercase">{selectedService?.unit}</span>
                      </span>
                    </div>
                    <input 
                      type="range" 
                      min="1" 
                      max="20" 
                      step="1"
                      value={formData.weight}
                      onChange={(e) => setFormData({ ...formData, weight: e.target.value })}
                      className="w-full h-2 bg-gray-300 rounded-lg appearance-none cursor-pointer accent-primary"
                    />
                    <div className="flex justify-between text-[10px] text-gray-400 font-bold uppercase tracking-widest">
                      <span>Min 1{selectedService?.unit}</span>
                      <span>Max 20{selectedService?.unit}</span>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Step 2: Date & Time */}
            {step === 2 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
                  <div className="space-y-6">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">
                      {formData.logisticsMethod === 'delivery' ? 'Choose Pickup Date' : 'Choose Drop-off Date'}
                    </label>
                    <Input 
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={formData.pickupDate}
                      onChange={(e) => setFormData({ ...formData, pickupDate: e.target.value })}
                      className="text-lg py-4 px-6 rounded-2xl"
                    />
                  </div>
                  <div className="space-y-6">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Choose Time Window</label>
                    <div className="grid grid-cols-1 gap-4">
                      {TIME_SLOTS.map((slot) => (
                        <button
                          key={slot}
                          onClick={() => setFormData({ ...formData, pickupTime: slot })}
                          className={`
                            p-5 rounded-2xl border-2 text-sm font-black transition-all text-left flex items-center justify-between
                            ${formData.pickupTime === slot ? 'bg-primary text-white border-primary shadow-lg shadow-primary/20 transform scale-[1.02]' : 'bg-white border-gray-50 hover:border-primary/30 text-gray-500'}
                          `}
                        >
                          <div className="flex items-center">
                            <Clock className={`h-5 w-5 mr-4 ${formData.pickupTime === slot ? 'text-white' : 'text-primary'}`} />
                            {slot}
                          </div>
                          {formData.pickupTime === slot && <CheckCircle2 className="h-5 w-5 text-white" />}
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Step 3: Logistics Method & Address */}
            {step === 3 && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="space-y-8">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Paano ang setup ng Cargo?</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {[
                      { id: 'delivery', title: 'Sundo at Hatid', price: '₱50', icon: <Truck className="h-6 w-6" /> },
                      { id: 'store', title: 'I-drop off ko sa Shop', price: 'Libre', icon: <MapPin className="h-6 w-6" /> }
                    ].map((m) => (
                      <button
                        key={m.id}
                        onClick={() => setFormData({ ...formData, logisticsMethod: m.id as any })}
                        className={`
                          p-8 rounded-3xl border-2 text-left transition-all relative overflow-hidden group
                          ${formData.logisticsMethod === m.id ? 'border-primary bg-primary/5' : 'border-gray-50 hover:bg-gray-50'}
                        `}
                      >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${formData.logisticsMethod === m.id ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}`}>
                          {m.icon}
                        </div>
                        <h4 className="font-black text-gray-900">{m.title}</h4>
                        <p className="text-primary font-black text-xs uppercase tracking-widest mt-1">{m.price}</p>
                        {formData.logisticsMethod === m.id && (
                          <div className="absolute top-4 right-4 text-primary">
                            <CheckCircle2 size={20} />
                          </div>
                        )}
                      </button>
                    ))}
                  </div>
                </div>

                {formData.logisticsMethod === 'delivery' && (
                  <div className="space-y-6 animate-in fade-in slide-in-from-top-4 duration-300">
                    <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Saan susunduin ang labada?</label>
                    <Input 
                      placeholder="Enter full street address"
                      value={formData.address}
                      onChange={(e) => setFormData({ ...formData, address: e.target.value })}
                      className="text-xl py-5 px-8 rounded-2xl"
                    />
                  </div>
                )}

                <div className="space-y-6">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Mga Espesyal na Instruction (Optional)</label>
                  <textarea 
                    className="w-full px-8 py-6 rounded-3xl border-2 border-gray-50 bg-white text-gray-900 focus:ring-4 focus:ring-primary/10 focus:border-primary outline-none h-40 transition-all font-medium text-lg"
                    placeholder="e.g. Delicates in separate bag, handle with care..."
                    value={formData.notes}
                    onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                  />
                </div>
              </div>
            )}

            {/* Step 4: Payment & Promo */}
            {step === 4 && (
              <div className="space-y-12 animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="space-y-8">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Payment Strategy</label>
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    {['Cash on Delivery', 'GCash'].map((m) => (
                      <button
                        key={m}
                        onClick={() => setFormData({ ...formData, paymentMethod: m })}
                        className={`
                          p-8 rounded-3xl border-2 text-left transition-all
                          ${formData.paymentMethod === m ? 'border-primary bg-primary/5' : 'border-gray-50 hover:bg-gray-50'}
                        `}
                      >
                        <div className={`w-12 h-12 rounded-xl flex items-center justify-center mb-4 ${formData.paymentMethod === m ? 'bg-primary text-white' : 'bg-gray-100 text-gray-400'}`}>
                          {m === 'GCash' ? <ShieldCheck className="h-6 w-6" /> : <CreditCard className="h-6 w-6" />}
                        </div>
                        <h4 className="font-black text-gray-900">{m}</h4>
                      </button>
                    ))}
                  </div>
                </div>

                {formData.paymentMethod === 'GCash' && (
                  <div className="p-8 bg-blue-50 rounded-[2rem] border border-blue-100 flex flex-col md:flex-row items-center gap-8">
                    <div className="flex-1">
                      <h4 className="text-lg font-black text-blue-900 mb-2">Instant Verification</h4>
                      <p className="text-blue-700/70 text-sm font-medium leading-[1.6]">I-upload ang inyong GCash receipt screenshot para sa mas mabilis na pag-process. Account: 0912 345 6789</p>
                    </div>
                    <div className="w-full md:w-auto">
                      <label className="cursor-pointer bg-white border-2 border-blue-200 text-blue-600 px-8 py-4 rounded-2xl font-black text-sm uppercase tracking-widest hover:bg-blue-600 hover:text-white transition-all block text-center">
                        Upload Image
                        <input type="file" className="hidden" accept="image/*" onChange={handleImageUpload} />
                      </label>
                      {formData.receiptImage && <p className="text-[10px] text-blue-500 mt-2 text-center font-bold">Image Ready ✓</p>}
                    </div>
                  </div>
                )}

                <div className="space-y-6 pt-10 border-t border-gray-100">
                  <label className="text-xs font-black uppercase tracking-[0.2em] text-gray-400">Promo Activation</label>
                  <div className="flex gap-4">
                    <Input 
                      placeholder="Enter promo code (e.g. FIRST10)"
                      value={formData.promoCode}
                      onChange={(e) => setFormData({ ...formData, promoCode: e.target.value.toUpperCase() })}
                      className="text-lg py-4 px-6 rounded-2xl flex-grow"
                    />
                    <Button onClick={applyPromoCode} variant="outline" className="rounded-2xl px-8 border-2">I-apply ang Promo</Button>
                  </div>
                </div>
              </div>
            )}

            {/* Step 5: Summary */}
            {step === 5 && (
              <div className="space-y-10 animate-in fade-in slide-in-from-bottom-8 duration-500">
                <div className="bg-primary/5 rounded-[3rem] p-10 md:p-14 border border-primary/20 relative overflow-hidden">
                  <div className="absolute top-0 right-0 w-80 h-80 bg-primary/5 rounded-full -translate-y-1/2 translate-x-1/2" />
                  <h3 className="text-3xl font-black mb-10 border-b border-primary/10 pb-8 text-gray-900 tracking-tighter">Order Summary</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-12 relative z-10">
                    <div className="space-y-10">
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 leading-none">
                          {formData.logisticsMethod === 'delivery' ? 'Schedule ng Pickup' : 'Schedule ng Drop-off'}
                        </span>
                        <p className="text-xl font-black text-gray-900 mt-2">{formData.pickupDate} at {formData.pickupTime.split(' - ')[0]}</p>
                      </div>
                      <div>
                        <span className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 leading-none">Logistics</span>
                        <p className="text-xl font-black text-gray-900 mt-2">
                          {formData.logisticsMethod === 'delivery' ? 'Sundo at Hatid' : 'I-drop off sa Shop'}
                        </p>
                      </div>
                    </div>
                    <div className="space-y-6 bg-white/50 p-8 rounded-[2rem] backdrop-blur-sm">
                      <div className="flex justify-between text-sm font-bold text-gray-500">
                        <span>Base Price ({formData.weight} {selectedService?.unit})</span>
                        <span>₱{basePrice.toLocaleString()}</span>
                      </div>
                      <div className="flex justify-between text-sm font-bold text-gray-500">
                        <span>Logistics Fee</span>
                        <span>{currentDeliveryFee > 0 ? `₱${currentDeliveryFee}` : 'Libre'}</span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-sm font-bold text-accent">
                          <span>Promo Discount</span>
                          <span>-₱{discount}</span>
                        </div>
                      )}
                      <div className="pt-4 border-t border-gray-200 flex justify-between items-center">
                        <span className="font-black text-gray-900 text-lg">Total Due</span>
                        <span className="font-black text-primary text-3xl tracking-tighter">₱{totalPrice.toLocaleString()}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Navigation Buttons */}
            <div className="mt-16 flex items-center justify-between">
              {step > 1 ? (
                <button 
                  onClick={prevStep} 
                  className="flex items-center text-xs font-black uppercase tracking-widest text-gray-400 hover:text-primary transition-colors px-6"
                >
                  <ArrowLeft className="mr-3 h-5 w-5" /> Nakaraan
                </button>
              ) : <div />}
              
              {step < 5 ? (
                <Button 
                  onClick={nextStep} 
                  disabled={
                    (step === 1 && !formData.service) ||
                    (step === 2 && (!formData.pickupDate || !formData.pickupTime)) ||
                    (step === 3 && (formData.logisticsMethod === 'delivery' && !formData.address)) ||
                    (step === 4 && formData.paymentMethod === 'GCash' && !formData.receiptImage)
                  }
                  className="px-14 py-5 rounded-2xl shadow-xl shadow-primary/20"
                >
                  Susunod <ArrowRight className="ml-3 h-5 w-5" />
                </Button>
              ) : (
                <Button 
                  onClick={handleSubmit} 
                  isLoading={isSubmitting}
                  className="px-20 py-6 rounded-2xl bg-accent hover:bg-accent/90 shadow-2xl shadow-accent/40 text-lg"
                >
                  <CreditCard className="mr-3 h-6 w-6" /> I-confirm ang Order
                </Button>
              )}
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
