export type CountryCode = 'EG' | 'AE';
export type Tier = 'bronze' | 'silver' | 'gold' | 'platinum';
export type TransactionType = 'earn_service' | 'earn_referral' | 'earn_signup' | 'redeem_service' | 'redeem_cash';
export type BookingStatus = 'pending' | 'confirmed' | 'completed' | 'cancelled';
export type ReferralStatus = 'pending' | 'confirmed';

export interface Profile {
  id: string;
  full_name: string | null;
  email: string | null;
  phone: string | null;
  preferred_lang: 'en' | 'ar';
  referral_code: string;
  referred_by: string | null;
  created_at: string;
}

export interface Car {
  id: string;
  user_id: string;
  make: string;
  model: string;
  year: number;
  color: string;
  plate_number: string | null;
  created_at: string;
}

export interface LoyaltyAccount {
  id: string;
  user_id: string;
  points_balance: number;
  lifetime_points: number;
  tier: Tier;
  created_at: string;
  updated_at: string;
}

export interface Transaction {
  id: string;
  user_id: string;
  type: TransactionType;
  points: number;
  description: string;
  booking_id: string | null;
  referral_id: string | null;
  created_at: string;
}

export interface Referral {
  id: string;
  referrer_id: string;
  referred_id: string;
  status: ReferralStatus;
  points_awarded: number;
  created_at: string;
}

export interface Service {
  id: string;
  name_en: string;
  name_ar: string;
  description_en: string | null;
  description_ar: string | null;
  price_egp: number;
  points_required: number;
  category: string;
  active: boolean;
}

export interface Branch {
  id: string;
  name_en: string;
  name_ar: string;
  country: CountryCode;
  address_en: string;
  address_ar: string;
  phone: string;
}

export interface Booking {
  id: string;
  user_id: string;
  car_id: string;
  service_id: string;
  branch_id: string;
  status: BookingStatus;
  scheduled_at: string | null;
  notes: string | null;
  points_earned: number;
  created_at: string;
}

export interface ServiceHistory {
  id: string;
  user_id: string;
  car_id: string;
  service_id: string;
  branch_id: string;
  completed_at: string;
  amount_paid_egp: number;
  points_earned: number;
  next_service_due: string | null;
}
