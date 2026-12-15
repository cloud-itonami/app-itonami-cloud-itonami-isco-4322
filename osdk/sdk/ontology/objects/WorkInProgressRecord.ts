import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { ProductionRun } from './ProductionRun.js';
import type { ReconciliationEntry } from './ReconciliationEntry.js';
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

export namespace WorkInProgressRecord {
  export type PropertyKeys =
    | 'capturedAt'
    | 'countedQuantity'
    | 'createdAt'
    | 'discrepancyDelta'
    | 'egressPermitted'
    | 'executionMode'
    | 'expectedQuantity'
    | 'governanceStatus'
    | 'isReconciled'
    | 'runId'
    | 'updatedAt'
    | 'validationDigest'
    | 'wipId';

  export interface Links {
    readonly entries: ReconciliationEntry.ObjectSet;
    readonly run: $SingleLinkAccessor<ProductionRun>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'CapturedAt'
     */
    readonly capturedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CountedQuantity'
     */
    readonly countedQuantity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'DiscrepancyDelta'
     */
    readonly discrepancyDelta: $PropType['integer'] | undefined;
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
     *   display name: 'ExpectedQuantity'
     */
    readonly expectedQuantity: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsReconciled'
     */
    readonly isReconciled: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RunId'
     */
    readonly runId: $PropType['string'] | undefined;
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
    /**
     *   property status: active
     *
     *   display name: 'WipId'
     */
    readonly wipId: $PropType['string'];
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<WorkInProgressRecord, WorkInProgressRecord.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkInProgressRecord.Props = keyof WorkInProgressRecord.Props,
  > = $Osdk.Instance<WorkInProgressRecord, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof WorkInProgressRecord.Props = keyof WorkInProgressRecord.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface WorkInProgressRecord extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'WorkInProgressRecord';
  primaryKeyApiName: 'wipId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: WorkInProgressRecord.ObjectSet;
    props: WorkInProgressRecord.Props;
    linksType: WorkInProgressRecord.Links;
    strictProps: WorkInProgressRecord.StrictProps;
    requiredProps: 'wipId';
    apiName: 'WorkInProgressRecord';
    description: 'A snapshot of partially completed work captured by the robot during a production run, used for reconciliation against planned quantities.';
    displayName: 'Work-in-Progress Record';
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
      entries: $ObjectMetadata.Link<ReconciliationEntry, true>;
      run: $ObjectMetadata.Link<ProductionRun, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'wipId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'CapturedAt'
       */
      capturedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CountedQuantity'
       */
      countedQuantity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'DiscrepancyDelta'
       */
      discrepancyDelta: $PropertyDef<'integer', 'nullable', 'single'>;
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
       *   display name: 'ExpectedQuantity'
       */
      expectedQuantity: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsReconciled'
       */
      isReconciled: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RunId'
       */
      runId: $PropertyDef<'string', 'nullable', 'single'>;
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
      /**
       *   property status: active
       *
       *   display name: 'WipId'
       */
      wipId: $PropertyDef<'string', 'non-nullable', 'single'>;
    };
    rid: 'ri.WorkInProgressRecord';
    status: 'ACTIVE';
    titleProperty: 'wipId';
    type: 'object';
    visibility: undefined;
  };
}

export const WorkInProgressRecord = {
  type: 'object',
  apiName: 'WorkInProgressRecord',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'wipId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.WorkInProgressRecord',
  },
} satisfies WorkInProgressRecord & { internalDoNotUseMetadata: { rid: string } } as WorkInProgressRecord;
