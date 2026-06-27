export interface MembershipRequest {
  id: string;
  fullName: string;
  mobile: string;
  email: string;
  age: number;
  gender: string;
  planId: string;
  fitnessGoal: string;
  address: string;
  message: string;
  status: 'pending' | 'approved' | 'rejected';
  createdAt: string;
  userId?: string;
}

export interface GymMember {
  id: string;
  fullName: string;
  email: string;
  mobile: string;
  planId: string;
  paymentStatus: 'Paid' | 'Pending' | 'Unpaid';
  attendanceStatus: 'Present' | 'Absent' | 'Excused';
  joinedAt: string;
  userId?: string;
}

export interface MembershipPlan {
  id: string;
  name: string;
  price: string;
  billing: string;
  features: string[];
  createdAt: string;
}

export interface Announcement {
  id: string;
  title: string;
  content: string;
  date: string;
  createdAt: string;
}

export interface GalleryPhoto {
  id: string;
  title: string;
  url: string;
  createdAt: string;
}

export interface FormResponse {
  id: string;
  name: string;
  phone: string;
  email: string;
  message: string;
  createdAt: string;
}

export interface GymSettings {
  id: string;
  phone: string;
  email: string;
  address: string;
  whatsapp: string;
  footerDetails: string;
}

export interface AdminCredentials {
  username?: string;
  password?: string;
}

