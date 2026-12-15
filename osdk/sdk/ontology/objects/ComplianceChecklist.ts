import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { EngagementRecord } from './EngagementRecord.js';
import type { GovernorGate } from './GovernorGate.js';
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

export namespace ComplianceChecklist {
  export type PropertyKeys =
    | 'checklistTitle'
    | 'completionPercentage'
    | 'createdAt'
    | 'egressPermitted'
    | 'entityId'
    | 'executionMode'
    | 'governanceStatus'
    | 'isCompliant'
    | 'lastWalkthrough'
    | 'regulatoryFramework'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly engagementRecord: $SingleLinkAccessor<EngagementRecord>;
    readonly governorGates: GovernorGate.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChecklistTitle'
     */
    readonly checklistTitle: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CompletionPercentage'
     */
    readonly completionPercentage: $PropType['double'] | undefined;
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
     *   display name: 'EntityId'
     */
    readonly entityId: $PropType['string'];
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
     *   display name: 'IsCompliant'
     */
    readonly isCompliant: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastWalkthrough'
     */
    readonly lastWalkthrough: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegulatoryFramework'
     */
    readonly regulatoryFramework: $PropType['string'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<ComplianceChecklist, ComplianceChecklist.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceChecklist.Props = keyof ComplianceChecklist.Props,
  > = $Osdk.Instance<ComplianceChecklist, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof ComplianceChecklist.Props = keyof ComplianceChecklist.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface ComplianceChecklist extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'ComplianceChecklist';
  primaryKeyApiName: 'entityId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: ComplianceChecklist.ObjectSet;
    props: ComplianceChecklist.Props;
    linksType: ComplianceChecklist.Links;
    strictProps: ComplianceChecklist.StrictProps;
    requiredProps: 'entityId';
    apiName: 'ComplianceChecklist';
    description: 'A regulatory or contractual compliance checklist associated with an engagement, tracked through robot-performed walkthroughs.';
    displayName: 'Compliance Checklist';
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
      engagementRecord: $ObjectMetadata.Link<EngagementRecord, false>;
      governorGates: $ObjectMetadata.Link<GovernorGate, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'entityId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChecklistTitle'
       */
      checklistTitle: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CompletionPercentage'
       */
      completionPercentage: $PropertyDef<'double', 'nullable', 'single'>;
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
       *   display name: 'EntityId'
       */
      entityId: $PropertyDef<'string', 'non-nullable', 'single'>;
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
       *   display name: 'IsCompliant'
       */
      isCompliant: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastWalkthrough'
       */
      lastWalkthrough: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegulatoryFramework'
       */
      regulatoryFramework: $PropertyDef<'string', 'nullable', 'single'>;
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
    rid: 'ri.ComplianceChecklist';
    status: 'ACTIVE';
    titleProperty: 'entityId';
    type: 'object';
    visibility: undefined;
  };
}

export const ComplianceChecklist = {
  type: 'object',
  apiName: 'ComplianceChecklist',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'entityId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.ComplianceChecklist',
  },
} satisfies ComplianceChecklist & { internalDoNotUseMetadata: { rid: string } } as ComplianceChecklist;
