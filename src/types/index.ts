// ==============================================================================
// LOHWS Core TypeScript Types
// ==============================================================================

export type Role = 'SUPER_ADMIN' | 'FIELD_OFFICER' | 'PARTNER_NGO' | 'DONOR' | 'BENEFICIARY';

export type CampaignCategory = 'MEDICAL' | 'EDUCATION' | 'EMERGENCY_RELIEF' | 'WINTER_AID' | 'OTHER';

export type CampaignStatus = 'PENDING' | 'APPROVED' | 'REJECTED' | 'FROZEN' | 'COMPLETED';

export type PaymentMethod = 'UPI_DIRECT' | 'RAZORPAY';

export type PaymentStatus = 'PENDING' | 'COMPLETED' | 'FAILED' | 'REFUNDED';

export type AssistanceType = 'PHYSICAL_GOODS' | 'SERVICES_AND_FUNDS';

export type RequestStatus = 'SUBMITTED' | 'UNDER_VERIFICATION' | 'APPROVED' | 'AID_DELIVERED' | 'REJECTED';

export type RoutingChoice = 'DIRECT_SUPER_ADMIN' | 'LOCAL_PARTNER_NGO';

export type VerificationVerdict = 'APPROVE' | 'NEED_MORE_INFO' | 'REJECT';

export interface UserSession {
  id: string;
  name: string;
  phone: string;
  email?: string | null;
  role: Role;
  assignedWard?: string | null;
}

export interface FundraiseRequestInput {
  fullName: string;
  mobileNumber: string;
  address: string;
  nearestLandmark: string;
  category: CampaignCategory;
  amountRequired: number;
  story: string;
  proofPhotos: string[];
  verificationVideoUrl?: string;
  proofDocuments: string[];
  targetDate?: string;
}

export interface BeneficiaryIntakeInput {
  fullName: string;
  mobileNumber: string;
  address: string;
  mohalla?: string;
  nearestLandmark: string;
  assistanceType: AssistanceType;
  itemsChecklist: string[];
  hardshipStory: string;
  idDocumentUrl?: string;
  officialBillUrl?: string;
  videoClipUrl?: string;
  routing: RoutingChoice;
}
