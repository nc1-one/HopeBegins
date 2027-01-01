// ─────────────────────────────────────────────
// Shared / Utility Types
// ─────────────────────────────────────────────

/**
 * Standard paginated list response from the DRF backend.
 * Most list endpoints return { count, next, previous, results }.
 */
export interface PaginatedResponse<T> {
  count: number;
  next: string | null;
  previous: string | null;
  results: T[];
}

// ─────────────────────────────────────────────
// Prayer Types
// ─────────────────────────────────────────────

export type PrayerCategory =
  | 'GENERAL'
  | 'ANXIETY_FEAR'
  | 'HEALTH'
  | 'FINANCE'
  | 'RELATIONSHIP'
  | 'OTHER';

export type PrayerStatus = 'NEW' | 'ASSIGNED' | 'ON_PROGRESS' | 'COMPLETED';

export interface PrayerResponse {
  id: string;
  prayer: string; // UUID of the parent Prayer
  content: string;
  user: string; // UUID of the responding user
  user_email: string;
  created_at: string;
}

/**
 * Full Prayer object as returned by AdminPrayerSerializer.
 * The admin gets all fields, including email, status, and assignment info.
 */
export interface Prayer {
  id: string;
  title: string;
  email: string;
  content: string;
  category: PrayerCategory;
  isAnonymous: boolean;
  shareFirstName: boolean;
  wantsFollowUp: boolean;
  status: PrayerStatus;
  assigned_to: string | null; // UUID of the assigned carrier user
  assigned_to_email: string | null;
  user: string | null; // UUID of the submitting user (if logged in)
  created_at: string;
  updated_at: string;
  responses: PrayerResponse[];
  organization_id: string | null;
  organization_name: string | null;
  /**
   * Mentions suicide or self-harm, flagged by the backend when it arrived,
   * or its Hope Carrier tapped Tell a leader. Missing from older API
   * versions.
   */
  is_urgent?: boolean;
  /** When its Hope Carrier tapped Tell a leader; null if nobody has. */
  flagged_at?: string | null;
  /** Who tapped Tell a leader (the admin team only). */
  flagged_by_email?: string;
  /** When it was given to its carrier, started and prayed for (admin team only). */
  assigned_at?: string | null;
  started_at?: string | null;
  completed_at?: string | null;
}

/** Payload for assigning a prayer to a carrier */
export interface AssignPrayerPayload {
  carrier_id: string;
}

// ─────────────────────────────────────────────
// Hopecast Types
// ─────────────────────────────────────────────

export interface HopecastCategory {
  id: string;
  name: string;
  slug: string;
}

/**
 * Full Hopecast object as returned by HopecastSerializer.
 * Note: `categories` is write-only (array of UUIDs for creating/updating).
 * `category_details` is the read-only expanded version.
 * `play_times` is the read-only alias for play_count.
 */
export interface Hopecast {
  id: string;
  title: string;
  name: string;
  verse: string;
  mp4_link: string;
  category_details: HopecastCategory[];
  play_times: number;
  created_at: string;
  updated_at: string;
}

/** Payload for creating or editing a Hopecast */
export interface HopecastPayload {
  title: string;
  name: string;
  verse: string;
  mp4_link: string;
  categories: string[]; // Array of HopecastCategory UUIDs
}

// ─────────────────────────────────────────────
// Hope Carrier Types
// ─────────────────────────────────────────────

export interface HopeCarrier {
  id: string;
  username: string;
  email: string;
  role: 'admin' | 'staff' | 'carrier' | 'user';
  is_approved: boolean;
  first_name: string;
  last_name: string;
  phone: string | null;
  church_community: string | null;
  carrier_reason: string | null;
  agreed_to_guidelines: boolean;
  date_joined: string;
  prayer_count: number;
}

// ─────────────────────────────────────────────
// Admin Dashboard Stats Types
// ─────────────────────────────────────────────

/**
 * High-level stats shown on the admin overview dashboard.
 */
export interface TrendData {
  day: string;
  count: number;
}

export interface AdminStats {
  total_prayers: number;
  pending_prayers: number;
  total_carriers: number;
  hopecast_plays: number;
  total_users: number;
  journey_completions: number;
  recent_prayers: Prayer[];
  prayer_trend?: TrendData[];
  hopecast_trend?: TrendData[];
}

// ─────────────────────────────────────────────
// Donation Types
// ─────────────────────────────────────────────

export type DonationType = 'ONE_TIME' | 'MONTHLY';

/** TO_CHECK: a giver uploaded a receipt; it counts once it is COMPLETED. */
export type DonationStatus =
  | 'PENDING'
  | 'TO_CHECK'
  | 'COMPLETED'
  | 'FAILED'
  | 'CANCELLED'
  | 'MANUAL_BANK';

export interface Donation {
  id: string;
  name: string;
  email?: string | null;
  amount: number;
  donation_type: DonationType;
  date: string;
  status?: DonationStatus;
  /** A receipt picture came with it. */
  has_proof?: boolean;
}

/** An uploaded receipt, and gifts of that amount already counted that week. */
export interface DonationProof {
  picture: string;
  counted: Pick<Donation, 'id' | 'name' | 'date'>[];
}

export interface DonationStats {
  totalRaised: number;
  totalDonors: number;
  monthlyTotal: number;
  avgDonation: number;
  toCheckCount?: number;
}
// ─────────────────────────────────────────────
// Daily Hope / Journey Types
// ─────────────────────────────────────────────

