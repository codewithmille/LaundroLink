"use client";

import React from 'react';
import { 
  ClipboardList, 
  UserCheck, 
  Truck, 
  Waves, 
  Navigation, 
  CheckCircle2,
  LucideIcon
} from 'lucide-react';

interface TimelineStep {
  status: string;
  icon: LucideIcon;
  label: string;
  description: string;
}

const STEPS: TimelineStep[] = [
  { 
    status: 'Pending', 
    icon: ClipboardList, 
    label: 'Order Received', 
    description: 'Manifest is in the queue for verification.' 
  },
  { 
    status: 'Confirmed', 
    icon: UserCheck, 
    label: 'Verified', 
    description: 'Logistics team has authorized the pickup.' 
  },
  { 
    status: 'Pickup Scheduled', 
    icon: Truck, 
    label: 'In Transit', 
    description: 'Agent is en route to your location.' 
  },
  { 
    status: 'Washing', 
    icon: ClipboardList, // Using Clipboard as proxy for Washing if not available, but let's assume we can use icons
    label: 'Processing', 
    description: 'Garments are being treated with premium care.' 
  },
  { 
    status: 'Drying', 
    icon: Waves, 
    label: 'Sanitizing', 
    description: 'High-temperature drying and hygiene check.' 
  },
  { 
    status: 'Out for Delivery', 
    icon: Navigation, 
    label: 'Dispatched', 
    description: 'Your fresh laundry is on its way back.' 
  },
  { 
    status: 'Completed', 
    icon: CheckCircle2, 
    label: 'Completed', 
    description: 'Order fulfilled successfully.' 
  },
];

export default function Timeline({ currentStatus }: { currentStatus: string }) {
  const currentIndex = STEPS.findIndex(s => s.status === currentStatus);

  return (
    <div className="space-y-12">
      {STEPS.map((step, idx) => {
        const isCompleted = idx < currentIndex;
        const isCurrent = idx === currentIndex;
        const Icon = step.icon;

        return (
          <div key={step.status} className="relative flex items-start group">
            {/* Connector Line */}
            {idx !== STEPS.length - 1 && (
              <div 
                className={`absolute left-6 top-10 w-0.5 h-16 transition-colors duration-500 ${isCompleted ? 'bg-primary' : 'bg-gray-100'}`} 
              />
            )}

            {/* Icon Node */}
            <div className={`
              relative z-10 w-12 h-12 rounded-2xl flex items-center justify-center transition-all duration-500
              ${isCompleted ? 'bg-primary text-white shadow-lg shadow-primary/20' : ''}
              ${isCurrent ? 'bg-white border-4 border-primary text-primary shadow-xl scale-125' : ''}
              ${!isCompleted && !isCurrent ? 'bg-gray-50 text-gray-300' : ''}
            `}>
              <Icon className={`${isCurrent ? 'h-5 w-5' : 'h-5 w-5'}`} />
            </div>

            {/* Content */}
            <div className="ml-8 pt-1">
              <h4 className={`text-sm font-black uppercase tracking-widest transition-colors ${isCurrent ? 'text-primary' : 'text-gray-900'} ${!isCompleted && !isCurrent ? 'text-gray-300' : ''}`}>
                {step.label}
              </h4>
              <p className={`text-xs font-medium mt-1 transition-colors ${isCurrent ? 'text-gray-600' : 'text-gray-400'} ${!isCompleted && !isCurrent ? 'text-gray-200' : ''}`}>
                {step.description}
              </p>
            </div>
          </div>
        );
      })}
    </div>
  );
}
