import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace sealReconciliationEntry {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    egressPermitted: {
      displayName: 'EgressPermitted';
      multiplicity: false;
      nullable: false;
      type: 'boolean';
    };
    entryId: {
      displayName: 'EntryId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    executionMode: {
      displayName: 'ExecutionMode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governanceStatus: {
      displayName: 'GovernanceStatus';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isImmutable: {
      displayName: 'IsImmutable';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    outcome: {
      displayName: 'Outcome';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    recordedAt: {
      displayName: 'RecordedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    updatedAt: {
      displayName: 'UpdatedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    validationDigest: {
      displayName: 'ValidationDigest';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    variancePercent: {
      displayName: 'VariancePercent';
      multiplicity: false;
      nullable: false;
      type: 'double';
    };
    wipId: {
      displayName: 'WipId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
  };

  /**
   * Marks a reconciliation entry as immutable in the audit ledger, preventing further modification.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entryId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isImmutable?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly outcome: ActionParam.PrimitiveType<'string'>;

    readonly recordedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;

    readonly variancePercent: ActionParam.PrimitiveType<'double'>;

    readonly wipId?: ActionParam.PrimitiveType<'string'> | null;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a reconciliation entry as immutable in the audit ledger, preventing further modification.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: sealReconciliationEntry.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<sealReconciliationEntry.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a reconciliation entry as immutable in the audit ledger, preventing further modification.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entryId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isImmutable]
 * @param {ActionParam.PrimitiveType<"string">} outcome
 * @param {ActionParam.PrimitiveType<"timestamp">} recordedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 * @param {ActionParam.PrimitiveType<"double">} variancePercent
 * @param {ActionParam.PrimitiveType<"string">} [wipId]
 */
export interface sealReconciliationEntry extends ActionDefinition<sealReconciliationEntry.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'sealReconciliationEntry';
    description: 'Marks a reconciliation entry as immutable in the audit ledger, preventing further modification.';
    displayName: 'Seal Reconciliation Entry';
    modifiedEntities: {
      ReconciliationEntry: {
        created: true;
        modified: false;
      };
    };
    parameters: sealReconciliationEntry.ParamsDefinition;
    rid: 'ri.action.seal-reconciliation-entry';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'seal-reconciliation-entry';

    signatures: sealReconciliationEntry.Signatures;
  };
  apiName: 'sealReconciliationEntry';
  type: 'action';
  unsanitizedApiName: 'seal-reconciliation-entry';
  osdkMetadata: typeof $osdkMetadata;
}

export const sealReconciliationEntry: sealReconciliationEntry = {
  apiName: 'sealReconciliationEntry',
  type: 'action',
  unsanitizedApiName: 'seal-reconciliation-entry',
  osdkMetadata: $osdkMetadata,
};
