export const scopes = [
  "kitchen_remodel",
  "bath_remodel",
  "addition",
  "service_upgrade",
  "hvac_changeout",
  "windows_doors",
  "deck_patio",
  "water_heater"
] as const;

export type ProjectScope = (typeof scopes)[number];

export type RequirementStatus = "missing" | "needs_fix" | "ok";
export type CheckResult = "pass" | "fail" | "warn";

export type Requirement = {
  id: string;
  key: string;
  title: string;
  description: string;
  required: boolean;
  validation: Record<string, unknown> | null;
  department: string | null;
  sort_order: number;
  version: number;
};

export type RequirementWithStatus = Requirement & {
  artifactStatus: RequirementStatus;
  lastCheck: CheckResult | null;
  fixHint?: string | null;
};

export type ArtifactSummary = {
  id: string;
  requirementId: string;
  type: string;
  status: RequirementStatus;
  storagePath?: string;
  aiParse?: Record<string, unknown> | null;
};

export type SubmissionStatus = "sent" | "delivered" | "opened" | "accepted" | "corrections" | "ready" | "rejected" | "closed";

export type SubmissionTrackerEntry = {
  status: SubmissionStatus;
  occurredAt?: string;
};

export type CommentMapping = {
  mappedRequirementKey: string | null;
  fixHint: string;
};