export interface HopeJourney {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  current_day: number;
  is_active: boolean;
  finished_at: string | null;
  created_at: string;
  updated_at: string;
}

// ─────────────────────────────────────────────
// Organization Management Types
// ─────────────────────────────────────────────

export interface Organization {
  id: string;
  name: string;
  description: string;
  is_active: boolean;
  created_at: string;
  updated_at: string;
}

export interface OrganizationPayload {
  name: string;
  description?: string;
  is_active?: boolean;
}

// ─────────────────────────────────────────────
// Analytics Types
// ─────────────────────────────────────────────

export interface CategoryCount {
  category?: string;
  name?: string;
  count: number;
}

export interface DateCount {
  date: string;
  count: number;
}

/** Each language, plus "before" for rows from before languages were saved. */
export type CountsByLanguage = Record<
  'en' | 'tl' | 'fr' | 'de' | 'es' | 'ko' | 'before',
  number
>;

/**
 * Prayer requests, HopeCast plays and Daily Hope for a date range. With a
 * language, prayer requests and Daily Hope are that language's only.
 */
/** How soon prayer requests are prayed for, against the promise in the email. */
export interface PrayerFollowThrough {
  /** The hours the email promises, PRAYER_PROMISE_HOURS on the server. */
  promise_hours: number;
  /** Request to marked prayed, for those prayed for in the last 30 days; null if none. */
  median_hours_to_prayed: number | null;
  /** How many the median is over. */
  prayed_last_30_days: number;
  /** Not prayed for yet and older than the promise, right now. */
  waiting_past_promise: number;
  /** Crisis words or Tell a leader, asked in the last 30 days. */
  urgent_last_30_days: number;
}

export interface AnalyticsData {
  summary: {
    total_prayers: number;
    total_plays: number;
    total_new_subscribers: number;
    /** The two below added together; older servers send only this. */
    total_completions: number;
    /** Finished the five steps on /get-started (every language). */
    hopeful_beginning_completions?: number;
    /** Got every Daily Hope email. */
    daily_hope_finished?: number;
  };
  prayers_by_category: CategoryCount[];
  plays_by_category: CategoryCount[];
  subscribers_trend: DateCount[];
  /** Every language side by side for the dates, whatever language is picked. */
  by_language?: {
    prayers: CountsByLanguage;
    daily_hope_signups: CountsByLanguage;
    daily_hope_finished: CountsByLanguage;
  };
  /** Who gets Daily Hope today, not tied to the dates. */
  daily_hope_receiving?: CountsByLanguage;
  /** When prayer requests and Daily Hope started saving their language. */
  languages_recorded_from?: string;
  /**
   * How soon requests are prayed for, for the language picked but not tied
   * to the dates. Missing from older API versions.
   */
  prayer_follow_through?: PrayerFollowThrough;
  date_range: {
    start_date: string;
    end_date: string;
  };
}

/** Anonymous visit and tool counts from /analytics/clicks/. */
export interface ClickAnalytics {
  date_range: { start_date: string; end_date: string };
  /** First day with daily counts; earlier events only appear in all_time. */
  tracked_since: string | null;
  totals: Record<string, number>;
  daily: { date: string; link_name: string; count: number }[];
  all_time: Record<string, number>;
}

// ─────────────────────────────────────────────
// Admin team (super admin only)
// ─────────────────────────────────────────────

export interface AdminTeamMember {
  id: string;
  email: string;
  first_name: string;
  last_name: string;
  role: 'admin' | 'staff';
  is_active: boolean;
  /** False until they open the invite link and set a password. */
  has_password: boolean;
  date_joined: string;
  last_login: string | null;
}

export interface AddAdminPayload {
  first_name: string;
  last_name: string;
  email: string;
}

// ─────────────────────────────────────────────
// Signing in, with two-step
// ─────────────────────────────────────────────

/** Who signed in, as the sign-in answer gives it. */
export interface AdminSessionUser {
  id: string;
  email: string;
  username: string;
  role: string;
  is_approved: boolean;
  first_name: string;
  last_name: string;
}

/** A finished sign-in: the tokens and who it is. */
export interface AdminSignIn {
  access: string;
  refresh: string;
  user: AdminSessionUser;
  /** Only after signing in with a recovery code. */
  recovery_codes_left?: number;
}

/** The password was right; now the code from the authenticator app. */
export interface TwoStepChallenge {
  two_step_required: true;
  ticket: string;
  expires_in: number;
}

/** The password was right, and two-step is required but not set up yet. */
export interface TwoStepSetupChallenge {
  two_step_setup_required: true;
  ticket: string;
  expires_in: number;
}

export type AdminLoginResult =
  | AdminSignIn
  | TwoStepChallenge
  | TwoStepSetupChallenge;

export interface TwoStepStatus {
  enabled: boolean;
  enabled_at: string | null;
  recovery_codes_left: number;
  /** True when the whole admin team must use two-step. */
  required: boolean;
}

/** Shown once, while setting up. The server never sends the key again. */
export interface TwoStepSetupKey {
  secret: string;
  otpauth_url: string;
  issuer: string;
  account: string;
}

export interface TwoStepConfirmResult extends TwoStepStatus {
  /** Shown once. Each works one time, instead of a code. */
  recovery_codes: string[];
  /** Present when setup happened during sign-in. */
  access?: string;
  refresh?: string;
  user?: AdminSessionUser;
}
