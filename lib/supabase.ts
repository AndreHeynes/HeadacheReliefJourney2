import { createClient } from '@supabase/supabase-js';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

if (!supabaseUrl || !supabaseAnonKey) {
  throw new Error('Missing Supabase environment variables');
}

export const supabase = createClient(supabaseUrl, supabaseAnonKey);

// Database types
export type UserRole = 'general' | 'diagnosed' | 'admin';
export type HeadacheType = 'migraine' | 'tension' | 'cluster' | 'other';
export type ProgramStatus = 'not_enrolled' | 'active' | 'completed' | 'paused';
export type PaymentStatus = 'pending' | 'completed' | 'failed' | 'refunded';

export interface UserProfile {
  id: string;
  email: string;
  full_name?: string;
  role: UserRole;
  diagnosed_headache_type?: HeadacheType;
  diagnosis_date?: string;
  created_at: string;
  updated_at: string;
}

export interface JournalEntry {
  id: string;
  user_id: string;
  entry_date: string;
  pain_level?: number;
  headache_type?: HeadacheType;
  triggers?: string[];
  symptoms?: string[];
  medications?: string[];
  duration_hours?: number;
  notes?: string;
  created_at: string;
  updated_at: string;
}

export interface ProgramEnrollment {
  id: string;
  user_id: string;
  program_name: string;
  status: ProgramStatus;
  start_date?: string;
  completion_date?: string;
  progress_percentage: number;
  created_at: string;
  updated_at: string;
}

export interface Payment {
  id: string;
  user_id: string;
  stripe_session_id?: string;
  stripe_payment_intent_id?: string;
  product_type: string;
  amount: number;
  currency: string;
  status: PaymentStatus;
  created_at: string;
  updated_at: string;
}