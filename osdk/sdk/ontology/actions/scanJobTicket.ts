import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace scanJobTicket {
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
    quantityCompleted: {
      displayName: 'QuantityCompleted';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    quantityOrdered: {
      displayName: 'QuantityOrdered';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    routingStep: {
      displayName: 'RoutingStep';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    runId: {
      displayName: 'RunId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scannedAt: {
      displayName: 'ScannedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    ticketCode: {
      displayName: 'TicketCode';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    ticketId: {
      displayName: 'TicketId';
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
   * Records a robot scan event on a job ticket, updating scannedAt and quantityCompleted fields.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly quantityCompleted?: ActionParam.PrimitiveType<'integer'> | null;

    readonly quantityOrdered: ActionParam.PrimitiveType<'integer'>;

    readonly routingStep: ActionParam.PrimitiveType<'string'>;

    readonly runId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scannedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly ticketCode: ActionParam.PrimitiveType<'string'>;

    readonly ticketId: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Records a robot scan event on a job ticket, updating scannedAt and quantityCompleted fields.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: scanJobTicket.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<scanJobTicket.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Records a robot scan event on a job ticket, updating scannedAt and quantityCompleted fields.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"integer">} [quantityCompleted]
 * @param {ActionParam.PrimitiveType<"integer">} quantityOrdered
 * @param {ActionParam.PrimitiveType<"string">} routingStep
 * @param {ActionParam.PrimitiveType<"string">} [runId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scannedAt]
 * @param {ActionParam.PrimitiveType<"string">} ticketCode
 * @param {ActionParam.PrimitiveType<"string">} ticketId
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface scanJobTicket extends ActionDefinition<scanJobTicket.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'scanJobTicket';
    description: 'Records a robot scan event on a job ticket, updating scannedAt and quantityCompleted fields.';
    displayName: 'Scan Job Ticket';
    modifiedEntities: {
      JobTicket: {
        created: true;
        modified: false;
      };
    };
    parameters: scanJobTicket.ParamsDefinition;
    rid: 'ri.action.scan-job-ticket';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'scan-job-ticket';

    signatures: scanJobTicket.Signatures;
  };
  apiName: 'scanJobTicket';
  type: 'action';
  unsanitizedApiName: 'scan-job-ticket';
  osdkMetadata: typeof $osdkMetadata;
}

export const scanJobTicket: scanJobTicket = {
  apiName: 'scanJobTicket',
  type: 'action',
  unsanitizedApiName: 'scan-job-ticket',
  osdkMetadata: $osdkMetadata,
};
