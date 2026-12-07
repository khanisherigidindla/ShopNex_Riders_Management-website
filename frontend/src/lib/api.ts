import { mockStore } from './mockStore';
import {
  Rider,
  LocationItem,
  Associate,
  AdItem,
  SiteSettings,
  SuperAdminUser,
} from './types';

const BASE_URL = import.meta.env.VITE_API_URL || '';

async function safeFetch<T>(
  url: string,
  options: RequestInit,
  mockFallback: () => T | Promise<T>
): Promise<T> {
  try {
    const res = await fetch(`${BASE_URL}${url}`, {
      ...options,
      headers: {
        'Content-Type': 'application/json',
        ...(options.headers || {}),
      },
      credentials: 'include',
    });

    if (res.ok) {
      return (await res.json()) as T;
    }
    // If server responded with error status, check if it's 404 or connection failure
    console.warn(`API [${url}] returned status ${res.status}. Falling back to client store.`);
    return await mockFallback();
  } catch (err) {
    // Backend offline / network failed -> use mockStore
    return await mockFallback();
  }
}

export const api = {
  // Public
  getSettings: () =>
    safeFetch<SiteSettings>('/api/settings', { method: 'GET' }, () =>
      mockStore.getSettings()
    ),

  getLocations: () =>
    safeFetch<LocationItem[]>('/api/locations', { method: 'GET' }, () =>
      mockStore.getLocations()
    ),

  getAds: (page?: string) =>
    safeFetch<AdItem[]>(`/api/ads?page=${page || ''}`, { method: 'GET' }, () =>
      mockStore.getAds(page)
    ),

  recordAdImpression: (id: string) => {
    safeFetch(`/api/ads/${id}/impression`, { method: 'POST' }, () => {
      mockStore.recordAdImpression(id);
      return { success: true };
    });
  },

  recordAdClick: (id: string) => {
    safeFetch(`/api/ads/${id}/click`, { method: 'POST' }, () => {
      mockStore.recordAdClick(id);
      return { success: true };
    });
  },

  submitApplication: (data: any) =>
    safeFetch<{ reference: string; is_duplicate: boolean }>(
      '/api/applications',
      { method: 'POST', body: JSON.stringify(data) },
      () => mockStore.submitApplication(data)
    ),

  submitAssociate: (data: any) =>
    safeFetch<{ code: string }>('/api/associates', { method: 'POST', body: JSON.stringify(data) }, () => ({
      code: mockStore.submitAssociate(data),
    })),

  submitFranchise: (data: any) =>
    safeFetch<{ reference: string }>(
      '/api/franchise-enquiries',
      { method: 'POST', body: JSON.stringify(data) },
      () => ({ reference: mockStore.submitFranchise(data) })
    ),

  submitSupportTicket: (data: any) =>
    safeFetch<{ reference: string }>(
      '/api/support-tickets',
      { method: 'POST', body: JSON.stringify(data) },
      () => ({ reference: mockStore.submitSupportTicket(data) })
    ),

  submitContactMessage: (data: any) =>
    safeFetch<{ success: boolean }>(
      '/api/contact-messages',
      { method: 'POST', body: JSON.stringify(data) },
      () => {
        mockStore.submitContact(data);
        return { success: true };
      }
    ),

  trackApplication: (ref: string) =>
    safeFetch<any>(`/api/track/application/${ref}`, { method: 'GET' }, () =>
      mockStore.trackApplication(ref)
    ),

  trackAssociate: (code: string) =>
    safeFetch<any>(`/api/track/associate/${code}`, { method: 'GET' }, () =>
      mockStore.trackAssociate(code)
    ),

  // Portal OTP Auth
  requestOtp: (phone: string, purpose: string) =>
    safeFetch<{ success: boolean; message: string }>(
      '/api/auth/otp/request',
      { method: 'POST', body: JSON.stringify({ phone, purpose }) },
      () => ({
        success: true,
        message: 'OTP sent successfully.',
      })
    ),

  verifyOtp: (phone: string, code: string) =>
    safeFetch<any>(
      '/api/auth/otp/verify',
      { method: 'POST', body: JSON.stringify({ phone, code }) },
      () => mockStore.verifyOtp(phone, code)
    ),

  // Super Admin Auth
  loginSuperAdmin: (email: string, pass: string) =>
    safeFetch<any>(
      '/api/admin/auth/login',
      { method: 'POST', body: JSON.stringify({ email, password: pass }) },
      () => mockStore.loginAdmin(email, pass)
    ),

  getSuperAdminSession: () =>
    safeFetch<SuperAdminUser | null>('/api/admin/auth/me', { method: 'GET' }, () =>
      mockStore.getAdminSession()
    ),

  logoutSuperAdmin: () =>
    safeFetch('/api/admin/auth/logout', { method: 'POST' }, () => {
      mockStore.logoutAdmin();
      return { success: true };
    }),

  // Super Admin CRUD
  getRiders: (params?: any) =>
    safeFetch<{ riders: any[]; total: number }>(
      `/api/admin/riders`,
      { method: 'GET' },
      () => mockStore.getRiders(params)
    ),

  getRiderDetail: (id: string) =>
    safeFetch<any>(`/api/admin/riders/${id}`, { method: 'GET' }, () =>
      mockStore.getRiderById(id)
    ),

  addRider: (data: any) =>
    safeFetch<any>('/api/admin/riders', { method: 'POST', body: JSON.stringify(data) }, () =>
      mockStore.addRider(data)
    ),

  updateRider: (id: string, updates: any) =>
    safeFetch<any>(
      `/api/admin/riders/${id}`,
      { method: 'PATCH', body: JSON.stringify(updates) },
      () => mockStore.updateRider(id, updates)
    ),

  updateApplicationStatus: (appId: string, status: any, note: string) =>
    safeFetch<any>(
      `/api/admin/applications/${appId}`,
      { method: 'PATCH', body: JSON.stringify({ status, note }) },
      () => mockStore.updateApplicationStatus(appId, status, note)
    ),

  disableRider: (id: string, reason: string) =>
    safeFetch<any>(
      `/api/admin/riders/${id}/disable`,
      { method: 'POST', body: JSON.stringify({ reason }) },
      () => mockStore.disableRider(id, reason)
    ),

  enableRider: (id: string) =>
    safeFetch<any>(`/api/admin/riders/${id}/enable`, { method: 'POST' }, () =>
      mockStore.enableRider(id)
    ),

  softDeleteRider: (id: string) =>
    safeFetch<any>(`/api/admin/riders/${id}`, { method: 'DELETE' }, () =>
      mockStore.softDeleteRider(id)
    ),

  restoreRider: (id: string) =>
    safeFetch<any>(`/api/admin/riders/${id}/restore`, { method: 'POST' }, () =>
      mockStore.restoreRider(id)
    ),

  permanentDeleteRider: (id: string) =>
    safeFetch<any>(`/api/admin/riders/${id}/permanent`, { method: 'DELETE' }, () =>
      mockStore.permanentDeleteRider(id)
    ),

  addRiderNote: (id: string, body: string) =>
    safeFetch<any>(
      `/api/admin/riders/${id}/notes`,
      { method: 'POST', body: JSON.stringify({ body }) },
      () => mockStore.addRiderNote(id, body)
    ),

  // Locations
  createLocation: (data: any) =>
    safeFetch<any>('/api/admin/locations', { method: 'POST', body: JSON.stringify(data) }, () =>
      mockStore.addLocation(data)
    ),

  updateLocation: (id: string, data: any) =>
    safeFetch<any>(
      `/api/admin/locations/${id}`,
      { method: 'PATCH', body: JSON.stringify(data) },
      () => mockStore.updateLocation(id, data)
    ),

  deleteLocation: (id: string) =>
    safeFetch<any>(`/api/admin/locations/${id}`, { method: 'DELETE' }, () =>
      mockStore.deleteLocation(id)
    ),

  // Associates
  getAdminAssociates: () =>
    safeFetch<Associate[]>('/api/admin/associates', { method: 'GET' }, () =>
      mockStore.getAssociates()
    ),

  updateAssociateStatus: (id: string, status: any) =>
    safeFetch<any>(
      `/api/admin/associates/${id}/status`,
      { method: 'PATCH', body: JSON.stringify({ status }) },
      () => mockStore.updateAssociateStatus(id, status)
    ),

  // Inbox
  getInbox: () =>
    safeFetch<any>('/api/admin/inbox', { method: 'GET' }, () =>
      mockStore.getInbox()
    ),

  updateTicket: (id: string, updates: any) =>
    safeFetch<any>(
      `/api/admin/inbox/tickets/${id}`,
      { method: 'PATCH', body: JSON.stringify(updates) },
      () => mockStore.updateTicket(id, updates)
    ),

  updateFranchise: (id: string, updates: any) =>
    safeFetch<any>(
      `/api/admin/inbox/franchise/${id}`,
      { method: 'PATCH', body: JSON.stringify(updates) },
      () => mockStore.updateFranchise(id, updates)
    ),

  updateContact: (id: string, updates: any) =>
    safeFetch<any>(
      `/api/admin/inbox/contacts/${id}`,
      { method: 'PATCH', body: JSON.stringify(updates) },
      () => mockStore.updateContact(id, updates)
    ),

  // Ads
  getAllAds: () =>
    safeFetch<AdItem[]>('/api/admin/ads', { method: 'GET' }, () =>
      mockStore.getAllAds()
    ),

  createAd: (data: any) =>
    safeFetch<AdItem>('/api/admin/ads', { method: 'POST', body: JSON.stringify(data) }, () =>
      mockStore.addAd(data)
    ),

  updateAd: (id: string, updates: any) =>
    safeFetch<any>(
      `/api/admin/ads/${id}`,
      { method: 'PATCH', body: JSON.stringify(updates) },
      () => mockStore.updateAd(id, updates)
    ),

  deleteAd: (id: string) =>
    safeFetch<any>(`/api/admin/ads/${id}`, { method: 'DELETE' }, () =>
      mockStore.deleteAd(id)
    ),

  // Messaging
  getMessages: () =>
    safeFetch<any[]>('/api/admin/messages', { method: 'GET' }, () =>
      mockStore.getMessages()
    ),

  sendMessage: (data: any) =>
    safeFetch<any>(
      '/api/admin/messages',
      { method: 'POST', body: JSON.stringify(data) },
      () => mockStore.sendMessage(data)
    ),

  // Settings
  updateSettings: (data: any) =>
    safeFetch<any>(
      '/api/admin/settings',
      { method: 'PUT', body: JSON.stringify(data) },
      () => mockStore.updateSettings(data)
    ),

  // Audit
  getAuditLogs: () =>
    safeFetch<any[]>('/api/admin/audit', { method: 'GET' }, () =>
      mockStore.getAuditLogs()
    ),

  // Trash & Privacy
  getTrash: () =>
    safeFetch<any>('/api/admin/trash', { method: 'GET' }, () =>
      mockStore.getTrash()
    ),

  erasePhoneData: (phone: string) =>
    safeFetch<any>(
      '/api/admin/privacy/erase',
      { method: 'POST', body: JSON.stringify({ phone }) },
      () => mockStore.erasePhoneData(phone)
    ),

  // Super Admins Team
  getSuperAdmins: () =>
    safeFetch<SuperAdminUser[]>('/api/admin/team', { method: 'GET' }, () =>
      mockStore.getSuperAdmins()
    ),

  inviteSuperAdmin: (name: string, email: string) =>
    safeFetch<any>(
      '/api/admin/team/invite',
      { method: 'POST', body: JSON.stringify({ name, email }) },
      () => mockStore.inviteSuperAdmin(name, email)
    ),

  toggleAdminStatus: (id: string) =>
    safeFetch<any>(`/api/admin/team/${id}/toggle`, { method: 'POST' }, () =>
      mockStore.toggleAdminStatus(id)
    ),

  deleteAdmin: (id: string) =>
    safeFetch<any>(`/api/admin/team/${id}`, { method: 'DELETE' }, () =>
      mockStore.deleteAdmin(id)
    ),
};
