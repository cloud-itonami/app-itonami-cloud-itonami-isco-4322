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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-isco-4322 under ADR-2608130100 and ADR-0093.",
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

export const objProductionRun = defineObject({
  apiName: "ProductionRun",
  displayName: "Production Run",
  pluralDisplayName: "Production Runs",
  description: "A discrete manufacturing run tracked by the production-clerking robot, representing a batch of job tickets processed through the shop floor.",
  primaryKeyPropertyApiName: "runId",
  titlePropertyApiName: "runId",
  implementsInterfaces: interfaceMapping,
  properties: {
    runId: str(),
    runLabel: str(),
    ticketCount: int(),
    startedAt: ts(),
    closedAt: ts(),
    isClosed: bool(),
    governorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objJobTicket = defineObject({
  apiName: "JobTicket",
  displayName: "Job Ticket",
  pluralDisplayName: "Job Tickets",
  description: "An individual work-order ticket scanned by the production-tracking robot, carrying routing and quantity data for a specific production step.",
  primaryKeyPropertyApiName: "ticketId",
  titlePropertyApiName: "ticketId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ticketId: str(),
    ticketCode: str(),
    routingStep: str(),
    quantityOrdered: int(),
    quantityCompleted: int(),
    scannedAt: ts(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objWorkInProgressRecord = defineObject({
  apiName: "WorkInProgressRecord",
  displayName: "Work-in-Progress Record",
  pluralDisplayName: "Work-in-Progress Records",
  description: "A snapshot of partially completed work captured by the robot during a production run, used for reconciliation against planned quantities.",
  primaryKeyPropertyApiName: "wipId",
  titlePropertyApiName: "wipId",
  implementsInterfaces: interfaceMapping,
  properties: {
    wipId: str(),
    countedQuantity: int(),
    expectedQuantity: int(),
    discrepancyDelta: int(),
    capturedAt: ts(),
    isReconciled: bool(),
    runId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClerkingActor = defineObject({
  apiName: "ClerkingActor",
  displayName: "Clerking Actor",
  pluralDisplayName: "Clerking Actors",
  description: "The software actor that proposes production-clerking actions on behalf of the independent practice, operating under governor constraints.",
  primaryKeyPropertyApiName: "actorId",
  titlePropertyApiName: "actorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    actorId: str(),
    actorLabel: str(),
    trustLevel: str(),
    lastHeartbeat: ts(),
    isActive: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objClerkingGovernor = defineObject({
  apiName: "ClerkingGovernor",
  displayName: "Production Clerking Governor",
  pluralDisplayName: "Production Clerking Governors",
  description: "An independent governance gate that reviews and approves or rejects actions proposed by the clerking actor, enforcing safety and reconciliation policies.",
  primaryKeyPropertyApiName: "governorId",
  titlePropertyApiName: "governorId",
  implementsInterfaces: interfaceMapping,
  properties: {
    governorId: str(),
    governorLabel: str(),
    policyVersion: str(),
    lastPolicyUpdate: ts(),
    enforcesSafetyGate: bool(),
    actorId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReconciliationEntry = defineObject({
  apiName: "ReconciliationEntry",
  displayName: "Reconciliation Entry",
  pluralDisplayName: "Reconciliation Entrys",
  description: "An immutable audit-ledger entry recording the outcome of a reconciliation between robot-counted WIP and planned production quantities.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    outcome: str(),
    variancePercent: dbl(),
    recordedAt: ts(),
    isImmutable: bool(),
    wipId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRunContainsTickets = defineLink({
  apiName: "runContainsTickets",
  one: {
    object: objProductionRun,
    metadata: {
      apiName: "tickets",
      displayName: "tickets",
      pluralDisplayName: "tickets",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objJobTicket,
    metadata: {
      apiName: "run",
      displayName: "run",
      pluralDisplayName: "run",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkRunHasWipRecords = defineLink({
  apiName: "runHasWipRecords",
  one: {
    object: objProductionRun,
    metadata: {
      apiName: "wipRecords",
      displayName: "wipRecords",
      pluralDisplayName: "wipRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objWorkInProgressRecord,
    metadata: {
      apiName: "run",
      displayName: "run",
      pluralDisplayName: "run",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "runId",
});

export const linkActorProposesToGovernor = defineLink({
  apiName: "actorProposesToGovernor",
  one: {
    object: objClerkingActor,
    metadata: {
      apiName: "governors",
      displayName: "governors",
      pluralDisplayName: "governors",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objClerkingGovernor,
    metadata: {
      apiName: "actor",
      displayName: "actor",
      pluralDisplayName: "actor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "actorId",
});

export const linkGovernorApprovesRun = defineLink({
  apiName: "governorApprovesRun",
  one: {
    object: objClerkingGovernor,
    metadata: {
      apiName: "approvedRuns",
      displayName: "approvedRuns",
      pluralDisplayName: "approvedRuns",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objProductionRun,
    metadata: {
      apiName: "governor",
      displayName: "governor",
      pluralDisplayName: "governor",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "governorId",
});

export const linkWipRecordYieldsEntry = defineLink({
  apiName: "wipRecordYieldsEntry",
  one: {
    object: objWorkInProgressRecord,
    metadata: {
      apiName: "entries",
      displayName: "entries",
      pluralDisplayName: "entries",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReconciliationEntry,
    metadata: {
      apiName: "wipRecord",
      displayName: "wipRecord",
      pluralDisplayName: "wipRecord",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "wipId",
});

export const actionScanJobTicket = defineCreateObjectAction({
  objectType: objJobTicket,
  apiName: "scan-job-ticket",
  displayName: "Scan Job Ticket",
  description: "Records a robot scan event on a job ticket, updating scannedAt and quantityCompleted fields.",
  status: "active",
  parameterConfiguration: {
    ticketId: reqStr(),
    ticketCode: reqStr(),
    routingStep: reqStr(),
    quantityOrdered: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionCaptureWipSnapshot = defineCreateObjectAction({
  objectType: objWorkInProgressRecord,
  apiName: "capture-wip-snapshot",
  displayName: "Capture WIP Snapshot",
  description: "Creates a new work-in-progress record from robot-counted quantities at a given routing step.",
  status: "active",
  parameterConfiguration: {
    wipId: reqStr(),
    countedQuantity: reqInt(),
    expectedQuantity: reqInt(),
    discrepancyDelta: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionProposeRunClosure = defineCreateObjectAction({
  objectType: objProductionRun,
  apiName: "propose-run-closure",
  displayName: "Propose Run Closure",
  description: "Submits a closure proposal for a production run, requiring governor approval if discrepancies exist.",
  status: "active",
  parameterConfiguration: {
    runId: reqStr(),
    runLabel: reqStr(),
    ticketCount: reqInt(),
    startedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGovernedAction = defineCreateObjectAction({
  objectType: objClerkingGovernor,
  apiName: "approve-governed-action",
  displayName: "Approve Governed Action",
  description: "Records a governor approval decision on a pending action proposed by the clerking actor.",
  status: "active",
  parameterConfiguration: {
    governorId: reqStr(),
    governorLabel: reqStr(),
    policyVersion: reqStr(),
    lastPolicyUpdate: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSealReconciliationEntry = defineCreateObjectAction({
  objectType: objReconciliationEntry,
  apiName: "seal-reconciliation-entry",
  displayName: "Seal Reconciliation Entry",
  description: "Marks a reconciliation entry as immutable in the audit ledger, preventing further modification.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    outcome: reqStr(),
    variancePercent: reqDbl(),
    recordedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
