"use client";

import React, { useState, useEffect } from 'react';
import Image from 'next/image';
import { motion, AnimatePresence } from 'framer-motion';
import { useSession, signOut } from 'next-auth/react';
import { useRouter } from 'next/navigation';
import { 
  Package, 
  Clock, 
  CheckCircle2, 
  TrendingUp, 
  MapPin, 
  Phone, 
  Trash2,
  RefreshCw,
  Plus,
  Minus,
  AlertTriangle,
  Layers,
  Database,
  LayoutDashboard,
  Users,
  Settings,
  Search,
  Bell,
  MoreVertical,
  ChevronRight,
  Activity,
  LogOut,
  X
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
  const { data: session, status } = useSession();
  const router = useRouter();

  useEffect(() => {
    if (status === 'unauthenticated') {
      router.push('/login');
    } else if (status === 'authenticated' && (session?.user as any)?.role !== 'admin') {
      router.push('/');
    }
  }, [status, session, router]);
  const [bookings, setBookings] = useState<any[]>([]);
  const [inventory, setInventory] = useState<any[]>([]);
  const [activeTab, setActiveTab] = useState<'overview' | 'logistics' | 'inventory' | 'customers' | 'settings'>('overview');
  const [isLoading, setIsLoading] = useState(true);
  const [filter, setFilter] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedReceipt, setSelectedReceipt] = useState<string | null>(null);
  const [showItemModal, setShowItemModal] = useState(false);
  const [newItem, setNewItem] = useState({ name: '', quantity: 0, unit: 'pcs', minStock: 5, category: 'Supplies' });
  const [activities, setActivities] = useState<any[]>([
    { id: 1, type: 'order', text: 'New order #2948 received', time: '5m ago', icon: <Package className="h-4 w-4" /> },
    { id: 2, type: 'inventory', text: 'Liquid Soap reached low stock', time: '1h ago', icon: <AlertTriangle className="h-4 w-4" /> },
    { id: 3, type: 'system', text: 'Server sync completed successfully', time: '2h ago', icon: <RefreshCw className="h-4 w-4" /> },
  ]);

  const fetchData = async () => {
    setIsLoading(true);
    try {
      const [bookingsRes, inventoryRes] = await Promise.all([
        fetch('/api/bookings'),
        fetch('/api/inventory')
      ]);
      
      if (bookingsRes.ok) setBookings(await bookingsRes.json());
      if (inventoryRes.ok) setInventory(await inventoryRes.json());
    } catch (error) {
      console.error(error);
    } finally {
      setIsLoading(false);
    }
  };

  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
    fetchData();
  }, []);

  const fetchBookings = fetchData; // Keep original name for compatibility if needed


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

  // Inventory Logic
  const updateStock = async (id: string, newQuantity: number) => {
    try {
      const res = await fetch(`/api/inventory/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ quantity: Math.max(0, newQuantity) }),
      });
      if (res.ok) {
        setInventory(inventory.map(item => item._id === id ? { ...item, quantity: Math.max(0, newQuantity) } : item));
      }
    } catch (error) {
      console.error(error);
    }
  };

  const addInventoryItem = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('/api/inventory', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(newItem),
      });
      if (res.ok) {
        const item = await res.json();
        setInventory([...inventory, item]);
        setShowItemModal(false);
        setNewItem({ name: '', quantity: 0, unit: 'pcs', minStock: 5, category: 'Supplies' });
      }
    } catch (error) {
      console.error(error);
    }
  };

  const deleteInventoryItem = async (id: string) => {
    if (!confirm('Delete this item from supplies?')) return;
    try {
      const res = await fetch(`/api/inventory/${id}`, { method: 'DELETE' });
      if (res.ok) {
        setInventory(inventory.filter(item => item._id !== id));
      }
    } catch (error) {
      console.error(error);
    }
  };


  const filteredBookings = (filter === 'All' ? bookings : bookings.filter(b => b.status === filter))
    .filter(b => b.service.toLowerCase().includes(searchQuery.toLowerCase()) || 
                b.address.toLowerCase().includes(searchQuery.toLowerCase()));

  const filteredInventory = inventory.filter(i => 
    i.name.toLowerCase().includes(searchQuery.toLowerCase()) || 
    i.category.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const stats = {
    total: bookings.length,
    active: bookings.filter(b => !['Completed', 'Cancelled'].includes(b.status)).length,
    revenue: bookings.reduce((acc, b) => b.status === 'Completed' ? acc + (b.total || 0) : acc, 0),
    growth: bookings.filter(b => b.status === 'Completed').length,
    lowStock: inventory.filter(i => i.quantity <= i.minStock).length,
  };

  const navItems = [
    { id: 'overview', label: 'Overview', icon: <LayoutDashboard /> },
    { id: 'logistics', label: 'Logistics', icon: <Layers /> },
    { id: 'inventory', label: 'Inventory', icon: <Database /> },
    { id: 'customers', label: 'Customers', icon: <Users /> },
    { id: 'settings', label: 'Settings', icon: <Settings /> },
  ];

  return (
    <div className="min-h-screen bg-[#F8FAFC] font-sans flex">
      {/* Professional Sidebar */}
      <aside className="w-72 bg-white border-r border-slate-200 sticky top-0 h-screen flex flex-col pt-8 pb-10 px-6 z-40 hidden md:flex overflow-y-auto shrink-0">
        <div className="flex items-center gap-3 px-2 mb-12">
          <div className="w-10 h-10 bg-primary rounded-xl flex items-center justify-center text-white shadow-lg shadow-primary/20">
            <LayoutDashboard className="h-6 w-6" />
          </div>
          <div>
            <h2 className="text-xl font-black tracking-tight text-slate-900">Antigravity</h2>
            <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Admin Control</p>
          </div>
        </div>

        <nav className="space-y-2 flex-grow">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`
                w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-black transition-all group
                ${activeTab === item.id 
                  ? 'bg-primary text-white shadow-xl shadow-primary/20 scale-[1.02]' 
                  : 'text-slate-500 hover:bg-slate-50 hover:text-slate-900'}
              `}
            >
              <span className={`transition-transform duration-300 ${activeTab === item.id ? 'scale-110' : 'group-hover:scale-110'}`}>
                {React.cloneElement(item.icon as React.ReactElement, { className: 'h-5 w-5' })}
              </span>
              {item.label}
              {activeTab === item.id && <ChevronRight className="ml-auto h-4 w-4 opacity-50" />}
            </button>
          ))}
        </nav>

        <div className="mt-auto space-y-4 pt-8">
          <button
            onClick={() => signOut({ callbackUrl: '/login' })}
            className="w-full flex items-center gap-3 px-4 py-3.5 rounded-2xl text-sm font-black transition-all bg-red-50 text-red-500 hover:bg-red-500 hover:text-white shadow-sm hover:shadow-xl hover:shadow-red-500/20 group"
          >
            <span className="transition-transform duration-300 group-hover:scale-110">
              <LogOut className="h-5 w-5" />
            </span>
            Sign Out
          </button>

          <div className="italic text-[10px] text-slate-400 px-2 border-t border-slate-50 pt-6">
            System running v2.4.1<br/>
            Last sync: {isMounted ? new Date().toLocaleTimeString() : '...'}
          </div>
        </div>
      </aside>

      {/* Main Content Area */}
      <main className="flex-1 min-w-0">
        {/* Global Header */}
        <header className="h-20 bg-white/80 backdrop-blur-md border-b border-slate-200 sticky top-0 z-30 px-8 flex items-center justify-between">
          <div className="max-w-xl w-full relative">
            <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
            <input 
              type="text" 
              placeholder="Search logistics, inventory, or orders..."
              className="w-full bg-slate-100/50 border-none rounded-2xl pl-12 pr-6 py-2.5 text-sm font-bold text-slate-900 focus:ring-2 focus:ring-primary/20 outline-none transition-all placeholder:text-slate-400"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          <div className="flex items-center gap-4">
            <button className="relative p-2.5 text-slate-500 hover:bg-slate-50 rounded-xl transition-all">
              <Bell className="h-5 w-5" />
              <span className="absolute top-2 right-2 w-2 h-2 bg-accent rounded-full ring-2 ring-white"></span>
            </button>
            <div className="h-8 w-[1px] bg-slate-200 mx-2"></div>
            <div className="flex items-center gap-3 pl-2">
              <div className="text-right hidden sm:block">
                <p className="text-xs font-black text-slate-900 leading-none mb-1">Chief Admin</p>
                <p className="text-[9px] font-bold text-primary uppercase tracking-widest leading-none">Operations Ready</p>
              </div>
              <div className="w-10 h-10 rounded-full bg-slate-100 border-2 border-white shadow-sm overflow-hidden">
                <div className="w-full h-full bg-gradient-to-br from-primary to-accent opacity-20"></div>
              </div>
            </div>
          </div>
        </header>

        <div className="p-8 lg:p-12">
          {/* Top Bar with Actions */}
          <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-10 gap-6">
            <div>
              <div className="flex items-center gap-2 mb-2">
                <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></span>
                <span className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Live Operations Monitor</span>
              </div>
              <h1 className="text-4xl font-black text-slate-900 tracking-tighter capitalize">{activeTab}</h1>
            </div>
            <div className="flex gap-3">
               {activeTab === 'inventory' && (
                <Button onClick={() => setShowItemModal(true)} variant="primary" size="sm" className="rounded-xl px-6 h-12 shadow-xl shadow-primary/20">
                  <Plus className="mr-2 h-5 w-5" /> Add Supply
                </Button>
              )}
              <Button onClick={fetchData} variant="outline" size="sm" className="bg-white border-slate-200 rounded-xl px-6 h-12 flex items-center hover:bg-slate-50 shadow-sm transition-all group">
                <RefreshCw className={`mr-2 h-4 w-4 text-primary group-hover:rotate-180 transition-transform duration-500 ${isLoading ? 'animate-spin' : ''}`} />
                <span className="font-black text-[11px] uppercase tracking-wider text-slate-600">Re-sync Dashboard</span>
              </Button>
            </div>
          </div>

          {activeTab === 'overview' && (
            <div className="space-y-12">
              {/* Stats Overview */}
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                {[
                  { label: 'Live Revenue', value: `₱${stats.revenue.toLocaleString()}`, color: 'bg-primary', icon: <TrendingUp />, trend: '+12% from yesterday' },
                  { label: 'Active Pipeline', value: stats.active, color: 'bg-indigo-500', icon: <Activity />, trend: 'Processing 85/hr' },
                  { label: 'Low Stock Alerts', value: stats.lowStock, color: 'bg-red-500', icon: <AlertTriangle />, trend: 'Needs restock soon' },
                  { label: 'Total Success', value: stats.growth, color: 'bg-accent', icon: <CheckCircle2 />, trend: '98.5% Satisfaction' },
                ].map((stat, i) => (
                  <div key={i} className="bg-white p-8 rounded-[2rem] shadow-xl shadow-slate-200/40 border border-slate-100 flex flex-col hover:-translate-y-1 transition-transform cursor-pointer">
                    <div className="flex items-center justify-between mb-6">
                      <div className={`${stat.color} w-14 h-14 rounded-2xl flex items-center justify-center text-white shadow-lg`}>
                        {React.cloneElement(stat.icon as any, { className: 'h-6 w-6' })}
                      </div>
                      <span className="text-[10px] font-black text-slate-400 bg-slate-50 px-3 py-1 rounded-full uppercase tracking-widest">Dashboard Info</span>
                    </div>
                    <p className="text-3xl font-black text-slate-900 tracking-tighter mb-1">{stat.value}</p>
                    <p className="text-[10px] font-black text-slate-500 uppercase tracking-widest mb-3">{stat.label}</p>
                    <div className="pt-4 border-t border-slate-50 flex items-center text-[9px] font-black text-green-500">
                       <TrendingUp className="h-3 w-3 mr-1" /> {stat.trend}
                    </div>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
                {/* Visual Analytics Canvas (Placeholder Visualization) */}
                <div className="lg:col-span-2 bg-white rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/40 border border-slate-100">
                  <div className="flex items-center justify-between mb-10">
                    <div>
                      <h3 className="text-xl font-black text-slate-900 tracking-tight">Performance Stream</h3>
                      <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Real-time status distribution</p>
                    </div>
                    <div className="flex gap-2">
                       <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-lg">
                          <div className="w-2 h-2 bg-primary rounded-full"></div>
                          <span className="text-[9px] font-black text-slate-500 uppercase">Growth</span>
                       </div>
                       <div className="flex items-center gap-1.5 px-3 py-1 bg-slate-50 rounded-lg">
                          <div className="w-2 h-2 bg-accent rounded-full"></div>
                          <span className="text-[9px] font-black text-slate-500 uppercase">Load</span>
                       </div>
                    </div>
                  </div>
                  
                  {/* CSS-based Bar Visualization */}
                  <div className="h-64 flex items-end justify-between px-4 pb-4 border-b border-primary/5">
                    {[35, 65, 45, 85, 55, 95, 75, 80, 40, 90, 60, 50].map((h, i) => (
                      <div key={i} className="w-8 md:w-10 group relative flex flex-col items-center">
                        <div 
                          className={`w-full rounded-t-xl transition-all duration-700 bg-gradient-to-t ${i % 2 === 0 ? 'from-primary to-blue-400 hover:brightness-110' : 'from-accent to-yellow-300 hover:brightness-110'}`}
                          style={{ height: `${h}%` }}
                        >
                          <div className="absolute -top-8 left-1/2 -translate-x-1/2 bg-slate-900 text-white text-[9px] font-black px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity">
                            {h}%
                          </div>
                        </div>
                        <div className="mt-4 text-[8px] font-black text-slate-400 uppercase tracking-wider">{['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'][i]}</div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Recent Activity Feed */}
                <div className="bg-white rounded-[2.5rem] p-10 shadow-xl shadow-slate-200/40 border border-slate-100">
                  <div className="flex items-center justify-between mb-8">
                    <h3 className="text-xl font-black text-slate-900 tracking-tight">Recent Pulse</h3>
                    <button className="text-[10px] font-black text-primary uppercase tracking-widest hover:underline">View All</button>
                  </div>
                  <div className="space-y-6">
                    {activities.map((activity) => (
                      <div key={activity.id} className="flex gap-4 group cursor-pointer">
                        <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${activity.type === 'order' ? 'bg-blue-50 text-blue-500 group-hover:bg-blue-100' : activity.type === 'inventory' ? 'bg-red-50 text-red-500 group-hover:bg-red-100' : 'bg-slate-50 text-slate-500 group-hover:bg-slate-100'}`}>
                          {activity.icon}
                        </div>
                        <div className="min-w-0 border-b border-slate-50 pb-4 w-full">
                          <p className="text-[11px] font-black text-slate-900 mb-0.5 truncate group-hover:text-primary transition-colors">{activity.text}</p>
                          <p className="text-[9px] font-bold text-slate-400 uppercase tracking-widest">{activity.time}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}

          {activeTab === 'logistics' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Filter Tabs */}
              <div className="flex flex-wrap gap-2 mb-8 bg-slate-200/50 p-1.5 rounded-2xl w-fit backdrop-blur-sm">
                {['All', ...STATUS_SEQUENCE, 'Cancelled'].map((t) => (
                  <button
                    key={t}
                    onClick={() => setFilter(t)}
                    className={`px-5 py-2 rounded-xl text-[10px] font-black uppercase tracking-widest transition-all ${filter === t ? 'bg-white text-primary shadow-sm ring-1 ring-slate-200 scale-[1.05]' : 'text-slate-500 hover:text-slate-900'}`}
                  >
                    {t}
                  </button>
                ))}
              </div>

              {/* Bookings Table */}
              <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/50">
                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Order & Billing</th>
                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Schedule</th>
                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Payment</th>
                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Process</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {isLoading ? (
                        <tr>
                          <td colSpan={5} className="px-8 py-32 text-center text-slate-400 font-bold italic">Pulling manifest...</td>
                        </tr>
                      ) : filteredBookings.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-8 py-32 text-center text-slate-400 font-bold italic">No records matching criteria found.</td>
                        </tr>
                      ) : (
                        filteredBookings.map((booking) => (
                          <tr key={booking._id} className="hover:bg-slate-50/50 transition-colors group cursor-default">
                            <td className="px-8 py-8">
                              <div className="font-black text-slate-900 text-lg tracking-tight mb-1 group-hover:text-primary transition-colors">{booking.service}</div>
                              <div className="flex items-center gap-2">
                                <span className="text-primary font-black text-xs tracking-tighter">₱{(booking.total || booking.price).toLocaleString()}</span>
                                {booking.discount > 0 && <span className="text-[10px] font-bold text-accent">(-₱{booking.discount})</span>}
                              </div>
                              <div className="text-[10px] font-black text-slate-400 uppercase mt-2 tracking-widest">{booking.weight} kg load • ID: {booking._id.slice(-6).toUpperCase()}</div>
                            </td>
                            <td className="px-8 py-8">
                              <div className="flex items-center text-slate-400 text-[10px] font-black uppercase tracking-widest mb-2">
                                <Clock className="h-3 w-3 mr-2 text-primary" /> {new Date(booking.pickupDate).toLocaleDateString()}
                              </div>
                              <div className="text-slate-900 font-black tracking-tight text-sm">{booking.pickupTime}</div>
                            </td>
                            <td className="px-8 py-8">
                              <div className="flex flex-col gap-2 italic">
                                <span className={`w-fit px-3 py-1 rounded-lg text-[9px] font-black uppercase border ${booking.paymentMethod === 'GCash' ? 'border-primary text-primary bg-primary/5' : 'border-slate-200 text-slate-400'}`}>
                                  {booking.paymentMethod}
                                </span>
                                {booking.receiptImage && (
                                  <button 
                                    onClick={() => setSelectedReceipt(booking.receiptImage)}
                                    className="w-fit text-[9px] font-black text-accent uppercase underline hover:text-accent/80 transition-colors"
                                  >
                                    Inspect Visual
                                  </button>
                                )}
                              </div>
                            </td>
                            <td className="px-8 py-8">
                              <span className={`
                                px-4 py-1.5 rounded-full text-[9px] font-black uppercase tracking-widest
                                ${booking.status === 'Pending' ? 'bg-slate-100 text-slate-500' : ''}
                                ${booking.status === 'Confirmed' ? 'bg-blue-100 text-blue-600 shadow-sm shadow-blue-100' : ''}
                                ${['Washing', 'Drying'].includes(booking.status) ? 'bg-yellow-100 text-yellow-600 shadow-sm shadow-yellow-100' : ''}
                                ${booking.status === 'Out for Delivery' ? 'bg-purple-100 text-purple-600 shadow-sm shadow-purple-100' : ''}
                                ${booking.status === 'Completed' ? 'bg-green-100 text-green-600 shadow-sm shadow-green-100' : ''}
                                ${booking.status === 'Cancelled' ? 'bg-red-50 text-red-500' : ''}
                              `}>
                                {booking.status}
                              </span>
                            </td>
                            <td className="px-8 py-8 text-right">
                              <div className="flex justify-end items-center space-x-3">
                                {getNextStatus(booking.status) && (
                                  <button 
                                    onClick={() => updateStatus(booking._id, getNextStatus(booking.status)!)} 
                                    className="bg-primary hover:bg-slate-900 text-white rounded-xl px-5 py-2.5 text-[10px] uppercase font-black tracking-widest shadow-lg shadow-primary/20 transition-all active:scale-95"
                                  >
                                    Advance Stage
                                  </button>
                                )}
                                <button 
                                  onClick={() => deleteBooking(booking._id)}
                                  className="p-3 text-slate-300 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all"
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
            </div>
          )}

          {activeTab === 'inventory' && (
            <div className="space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500">
              {/* Inventory Control View */}
              <div className="bg-white rounded-[2.5rem] shadow-xl shadow-slate-200/40 border border-slate-100 overflow-hidden">
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="bg-slate-50/50">
                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Supply Item</th>
                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Category</th>
                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Quantity</th>
                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400">Status</th>
                        <th className="px-8 py-6 text-[10px] font-black uppercase tracking-widest text-slate-400 text-right">Adjust Stock</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-100">
                      {isLoading ? (
                        <tr>
                          <td colSpan={5} className="px-8 py-32 text-center text-slate-400 font-bold italic">Counting inventory...</td>
                        </tr>
                      ) : filteredInventory.length === 0 ? (
                        <tr>
                          <td colSpan={5} className="px-8 py-32 text-center text-slate-400 font-bold italic">Inventory registry is blank.</td>
                        </tr>
                      ) : (
                        filteredInventory.map((item) => (
                          <tr key={item._id} className="hover:bg-slate-50/50 transition-colors group cursor-default">
                            <td className="px-8 py-8">
                              <div className="font-black text-slate-900 text-lg tracking-tight mb-1 group-hover:text-primary transition-colors">{item.name}</div>
                              <div className="text-[10px] font-black text-slate-400 uppercase tracking-widest">Safety Margin: Min {item.minStock} {item.unit}</div>
                            </td>
                            <td className="px-8 py-8">
                              <span className="px-3 py-1 rounded-lg text-[9px] font-black uppercase border border-slate-200 text-slate-400 bg-slate-50">
                                {item.category}
                              </span>
                            </td>
                            <td className="px-8 py-8">
                              <div className="text-slate-900 font-black tracking-tight text-xl">{item.quantity} <span className="text-slate-400 text-xs font-normal">{item.unit}</span></div>
                            </td>
                            <td className="px-8 py-8">
                              {item.quantity <= item.minStock ? (
                                <span className="flex items-center text-red-500 text-[10px] font-black uppercase tracking-widest animate-pulse">
                                  <AlertTriangle className="h-4 w-4 mr-2" /> Stock Critical
                                </span>
                              ) : (
                                <span className="flex items-center text-green-500 text-[10px] font-black uppercase tracking-widest">
                                  <CheckCircle2 className="h-4 w-4 mr-2" /> Optimal Level
                                </span>
                              )}
                            </td>
                            <td className="px-8 py-8 text-right">
                              <div className="flex justify-end items-center space-x-2">
                                <button 
                                  onClick={() => updateStock(item._id, item.quantity - 1)}
                                  className="w-10 h-10 flex items-center justify-center bg-slate-100 hover:bg-red-500 hover:text-white text-slate-400 rounded-xl transition-all shadow-sm active:scale-95"
                                >
                                  <Minus className="h-4 w-4" />
                                </button>
                                <button 
                                  onClick={() => updateStock(item._id, item.quantity + 1)}
                                  className="w-10 h-10 flex items-center justify-center bg-slate-100 hover:bg-green-500 hover:text-white text-slate-400 rounded-xl transition-all shadow-sm active:scale-95"
                                >
                                  <Plus className="h-4 w-4" />
                                </button>
                                <button 
                                  onClick={() => deleteInventoryItem(item._id)}
                                  className="p-3 text-slate-200 hover:text-red-500 transition-colors"
                                >
                                  <Trash2 className="h-4 w-4" />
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
            </div>
          )}

          {['customers', 'settings'].includes(activeTab) && (
            <div className="flex flex-col items-center justify-center py-32 text-slate-300">
               <Activity className="h-16 w-16 mb-4 opacity-20" />
               <p className="text-xl font-black uppercase tracking-tighter italic opacity-50">Module Under Deployment</p>
               <p className="text-xs font-bold text-slate-400 mt-2 uppercase tracking-widest">Contact engineering for access</p>
            </div>
          )}
        </div>
      </main>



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

        {showItemModal && (
          <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-50 flex items-center justify-center p-4 animate-in fade-in duration-300">
            <motion.div 
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              className="bg-white rounded-[2.5rem] p-10 max-w-lg w-full shadow-2xl relative overflow-hidden"
            >
              <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-primary to-accent"></div>
              
              <div className="flex items-center justify-between mb-8">
                <div>
                  <h3 className="text-2xl font-black text-slate-900 tracking-tight">Add New Supply</h3>
                  <p className="text-[10px] font-bold text-slate-400 uppercase tracking-widest">Expansion & Inventory Growth</p>
                </div>
                <button 
                  onClick={() => setShowItemModal(false)}
                  className="bg-slate-50 p-3 rounded-2xl hover:bg-red-50 hover:text-red-500 transition-all text-slate-400"
                >
                  <X className="h-6 w-6" />
                </button>
              </div>

              <form onSubmit={addInventoryItem} className="space-y-6">
                <div className="space-y-2">
                  <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Item Name</label>
                  <input 
                    type="text" 
                    placeholder="e.g. Liquid Softener"
                    className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold text-slate-900 outline-none focus:border-primary/30 focus:bg-white transition-all"
                    value={newItem.name}
                    onChange={(e) => setNewItem({...newItem, name: e.target.value})}
                    required
                  />
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Category</label>
                    <select 
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold text-slate-900 outline-none focus:border-primary/30 focus:bg-white transition-all appearance-none"
                      value={newItem.category}
                      onChange={(e) => setNewItem({...newItem, category: e.target.value})}
                    >
                      <option>Supplies</option>
                      <option>Chemicals</option>
                      <option>Equipment</option>
                      <option>Packaging</option>
                    </select>
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Stock Unit</label>
                    <input 
                      type="text" 
                      placeholder="pcs, L, kg"
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold text-slate-900 outline-none focus:border-primary/30 focus:bg-white transition-all"
                      value={newItem.unit}
                      onChange={(e) => setNewItem({...newItem, unit: e.target.value})}
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Starting Quantity</label>
                    <input 
                      type="number" 
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold text-slate-900 outline-none focus:border-primary/30 focus:bg-white transition-all"
                      value={newItem.quantity}
                      onChange={(e) => setNewItem({...newItem, quantity: parseInt(e.target.value) || 0})}
                      required
                    />
                  </div>
                  <div className="space-y-2">
                    <label className="text-[10px] font-black text-slate-400 uppercase tracking-widest ml-1">Low Stock Alert</label>
                    <input 
                      type="number" 
                      className="w-full bg-slate-50 border-2 border-slate-100 rounded-2xl px-6 py-4 font-bold text-slate-900 outline-none focus:border-primary/30 focus:bg-white transition-all"
                      value={newItem.minStock}
                      onChange={(e) => setNewItem({...newItem, minStock: parseInt(e.target.value) || 0})}
                    />
                  </div>
                </div>

                <div className="pt-4">
                  <Button type="submit" className="w-full py-5 rounded-3xl font-black text-lg bg-primary shadow-xl shadow-primary/20 hover:scale-[1.02] active:scale-95 transition-all">
                    Register Item to Vault
                  </Button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </div>
  );
}
