export type CommentInsight = {
  mappedRequirementKey: string | null;
  fixHint: string;
};

export interface CommentMapperAdapter {
  mapComment(comment: string): Promise<CommentInsight>;
}

class MockCommentMapper implements CommentMapperAdapter {
  async mapComment(comment: string): Promise<CommentInsight> {
    const lower = comment.toLowerCase();
    if (lower.includes("stamped site plan")) {
      return {
        mappedRequirementKey: "plan_site",
        fixHint: "Need a site plan stamped by a licensed professional."
      };
    }
    if (lower.includes("single-line")) {
      return {
        mappedRequirementKey: "electrical_single_line",
        fixHint: "Provide the single-line diagram showing service equipment."
      };
    }
    if (lower.includes("manual j")) {
      return {
        mappedRequirementKey: "mechanical_manual_jsm",
        fixHint: "Upload Manual J/S/M documentation from your HVAC designer."
      };
    }
    return {
      mappedRequirementKey: null,
      fixHint: "Add supporting documentation and notes to resolve this comment."
    };
  }
}

export const commentMapperAdapter: CommentMapperAdapter = new MockCommentMapper();
