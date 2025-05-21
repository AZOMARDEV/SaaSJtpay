export enum BillingInterval {
  TWOMINUTE = 'TWOMINUTE',
  HALFHOUR = 'HALFHOUR',
  DAILY = 'DAILY',
}

export interface UserData {
  externalId: string;
  email: string;
  username: string;
  authProvider: string;
}

export interface SubscriptionPlan {
  externalId: string;
  systemSubscriptionPlan: string;
  endDate: string;
  price: number;
  billingInterval: BillingInterval;
}

export interface SubscriptionRequest {
  user_data: UserData;
  subscription_plan: SubscriptionPlan;
}

export interface SubscriptionResponse {
  statuscode: number;
  amount: string;
  itemd: string;
  merchantid: string;
  idDemande: string;
  url: string;
  status: string | null;
}
