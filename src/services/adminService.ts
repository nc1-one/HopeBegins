import { config } from '@/config';
import { fetchWithAuth } from './api';
import type {
  Prayer,
  PrayerStatus,
  AssignPrayerPayload,
  Hopecast,
  HopecastCategory,
  HopecastPayload,
  HopeCarrier,
  AdminStats,
  HopeJourney,
  PaginatedResponse,
  Donation,
  DonationProof,
  DonationStats,
  DonationStatus,
  AnalyticsData,
  ClickAnalytics,
  AdminTeamMember,
  AddAdminPayload,
  AdminLoginResult,
  AdminSignIn,
  TwoStepConfirmResult,
  TwoStepSetupKey,
  TwoStepStatus,
} from '@/types/admin';

// ─────────────────────────────────────────────
// Helper: get the stored admin token
// ─────────────────────────────────────────────

/**
 * Reads the admin JWT from localStorage and returns an Authorization header.
 */
const authHeader = (): Record<string, string> => {
  const token = localStorage.getItem('adminToken');
  if (!token) throw new Error('Admin token not found. Please log in again.');
  return { Authorization: `Bearer ${token}` };
};

// ─────────────────────────────────────────────
// Admin Auth
// ─────────────────────────────────────────────

export const adminService = {
  /**
   * Step one. With two-step on, the answer is a ticket for step two instead
   * of tokens.
   */
  login: async (credentials: {
    email: string;
    password: string;
  }): Promise<AdminLoginResult> => {
    return fetchWithAuth(`${config.API_URL}/users/login/`, {
      method: 'POST',
      body: JSON.stringify(credentials),
    });
  },

  /** Step two: the ticket plus a 6-digit code or a recovery code. */
  loginWithCode: async (payload: {
    ticket: string;
    code: string;
  }): Promise<AdminSignIn> => {
    return fetchWithAuth(`${config.API_URL}/users/login/two-step/`, {
      method: 'POST',
      body: JSON.stringify(payload),
    });
  },

  getTwoStep: async (): Promise<TwoStepStatus> => {
    return fetchWithAuth(`${config.API_URL}/users/two-step/`, {
      headers: authHeader(),
    });
  },

  /**
   * A new setup key. Signed in, or with the setup ticket from signing in when
   * two-step is required.
   */
  startTwoStepSetup: async (ticket?: string): Promise<TwoStepSetupKey> => {
    return fetchWithAuth(`${config.API_URL}/users/two-step/setup/`, {
      method: 'POST',
      headers: ticket ? {} : authHeader(),
      body: JSON.stringify(ticket ? { ticket } : {}),
    });
  },

  confirmTwoStepSetup: async (
    code: string,
    ticket?: string
  ): Promise<TwoStepConfirmResult> => {
    return fetchWithAuth(`${config.API_URL}/users/two-step/confirm/`, {
      method: 'POST',
      headers: ticket ? {} : authHeader(),
      body: JSON.stringify(ticket ? { code, ticket } : { code }),
    });
  },

  /** Needs a current code from the app, or a recovery code. */
  turnOffTwoStep: async (code: string): Promise<TwoStepStatus> => {
    return fetchWithAuth(`${config.API_URL}/users/two-step/disable/`, {
      method: 'POST',
      headers: authHeader(),
      body: JSON.stringify({ code }),
    });
  },

  getProfile: async () => {
    return fetchWithAuth(`${config.API_URL}/users/profile/`, {
      headers: authHeader(),
    });
  },

  logout: async (accessToken: string, refreshToken: string) => {
    return fetchWithAuth(`${config.API_URL}/users/logout/`, {
      method: 'POST',
      headers: { Authorization: `Bearer ${accessToken}` },
      body: JSON.stringify({ refresh: refreshToken }),
    });
  },

  // ─────────────────────────────────────────────
  // Prayers
  // ─────────────────────────────────────────────

  /**
   * Fetch all prayer requests - paginated with filtering.
   */
  getPrayers: async (
    page = 1,
    search = '',
    status: PrayerStatus | 'ALL' = 'ALL',
    startDate?: string,
    endDate?: string
  ): Promise<PaginatedResponse<Prayer>> => {
    // Urgent requests (suicide or self-harm) first, then the newest.
    let url = `${config.API_URL}/prayers/requests/?page=${page}&ordering=-is_urgent,-created_at`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    if (status !== 'ALL') url += `&status=${status}`;
    if (startDate) url += `&created_at__date__gte=${startDate}`;
    if (endDate) url += `&created_at__date__lte=${endDate}`;

    return fetchWithAuth(url, {
      headers: authHeader(),
    });
  },

  /**
   * Fetch a single prayer by its UUID.
   */
  getPrayer: async (id: string): Promise<Prayer> => {
    return fetchWithAuth(`${config.API_URL}/prayers/requests/${id}/`, {
      headers: authHeader(),
    });
  },

  /**
   * Update a prayer's status (e.g. mark as PRAYED or COMPLETED).
   */
  updatePrayerStatus: async (
    id: string,
    status: PrayerStatus
  ): Promise<Prayer> => {
    return fetchWithAuth(`${config.API_URL}/prayers/requests/${id}/`, {
      method: 'PATCH',
      headers: authHeader(),
      body: JSON.stringify({ status }),
    });
  },

  /**
   * Assign a prayer to a carrier by carrier UUID.
   */
  assignPrayer: async (
    id: string,
    payload: AssignPrayerPayload
  ): Promise<Prayer> => {
    return fetchWithAuth(`${config.API_URL}/prayers/requests/${id}/assign/`, {
      method: 'POST',
      headers: authHeader(),
      body: JSON.stringify(payload),
    });
  },

  /**
   * Permanently delete a prayer request.
   * The backend returns 204 No Content on success (fetchWithAuth returns null).
   */
  deletePrayer: async (id: string): Promise<null> => {
    return fetchWithAuth(`${config.API_URL}/prayers/requests/${id}/`, {
      method: 'DELETE',
      headers: authHeader(),
    });
  },

  // ─────────────────────────────────────────────
  // Hopecasts
  // ─────────────────────────────────────────────

  /**
   * Fetch all hopecasts - paginated with filtering.
   */
  getHopecasts: async (
    page = 1,
    search = ''
  ): Promise<PaginatedResponse<Hopecast>> => {
    let url = `${config.API_URL}/hopecasts/?page=${page}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;

    return fetchWithAuth(url, {
      headers: authHeader(),
    });
  },

  /**
   * Fetch a single hopecast by UUID.
   */
  getHopecast: async (id: string): Promise<Hopecast> => {
    return fetchWithAuth(`${config.API_URL}/hopecasts/${id}/`, {
      headers: authHeader(),
    });
  },

  /**
   * Create a new hopecast. Admin only.
   * `categories` is an array of HopecastCategory UUIDs.
   */
  createHopecast: async (payload: HopecastPayload): Promise<Hopecast> => {
    return fetchWithAuth(`${config.API_URL}/hopecasts/`, {
      method: 'POST',
      headers: authHeader(),
      body: JSON.stringify(payload),
    });
  },

  /**
   * Update an existing hopecast. Admin only.
   * Uses PATCH so we only send what changed.
   */
  updateHopecast: async (
    id: string,
    payload: Partial<HopecastPayload>
  ): Promise<Hopecast> => {
    return fetchWithAuth(`${config.API_URL}/hopecasts/${id}/`, {
      method: 'PATCH',
      headers: authHeader(),
      body: JSON.stringify(payload),
    });
  },

  /**
   * Permanently delete a hopecast. Admin only.
   */
  deleteHopecast: async (id: string): Promise<null> => {
    return fetchWithAuth(`${config.API_URL}/hopecasts/${id}/`, {
      method: 'DELETE',
      headers: authHeader(),
    });
  },

  // ─────────────────────────────────────────────
  // Hopecast Categories
  // ─────────────────────────────────────────────

  /**
   * Fetch all hopecast categories (used to populate the category dropdown).
   */
  getHopecastCategories: async (): Promise<HopecastCategory[]> => {
    return fetchWithAuth(`${config.API_URL}/hopecasts/categories/`, {
      headers: authHeader(),
    });
  },

  // ─────────────────────────────────────────────
  // Hope Carriers
  // ─────────────────────────────────────────────

  /**
   * Fetch all Hope Carriers - paginated with filtering.
   */
  getCarriers: async (
    page = 1,
    search = '',
    status: 'ALL' | 'PENDING' | 'ACTIVE' = 'ALL',
    ordering = '-date_joined'
  ): Promise<PaginatedResponse<HopeCarrier>> => {
    let url = `${config.API_URL}/users/?role=carrier&page=${page}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    if (ordering) url += `&ordering=${ordering}`;

    if (status === 'PENDING') url += '&is_approved=0';
    if (status === 'ACTIVE') url += '&is_approved=1';

    return fetchWithAuth(url, {
      headers: authHeader(),
    });
  },

  /**
   * Approve a pending Hope Carrier.
   */
  approveCarrier: async (id: string): Promise<HopeCarrier> => {
    return fetchWithAuth(`${config.API_URL}/users/${id}/approve/`, {
      method: 'POST',
      headers: authHeader(),
    });
  },

  /**
   * Delete a Hope Carrier.
   */
  deleteCarrier: async (id: string): Promise<null> => {
    return fetchWithAuth(`${config.API_URL}/users/${id}/`, {
      method: 'DELETE',
      headers: authHeader(),
    });
  },

  // ─────────────────────────────────────────────
  // Donations
  // ─────────────────────────────────────────────

  /**
   * Fetch all donations - paginated.
   */
  getDonations: async (
    page = 1,
    search = '',
    type: 'ALL' | 'ONE_TIME' | 'MONTHLY' = 'ALL',
    status?: DonationStatus
  ): Promise<PaginatedResponse<Donation>> => {
    let url = `${config.API_URL}/donations/?page=${page}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    if (type !== 'ALL') url += `&donation_type=${type}`;
    if (status) url += `&status=${status}`;

    return fetchWithAuth(url, {
      headers: authHeader(),
    });
  },

  /**
   * Get overall donation stats (total raised, donor count, etc.).
   */
  getDonationOverview: async (): Promise<DonationStats> => {
    return fetchWithAuth(`${config.API_URL}/donations/overview/`, {
      headers: authHeader(),
    });
  },

  /**
   * The receipt a giver uploaded, its picture as a data URL. Super admins only.
   */
  getDonationProof: async (id: string): Promise<DonationProof> => {
    return fetchWithAuth(`${config.API_URL}/donations/${id}/proof/`, {
      headers: authHeader(),
    });
  },

  /**
   * Manually record a new donation.
   */
  createDonation: async (payload: Omit<Donation, 'id'>): Promise<Donation> => {
    return fetchWithAuth(`${config.API_URL}/donations/`, {
      method: 'POST',
      headers: authHeader(),
      body: JSON.stringify(payload),
    });
  },

  /**
   * Update an existing donation record.
   */
  updateDonation: async (
    id: string,
    payload: Partial<Donation>
  ): Promise<Donation> => {
    return fetchWithAuth(`${config.API_URL}/donations/${id}/`, {
      method: 'PATCH',
      headers: authHeader(),
      body: JSON.stringify(payload),
    });
  },

  /**
   * Delete a donation record.
   */
  deleteDonation: async (id: string): Promise<null> => {
    return fetchWithAuth(`${config.API_URL}/donations/${id}/`, {
      method: 'DELETE',
      headers: authHeader(),
    });
  },

  // ─────────────────────────────────────────────
  // Daily Hope Journeys
  // ─────────────────────────────────────────────

  /**
   * Fetch all Daily Hope journeys (subscribers) - paginated.
   */
  getJourneys: async (
    page = 1,
    search = '',
    startDate?: string,
    endDate?: string
  ): Promise<PaginatedResponse<HopeJourney>> => {
    let url = `${config.API_URL}/daily-hope/journeys/?page=${page}`;
    if (search) url += `&search=${encodeURIComponent(search)}`;
    if (startDate) url += `&created_at__date__gte=${startDate}`;
    if (endDate) url += `&created_at__date__lte=${endDate}`;
    return fetchWithAuth(url, {
      headers: authHeader(),
    });
  },

  /**
   * Permanently delete a Daily Hope journey.
   */
  deleteJourney: async (id: string): Promise<null> => {
    return fetchWithAuth(`${config.API_URL}/daily-hope/journeys/${id}/`, {
      method: 'DELETE',
      headers: authHeader(),
    });
  },

  // ─────────────────────────────────────────────
  // Dashboard / Overview
  // ─────────────────────────────────────────────

  /**
   * Fetch high-level admin dashboard stats.
   */
  getStats: async (): Promise<AdminStats> => {
    return fetchWithAuth(`${config.API_URL}/users/overview/`, {
      headers: authHeader(),
    });
  },

  /**
   * Fetch granular analytics with date filtering, for one language
   * ('en', 'ko'...) or every language when lang is left out.
   */
  getAnalytics: async (
    startDate?: string,
    endDate?: string,
    lang?: string
  ): Promise<AnalyticsData> => {
    let url = `${config.API_URL}/analytics/`;
    const params = new URLSearchParams();
    if (startDate) params.append('start_date', startDate);
    if (endDate) params.append('end_date', endDate);
    if (lang) params.append('lang', lang);
    if (params.toString()) url += `?${params.toString()}`;

    return fetchWithAuth(url, {
      headers: authHeader(),
    });
  },

  /**
   * Visits and tool use (anonymous counts) for a date range.
   */
  getClickAnalytics: async (
    startDate: string,
    endDate: string
  ): Promise<ClickAnalytics> => {
    const params = new URLSearchParams({
      start_date: startDate,
      end_date: endDate,
    });
    return fetchWithAuth(`${config.API_URL}/analytics/clicks/?${params}`, {
      headers: authHeader(),
    });
  },

  // ─────────────────────────────────────────────
  // Admin team (super admin only)
  // ─────────────────────────────────────────────

  getAdminTeam: async (): Promise<AdminTeamMember[]> => {
    return fetchWithAuth(`${config.API_URL}/users/admins/`, {
      headers: authHeader(),
    });
  },

  /** Adds an admin without the financials and emails them an invite. */
  addAdmin: async (payload: AddAdminPayload): Promise<AdminTeamMember> => {
    return fetchWithAuth(`${config.API_URL}/users/admins/`, {
      method: 'POST',
      headers: authHeader(),
      body: JSON.stringify(payload),
    });
  },

  resendAdminInvite: async (id: string): Promise<AdminTeamMember> => {
    return fetchWithAuth(`${config.API_URL}/users/admins/${id}/resend/`, {
      method: 'POST',
      headers: authHeader(),
    });
  },

  /** Signs them out and stops them signing in again. */
  removeAdmin: async (id: string): Promise<AdminTeamMember> => {
    return fetchWithAuth(`${config.API_URL}/users/admins/${id}/remove/`, {
      method: 'POST',
      headers: authHeader(),
    });
  },
};

export default adminService;
