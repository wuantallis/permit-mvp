import { randomUUID } from "crypto";
import type {
  ArtifactSummary,
  Requirement,
  RequirementStatus,
  RequirementWithStatus,
  SubmissionTrackerEntry
} from "@/types/domain";
import { scopes } from "@/types/domain";
import { evaluateRule } from "@/lib/rules";

type ProjectRecord = {
  id: string;
  title: string;
  scope: string;
  jurisdictionId: string;
  address: string;
  status: string;
};

type RequirementRecord = Requirement & {
  jurisdiction_id: string;
  scope: string;
};

type ArtifactRecord = ArtifactSummary & {
  projectId: string;
};

type SubmissionRecord = {
  id: string;
  projectId: string;
  jurisdictionId: string;
  method: string;
  status: string;
  packageSha256?: string;
  shareToken?: string;
  createdAt: string;
  messageId?: string;
};

type CommentRecord = {
  id: string;
  projectId: string;
  department: string;
  commentText: string;
  mappedRequirementId?: string | null;
  resolutionStatus: string;
};

const projects = new Map<string, ProjectRecord>();

const jurisdictionRequirements: RequirementRecord[] = [
  {
    id: "req-plan-scale",
    jurisdiction_id: "11111111-1111-1111-1111-111111111111",
    scope: "kitchen_remodel",
    key: "plan_scale",
    title: "Scaled floor plan",
    description: "Upload a floor plan showing existing vs new walls at 1/4” scale.",
    required: true,
    validation: { required: true },
    department: "building",
    sort_order: 1,
    version: 1
  },
  {
    id: "req-plan-site",
    jurisdiction_id: "11111111-1111-1111-1111-111111111111",
    scope: "addition",
    key: "plan_site",
    title: "Stamped site plan",
    description: "Include property lines, setbacks, and north arrow.",
    required: true,
    validation: { required: true },
    department: "zoning",
    sort_order: 0,
    version: 1
  },
  {
    id: "req-elec-single",
    jurisdiction_id: "22222222-2222-2222-2222-222222222222",
    scope: "service_upgrade",
    key: "electrical_single_line",
    title: "Single-line diagram",
    description: "Provide service upgrade single-line with load calc.",
    required: true,
    validation: { required: true },
    department: "building",
    sort_order: 0,
    version: 1
  },
  {
    id: "req-mech-manual",
    jurisdiction_id: "22222222-2222-2222-2222-222222222222",
    scope: "hvac_changeout",
    key: "mechanical_manual_jsm",
    title: "Manual J/S/M",
    description: "Upload Manual J/S/M per mechanical code.",
    required: true,
    validation: { required: true },
    department: "mechanical",
    sort_order: 1,
    version: 1
  },
  {
    id: "req-plan-scale-sedona",
    jurisdiction_id: "33333333-3333-3333-3333-333333333333",
    scope: "kitchen_remodel",
    key: "plan_scale",
    title: "Scaled floor plan",
    description: "Sedona requires scale verification.",
    required: true,
    validation: { required: true },
    department: "building",
    sort_order: 1,
    version: 1
  }
];

const artifacts = new Map<string, ArtifactRecord>();
const submissions = new Map<string, SubmissionRecord>();
const tracker = new Map<string, SubmissionTrackerEntry[]>();
const comments = new Map<string, CommentRecord[]>();

const ensureRequirement = (jurisdictionId: string, scope: string): RequirementRecord[] => {
  return jurisdictionRequirements.filter((requirement) => {
    return (
      requirement.jurisdiction_id === jurisdictionId &&
      (requirement.scope === scope || requirement.scope === "all")
    );
  });
};

