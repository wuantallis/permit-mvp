import { createHash } from "crypto";

type PackageInput = {
  project: {
    id: string;
    title: string;
    address: string;
    jurisdiction: string;
  };
  validationSummary: Array<{
    requirement: string;
    status: string;
    checkedAt: string;
    department: string;
  }>;
  authorizations: Array<{
    signerName: string;
    signerEmail: string;
    signedAt: string;
    role: string;
  }>;
};

export type PackageResult = {
  pdfContent: string;
  zipContent: string;
  sha256: string;
};

export const buildPermitPackage = (input: PackageInput): PackageResult => {
  const coverSheet = `Permit Package\nProject: ${input.project.title}\nAddress: ${input.project.address}\nJurisdiction: ${input.project.jurisdiction}\nValidation Summary:\n${input.validationSummary
    .map((item) => `${item.requirement} - ${item.status} @ ${item.checkedAt} (${item.department})`)
    .join("\n")}\nAuthorizations:\n${input.authorizations
    .map((auth) => `${auth.signerName} (${auth.role}) - ${auth.signedAt}`)
    .join("\n")}`;

  const pdfContent = Buffer.from(coverSheet).toString("base64");
  const zipContent = pdfContent; // simplified stub
  const sha256 = createHash("sha256").update(coverSheet).digest("hex");

  return {
    pdfContent,
    zipContent,
    sha256
  };
};
