"use client";

import React from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { 
  CheckCircle2, 
  WashingMachine, 
  Clock, 
  Truck, 
  ShieldCheck, 
  Star,
  ChevronRight,
  ArrowRight,
  MapPin,
  Sparkles,
  Lock,
  MessageCircle,
  Award
} from 'lucide-react';
import Button from '@/components/ui/Button';
import TrustBar from '@/components/sections/TrustBar';

export default function Home() {
  const [bubbles, setBubbles] = React.useState<any[]>([]);

  React.useEffect(() => {
    // Generate bubbles only on client to avoid hydration mismatch
    const newBubbles = [...Array(6)].map(() => ({
      width: Math.random() * 300 + 100,
      height: Math.random() * 300 + 100,
      left: Math.random() * 100,
      top: Math.random() * 100,
      delay: Math.random() * 10,
      duration: Math.random() * 10 + 10
    }));
    setBubbles(newBubbles);
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background">
      {/* Hero Section */}
      <section className="relative h-[95vh] flex items-center pt-20 overflow-hidden">
        {/* Animated Background Elements */}
        <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none">
          {bubbles.map((bubble, i) => (
            <div 
              key={i}
              className="absolute bg-primary/10 rounded-full blur-3xl animate-float"
              style={{
                width: `${bubble.width}px`,
                height: `${bubble.height}px`,
                left: `${bubble.left}%`,
                top: `${bubble.top}%`,
                animationDelay: `${bubble.delay}s`,
                animationDuration: `${bubble.duration}s`
              }}
            />
          ))}
        </div>

        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-gradient-to-r from-background/90 via-background/40 to-transparent z-10 hidden md:block" />
          <div className="absolute inset-0 bg-gradient-to-b from-background/80 via-background/20 to-background/90 z-10 md:hidden" />
          <Image 
            src="/images/hero_premium.png" 
            alt="Modern Laundry Interior"
            fill
            className="object-cover object-right scale-110"
            priority
          />
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-20 w-full">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
            className="max-w-2xl"
          >
            <div className="inline-flex items-center space-x-2 bg-primary/10 text-primary px-4 py-2 rounded-full mb-8 border border-primary/20 backdrop-blur-sm shadow-sm shadow-primary/5">
              <Star className="h-4 w-4 fill-current" />
              <span className="text-xs font-bold uppercase tracking-widest italic">Maasahang Serbisyo sa Makati at BGC</span>
            </div>
            
            <h1 className="text-5xl sm:text-7xl md:text-8xl font-black text-gray-900 mb-6 md:mb-8 leading-[0.9] md:leading-none tracking-tighter">
              Malinis na Damit.<br />
              <span className="text-gradient">Hatid sa Pinto niyo.</span>
            </h1>
            
            <p className="text-lg md:text-xl text-gray-800 mb-10 md:mb-12 leading-relaxed max-w-lg font-semibold drop-shadow-sm px-1 md:px-0 text-balance">
              Kami na ang bahala sa labada niyo para may oras kayo sa mas mahalagang bagay. Pa-schedule na ng pickup sa loob ng ilang segundo.
            </p>
            
            <div className="flex flex-col space-y-8">
              <div className="flex flex-col sm:flex-row space-y-4 sm:space-y-0 sm:items-center bg-white p-2 sm:pr-2 rounded-3xl sm:rounded-full shadow-2xl shadow-primary/10 border border-gray-100 max-w-xl group focus-within:ring-4 focus-within:ring-primary/10 transition-all">
                <div className="flex-grow flex items-center px-6 py-3 border-b sm:border-b-0 sm:border-r border-gray-100">
                  <MapPin className="h-5 w-5 text-primary mr-3" />
                  <select className="bg-transparent text-gray-900 font-bold outline-none w-full cursor-pointer appearance-none">
                    <option>Piliin ang Area...</option>
                    <option>Makati City</option>
                    <option>BGC / Taguig</option>
                    <option>Mandaluyong</option>
                    <option>Pasay City</option>
                  </select>
                </div>
                <Link href="/book">
                  <Button size="lg" className="px-10 py-5 rounded-2xl sm:rounded-full shadow-xl shadow-primary/20 hover:scale-105 active:scale-95 transition-all duration-300 bg-primary group overflow-hidden relative w-full sm:w-auto">
                    <span className="relative z-10">Proceed Next</span>
                    <ArrowRight className="ml-2 h-5 w-5 relative z-10 group-hover:translate-x-1 transition-transform" />
                  </Button>
                </Link>
              </div>

              <div className="flex items-center space-x-6 px-2">
                <div className="flex -space-x-3">
                  {[1,2,3,4].map(i => (
                    <div key={i} className="w-10 h-10 rounded-full border-4 border-background bg-gray-200 overflow-hidden relative">
                      <Image src={`/images/team.png`} alt="User" fill className="object-cover" />
                    </div>
                  ))}
                  <div className="w-10 h-10 rounded-full border-4 border-background bg-primary flex items-center justify-center text-[10px] font-black text-white">
                    1k+
                  </div>
                </div>
                <div className="flex flex-col">
                  <div className="flex text-yellow-400">
                    {[1,2,3,4,5].map(i => <Star key={i} className="h-3 w-3 fill-current" />)}
                  </div>
                  <span className="text-xs font-bold text-gray-500 mt-1 uppercase tracking-widest">Trusted by 15k+ Households</span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Trust Bar */}
      <TrustBar />

      {/* Services Section */}
      <section id="services" className="py-32">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-20 gap-8">
            <div className="max-w-2xl">
              <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-4">Premium Selection</h2>
              <p className="text-5xl font-black text-gray-900 leading-tight">Expert care for your <br />entire wardrobe.</p>
            </div>
            <p className="text-gray-500 max-w-sm font-medium">
              From everyday wear to delicate specialty items, we offer both **Sundo at Hatid** service and easy **Drop-off** options.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                title: 'Wash, Dry & Fold',
                desc: 'Ang sulit na paraan para sa inyong weekly na labada. Malinis, tuyoy, at maayos na naka-tupi.',
                price: '₱80/kg',
                image: '/images/wash-fold.png',
                features: ['Premium Detergent', 'Fabric Conditioning', '24h Turnaround Time'],
                tag: 'Popular'
              },
              {
                title: 'Dry Cleaning',
                desc: 'Espesyal na pag-aalaga para sa inyong formal wear, gowns, at delicate na mga damit.',
                price: 'starts ₱150',
                image: '/images/dry-clean.png',
                features: ['Gentle Solvents', 'Pressed & Hangered', 'Stain Inspection'],
                tag: 'Premium'
              },
              {
                title: 'Plantsa Only',
                desc: 'Professional steam ironing para laging crisp at wrinkle-free ang inyong pormahan.',
                price: '₱50/item',
                image: '/images/ironing.png',
                features: ['Steam Treatment', 'Uniform Folding', 'Ready to Wear']
              }
            ].map((service, idx) => (
              <div key={idx} className="bg-white rounded-[2.5rem] shadow-xl border border-gray-100 flex flex-col items-start group hover:border-primary/20 transition-all duration-500 overflow-hidden relative">
                {service.tag && (
                  <div className="absolute top-6 right-6 z-20 bg-primary text-white text-[10px] font-black px-4 py-1.5 rounded-full uppercase tracking-widest shadow-lg shadow-primary/20">
                    {service.tag}
                  </div>
                )}
                <div className="relative w-full h-64 overflow-hidden">
                  <Image 
                    src={service.image} 
                    alt={service.title}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-white via-transparent to-transparent opacity-60" />
                </div>
                <div className="p-10 pt-6 flex flex-col flex-grow w-full">
                  <h3 className="text-3xl font-black mb-4 text-gray-900 tracking-tighter">{service.title}</h3>
                  <p className="text-gray-500 mb-8 leading-relaxed font-medium">
                    {service.desc}
                  </p>
                  <div className="text-primary font-black text-2xl mb-8 flex items-baseline">
                    {service.price}
                    <span className="text-xs font-bold text-gray-400 ml-2 uppercase tracking-widest italic">Guaranteed Clean</span>
                  </div>
                  <ul className="space-y-4 mb-10 flex-grow">
                    {service.features.map((f, i) => (
                      <li key={i} className="flex items-center text-sm font-bold text-gray-700">
                        <CheckCircle2 className="h-4 w-4 text-primary mr-3" />
                        {f}
                      </li>
                    ))}
                  </ul>
                  <Link href="/book" className="w-full">
                    <Button variant="outline" className="w-full py-5 text-sm font-black uppercase tracking-widest border-2 border-gray-100 hover:border-primary rounded-2xl">
                      I-Book ang Plan na ito
                    </Button>
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
      {/* Why Choose Us Section */}
      <section className="py-32 bg-gray-900 text-white rounded-[4rem] mx-4 md:mx-8 mb-24 relative overflow-hidden">
        <div className="absolute top-0 right-0 w-1/3 h-full bg-primary/5 blur-3xl rounded-full" />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 items-center">
            <div className="space-y-12">
              <div>
                <h2 className="text-primary font-bold uppercase tracking-[0.3em] text-[10px] mb-4">Authority & Quality</h2>
                <p className="text-5xl font-black leading-tight tracking-tighter">Bakit LaundroLink ang <span className="text-gradient">Pinagkakatiwalaan</span> ng Makati?</p>
              </div>
              
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-10">
                {[
                  { icon: <ShieldCheck className="text-primary" />, title: 'Full Guarantee', desc: 'Protected ang bawat item. Pag may nawala, papalitan namin.' },
                  { icon: <Sparkles className="text-blue-400" />, title: 'Premium Chemicals', desc: 'Eco-friendly and skin-safe detergents lang ang gamit namin.' },
                  { icon: <Lock className="text-emerald-400" />, title: 'Secure Handling', desc: 'Naka-barcode at naka-track ang labada mula pickup hanggang entrega.' },
                  { icon: <Award className="text-orange-400" />, title: 'Expert Team', desc: 'Trained professionals ang humahawak ng inyong delicate items.' }
                ].map((item, i) => (
                  <div key={i} className="space-y-3">
                    <div className="w-12 h-12 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center">
                      {item.icon}
                    </div>
                    <h4 className="text-xl font-black tracking-tight">{item.title}</h4>
                    <p className="text-gray-400 text-sm font-medium leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>

            <div className="relative">
              <div className="absolute -inset-4 bg-primary/20 blur-2xl rounded-full animate-pulse" />
              <div className="relative aspect-[4/5] rounded-[3rem] overflow-hidden border border-white/10 group">
                <Image 
                  src="/images/team.png" 
                  alt="Professional Laundry Team" 
                  fill 
                  className="object-cover group-hover:scale-105 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-transparent to-transparent" />
                <div className="absolute bottom-10 left-10">
                  <p className="text-2xl font-black mb-2">Ang Team Behind LaundroLink</p>
                  <p className="text-primary font-bold uppercase tracking-[0.2em] text-xs">Alagang Kapatid, Serbisyong Expert</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="py-24 bg-primary rounded-[3rem] mx-4 md:mx-8 mb-24 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-12 text-center">
            {[
              { val: '15k+', label: 'Orders' },
              { val: '24h', label: 'Mabilis na Serbisyo' },
              { val: '99%', label: 'Satisifed Clients' },
              { val: '12+', label: 'Drop-off Points' }
            ].map((stat, i) => (
              <div key={i}>
                <div className="text-5xl md:text-7xl font-black mb-4 leading-none">{stat.val}</div>
                <p className="text-white/40 uppercase tracking-[0.3em] font-black text-[10px]">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-32 bg-gray-50/50 rounded-[4rem] mb-24 border-y border-gray-100">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-primary font-bold uppercase tracking-[0.2em] text-xs mb-4">Feedback ng mga Suki</h2>
            <p className="text-5xl font-black text-gray-900 tracking-tighter">Bakit nila kami pinagkakatiwalaan?</p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {[
              {
                name: "Maria",
                area: "Poblacion, Makati",
                text: "Sobrang laking tulong! Malinis at mabango ang mga damit namin lagi. Hindi na kailangan mag-alala sa mga delicates. Sulit na sulit!",
                stars: 5
              },
              {
                name: "Juan",
                area: "Legaspi Village",
                text: "Napaka-convenient ng sundo at hatid service nila. Iiwan ko lang sa lobby, tapos malinis na babalik. Napaka-efficient talaga!",
                stars: 5
              },
              {
                name: "Elena",
                area: "Salcedo Village",
                text: "Maayos ang serbisyo at ramdam mo yung care sa mga damit. Yung mga puting damit namin, talagang malinis na ulit. Salamat, LaundroLink!",
                stars: 5
              }
            ].map((t, idx) => (
              <div key={idx} className="bg-white p-12 rounded-[3rem] shadow-xl shadow-gray-200/50 border border-gray-50 flex flex-col">
                <div className="flex text-yellow-400 mb-8 space-x-1">
                  {[...Array(t.stars)].map((_, i) => <Star key={i} className="h-5 w-5 fill-current" />)}
                </div>
                <p className="text-gray-700 text-lg font-medium leading-relaxed mb-10 flex-grow italic">
                  "{t.text}"
                </p>
                <div className="flex items-center">
                  <div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center text-primary font-bold mr-4">
                    {t.name[0]}
                  </div>
                  <div>
                    <div className="flex items-center space-x-2">
                       <h4 className="font-black text-gray-900">{t.name}</h4>
                       <CheckCircle2 className="h-4 w-4 text-emerald-500 fill-current" />
                    </div>
                    <p className="text-[10px] font-black uppercase tracking-widest text-gray-400">{t.area} • Verified Suki</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 md:py-32">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <h2 className="text-4xl sm:text-5xl md:text-7xl font-black text-gray-900 mb-8 md:mb-10 tracking-tighter leading-tight text-balance">Huwag nang patagalin ang labada.</h2>
          <Link href="/book">
            <Button size="lg" className="w-full sm:w-auto px-16 py-6 rounded-3xl text-xl shadow-2xl shadow-primary/40 bg-primary">
              Pa-Book Na!
            </Button>
          </Link>
          <p className="mt-8 text-gray-400 font-bold uppercase tracking-widest text-[10px] md:text-xs px-4">May 10% off sa inyong unang order! Code: FIRST10</p>
        </div>
      </section>
    </div>

  );
}

