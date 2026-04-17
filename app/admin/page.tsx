"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { 
  Package, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  MapPin, 
  Phone, 
  Trash2,
  RefreshCw
} from 'lucide-react';
import Button from '@/components/ui/Button';

const STATUS_SEQUENCE = [
  'Pending', 
  'Confirmed', 
  'Pickup Scheduled', 
  'Washing', 
  'Drying', 
  'Out for Delivery', 
  'Completed'
];

export default function AdminDashboard() {
  const [bookings, setBookings] = useState<any[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [selectedReceipt, setSelectedReceipt] = useState<string | null>(null);

  const fetchBookings = async () => {
    setIsLoading(true);
    try {
      const res = await fetch('/api/bookings');
      if (res.ok) {
        const data = await res.json();
        setBookings(data);
      }
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBookings();
  }, []);

  const getNextStatus = (current: string) => {
    const idx = STATUS_SEQUENCE.indexOf(current);
    if (idx !== -1 && idx < STATUS_SEQUENCE.length - 1) {
      return STATUS_SEQUENCE[idx + 1];
    }
    return null;
  };

  const updateStatus = async (id: string, newStatus: string) => {
    try {
      const res = await fetch(`/api/bookings/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ status: newStatus }),
      });
      if (res.ok) {
        setBookings(bookings.map(b => b._id === id ? { ...b, status: newStatus } : b));
      }
    } catch (error) {
      console.error(error);
    }
  };

  const deleteBooking = async (id: string) => {
    if (!confirm('Are you sure you want to delete this booking?')) return;
    try {
      const res = await fetch(`/api/bookings/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setBookings(bookings.filter(b => b._id !== id));
      }
    } catch (error) {
      console.error(error);
    }
  };

  const filteredBookings = filter === 'All' 
    ? bookings 
    : bookings.filter(b => b.status === filter);

  const stats = {
    total: bookings.length,
    active: bookings.filter(b => !['Completed', 'Cancelled'].includes(b.status)).length,
    revenue: bookings.reduce((acc, b) => b.status === 'Completed' ? acc + (b.total || 0) : acc, 0),
    growth: bookings.filter(b => b.status === 'Completed').length,
  };

  return (
    <div className="min-h-screen bg-background pt-32 pb-20 font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 gap-6">
          <div>
            <h1 className="text-4xl font-black text-gray-900 tracking-tighter mb-2 text-primary">Logistics Hub</h1>
            <p className="text-gray-500 font-bold uppercase tracking-widest text-[10px]">Command & Control Center</p>
          </div>
          <Button onClick={fetchBookings} variant="outline" size="sm" className="bg-white border-gray-100 rounded-xl px-6">
            <RefreshCw className={`mr-2 h-4 w-4 ${isLoading ? 'animate-spin' : ''}`} />
            Sync Server
          </Button>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-16">
          {[
            { label: 'Total Orders', value: stats.total, icon: <Package />, color: 'bg-primary' },
            { label: 'Active Pipeline', value: stats.active, icon: <Clock />, color: 'bg-yellow-400' },
            { label: 'Completed', value: stats.growth, icon: <CheckCircle2 />, color: 'bg-green-500' },
            { label: 'Net Revenue', value: `₱${stats.revenue.toLocaleString()}`, icon: <TrendingUp />, color: 'bg-accent font-black' },
          ].map((stat, i) => (
            <div key={i} className="bg-white p-8 rounded-[2rem] shadow-xl border border-gray-50 flex items-center space-x-6">
              <div className={`${stat.color} w-16 h-16 rounded-[1.25rem] flex items-center justify-center text-white shadow-lg`}>
                {React.cloneElement(stat.icon as React.ReactElement<any>, { className: 'h-7 w-7' })}
              </div>
              <div>
                <p className="text-[10px] font-black text-gray-400 uppercase tracking-widest leading-none mb-2">{stat.label}</p>
                <p className="text-3xl font-black text-gray-900 leading-none tracking-tighter">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Filter Tabs */}
        <div className="flex flex-wrap gap-2 mb-10 bg-gray-100/50 p-2 rounded-2xl w-fit">
          {['All', ...STATUS_SEQUENCE, 'Cancelled'].map((t) => (
            <button
              key={t}
              onClick={() => setFilter(t)}
              className={`px-6 py-2.5 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === t ? 'bg-white text-primary shadow-sm ring-1 ring-gray-100' : 'text-gray-400 hover:text-gray-600'}`}
            >
              {t}
            </button>
          ))}
        </div>

        {/* Bookings Table */}
        <div className="bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-gray-50/50">
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Order & Billing</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Schedule</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Payment</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400">Status</th>
                  <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-gray-400 text-right">Process</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-50">
                {isLoading ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-32 text-center text-gray-400 font-bold italic">Pulling manifest...</td>
                  </tr>
                ) : filteredBookings.length === 0 ? (
                  <tr>
                    <td colSpan={5} className="px-8 py-32 text-center text-gray-400 font-bold">Logistics manifest is empty.</td>
                  </tr>
                ) : (
                  filteredBookings.map((booking) => (
                    <tr key={booking._id} className="hover:bg-gray-50/20 transition-colors group">
                      <td className="px-8 py-8">
                        <div className="font-black text-gray-900 text-lg tracking-tight mb-1">{booking.service}</div>
                        <div className="flex items-center gap-2">
                           <span className="text-primary font-black text-xs tracking-tighter">₱{(booking.total || booking.price).toLocaleString()}</span>
                           {booking.discount > 0 && <span className="text-[10px] font-bold text-accent">(-₱{booking.discount})</span>}
                        </div>
                        <div className="text-[10px] font-black text-gray-400 uppercase mt-2 tracking-widest">{booking.weight} kg load</div>
                      </td>
                      <td className="px-8 py-8">
                        <div className="flex items-center text-gray-400 text-[10px] font-black uppercase tracking-widest mb-2">
                          <Clock className="h-3 w-3 mr-2 text-primary" /> {new Date(booking.pickupDate).toLocaleDateString()}
                        </div>
                        <div className="text-gray-900 font-black tracking-tight text-sm">{booking.pickupTime}</div>
                      </td>
                      <td className="px-8 py-8">
                        <div className="space-y-2">
                          <span className={`px-3 py-1 rounded-lg text-[9px] font-black uppercase border ${booking.paymentMethod === 'GCash' ? 'border-primary text-primary bg-primary/5' : 'border-gray-200 text-gray-400'}`}>
                            {booking.paymentMethod}
                          </span>
                          {booking.receiptImage && (
                            <button 
                              onClick={() => setSelectedReceipt(booking.receiptImage)}
                              className="block text-[9px] font-black text-accent uppercase underline hover:text-accent/80"
                            >
                              View Receipt
                            </button>
                          )}
                        </div>
                      </td>
                      <td className="px-8 py-8">
                        <span className={`
                          px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest
                          ${booking.status === 'Pending' ? 'bg-gray-100 text-gray-500' : ''}
                          ${booking.status === 'Confirmed' ? 'bg-blue-100 text-blue-600' : ''}
                          ${['Washing', 'Drying'].includes(booking.status) ? 'bg-yellow-100 text-yellow-600' : ''}
                          ${booking.status === 'Out for Delivery' ? 'bg-purple-100 text-purple-600' : ''}
                          ${booking.status === 'Completed' ? 'bg-green-100 text-green-600' : ''}
                          ${booking.status === 'Cancelled' ? 'bg-red-50 text-red-500' : ''}
                        `}>
                          {booking.status}
                        </span>
                      </td>
                      <td className="px-8 py-8 text-right">
                        <div className="flex justify-end items-center space-x-3">
                          {getNextStatus(booking.status) && (
                            <Button 
                              size="sm" 
                              onClick={() => updateStatus(booking._id, getNextStatus(booking.status)!)} 
                              className="bg-primary hover:bg-primary/90 rounded-xl px-5 text-[10px] uppercase font-black tracking-widest shadow-lg shadow-primary/20"
                            >
                              Next Stage
                            </Button>
                          )}
                          <button 
                            onClick={() => deleteBooking(booking._id)}
                            className="p-3 text-gray-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
                          >
                            <Trash2 className="h-5 w-5" />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Receipt Modal */}
        {selectedReceipt && (
          <div className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
            <div className="bg-white p-4 rounded-3xl max-w-2xl w-full relative">
              <button 
                onClick={() => setSelectedReceipt(null)}
                className="absolute -top-12 right-0 text-white font-black uppercase tracking-widest text-xs hover:text-primary transition-colors flex items-center"
              >
                Close Visual <CheckCircle2 className="ml-2 h-5 w-5" />
              </button>
              <div className="w-full aspect-[3/4] relative overflow-hidden rounded-2xl bg-gray-100 border-4 border-gray-50">
                <Image 
                  src={selectedReceipt} 
                  alt="Receipt" 
                  fill 
                  className="object-contain"
                />
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
