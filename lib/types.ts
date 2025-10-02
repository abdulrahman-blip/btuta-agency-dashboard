export type MatchRequest = { destinationCity: string; nights: number; groupSize: number; budgetPerPerson?: number; interests?: string[]; paymentPreference?: 'USDC'|'BTUTA' };
export type Package = { company_id: string; company_name: string; score: number; currency: 'USD'; total_price: number; breakdown: any; };
