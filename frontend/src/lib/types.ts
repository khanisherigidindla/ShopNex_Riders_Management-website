export type VehicleType = 'none' | 'bicycle' | 'bike' | 'scooter' | 'car' | 'other';

export type ApplicationStatus =
  | 'New Application'
  | 'Contacted'
  | 'Documents Pending'
  | 'Platform Verification'
  | 'Activated'
  | 'Closed-Not Proceeding';

export type LocationStatus = 'open' | 'paused' | 'closed';

export type AssociateStatus = 'pending' | 'approved' | 'rejected';
export type AssociateRole = 'coordinator' | 'recruitment';

export type TicketStatus = 'New' | 'In Progress' | 'Resolved';
export type FranchiseStatus = 'New' | 'Contacted' | 'In Discussion' | 'Closed';
export type ContactStatus = 'new' | 'read' | 'replied';

export interface Rider {
  id: string;
  name: string;
  phone: string;
  email?: string;
  city: string;
  vehicle: VehicleType;
  has_licence: boolean;
  has_smartphone: boolean;
  is_18_plus: boolean;
  tags: string[];
  is_active: boolean;
  disabled_reason?: string;
  preferred_language: 'en' | 'te';
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
}

export interface Application {
  id: string;
  reference: string; // e.g. SN-482913
  rider_id: string;
  location_id?: string;
  preferred_area: string;
  experience?: string;
  extra_info?: string;
  source: string;
  referral_associate_id?: string;
  status: ApplicationStatus;
  created_at: string;
  updated_at: string;
  history?: ApplicationStatusHistory[];
}

export interface ApplicationStatusHistory {
  id: string;
  application_id: string;
  from_status: string;
  to_status: string;
  changed_by_admin?: string;
  note?: string;
  created_at: string;
}

export interface RiderNote {
  id: string;
  rider_id: string;
  admin_id: string;
  admin_name: string;
  body: string;
  created_at: string;
}

export interface LocationItem {
  id: string;
  name_en: string;
  name_te: string;
  city: string;
  status: LocationStatus;
  note_en?: string;
  note_te?: string;
  image_url?: string;
  capacity: number;
  sort_order: number;
  created_at: string;
  updated_at: string;
  deleted_at?: string | null;
  applicant_count?: number;
}

export interface Associate {
  id: string;
  code: string; // SNA-######
  role: AssociateRole;
  name: string;
  phone: string;
  email?: string;
  city: string;
  background?: string;
  status: AssociateStatus;
  is_active: boolean;
  areas: string[];
  created_at: string;
  deleted_at?: string | null;
  referral_count?: number;
}

export interface FranchiseEnquiry {
  id: string;
  reference: string; // SNF-######
  name: string;
  phone: string;
  email?: string;
  city: string;
  preferred_location: string;
  experience: string;
  investment_range: string;
  facility: string;
  message?: string;
  status: FranchiseStatus;
  internal_notes?: string;
  created_at: string;
}

export interface SupportTicket {
  id: string;
  reference: string; // SNS-######
  category: string;
  name: string;
  phone?: string;
  email?: string;
  message: string;
  rider_id?: string;
  status: TicketStatus;
  internal_notes?: string;
  resolution_note?: string;
  created_at: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  email?: string;
  phone?: string;
  message: string;
  status: ContactStatus;
  internal_notes?: string;
  created_at: string;
}

export interface AdItem {
  id: string;
  title_en: string;
  title_te: string;
  image_url?: string;
  link_url: string;
  partner: string;
  slots: ('top_banner' | 'jobs_feed' | 'mobile_sheet')[];
  pages: string[];
  starts_at?: string;
  ends_at?: string;
  priority: number;
  is_active: boolean;
  impressions: number;
  clicks: number;
  created_at: string;
}

export interface SiteSettings {
  contact_phone: string;
  whatsapp_number: string;
  contact_email: string;
  address: string;
  announcement_en: string;
  announcement_te: string;
  announcement_enabled: boolean;
  sms_enabled: boolean;
  whatsapp_enabled: boolean;
  maintenance_mode: boolean;
}

export interface MessageItem {
  id: string;
  channel: 'sms' | 'whatsapp';
  template_id?: string;
  body_en: string;
  body_te: string;
  audience: any;
  status: 'draft' | 'scheduled' | 'sending' | 'sent' | 'failed';
  scheduled_at?: string;
  sent_by?: string;
  created_at: string;
  recipients_count?: number;
}

export interface AuditLogItem {
  id: string;
  admin_id?: string;
  admin_name?: string;
  action: string;
  entity: string;
  entity_id?: string;
  before?: any;
  after?: any;
  ip?: string;
  created_at: string;
}

export interface SuperAdminUser {
  id: string;
  name: string;
  email: string;
  totp_enabled: boolean;
  is_active: boolean;
  last_login_at?: string;
  created_at: string;
}
