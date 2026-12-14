export type WorkCategory =
  | 'employment'
  | 'teaching'
  | 'hospitality'
  | 'driving'
  | 'freelance'
  | 'business'
  | 'other';

export type CompensationModel =
  | 'fixed_monthly'
  | 'hourly'
  | 'per_shift'
  | 'per_session'
  | 'per_trip'
  | 'project'
  | 'mixed'
  | 'unconfigured';

export type WorkspaceStatus = 'active' | 'archived';
export type CurrencyCode = 'IRR';

export interface WorkWorkspace {
  id: string;
  name: string;
  category: WorkCategory;
  description: string;
  compensationModel: CompensationModel;
  currency: CurrencyCode;
  status: WorkspaceStatus;
  createdAt: string;
  updatedAt: string;
}

export interface CompensationRule {
  id: string;
  workspaceId: string;
  kind: Exclude<CompensationModel, 'mixed' | 'unconfigured'>;
  amountRial: number;
  unit: 'month' | 'hour' | 'shift' | 'session' | 'trip' | 'milestone';
  effectiveFrom: string | null;
  effectiveTo: string | null;
  notes: string;
}

export type WorkSessionEntryMethod = 'timer' | 'manual';
export type WorkSessionStatus = 'draft' | 'confirmed';

export interface WorkSession {
  id: string;
  workspaceId: string;
  startedAt: string | null;
  endedAt: string | null;
  durationMinutes: number;
  entryMethod: WorkSessionEntryMethod;
  status: WorkSessionStatus;
  notes: string;
}

export type IncomeStatus = 'expected' | 'earned' | 'received' | 'cancelled';

export interface WorkIncomeRecord {
  id: string;
  workspaceId: string;
  sessionId: string | null;
  amountRial: number;
  status: IncomeStatus;
  occurredOn: string;
  receivedAt: string | null;
  notes: string;
}

export interface WorkExpenseRecord {
  id: string;
  workspaceId: string | null;
  amountRial: number;
  occurredOn: string;
  category: string;
  notes: string;
}

export function isValidWorkSession(session: Pick<WorkSession, 'startedAt' | 'endedAt' | 'durationMinutes'>): boolean {
  if (!Number.isInteger(session.durationMinutes) || session.durationMinutes <= 0) return false;
  if (session.startedAt && session.endedAt) {
    return new Date(session.endedAt).getTime() > new Date(session.startedAt).getTime();
  }
  return true;
}

export function tomanToRial(toman: number): number {
  if (!Number.isSafeInteger(toman)) throw new Error('مبلغ باید عدد صحیح و معتبر باشد.');
  const rial = toman * 10;
  if (!Number.isSafeInteger(rial)) throw new Error('مبلغ واردشده بیش از محدوده مجاز است.');
  return rial;
}

export function formatRial(amountRial: number): string {
  return new Intl.NumberFormat('fa-IR', { maximumFractionDigits: 0 }).format(amountRial) + ' ریال';
}
