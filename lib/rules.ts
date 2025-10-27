import type { CheckResult } from "@/types/domain";

type RuleContext = {
  requirementKey: string;
  scope: string;
  jurisdictionCode?: string;
  validation?: Record<string, unknown> | null;
  aiParse?: Record<string, unknown> | null;
};

type RuleResponse = {
  result: CheckResult;
  fixHint?: string;
};

const defaultHints: Record<string, string> = {
  plan_scale: "Add a floor plan at ¼” = 1’-0” showing existing vs new walls.",
  plan_site: "Provide a stamped site plan with property lines, setbacks, and north arrow.",
  electrical_single_line: "Electrical service upgrades need a single-line diagram and load calc.",
  mechanical_manual_jsm: "Mechanical change-outs need Manual J/S/M documents.",
  structural_stamp: "We didn’t find a professional stamp. If required, invite your designer/engineer.",
  energy_calc: "Upload the current energy compliance report for this addition."
};

const scopeSpecificRules: Record<string, string[]> = {
  service_upgrade: ["electrical_single_line"],
  hvac_changeout: ["mechanical_manual_jsm"],
  addition: ["plan_site", "energy_calc", "plan_scale", "structural_stamp"],
  kitchen_remodel: ["plan_scale"],
  bath_remodel: ["plan_scale"],
  deck_patio: ["plan_site"],
  windows_doors: ["plan_scale"],
  water_heater: []
};

const verifyScale = (aiParse?: Record<string, unknown> | null): boolean => {
  const scale = aiParse && typeof aiParse === "object" ? (aiParse as Record<string, unknown>).scale : null;
  if (typeof scale !== "string") return false;
  return scale.includes("1/4") || scale.includes("1:48");
};

export const evaluateRule = ({ requirementKey, scope, validation, aiParse }: RuleContext): RuleResponse => {
  const requiredRules = scopeSpecificRules[scope] ?? [];

  if (requirementKey === "plan_scale") {
    if (verifyScale(aiParse)) {
      return { result: "pass" };
    }
    return { result: "fail", fixHint: defaultHints.plan_scale };
  }

  if (requirementKey === "plan_site") {
    const stamps = (aiParse?.stamps as Array<Record<string, string>> | undefined) ?? [];
    const hasStamp = stamps.some((stamp) => (stamp.type ?? "").length > 0);
    if (hasStamp) {
      return { result: "pass" };
    }
    return { result: "fail", fixHint: defaultHints.plan_site };
  }

  if (requirementKey === "electrical_single_line") {
    const sheets = (aiParse?.sheets as Array<Record<string, string>> | undefined) ?? [];
    if (sheets.some((sheet) => sheet.name?.toLowerCase().includes("sl"))) {
      return { result: "pass" };
    }
    return { result: "fail", fixHint: defaultHints.electrical_single_line };
  }

  if (requirementKey === "mechanical_manual_jsm") {
    const codeRefs = (aiParse?.code_refs as string[] | undefined) ?? [];
    if (codeRefs.some((code) => code.toLowerCase().includes("manual"))) {
      return { result: "pass" };
    }
    return { result: "fail", fixHint: defaultHints.mechanical_manual_jsm };
  }

  if (requiredRules.includes(requirementKey)) {
    return { result: "warn", fixHint: defaultHints[requirementKey] };
  }

  const minimumRequired = validation?.required === false ? "warn" : "pass";
  return { result: (minimumRequired as CheckResult) ?? "pass" };
};

export const summarizeChecklist = (checklist: Array<{ result: CheckResult }>): {
  allPass: boolean;
  failures: number;
} => {
  const failures = checklist.filter((item) => item.result !== "pass").length;
  return {
    allPass: failures === 0,
    failures
  };
};
