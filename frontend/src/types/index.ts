export interface User {
  id: string;
  email: string;
  name: string;
  company?: string;
  isVerified: boolean;
}

export interface Deal {
  _id: string;
  title: string;
  description: string;
  partner: {
    name: string;
    logo?: string;
    website?: string;
  };
  category: 'cloud' | 'marketing' | 'analytics' | 'productivity' | 'design' | 'development' | 'other';
  discount: string;
  value?: string;
  isLocked: boolean;
  eligibilityCriteria?: string;
  validUntil?: string;
  createdAt: string;
}

export interface Claim {
  _id: string;
  user: User | string;
  deal: Deal;
  status: 'pending' | 'approved' | 'rejected';
  claimedAt: string;
  approvedAt?: string;
  rejectedAt?: string;
  notes?: string;
}

export interface AuthData {
  token: string;
  user: User;
}
