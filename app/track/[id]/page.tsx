"use client";

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { 
  Package, 
  MapPin, 
  Calendar, 
  Clock, 
  ArrowLeft,
  ChevronRight,
  ShieldCheck,
  RefreshCw
} from 'lucide-react';
import Link from 'next/link';
import Button from '@/components/ui/Button';
import Timeline from '@/components/ui/Timeline';

export default function TrackingPage() {
  const { id } = useParams();
  const [booking, setBooking] = useState<any>(null);
  const [isLoading, setIsLoading] = useState(true);

  const fetchBooking = async () => {
    setIsLoading(true);
    try {
      const res = await fetch(`/api/bookings`);
      if (res.ok) {
        const bookings = await res.json();
        const found = bookings.find((b: any) => b._id === id);
        setBooking(found);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBooking();
  }, [id]);

  if (isLoading) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-background">
        <div className="text-center">
          <RefreshCw className="h-12 w-12 text-primary animate-spin mx-auto mb-6" />
          <p className="font-black text-gray-900 uppercase tracking-widest text-xs">Accessing Logistics Server...</p>
        </div>
      </div>
    );
  }

  if (!booking) {
    return (
      <div className="min-h-screen pt-32 flex items-center justify-center bg-background">
        <div className="text-center max-w-sm px-6">
          <div className="w-20 h-20 bg-gray-100 rounded-3xl flex items-center justify-center mx-auto mb-8">
            <ShieldCheck className="h-10 w-10 text-gray-400" />
          </div>
          <h1 className="text-3xl font-black text-gray-900 tracking-tighter mb-4">No Manifest Found</h1>
          <p className="text-gray-500 font-medium mb-10 leading-relaxed">The tracking ID provided does not match any current active orders in our systems.</p>
          <Link href="/">
            <Button className="w-full py-4 rounded-xl">Return to Fleet</Button>
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-24 pb-20 bg-background font-sans">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Navigation Head */}
        <div className="flex items-center space-x-4 mb-12">
          <Link href="/" className="p-3 bg-white border border-gray-100 rounded-xl text-gray-400 hover:text-primary transition-colors">
            <ArrowLeft className="h-5 w-5" />
          </Link>
          <div>
            <div className="flex items-center text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">
              <span>Logistics Flow</span>
              <ChevronRight className="h-3 w-3 mx-2" />
              <span className="text-primary">Live Tracking</span>
            </div>
            <h1 className="text-3xl font-black text-gray-900 tracking-tighter leading-none">Order manifest #{booking._id.slice(-6).toUpperCase()}</h1>
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-10">
          
          {/* Timeline Section */}
          <div className="lg:col-span-2 space-y-8">
            <div className="bg-white rounded-[2.5rem] shadow-2xl p-10 md:p-14 border border-gray-100">
              <div className="flex items-center justify-between mb-16">
                <div>
                  <h2 className="text-2xl font-black text-gray-900 tracking-tight">Active Progress</h2>
                  <p className="text-gray-500 font-medium text-sm mt-1">Real-time lifecycle monitoring</p>
                </div>
                <div className="bg-primary/5 px-5 py-2 rounded-full border border-primary/10">
                  <span className="text-primary font-black uppercase tracking-widest text-xs animate-pulse">Live Tracking</span>
                </div>
              </div>
              <Timeline currentStatus={booking.status} />
            </div>
          </div>

          {/* Details Sidebar */}
          <div className="space-y-8">
            {/* Quick Status Card */}
            <div className="bg-primary rounded-[2rem] p-8 text-white shadow-xl shadow-primary/20 relative overflow-hidden">
               <div className="absolute top-0 right-0 w-32 h-32 bg-white/5 rounded-full -translate-y-1/2 translate-x-1/2" />
               <h3 className="text-[10px] font-black uppercase tracking-widest mb-6 opacity-70">Current Stage</h3>
               <div className="flex items-center space-x-4 relative z-10">
                 <div className="w-14 h-14 bg-white/10 rounded-2xl flex items-center justify-center backdrop-blur-sm">
                   <Package className="h-7 w-7" />
                 </div>
                 <span className="text-2xl font-black tracking-tighter">{booking.status}</span>
               </div>
            </div>

            {/* Order Details */}
            <div className="bg-white rounded-[2rem] p-8 border border-gray-100 shadow-xl">
              <h3 className="text-[10px] font-black uppercase tracking-[0.2em] text-gray-400 mb-8">Manifest Details</h3>
              
              <div className="space-y-8">
                <div className="flex items-start">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center mr-4 text-primary">
                    <Calendar className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Pickup Date</span>
                    <span className="text-gray-900 font-black text-sm">{new Date(booking.pickupDate).toLocaleDateString()}</span>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center mr-4 text-primary">
                    <Clock className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Time Window</span>
                    <span className="text-gray-900 font-black text-sm">{booking.pickupTime}</span>
                  </div>
                </div>

                <div className="flex items-start">
                  <div className="w-10 h-10 bg-gray-50 rounded-xl flex items-center justify-center mr-4 text-primary">
                    <MapPin className="h-5 w-5" />
                  </div>
                  <div>
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400 block mb-1">Pickup Point</span>
                    <span className="text-gray-600 font-bold text-xs leading-relaxed">{booking.address}</span>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-10 border-t border-gray-50">
                 <div className="flex justify-between items-center mb-6">
                    <span className="text-[10px] font-black uppercase tracking-widest text-gray-400">Net Estimated</span>
                    <span className="text-2xl font-black text-primary tracking-tighter">₱{booking.total?.toLocaleString() || booking.price.toLocaleString()}</span>
                 </div>
                 <Link href="/">
                   <Button variant="outline" className="w-full rounded-xl py-3 text-xs font-black uppercase tracking-widest border-2">Back to Fleet</Button>
                 </Link>
              </div>
            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