export const mockDb = {
  getRequirement(requirementId: string): RequirementRecord | undefined {
    return jurisdictionRequirements.find((requirement) => requirement.id === requirementId);
  },
  createProject(input: { title: string; scope: string; jurisdictionId: string; address: string }): ProjectRecord {
    if (!scopes.includes(input.scope as (typeof scopes)[number])) {
      throw new Error("Invalid scope");
    }
    const project: ProjectRecord = {
      id: randomUUID(),
      title: input.title,
      scope: input.scope,
      jurisdictionId: input.jurisdictionId,
      address: input.address,
      status: "intake"
    };
    projects.set(project.id, project);
    return project;
  },
  getProject(id: string): ProjectRecord | undefined {
    return projects.get(id);
  },
  listRequirements(projectId: string): RequirementWithStatus[] {
    const project = projects.get(projectId);
    if (!project) return [];
    const relevant = ensureRequirement(project.jurisdictionId, project.scope).sort(
      (a, b) => a.sort_order - b.sort_order
    );
    return relevant.map((requirement) => {
      const artifact = Array.from(artifacts.values()).find(
        (item) => item.projectId === projectId && item.requirementId === requirement.id
      );
      const evaluation = evaluateRule({
        requirementKey: requirement.key,
        scope: project.scope,
        aiParse: artifact?.aiParse ?? undefined,
        validation: requirement.validation as Record<string, unknown> | null
      });
      return {
        ...requirement,
        artifactStatus: (artifact?.status as RequirementStatus) ?? "missing",
        lastCheck: evaluation.result,
        fixHint: evaluation.fixHint
      };
    });
  },
  upsertArtifact(input: {
    projectId: string;
    requirementId: string;
    type: string;
    status: RequirementStatus;
    aiParse?: Record<string, unknown> | null;
  }): ArtifactRecord {
    const existing = Array.from(artifacts.values()).find(
      (artifact) => artifact.projectId === input.projectId && artifact.requirementId === input.requirementId
    );
    const record: ArtifactRecord = existing ?? {
      id: randomUUID(),
      projectId: input.projectId,
      requirementId: input.requirementId,
      type: input.type,
      status: input.status
    };
    record.status = input.status;
    record.aiParse = input.aiParse ?? record.aiParse;
    artifacts.set(record.id, record);
    return record;
  },
  createSubmission(input: {
    projectId: string;
    jurisdictionId: string;
    method: string;
    packageSha256: string;
    shareToken?: string;
    messageId?: string;
  }): SubmissionRecord {
    const record: SubmissionRecord = {
      id: randomUUID(),
      projectId: input.projectId,
      jurisdictionId: input.jurisdictionId,
      method: input.method,
      status: "sent",
      packageSha256: input.packageSha256,
      shareToken: input.shareToken,
      createdAt: new Date().toISOString(),
      messageId: input.messageId
    };
    submissions.set(record.id, record);
    tracker.set(record.id, [
      { status: "sent", occurredAt: record.createdAt },
      { status: "delivered", occurredAt: new Date(Date.now() + 5 * 60 * 1000).toISOString() }
    ]);
    return record;
  },
  listSubmissions(projectId: string): SubmissionRecord[] {
    return Array.from(submissions.values()).filter((submission) => submission.projectId === projectId);
  },
  getSubmissionByShareToken(shareToken: string): SubmissionRecord | undefined {
    return Array.from(submissions.values()).find((submission) => submission.shareToken === shareToken);
  },
  listTracker(submissionId: string): SubmissionTrackerEntry[] {
    return tracker.get(submissionId) ?? [];
  },
  appendTracker(submissionId: string, entry: SubmissionTrackerEntry) {
    const existing = tracker.get(submissionId) ?? [];
    tracker.set(submissionId, [...existing, entry]);
  },
  addComment(input: { projectId: string; department: string; commentText: string; mappedRequirementId?: string | null }): CommentRecord {
    const record: CommentRecord = {
      id: randomUUID(),
      projectId: input.projectId,
      department: input.department,
      commentText: input.commentText,
      mappedRequirementId: input.mappedRequirementId ?? null,
      resolutionStatus: "open"
    };
    if (input.mappedRequirementId) {
      const artifact = Array.from(artifacts.values()).find(
        (item) => item.projectId === input.projectId && item.requirementId === input.mappedRequirementId
      );
      if (artifact) {
        artifact.status = "needs_fix";
        artifacts.set(artifact.id, artifact);
      }
    }
    comments.set(input.projectId, [...(comments.get(input.projectId) ?? []), record]);
    return record;
  },
  listComments(projectId: string): CommentRecord[] {
    return comments.get(projectId) ?? [];
  }
};
