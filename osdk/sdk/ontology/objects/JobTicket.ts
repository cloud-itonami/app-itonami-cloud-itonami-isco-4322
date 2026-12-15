import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionRun } from './ProductionRun.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace JobTicket {
  export type PropertyKeys =
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'quantityCompleted'
    | 'quantityOrdered'
    | 'routingStep'
    | 'runId'
    | 'scannedAt'
    | 'ticketCode'
    | 'ticketId'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly run: $SingleLinkAccessor<ProductionRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityCompleted'
     */
    readonly quantityCompleted: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'QuantityOrdered'
     */
    readonly quantityOrdered: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RoutingStep'
     */
    readonly routingStep: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ScannedAt'
     */
    readonly scannedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TicketCode'
     */
    readonly ticketCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'TicketId'
     */
    readonly ticketId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<JobTicket, JobTicket.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JobTicket.Props = keyof JobTicket.Props,
  > = $Osdk.Instance<JobTicket, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof JobTicket.Props = keyof JobTicket.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface JobTicket extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'JobTicket';
  primaryKeyApiName: 'ticketId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: JobTicket.ObjectSet;
    props: JobTicket.Props;
    linksType: JobTicket.Links;
    strictProps: JobTicket.StrictProps;
    requiredProps: 'ticketId';
    apiName: 'JobTicket';
    description: 'An individual work-order ticket scanned by the production-tracking robot, carrying routing and quantity data for a specific production step.';
    displayName: 'Job Ticket';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      run: $ObjectMetadata.Link<ProductionRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'ticketId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityCompleted'
       */
      quantityCompleted: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'QuantityOrdered'
       */
      quantityOrdered: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RoutingStep'
       */
      routingStep: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ScannedAt'
       */
      scannedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TicketCode'
       */
      ticketCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'TicketId'
       */
      ticketId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.JobTicket';
    status: 'ACTIVE';
    titleProperty: 'ticketId';
    type: 'object';
    visibility: undefined;
  };
}

export const JobTicket = {
  type: 'object',
  apiName: 'JobTicket',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'ticketId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.JobTicket',
  },
} satisfies JobTicket & { internalDoNotUseMetadata: { rid: string } } as JobTicket;
