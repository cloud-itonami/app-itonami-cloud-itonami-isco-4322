import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace approveGovernedAction {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    actorId: {
      displayName: 'ActorId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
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
    enforcesSafetyGate: {
      displayName: 'EnforcesSafetyGate';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
    governorId: {
      displayName: 'GovernorId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    governorLabel: {
      displayName: 'GovernorLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    lastPolicyUpdate: {
      displayName: 'LastPolicyUpdate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    policyVersion: {
      displayName: 'PolicyVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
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
  };

  /**
   * Records a governor approval decision on a pending action proposed by the clerking actor.
   */
  export interface Params {
    readonly actorId?: ActionParam.PrimitiveType<'string'> | null;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly enforcesSafetyGate?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly governorId: ActionParam.PrimitiveType<'string'>;

    readonly governorLabel: ActionParam.PrimitiveType<'string'>;

    readonly lastPolicyUpdate: ActionParam.PrimitiveType<'timestamp'>;

    readonly policyVersion: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a governor approval decision on a pending action proposed by the clerking actor.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: approveGovernedAction.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<approveGovernedAction.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a governor approval decision on a pending action proposed by the clerking actor.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} [actorId]
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"boolean">} [enforcesSafetyGate]
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} governorId
 * @param {ActionParam.PrimitiveType<"string">} governorLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} lastPolicyUpdate
 * @param {ActionParam.PrimitiveType<"string">} policyVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface approveGovernedAction extends ActionDefinition<approveGovernedAction.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'approveGovernedAction';
    description: 'Records a governor approval decision on a pending action proposed by the clerking actor.';
    displayName: 'Approve Governed Action';
    modifiedEntities: {
      ClerkingGovernor: {
        created: true;
        modified: false;
      };
    };
    parameters: approveGovernedAction.ParamsDefinition;
    rid: 'ri.action.approve-governed-action';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'approve-governed-action';

    signatures: approveGovernedAction.Signatures;
  };
  apiName: 'approveGovernedAction';
  type: 'action';
  unsanitizedApiName: 'approve-governed-action';
  osdkMetadata: typeof $osdkMetadata;
}

export const approveGovernedAction: approveGovernedAction = {
  apiName: 'approveGovernedAction',
  type: 'action',
  unsanitizedApiName: 'approve-governed-action',
  osdkMetadata: $osdkMetadata,
};
