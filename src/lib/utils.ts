import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatINR(amount: number): string {
  return new Intl.NumberFormat('en-IN', {
    style: 'currency',
    currency: 'INR',
    maximumFractionDigits: 0,
  }).format(amount);
}

export function generateTrackingCode(prefix: 'REQ' | 'FUND' | 'REC' = 'REQ'): string {
  const year = new Date().getFullYear();
  const random = Math.floor(1000 + Math.random() * 9000);
  return `LOHWS-${prefix}-${year}-${random}`;
}

export function maskPhone(phone: string): string {
  if (phone.length < 10) return phone;
  const clean = phone.replace(/\D/g, '');
  if (clean.length === 10) {
    return `+91 ${clean.slice(0, 2)}XXXXXX${clean.slice(8)}`;
  }
  return `+${clean.slice(0, 4)}XXXXXX${clean.slice(-2)}`;
}
