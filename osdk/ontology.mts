import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-1349 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objEngagementRecord = defineObject({
  apiName: "EngagementRecord",
  displayName: "Engagement Record",
  pluralDisplayName: "Engagement Records",
  description: "A professional-services engagement with a small-business patron, tracking scope, deliverables, and lifecycle state.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    patronName: str(),
    serviceScope: str(),
    engagementStatus: str(),
    startDate: ts(),
    budgetAmount: dbl(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceChecklist = defineObject({
  apiName: "ComplianceChecklist",
  displayName: "Compliance Checklist",
  pluralDisplayName: "Compliance Checklists",
  description: "A regulatory or contractual compliance checklist associated with an engagement, tracked through robot-performed walkthroughs.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    checklistTitle: str(),
    regulatoryFramework: str(),
    completionPercentage: dbl(),
    lastWalkthrough: ts(),
    isCompliant: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objDocumentScanBatch = defineObject({
  apiName: "DocumentScanBatch",
  displayName: "Document Scan Batch",
  pluralDisplayName: "Document Scan Batchs",
  description: "A batch of patron records processed by the document-handling robot for scanning and filing.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    batchLabel: str(),
    documentCount: int(),
    scannedCount: int(),
    scanStartedAt: ts(),
    scanCompletedAt: ts(),
    robotId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernorGate = defineObject({
  apiName: "GovernorGate",
  displayName: "Governor Gate",
  pluralDisplayName: "Governor Gates",
  description: "A governance gate that approves or blocks proposed actions before they reach the actor or robot execution layer.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    gateLevel: str(),
    gateStatus: str(),
    governorId: str(),
    decisionTimestamp: ts(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable entry in the practice's audit ledger recording actions, decisions, and robot operations.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    actionDescription: str(),
    actorId: str(),
    occurredAt: ts(),
    ledgerIndex: int(),
    isImmutable: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPatronProfile = defineObject({
  apiName: "PatronProfile",
  displayName: "Patron Profile",
  pluralDisplayName: "Patron Profiles",
  description: "A profile record for a small-business patron served by the independent professional-services practice.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    businessName: str(),
    industrySector: str(),
    registrationDate: ts(),
    annualRevenue: dbl(),
    isActivePatron: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkEngagementHasComplianceChecklist = defineLink({
  apiName: "engagementHasComplianceChecklist",
  one: {
    object: objEngagementRecord,
    metadata: {
      apiName: "complianceChecklists",
      displayName: "complianceChecklists",
      pluralDisplayName: "complianceChecklists",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceChecklist,
    metadata: {
      apiName: "engagementRecord",
      displayName: "engagementRecord",
      pluralDisplayName: "engagementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkEngagementHasPatron = defineLink({
  apiName: "engagementHasPatron",
  one: {
    object: objEngagementRecord,
    metadata: {
      apiName: "patronProfiles",
      displayName: "patronProfiles",
      pluralDisplayName: "patronProfiles",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPatronProfile,
    metadata: {
      apiName: "engagementRecord",
      displayName: "engagementRecord",
      pluralDisplayName: "engagementRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkComplianceChecklistRequiresGovernorGate = defineLink({
  apiName: "complianceChecklistRequiresGovernorGate",
  one: {
    object: objComplianceChecklist,
    metadata: {
      apiName: "governorGates",
      displayName: "governorGates",
      pluralDisplayName: "governorGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGate,
    metadata: {
      apiName: "complianceChecklist",
      displayName: "complianceChecklist",
      pluralDisplayName: "complianceChecklist",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkDocumentScanBatchBelongsToEngagement = defineLink({
  apiName: "documentScanBatchBelongsToEngagement",
  one: {
    object: objDocumentScanBatch,
    metadata: {
      apiName: "engagementRecords",
      displayName: "engagementRecords",
      pluralDisplayName: "engagementRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objEngagementRecord,
    metadata: {
      apiName: "documentScanBatch",
      displayName: "documentScanBatch",
      pluralDisplayName: "documentScanBatch",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkAuditLedgerEntryReferencesGovernorGate = defineLink({
  apiName: "auditLedgerEntryReferencesGovernorGate",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "governorGates",
      displayName: "governorGates",
      pluralDisplayName: "governorGates",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernorGate,
    metadata: {
      apiName: "auditLedgerEntry",
      displayName: "auditLedgerEntry",
      pluralDisplayName: "auditLedgerEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionInitiateDocumentScanBatch = defineCreateObjectAction({
  objectType: objDocumentScanBatch,
  apiName: "initiate-document-scan-batch",
  displayName: "Initiate Document Scan Batch",
  description: "Creates a new document scan batch and dispatches it to the document-handling robot for processing patron records.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    batchLabel: reqStr(),
    documentCount: reqInt(),
    scannedCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernorGate = defineCreateObjectAction({
  objectType: objGovernorGate,
  apiName: "approve-governor-gate",
  displayName: "Approve Governor Gate",
  description: "Records the Professional Services Governor's approval decision on a pending governance gate, allowing the associated action to proceed.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    gateLevel: reqStr(),
    gateStatus: reqStr(),
    governorId: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCompleteComplianceWalkthrough = defineCreateObjectAction({
  objectType: objComplianceChecklist,
  apiName: "complete-compliance-walkthrough",
  displayName: "Complete Compliance Walkthrough",
  description: "Marks a compliance checklist walkthrough as completed by the robot, updating the completion percentage and compliance status.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    checklistTitle: reqStr(),
    regulatoryFramework: reqStr(),
    completionPercentage: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealAuditLedgerEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "seal-audit-ledger-entry",
  displayName: "Seal Audit Ledger Entry",
  description: "Marks an audit ledger entry as immutable, preventing further modification and ensuring the integrity of the practice's audit trail.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    actionDescription: reqStr(),
    actorId: reqStr(),
    occurredAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterPatronProfile = defineCreateObjectAction({
  objectType: objPatronProfile,
  apiName: "register-patron-profile",
  displayName: "Register Patron Profile",
  description: "Registers a new small-business patron in the practice system, creating their profile record for future engagement tracking.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    businessName: reqStr(),
    industrySector: reqStr(),
    registrationDate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
