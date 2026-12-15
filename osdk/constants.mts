export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-1349" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-134-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.professionalservicespractice" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco1349" as const;
export const ONTOLOGY_DISPLAY_NAME = "Independent Professional Services Practice Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent professional-services management practice where a document-handling robot performs record scanning and compliance walkthroughs under a governor-gated actor, maintaining eng" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/professional-services-practice-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "EngagementRecord": "entityId",
  "ComplianceChecklist": "entityId",
  "DocumentScanBatch": "entityId",
  "GovernorGate": "entityId",
  "AuditLedgerEntry": "entityId",
  "PatronProfile": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "initiate-document-scan-batch": {
    "objectType": "DocumentScanBatch",
    "primaryKey": "entityId"
  },
  "approve-governor-gate": {
    "objectType": "GovernorGate",
    "primaryKey": "entityId"
  },
  "complete-compliance-walkthrough": {
    "objectType": "ComplianceChecklist",
    "primaryKey": "entityId"
  },
  "seal-audit-ledger-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entityId"
  },
  "register-patron-profile": {
    "objectType": "PatronProfile",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
