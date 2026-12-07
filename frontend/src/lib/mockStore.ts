import {
  Rider,
  Application,
  LocationItem,
  Associate,
  FranchiseEnquiry,
  SupportTicket,
  ContactMessage,
  AdItem,
  SiteSettings,
  MessageItem,
  AuditLogItem,
  SuperAdminUser,
  RiderNote,
  ApplicationStatus,
} from './types';

const STORAGE_KEY = 'shopnex_v2_db_store';

interface StoreState {
  riders: Rider[];
  applications: Application[];
  riderNotes: RiderNote[];
  locations: LocationItem[];
  associates: Associate[];
  franchiseEnquiries: FranchiseEnquiry[];
  supportTickets: SupportTicket[];
  contactMessages: ContactMessage[];
  ads: AdItem[];
  settings: SiteSettings;
  content: Record<string, Record<string, any>>;
  messages: MessageItem[];
  auditLogs: AuditLogItem[];
  admins: SuperAdminUser[];
  currentAdminSession: { admin: SuperAdminUser; token: string } | null;
  currentPortalUser: { type: 'rider' | 'associate'; id: string; phone: string; data: any } | null;
}

// Initial seed data
const initialLocations: LocationItem[] = [
  {
    id: 'loc-1',
    name_en: 'Uppal',
    name_te: 'ఉప్పల్',
    city: 'Hyderabad',
    status: 'open',
    note_en: 'High demand for food & grocery deliveries. Immediate onboarding.',
    note_te: 'ఫుడ్ మరియు కిరాణా డెలివరీలకు అధిక డిమాండ్ ఉంది. తక్షణ చేరిక.',
    capacity: 60,
    sort_order: 1,
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'loc-2',
    name_en: 'Vidyanagar',
    name_te: 'విద్యానగర్',
    city: 'Hyderabad',
    status: 'open',
    note_en: 'E-commerce packet hub and courier delivery openings.',
    note_te: 'ఈ-కామర్స్ మరియు కొరియర్ డెలివరీ అవకాశాలు అందుబాటులో ఉన్నాయి.',
    capacity: 45,
    sort_order: 2,
    created_at: new Date(Date.now() - 28 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'loc-3',
    name_en: 'LB Nagar',
    name_te: 'ఎల్బీ నగర్',
    city: 'Hyderabad',
    status: 'open',
    note_en: 'Night shift slots with special incentive packages available.',
    note_te: 'ప్రత్యేక ప్రోత్సాహకాలతో నైట్ షిఫ్ట్ స్లాట్‌లు అందుబాటులో ఉన్నాయి.',
    capacity: 50,
    sort_order: 3,
    created_at: new Date(Date.now() - 25 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'loc-4',
    name_en: 'Kukatpally',
    name_te: 'కూకట్‌పల్లి',
    city: 'Hyderabad',
    status: 'open',
    note_en: 'Quick commerce & grocery delivery riders needed urgently.',
    note_te: 'క్విక్ కామర్స్ మరియు కిరాణా డెలివరీ రైడర్లు అత్యవసరంగా కావలెను.',
    capacity: 70,
    sort_order: 4,
    created_at: new Date(Date.now() - 20 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'loc-5',
    name_en: 'Gachibowli',
    name_te: 'గచ్చిబౌలి',
    city: 'Hyderabad',
    status: 'paused',
    note_en: 'Recruitment temporarily paused. Capacity full. Join the waitlist.',
    note_te: 'ప్రవేశాలు తాత్కాలికంగా నిలిపివేయబడ్డాయి. వెయిట్‌లిస్ట్‌లో చేరండి.',
    capacity: 40,
    sort_order: 5,
    created_at: new Date(Date.now() - 15 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
  {
    id: 'loc-6',
    name_en: 'Secunderabad',
    name_te: 'సికింద్రాబాద్',
    city: 'Hyderabad',
    status: 'closed',
    note_en: 'Applications closed for this recruitment batch.',
    note_te: 'ఈ బ్యాచ్‌కు దరఖాస్తులు మూసివేయబడ్డాయి.',
    capacity: 35,
    sort_order: 6,
    created_at: new Date(Date.now() - 10 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  },
];

const initialAssociates: Associate[] = [
  {
    id: 'assoc-1',
    code: 'SNA-102938',
    role: 'coordinator',
    name: 'Venkatesh Reddy',
    phone: '9000000002',
    email: 'venkatesh.reddy@gmail.com',
    city: 'Hyderabad',
    background: 'Community organizer & former fleet lead',
    status: 'approved',
    is_active: true,
    areas: ['loc-1', 'loc-2'],
    created_at: new Date(Date.now() - 20 * 86400000).toISOString(),
    referral_count: 14,
  },
  {
    id: 'assoc-2',
    code: 'SNA-204819',
    role: 'recruitment',
    name: 'Mohammed Kareem',
    phone: '9000000003',
    email: 'kareem.hyd@gmail.com',
    city: 'Hyderabad',
    background: 'Local youth center coordinator',
    status: 'approved',
    is_active: true,
    areas: ['loc-3'],
    created_at: new Date(Date.now() - 14 * 86400000).toISOString(),
    referral_count: 8,
  },
  {
    id: 'assoc-3',
    code: 'SNA-309182',
    role: 'recruitment',
    name: 'Prasad Rao',
    phone: '9000000004',
    city: 'Hyderabad',
    background: 'Delivery veteran',
    status: 'pending',
    is_active: true,
    areas: ['loc-4'],
    created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
    referral_count: 0,
  },
];

const sampleRiderNames = [
  'Ravi Kumar', 'Suresh Babu', 'Naresh Goud', 'Kalyan Chakravarthy', 'Sai Teja',
  'Mahesh Varma', 'Praveen Yadav', 'Srikanth Rao', 'Anil Kumar', 'Rajesh K',
  'Mohd Imran', 'Chandra Shekar', 'Kiran Kumar', 'Vamsi Krishna', 'Siva Prasad',
  'Naveen Chary', 'Prasad Raju', 'Ramesh Nayak', 'Sandeep Reddy', 'Vinay Kumar',
  'Ashok Mudiraj', 'Gopal Krishna', 'Harish Babu', 'Jagadeesh K', 'Laxman G',
  'Mani Kanta', 'Nagesh Rao', 'Pavan Kalyan', 'Raghavendra S', 'Satish Goud',
  'Tarun Kumar', 'Uday Kiran', 'Venkata Ramana', 'Yadagiri M', 'Santosh K',
  'Bhanu Prakash', 'Devender Reddy', 'Ganesh Chary', 'Koti Reddy', 'Lokesh Babu'
];

function generateSeedRidersAndApplications(): { riders: Rider[]; applications: Application[] } {
  const riders: Rider[] = [];
  const applications: Application[] = [];

  const statuses: ApplicationStatus[] = [
    'New Application',
    'Contacted',
    'Documents Pending',
    'Platform Verification',
    'Activated',
    'Closed-Not Proceeding',
  ];

  const vehicles = ['bike', 'bike', 'scooter', 'scooter', 'bicycle', 'none'] as const;
  const areas = ['Uppal', 'Vidyanagar', 'LB Nagar', 'Kukatpally', 'Gachibowli', 'Secunderabad'];
  const sources = ['website', 'instagram', 'whatsapp', 'qr_code', 'associate_referral', 'friend_family'];
  const tagOptions = ['Has Bike', 'Immediate Joiner', 'Night Shift', 'Experienced', 'Morning Only', 'Own Smartphone'];

  // Sample rider account for local mock data.
  const demoRiderId = 'rider-demo-1';
  const demoRider: Rider = {
    id: demoRiderId,
    name: 'Ravi Kumar (Demo Rider)',
    phone: '9000000001',
    email: 'ravikumar@gmail.com',
    city: 'Hyderabad',
    vehicle: 'bike',
    has_licence: true,
    has_smartphone: true,
    is_18_plus: true,
    tags: ['Has Bike', 'Immediate Joiner'],
    is_active: true,
    preferred_language: 'te',
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
  };
  riders.push(demoRider);

  const demoApp: Application = {
    id: 'app-demo-1',
    reference: 'SN-482913',
    rider_id: demoRiderId,
    location_id: 'loc-1',
    preferred_area: 'Uppal',
    experience: '1 year in grocery delivery',
    extra_info: 'Ready to join immediately. Has own bike.',
    source: 'website',
    status: 'Documents Pending',
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
    updated_at: new Date().toISOString(),
    history: [
      {
        id: 'hist-1',
        application_id: 'app-demo-1',
        from_status: 'New Application',
        to_status: 'Contacted',
        changed_by_admin: 'Super Admin',
        note: 'Called candidate. Verified details. Requested licence upload.',
        created_at: new Date(Date.now() - 4 * 86400000).toISOString(),
      },
      {
        id: 'hist-2',
        application_id: 'app-demo-1',
        from_status: 'Contacted',
        to_status: 'Documents Pending',
        changed_by_admin: 'Super Admin',
        note: 'Awaiting driving licence photo via WhatsApp.',
        created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
      },
    ],
  };
  applications.push(demoApp);

  // Generate 39 more riders for total of 40
  for (let i = 1; i < 40; i++) {
    const id = `rider-${i + 1}`;
    const name = sampleRiderNames[i % sampleRiderNames.length];
    const phoneNum = (9000000000 + 10 + i).toString();
    const area = areas[i % areas.length];
    const status = statuses[i % statuses.length];
    const vehicle = vehicles[i % vehicles.length];
    const assignedTags = [tagOptions[i % tagOptions.length], tagOptions[(i + 2) % tagOptions.length]];

    const createdDaysAgo = Math.floor(Math.random() * 25) + 1;
    const createdAt = new Date(Date.now() - createdDaysAgo * 86400000).toISOString();

    const rider: Rider = {
      id,
      name,
      phone: phoneNum,
      city: 'Hyderabad',
      vehicle,
      has_licence: vehicle === 'bike' || vehicle === 'scooter',
      has_smartphone: true,
      is_18_plus: true,
      tags: assignedTags,
      is_active: i !== 7, // one disabled rider for testing
      disabled_reason: i === 7 ? 'Repeated no-show at training hub.' : undefined,
      preferred_language: i % 2 === 0 ? 'te' : 'en',
      created_at: createdAt,
      updated_at: createdAt,
    };
    riders.push(rider);

    const refNum = 200000 + i * 473;
    const app: Application = {
      id: `app-${i + 1}`,
      reference: `SN-${refNum}`,
      rider_id: id,
      location_id: `loc-${(i % 6) + 1}`,
      preferred_area: area,
      experience: i % 3 === 0 ? '6 months delivery experience' : 'Fresher / willing to learn',
      source: sources[i % sources.length],
      referral_associate_id: i % 4 === 0 ? 'assoc-1' : undefined,
      status,
      created_at: createdAt,
      updated_at: createdAt,
      history: [
        {
          id: `hist-${i}-1`,
          application_id: `app-${i + 1}`,
          from_status: 'New Application',
          to_status: status,
          changed_by_admin: 'Super Admin',
          note: `Application reviewed and marked as ${status}.`,
          created_at: createdAt,
        },
      ],
    };
    applications.push(app);
  }

  return { riders, applications };
}

const { riders: seedRiders, applications: seedApplications } = generateSeedRidersAndApplications();

const initialAds: AdItem[] = [
  {
    id: 'ad-1',
    title_en: 'Amazon Flex — Extra Delivery Earn Potential',
    title_te: 'అమెజాన్ ఫ్లెక్స్ — అదనపు డెలివరీ సంపాదన అవకాశం',
    link_url: 'https://flex.amazon.in',
    partner: 'Amazon',
    slots: ['top_banner', 'jobs_feed'],
    pages: ['/', '/jobs'],
    priority: 10,
    is_active: true,
    impressions: 420,
    clicks: 38,
    created_at: new Date(Date.now() - 10 * 86400000).toISOString(),
  },
  {
    id: 'ad-2',
    title_en: 'Meesho Partner Network — Work With Top E-Commerce Hubs',
    title_te: 'మీషో పార్టనర్ నెట్‌వర్క్ — ప్రముఖ ఈ-కామర్స్ హబ్‌లతో పని చేయండి',
    link_url: 'https://supplier.meesho.com',
    partner: 'Meesho',
    slots: ['jobs_feed', 'mobile_sheet'],
    pages: ['/jobs', '/jobs/*'],
    priority: 8,
    is_active: true,
    impressions: 310,
    clicks: 22,
    created_at: new Date(Date.now() - 8 * 86400000).toISOString(),
  },
  {
    id: 'ad-3',
    title_en: 'Rider Safety Helmets & Mobile Mounts — Up to 40% Off',
    title_te: 'రైడర్ హెల్మెట్లు & మొబైల్ హోల్డర్లు — 40% వరకు తగ్గింపు',
    link_url: 'https://amazon.in',
    partner: 'Amazon',
    slots: ['top_banner', 'mobile_sheet'],
    pages: ['/training', '/support'],
    priority: 5,
    is_active: true,
    impressions: 195,
    clicks: 14,
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
];

const initialSettings: SiteSettings = {
  contact_phone: '+91 98666 24735',
  whatsapp_number: '919866624735',
  contact_email: 'shopnexhyd@gmail.com',
  address: 'ShopNex, Hyderabad, Telangana, India',
  announcement_en: 'Now recruiting in AP & TG – apply free!',
  announcement_te: 'AP & TG లో రిక్రూట్‌మెంట్ ప్రారంభం – ఉచితంగా దరఖాస్తు చేసుకోండి!',
  announcement_enabled: true,
  sms_enabled: true,
  whatsapp_enabled: true,
  maintenance_mode: false,
};

const initialAdmins: SuperAdminUser[] = [
  {
    id: 'admin-super-1',
    name: 'ShopNex Owner',
    email: 'admin@example.com',
    totp_enabled: false,
    is_active: true,
    last_login_at: new Date().toISOString(),
    created_at: new Date(Date.now() - 30 * 86400000).toISOString(),
  },
];

const initialTickets: SupportTicket[] = [
  {
    id: 'tick-1',
    reference: 'SNS-819201',
    category: 'Registration guidance',
    name: 'Kalyan C.',
    phone: '9000000005',
    email: 'kalyan@gmail.com',
    message: 'I want to know if a learner license is accepted for scooter delivery?',
    status: 'In Progress',
    internal_notes: 'Checking with regional delivery lead. Will reply via WhatsApp.',
    created_at: new Date(Date.now() - 3 * 86400000).toISOString(),
  },
  {
    id: 'tick-2',
    reference: 'SNS-491028',
    category: 'Application follow-up',
    name: 'Sai Teja',
    phone: '9000000006',
    message: 'Submitted application SN-482913, when will verification happen?',
    status: 'Resolved',
    internal_notes: 'Informed candidate that slot verification is scheduled for tomorrow.',
    resolution_note: 'Candidate acknowledged and will visit hub.',
    created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
];

const initialFranchise: FranchiseEnquiry[] = [
  {
    id: 'fran-1',
    reference: 'SNF-729182',
    name: 'Rajesh Varma',
    phone: '9848011223',
    email: 'rajesh.varma@gmail.com',
    city: 'Hyderabad',
    preferred_location: 'Kompally / Medchal',
    experience: '5 years running logistics retail center',
    investment_range: '₹5–25 lakh',
    facility: 'Own office',
    message: 'We have a 1200 sq ft office near the highway suitable for rider onboarding and vehicle inspection.',
    status: 'Contacted',
    internal_notes: 'Initial phone screening completed. Invited for in-person discussion at Hyderabad office.',
    created_at: new Date(Date.now() - 4 * 86400000).toISOString(),
  },
];

const initialContact: ContactMessage[] = [
  {
    id: 'msg-1',
    name: 'Deepak Rao',
    email: 'deepak.rao@outlook.com',
    phone: '9700012345',
    message: 'Do you also provide delivery fleet management for local e-commerce stores?',
    status: 'replied',
    internal_notes: 'Explained ShopNex rider recruitment model.',
    created_at: new Date(Date.now() - 2 * 86400000).toISOString(),
  },
];

const initialAuditLogs: AuditLogItem[] = [
  {
    id: 'log-1',
    admin_id: 'admin-super-1',
    admin_name: 'Super Admin',
    action: 'SYSTEM_BOOT',
    entity: 'system',
    created_at: new Date(Date.now() - 10 * 86400000).toISOString(),
  },
  {
    id: 'log-2',
    admin_id: 'admin-super-1',
    admin_name: 'Super Admin',
    action: 'SETTINGS_UPDATE',
    entity: 'site_settings',
    after: { announcement_en: 'Now recruiting in AP & TG – apply free!' },
    created_at: new Date(Date.now() - 5 * 86400000).toISOString(),
  },
];

class MockStore {
  private state: StoreState;

  constructor() {
    this.state = this.loadState();
  }

  private loadState(): StoreState {
    try {
      const stored = localStorage.getItem(STORAGE_KEY);
      if (stored) {
        return JSON.parse(stored);
      }
    } catch (e) {
      console.warn('Could not read from localStorage, using initial mock data', e);
    }

    return {
      riders: seedRiders,
      applications: seedApplications,
      riderNotes: [],
      locations: initialLocations,
      associates: initialAssociates,
      franchiseEnquiries: initialFranchise,
      supportTickets: initialTickets,
      contactMessages: initialContact,
      ads: initialAds,
      settings: initialSettings,
      content: {},
      messages: [],
      auditLogs: initialAuditLogs,
      admins: initialAdmins,
      currentAdminSession: null,
      currentPortalUser: null,
    };
  }

  private persist() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(this.state));
    } catch (e) {
      console.warn('Could not save to localStorage', e);
    }
  }

  // --- SUPER ADMIN AUTH ---
  public loginAdmin(email: string, pass: string): { success: boolean; admin?: SuperAdminUser; message?: string } {
    const admin = this.state.admins.find((a) => a.email.toLowerCase() === email.toLowerCase());
    if (!admin) {
      return { success: false, message: 'Invalid Super Admin credentials' };
    }
    if (!admin.is_active) {
      return { success: false, message: 'This Super Admin account has been disabled' };
    }
    if (pass.length >= 8) {
      admin.last_login_at = new Date().toISOString();
      this.state.currentAdminSession = {
        admin,
        token: `mock_admin_token_${Date.now()}`,
      };
      this.addAuditLog('SUPER_ADMIN_LOGIN', 'admin', admin.id);
      this.persist();
      return { success: true, admin };
    }
    return { success: false, message: 'Incorrect password' };
  }

  public getAdminSession(): SuperAdminUser | null {
    return this.state.currentAdminSession ? this.state.currentAdminSession.admin : null;
  }

  public logoutAdmin() {
    this.state.currentAdminSession = null;
    this.persist();
  }

  // --- RIDER / ASSOCIATE PORTAL AUTH ---
  public verifyOtp(phone: string, code: string): { success: boolean; user?: any; type?: 'rider' | 'associate'; message?: string } {
    const cleaned = phone.replace(/\D/g, '').slice(-10);
    if (code.length !== 6) {
      return { success: false, message: 'Invalid OTP. Enter the 6-digit code sent to your phone.' };
    }

    // Check associates first
    const assoc = this.state.associates.find((a) => a.phone === cleaned && !a.deleted_at);
    if (assoc) {
      if (!assoc.is_active) {
        return { success: false, message: 'Your associate account is disabled. Please contact ShopNex.' };
      }
      this.state.currentPortalUser = { type: 'associate', id: assoc.id, phone: cleaned, data: assoc };
      this.persist();
      return { success: true, type: 'associate', user: assoc };
    }

    // Check riders
    const rider = this.state.riders.find((r) => r.phone === cleaned && !r.deleted_at);
    if (rider) {
      if (!rider.is_active) {
        return { success: false, message: 'Your account is disabled. Please contact ShopNex: +91 98666 24735' };
      }
      this.state.currentPortalUser = { type: 'rider', id: rider.id, phone: cleaned, data: rider };
      this.persist();
      return { success: true, type: 'rider', user: rider };
    }

    return {
      success: false,
      message: 'Mobile number not found. Please apply first.',
    };
  }

  public getPortalUser() {
    return this.state.currentPortalUser;
  }

  public logoutPortal() {
    this.state.currentPortalUser = null;
    this.persist();
  }

  // --- PUBLIC SUBMISSIONS ---
  public submitApplication(data: {
    name: string;
    phone: string;
    preferred_area: string;
    vehicle: any;
    has_licence: boolean;
    has_smartphone: boolean;
    is_18_plus: boolean;
    experience?: string;
    extra_info?: string;
    source?: string;
    referral_associate_id?: string;
  }): { reference: string; is_duplicate: boolean } {
    const cleaned = data.phone.replace(/\D/g, '').slice(-10);

    // Duplicate check: same phone + area within 30 days
    const existingRider = this.state.riders.find((r) => r.phone === cleaned && !r.deleted_at);
    if (existingRider) {
      const existingApp = this.state.applications.find(
        (a) => a.rider_id === existingRider.id && a.preferred_area.toLowerCase() === data.preferred_area.toLowerCase()
      );
      if (existingApp) {
        return { reference: existingApp.reference, is_duplicate: true };
      }
    }

    let rider = existingRider;
    if (!rider) {
      rider = {
        id: `rider-${Date.now()}`,
        name: data.name,
        phone: cleaned,
        city: 'Hyderabad',
        vehicle: data.vehicle,
        has_licence: data.has_licence,
        has_smartphone: data.has_smartphone,
        is_18_plus: data.is_18_plus,
        tags: [data.vehicle === 'bike' ? 'Has Bike' : 'New Applicant'],
        is_active: true,
        preferred_language: 'te',
        created_at: new Date().toISOString(),
        updated_at: new Date().toISOString(),
      };
      this.state.riders.unshift(rider);
    }

    const ref = `SN-${Math.floor(100000 + Math.random() * 900000)}`;
    const app: Application = {
      id: `app-${Date.now()}`,
      reference: ref,
      rider_id: rider.id,
      preferred_area: data.preferred_area,
      experience: data.experience || '',
      extra_info: data.extra_info || '',
      source: data.source || 'website',
      referral_associate_id: data.referral_associate_id,
      status: 'New Application',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      history: [
        {
          id: `hist-${Date.now()}`,
          application_id: `app-${Date.now()}`,
          from_status: 'None',
          to_status: 'New Application',
          changed_by_admin: 'System',
          note: 'Online application submitted via ShopNex portal.',
          created_at: new Date().toISOString(),
        },
      ],
    };

    this.state.applications.unshift(app);
    this.addAuditLog('APPLICATION_CREATED', 'application', app.id, null, { reference: ref, name: data.name });
    this.persist();
    return { reference: ref, is_duplicate: false };
  }

  public submitAssociate(data: any): string {
    const code = `SNA-${Math.floor(100000 + Math.random() * 900000)}`;
    const cleaned = data.phone.replace(/\D/g, '').slice(-10);
    const newAssoc: Associate = {
      id: `assoc-${Date.now()}`,
      code,
      role: data.role || 'recruitment',
      name: data.name,
      phone: cleaned,
      email: data.email,
      city: data.city || 'Hyderabad',
      background: data.background || '',
      status: 'pending',
      is_active: true,
      areas: [],
      created_at: new Date().toISOString(),
      referral_count: 0,
    };
    this.state.associates.unshift(newAssoc);
    this.addAuditLog('ASSOCIATE_SIGNUP', 'associate', newAssoc.id, null, { code, name: data.name });
    this.persist();
    return code;
  }

  public submitFranchise(data: any): string {
    const ref = `SNF-${Math.floor(100000 + Math.random() * 900000)}`;
    const fran: FranchiseEnquiry = {
      id: `fran-${Date.now()}`,
      reference: ref,
      name: data.name,
      phone: data.phone,
      email: data.email,
      city: data.city,
      preferred_location: data.preferred_location,
      experience: data.experience,
      investment_range: data.investment_range,
      facility: data.facility,
      message: data.message,
      status: 'New',
      created_at: new Date().toISOString(),
    };
    this.state.franchiseEnquiries.unshift(fran);
    this.persist();
    return ref;
  }

  public submitSupportTicket(data: any): string {
    const ref = `SNS-${Math.floor(100000 + Math.random() * 900000)}`;
    const tick: SupportTicket = {
      id: `tick-${Date.now()}`,
      reference: ref,
      category: data.category,
      name: data.name,
      phone: data.phone,
      email: data.email,
      message: data.message,
      rider_id: data.rider_id,
      status: 'New',
      created_at: new Date().toISOString(),
    };
    this.state.supportTickets.unshift(tick);
    this.persist();
    return ref;
  }

  public submitContact(data: any) {
    const msg: ContactMessage = {
      id: `msg-${Date.now()}`,
      name: data.name,
      email: data.email,
      phone: data.phone,
      message: data.message,
      status: 'new',
      created_at: new Date().toISOString(),
    };
    this.state.contactMessages.unshift(msg);
    this.persist();
  }

  // --- TRACKING LOOKUPS ---
  public trackApplication(ref: string): { found: boolean; status?: string; timeline?: any[]; reference?: string; area?: string; created_at?: string } {
    const cleaned = ref.trim().toUpperCase();
    const app = this.state.applications.find((a) => a.reference.toUpperCase() === cleaned);
    if (!app) return { found: false };

    return {
      found: true,
      reference: app.reference,
      status: app.status,
      area: app.preferred_area,
      created_at: app.created_at,
      timeline: app.history || [],
    };
  }

  public trackAssociate(code: string): { found: boolean; associate?: any; referral_count?: number } {
    const cleaned = code.trim().toUpperCase();
    const assoc = this.state.associates.find((a) => a.code.toUpperCase() === cleaned && !a.deleted_at);
    if (!assoc) return { found: false };

    const refCount = this.state.applications.filter((a) => a.referral_associate_id === assoc.id).length;
    return {
      found: true,
      associate: {
        code: assoc.code,
        name: assoc.name,
        role: assoc.role,
        status: assoc.status,
      },
      referral_count: refCount,
    };
  }

  // --- RIDERS CRUD (SUPER ADMIN) ---
  public getRiders(params?: {
    search?: string;
    status?: string;
    area?: string;
    vehicle?: string;
    tag?: string;
    activeOnly?: boolean;
  }): { riders: (Rider & { application?: Application })[]; total: number } {
    let list = this.state.riders.filter((r) => !r.deleted_at);

    if (params?.activeOnly) {
      list = list.filter((r) => r.is_active);
    }
    if (params?.vehicle && params.vehicle !== 'all') {
      list = list.filter((r) => r.vehicle === params.vehicle);
    }
    if (params?.tag && params.tag !== 'all') {
      list = list.filter((r) => r.tags.includes(params.tag!));
    }

    const mapped = list.map((r) => {
      const app = this.state.applications.find((a) => a.rider_id === r.id);
      return { ...r, application: app };
    });

    let filtered = mapped;
    if (params?.status && params.status !== 'all') {
      filtered = filtered.filter((r) => r.application?.status === params.status);
    }
    if (params?.area && params.area !== 'all') {
      filtered = filtered.filter((r) => r.application?.preferred_area.toLowerCase() === params.area?.toLowerCase());
    }
    if (params?.search) {
      const q = params.search.toLowerCase();
      filtered = filtered.filter(
        (r) =>
          r.name.toLowerCase().includes(q) ||
          r.phone.includes(q) ||
          r.application?.reference.toLowerCase().includes(q) ||
          r.application?.preferred_area.toLowerCase().includes(q)
      );
    }

    return { riders: filtered, total: filtered.length };
  }

  public getRiderById(id: string): { rider: Rider; application?: Application; notes: RiderNote[]; tickets: SupportTicket[] } | null {
    const rider = this.state.riders.find((r) => r.id === id);
    if (!rider) return null;

    const application = this.state.applications.find((a) => a.rider_id === id);
    const notes = this.state.riderNotes.filter((n) => n.rider_id === id);
    const tickets = this.state.supportTickets.filter((t) => t.rider_id === id || t.phone === rider.phone);

    return { rider, application, notes, tickets };
  }

  public addRider(data: Partial<Rider> & { preferred_area: string; experience?: string }) {
    const id = `rider-${Date.now()}`;
    const cleaned = (data.phone || '').replace(/\D/g, '').slice(-10);

    const rider: Rider = {
      id,
      name: data.name || 'New Rider',
      phone: cleaned,
      email: data.email,
      city: data.city || 'Hyderabad',
      vehicle: data.vehicle || 'bike',
      has_licence: !!data.has_licence,
      has_smartphone: data.has_smartphone ?? true,
      is_18_plus: data.is_18_plus ?? true,
      tags: data.tags || ['Manual Add'],
      is_active: true,
      preferred_language: data.preferred_language || 'te',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    this.state.riders.unshift(rider);

    const ref = `SN-${Math.floor(100000 + Math.random() * 900000)}`;
    const app: Application = {
      id: `app-${Date.now()}`,
      reference: ref,
      rider_id: id,
      preferred_area: data.preferred_area || 'Uppal',
      experience: data.experience || '',
      source: 'admin_manual',
      status: 'New Application',
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
      history: [
        {
          id: `hist-${Date.now()}`,
          application_id: `app-${Date.now()}`,
          from_status: 'None',
          to_status: 'New Application',
          changed_by_admin: 'Super Admin',
          note: 'Rider added manually by Super Admin.',
          created_at: new Date().toISOString(),
        },
      ],
    };
    this.state.applications.unshift(app);

    this.addAuditLog('RIDER_MANUAL_ADD', 'rider', id, null, { name: rider.name, phone: rider.phone, ref });
    this.persist();
    return { rider, application: app };
  }

  public updateRider(id: string, updates: Partial<Rider>) {
    const rider = this.state.riders.find((r) => r.id === id);
    if (!rider) return null;
    const before = { ...rider };
    Object.assign(rider, updates, { updated_at: new Date().toISOString() });
    this.addAuditLog('RIDER_UPDATE', 'rider', id, before, updates);
    this.persist();
    return rider;
  }

  public updateApplicationStatus(appId: string, newStatus: ApplicationStatus, note: string) {
    const app = this.state.applications.find((a) => a.id === appId);
    if (!app) return null;

    const fromStatus = app.status;
    app.status = newStatus;
    app.updated_at = new Date().toISOString();

    if (!app.history) app.history = [];
    app.history.unshift({
      id: `hist-${Date.now()}`,
      application_id: appId,
      from_status: fromStatus,
      to_status: newStatus,
      changed_by_admin: 'Super Admin',
      note: note || `Status changed from ${fromStatus} to ${newStatus}`,
      created_at: new Date().toISOString(),
    });

    this.addAuditLog('APPLICATION_STATUS_UPDATE', 'application', appId, { status: fromStatus }, { status: newStatus, note });
    this.persist();
    return app;
  }

  public disableRider(id: string, reason: string) {
    const rider = this.state.riders.find((r) => r.id === id);
    if (!rider) return false;
    rider.is_active = false;
    rider.disabled_reason = reason || 'Disabled by Super Admin';
    rider.updated_at = new Date().toISOString();
    this.addAuditLog('RIDER_DISABLED', 'rider', id, null, { reason });
    this.persist();
    return true;
  }

  public enableRider(id: string) {
    const rider = this.state.riders.find((r) => r.id === id);
    if (!rider) return false;
    rider.is_active = true;
    rider.disabled_reason = undefined;
    rider.updated_at = new Date().toISOString();
    this.addAuditLog('RIDER_ENABLED', 'rider', id);
    this.persist();
    return true;
  }

  public softDeleteRider(id: string) {
    const rider = this.state.riders.find((r) => r.id === id);
    if (!rider) return false;
    rider.deleted_at = new Date().toISOString();
    this.addAuditLog('RIDER_SOFT_DELETE', 'rider', id);
    this.persist();
    return true;
  }

  public restoreRider(id: string) {
    const rider = this.state.riders.find((r) => r.id === id);
    if (!rider) return false;
    rider.deleted_at = null;
    this.addAuditLog('RIDER_RESTORED', 'rider', id);
    this.persist();
    return true;
  }

  public permanentDeleteRider(id: string) {
    const idx = this.state.riders.findIndex((r) => r.id === id);
    if (idx === -1) return false;
    const removed = this.state.riders.splice(idx, 1)[0];
    this.state.applications = this.state.applications.filter((a) => a.rider_id !== id);
    this.state.riderNotes = this.state.riderNotes.filter((n) => n.rider_id !== id);
    this.addAuditLog('RIDER_PERMANENT_DELETE', 'rider', id, { name: removed.name });
    this.persist();
    return true;
  }

  public addRiderNote(riderId: string, body: string) {
    const note: RiderNote = {
      id: `note-${Date.now()}`,
      rider_id: riderId,
      admin_id: 'admin-super-1',
      admin_name: 'Super Admin',
      body,
      created_at: new Date().toISOString(),
    };
    this.state.riderNotes.unshift(note);
    this.persist();
    return note;
  }

  // --- LOCATIONS CRUD ---
  public getLocations(): LocationItem[] {
    return this.state.locations.filter((l) => !l.deleted_at).map((l) => {
      const count = this.state.applications.filter((a) => a.preferred_area.toLowerCase() === l.name_en.toLowerCase()).length;
      return { ...l, applicant_count: count };
    });
  }

  public addLocation(data: Partial<LocationItem>) {
    const loc: LocationItem = {
      id: `loc-${Date.now()}`,
      name_en: data.name_en || '',
      name_te: data.name_te || data.name_en || '',
      city: data.city || 'Hyderabad',
      status: data.status || 'open',
      note_en: data.note_en,
      note_te: data.note_te,
      capacity: data.capacity || 50,
      sort_order: this.state.locations.length + 1,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString(),
    };
    this.state.locations.push(loc);
    this.addAuditLog('LOCATION_CREATED', 'location', loc.id, null, { name: loc.name_en });
    this.persist();
    return loc;
  }

  public updateLocation(id: string, updates: Partial<LocationItem>) {
    const loc = this.state.locations.find((l) => l.id === id);
    if (!loc) return null;
    Object.assign(loc, updates, { updated_at: new Date().toISOString() });
    this.addAuditLog('LOCATION_UPDATED', 'location', id, null, updates);
    this.persist();
    return loc;
  }

  public deleteLocation(id: string) {
    const loc = this.state.locations.find((l) => l.id === id);
    if (!loc) return false;
    loc.deleted_at = new Date().toISOString();
    this.addAuditLog('LOCATION_DELETED', 'location', id);
    this.persist();
    return true;
  }

  // --- ASSOCIATES CRUD ---
  public getAssociates(): Associate[] {
    return this.state.associates.filter((a) => !a.deleted_at).map((assoc) => {
      const count = this.state.applications.filter((app) => app.referral_associate_id === assoc.id).length;
      return { ...assoc, referral_count: count };
    });
  }

  public updateAssociateStatus(id: string, status: 'approved' | 'rejected' | 'pending') {
    const assoc = this.state.associates.find((a) => a.id === id);
    if (!assoc) return false;
    assoc.status = status;
    this.addAuditLog('ASSOCIATE_STATUS_CHANGE', 'associate', id, null, { status });
    this.persist();
    return true;
  }

  public toggleAssociateActive(id: string) {
    const assoc = this.state.associates.find((a) => a.id === id);
    if (!assoc) return false;
    assoc.is_active = !assoc.is_active;
    this.persist();
    return true;
  }

  // --- INBOX (Tickets, Franchise, Contacts) ---
  public getInbox() {
    return {
      tickets: this.state.supportTickets,
      franchise: this.state.franchiseEnquiries,
      contacts: this.state.contactMessages,
    };
  }

  public updateTicket(id: string, updates: Partial<SupportTicket>) {
    const tick = this.state.supportTickets.find((t) => t.id === id);
    if (!tick) return false;
    Object.assign(tick, updates);
    this.persist();
    return true;
  }

  public updateFranchise(id: string, updates: Partial<FranchiseEnquiry>) {
    const fran = this.state.franchiseEnquiries.find((f) => f.id === id);
    if (!fran) return false;
    Object.assign(fran, updates);
    this.persist();
    return true;
  }

  public updateContact(id: string, updates: Partial<ContactMessage>) {
    const msg = this.state.contactMessages.find((m) => m.id === id);
    if (!msg) return false;
    Object.assign(msg, updates);
    this.persist();
    return true;
  }

  // --- ADS & PROMOTIONS ---
  public getAds(page?: string): AdItem[] {
    let activeAds = this.state.ads.filter((a) => a.is_active);
    if (page) {
      activeAds = activeAds.filter((a) => a.pages.includes('*') || a.pages.includes(page));
    }
    return activeAds;
  }

  public getAllAds(): AdItem[] {
    return this.state.ads;
  }

  public addAd(ad: Partial<AdItem>) {
    const newAd: AdItem = {
      id: `ad-${Date.now()}`,
      title_en: ad.title_en || 'Promo Offer',
      title_te: ad.title_te || ad.title_en || 'ప్రత్యేక ఆఫర్',
      link_url: ad.link_url || 'https://shopnex.in',
      partner: ad.partner || 'Amazon',
      slots: ad.slots || ['top_banner'],
      pages: ad.pages || ['*'],
      priority: ad.priority || 5,
      is_active: ad.is_active ?? true,
      impressions: 0,
      clicks: 0,
      created_at: new Date().toISOString(),
    };
    this.state.ads.unshift(newAd);
    this.persist();
    return newAd;
  }

  public updateAd(id: string, updates: Partial<AdItem>) {
    const ad = this.state.ads.find((a) => a.id === id);
    if (!ad) return null;
    Object.assign(ad, updates);
    this.persist();
    return ad;
  }

  public deleteAd(id: string) {
    this.state.ads = this.state.ads.filter((a) => a.id !== id);
    this.persist();
    return true;
  }

  public recordAdImpression(id: string) {
    const ad = this.state.ads.find((a) => a.id === id);
    if (ad) {
      ad.impressions = (ad.impressions || 0) + 1;
      this.persist();
    }
  }

  public recordAdClick(id: string) {
    const ad = this.state.ads.find((a) => a.id === id);
    if (ad) {
      ad.clicks = (ad.clicks || 0) + 1;
      this.persist();
    }
  }

  // --- MESSAGING ---
  public getMessages(): MessageItem[] {
    return this.state.messages;
  }

  public sendMessage(data: {
    channel: 'sms' | 'whatsapp';
    body_en: string;
    body_te: string;
    audience: any;
    targetCount?: number;
  }) {
    const msg: MessageItem = {
      id: `msg-${Date.now()}`,
      channel: data.channel,
      body_en: data.body_en,
      body_te: data.body_te,
      audience: data.audience,
      status: 'sent',
      sent_by: 'Super Admin',
      created_at: new Date().toISOString(),
      recipients_count: data.targetCount || 1,
    };
    this.state.messages.unshift(msg);
    this.addAuditLog('BROADCAST_SENT', 'messaging', msg.id, null, {
      channel: data.channel,
      recipients: data.targetCount,
    });
    this.persist();
    return msg;
  }

  // --- SITE SETTINGS ---
  public getSettings(): SiteSettings {
    return this.state.settings;
  }

  public updateSettings(updates: Partial<SiteSettings>) {
    const before = { ...this.state.settings };
    Object.assign(this.state.settings, updates);
    this.addAuditLog('SETTINGS_UPDATE', 'site_settings', 'global', before, updates);
    this.persist();
    return this.state.settings;
  }

  // --- AUDIT LOGS ---
  public getAuditLogs(): AuditLogItem[] {
    return this.state.auditLogs;
  }

  private addAuditLog(action: string, entity: string, entity_id?: string, before?: any, after?: any) {
    const log: AuditLogItem = {
      id: `log-${Date.now()}-${Math.random().toString(36).substr(2, 4)}`,
      admin_name: 'Super Admin',
      action,
      entity,
      entity_id,
      before,
      after,
      created_at: new Date().toISOString(),
    };
    this.state.auditLogs.unshift(log);
    // Keep last 150 logs in memory
    if (this.state.auditLogs.length > 150) {
      this.state.auditLogs = this.state.auditLogs.slice(0, 150);
    }
  }

  // --- TRASH & PRIVACY ---
  public getTrash() {
    const deletedRiders = this.state.riders.filter((r) => r.deleted_at);
    const deletedLocations = this.state.locations.filter((l) => l.deleted_at);
    const deletedAssociates = this.state.associates.filter((a) => a.deleted_at);
    return {
      riders: deletedRiders,
      locations: deletedLocations,
      associates: deletedAssociates,
    };
  }

  public erasePhoneData(phone: string): { success: boolean; erasedCount: number } {
    const cleaned = phone.replace(/\D/g, '').slice(-10);
    const rIdx = this.state.riders.findIndex((r) => r.phone === cleaned);
    let erased = 0;
    if (rIdx !== -1) {
      const riderId = this.state.riders[rIdx].id;
      this.state.riders.splice(rIdx, 1);
      this.state.applications = this.state.applications.filter((a) => a.rider_id !== riderId);
      this.state.riderNotes = this.state.riderNotes.filter((n) => n.rider_id !== riderId);
      erased++;
    }
    const aIdx = this.state.associates.findIndex((a) => a.phone === cleaned);
    if (aIdx !== -1) {
      this.state.associates.splice(aIdx, 1);
      erased++;
    }
    this.addAuditLog('DATA_ERASURE_REQUEST', 'privacy', cleaned);
    this.persist();
    return { success: true, erasedCount: erased };
  }

  // --- SUPER ADMIN TEAM ---
  public getSuperAdmins(): SuperAdminUser[] {
    return this.state.admins;
  }

  public inviteSuperAdmin(name: string, email: string): { setupUrl: string } {
    const id = `admin-${Date.now()}`;
    const token = `token_${Math.random().toString(36).substr(2, 10)}`;
    const newAdmin: SuperAdminUser = {
      id,
      name,
      email,
      totp_enabled: false,
      is_active: true,
      created_at: new Date().toISOString(),
    };
    this.state.admins.push(newAdmin);
    this.addAuditLog('SUPER_ADMIN_INVITED', 'admin', id, null, { name, email });
    this.persist();
    const setupUrl = `${window.location.origin}/sa/setup?token=${token}&email=${encodeURIComponent(email)}`;
    return { setupUrl };
  }

  public toggleAdminStatus(id: string) {
    const admin = this.state.admins.find((a) => a.id === id);
    if (!admin) return false;
    admin.is_active = !admin.is_active;
    this.persist();
    return true;
  }

  public deleteAdmin(id: string) {
    if (this.state.admins.length <= 1) {
      throw new Error('Cannot delete the last remaining Super Admin');
    }
    this.state.admins = this.state.admins.filter((a) => a.id !== id);
    this.persist();
    return true;
  }
}

export const mockStore = new MockStore();
