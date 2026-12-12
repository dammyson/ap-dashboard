export interface TeamMembers {
  image_url: string | null;
  first_name: string;
  last_name: string;
  role: string;
  email: string;
  id: string;
}

export interface SurveyType {
  id: string;
  title: string;
  created_at: string;
  is_published: boolean;
  is_active: boolean;
  is_completed: boolean;
}

export interface ViewParticipants {
  title: string;
  first_name: string;
  last_name: string;
  email: string;
  peace_id: number;
  gender: string;
  nationality: string;
}

export interface TotalUsersRegistered {
  id: string;
  user_first_name: string;
  user_last_name: string;
  email: string;
  date_registered: string;
  tier: string;
  status: string;
  last_login: string;
  total_booked_flight: number;
  miles_accumulated: string;
}

export interface TicketsPurchasedViaApp {
  id: string;
  user_id: number;
  created_at: string;
  ticket_type: string;
  amount: number;
  payment_method: string;
  status: string;
  user: {
    email: string;
    first_name: string;
    last_name: string;
  };
}

export interface TotalRevenueType {
  id: string;
  created_at: string;
  transaction_type: string;
  amount: number;
  payment_method: string;
  payment_channel: string;
  country: string;
  currency: string;
  // transactionCount: number;
}

interface CountryPopulation {
  country: string;
  population: number;
}
interface DeviceType {
  deviceType: string;
  count: number;
}
export interface ActiveUsers {
  monthYear: string;
  totalActiveUsers: number;
  newRegistration: number;
  returningUsers: number;
  churnRate: number;
  totalSessions: number;
  averageSessionDuration: string;
  geographicalDistribution: CountryPopulation[];
  deviceDistribution: DeviceType[];
}
export interface Args<T> {
  data?: T[];
  sortBy?: keyof T;
  direction?: 'asc' | 'desc';
  disabled?: boolean;
}

export interface GraphValues {
  name?: string;
  day?: string;
  total_amount: number;
}

export interface CustomerInfomation {
  id: string;
  title: string;
  image_url: string | null;
  first_name: string;
  last_name: string;
  email: string;
  nationality: string;
  peace_id: number;
}

interface CustomerChartCurrencies {
  GBP: number;
  NGN: number;
  USD: number;
}
interface CustomerChartDataItem {
  name: string;
  currencies: CustomerChartCurrencies;
}
export interface CustomerChart {
  flight_bookings: {
    flight_data: CustomerChartDataItem[];
    flight_amount: CustomerChartCurrencies;
  };
  in_app_purchases: {
    purchase_data: CustomerChartDataItem[];
    purchase_amount: CustomerChartCurrencies;
  };
  gamification: {
    gamification_data: CustomerChartDataItem[];
    gamification_amount: CustomerChartCurrencies;
  };
  revenue: {
    revenue_data: CustomerChartDataItem[];
    revenue_amount: CustomerChartCurrencies;
  };
}

export interface ICustomer {
  customer: {
    first_name: string;
    last_name: string;
    phone_number: string;
    loyalty_tier: string;
  };
  loyalty_analytics: {
    active_points: number;
    total_points: number;
    total_flights: number;
    total_referrals: number;
    frequent_flyer_miles: number;
  };
  flight_analytics: {
    registration_date: string;
    last_flight_date: string | null;
    next_flight_date: string | null;
  };
  activit_log_table: CustomerActivityLog[] | null;
}

export interface CustomerActivityLog {
  activity_type: string;
  description: string;
  created_at: string;
}

export interface typeActivityLog {
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  activity_type: string;
  description: string;
  ip_address: string;
  created_at: string;
}

export interface MutationErrorPayload {
  data: {
    message: string;
    data?: string;
  };
}

export interface Login {
  email: string;
  password: string;
}

export interface User {
  id: string;
  first_name: string;
  last_name: string;
  email: string;
  role: string;
  image_url: string | null;
  phone_number: string | null;
  email_verified_at: string | null;
  created_at?: string;
  updated_at?: string;
}

export interface ChangePassword {
  currentPassword: string;
  newPassword: string;
  confirmPassword: string;
}
export interface AddAdmins {
  first_name: string;
  last_name: string;
  email: string;
  selectedRole: string;
}
export interface changeAdminRole {
  email: string;
  new_role: string;
}

export interface ViewResult {
  question_text: string;
  question_id: number;
  options: [
    {
      option_id: number;
      option_text: string;
      votes: number;
      percentage: number;
    },
  ];
}
export interface EditProfile {
  image_url: string | null;
  phone_number: string | null;
}

export interface SurveyOption {
  id: string;
  option_text: string;
  value: string;
}

export interface SurveyQuestion {
  id: string;
  question_text: string;
  is_multiple_choice: number;
  options: SurveyOption[];
}
export interface CreateSurvey {
  title: string;
  image_url: string;
  duration_of_survey: number;
  points_awarded: number;
  is_active: boolean;
  is_published: boolean;
  questions: SurveyQuestion[];
}

export interface FilterSurveyTable {
  title?: string;
  startDate?: string;
  endDate?: string;
}

export interface FilterActivityLog {
  startDate?: string;
  endDate?: string;
}

export interface ResetPassword {
  email: string;
  newPassword: string;
  confirmNewPassword: string;
  otp: string;
}

export interface OverViewCardsType {
  title: string;
  value: number;
  variance: number;
  state: string;
}

export interface OverViewType {
  total_registered_users: {
    total_registered_users_last_seven_days: number;
    percentage: number;
  };
  total_purchased_ticket: {
    ticket7DaysAgo: number;
    percentageChange: number;
  };
  total_revenue: {
    total7daysRevenue: number;
    percentageChange: number;
  };
}

export interface RevenueGraph {
  ticket: {
    ticket_amount: number;
    ticket_data: GraphValues[];
  };
  ancillary: {
    ancillary_amount: number;
    ancillary_data: GraphValues[];
  };
  revenue: {
    revenue_amount: number;
    revenue_data: GraphValues[];
  };
}

export interface CustomerGraphValues {
  total_flight_amount: number;
  flight_booking: GraphValues[];
  app_purchase_amount: number;
  app_purchase: GraphValues[];
  total_revenue_amount: number;
  total_revenue: GraphValues[];
}

export interface AllocatePonit {
  points: number;
  reason: string;
}

export interface UsersByDevice {
  android_percent: number;
  ios_percent: number;
  android_revenue: number;
  ios_revenue: number;
}

export interface ByScreenResolution {
  screen_resolution: string;
  count: number;
  percentage: number;
}

export interface NotificationsType {
  id: number;
  key: string;
  value: string;
  time: string;
  isRead: boolean;
}

export interface RecentActivity {
  title: string;
  details?: string;
  description?: string;
  created_at: string;
}
