export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-isco-4322" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-isco-432-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.productionclerkingisco4322" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiIsco4322" as const;
export const ONTOLOGY_DISPLAY_NAME = "Production Clerking Ontology" as const;
export const ONTOLOGY_SUMMARY = "Governed ontology for an independent production-clerk practice where a tracking robot scans job tickets and counts work-in-progress under a governor-gated actor, maintaining its own reconciliation rec" as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/production-clerking-isco-4322-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "ProductionRun": "runId",
  "JobTicket": "ticketId",
  "WorkInProgressRecord": "wipId",
  "ClerkingActor": "actorId",
  "ClerkingGovernor": "governorId",
  "ReconciliationEntry": "entryId"
} as const;
export const ACTION_BINDINGS = {
  "scan-job-ticket": {
    "objectType": "JobTicket",
    "primaryKey": "ticketId"
  },
  "capture-wip-snapshot": {
    "objectType": "WorkInProgressRecord",
    "primaryKey": "wipId"
  },
  "propose-run-closure": {
    "objectType": "ProductionRun",
    "primaryKey": "runId"
  },
  "approve-governed-action": {
    "objectType": "ClerkingGovernor",
    "primaryKey": "governorId"
  },
  "seal-reconciliation-entry": {
    "objectType": "ReconciliationEntry",
    "primaryKey": "entryId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
