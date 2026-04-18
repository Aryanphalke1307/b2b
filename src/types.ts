export type OpportunityType = 'Job' | 'Service' | 'Funding' | 'Collaboration';

export interface Opportunity {
  _id: string;
  title: string;
  type: OpportunityType;
  description: string;
  budget?: string;
  requirements?: string[];
  createdBy: string;
  companyName: string;
  createdAt: string | Date;
}

export interface Application {
  _id: string;
  opportunityId: string;
  userId: string;
  userName: string;
  appliedAt: string | Date;
}

export interface UserContextType {
  user: {
    id: string;
    name: string;
    role: string;
  } | null;
  login: () => void;
  logout: () => void;
}
