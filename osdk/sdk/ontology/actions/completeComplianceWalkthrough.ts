import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace completeComplianceWalkthrough {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    checklistTitle: {
      displayName: 'ChecklistTitle';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    completionPercentage: {
      displayName: 'CompletionPercentage';
      multiplicity: false;
      nullable: false;
      type: 'double';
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
    entityId: {
      displayName: 'EntityId';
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
    isCompliant: {
      displayName: 'IsCompliant';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    lastWalkthrough: {
      displayName: 'LastWalkthrough';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    regulatoryFramework: {
      displayName: 'RegulatoryFramework';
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
   * Marks a compliance checklist walkthrough as completed by the robot, updating the completion percentage and compliance status.
   */
  export interface Params {
    readonly checklistTitle: ActionParam.PrimitiveType<'string'>;

    readonly completionPercentage: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isCompliant?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly lastWalkthrough?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly regulatoryFramework: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a compliance checklist walkthrough as completed by the robot, updating the completion percentage and compliance status.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: completeComplianceWalkthrough.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<completeComplianceWalkthrough.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a compliance checklist walkthrough as completed by the robot, updating the completion percentage and compliance status.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} checklistTitle
 * @param {ActionParam.PrimitiveType<"double">} completionPercentage
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isCompliant]
 * @param {ActionParam.PrimitiveType<"timestamp">} [lastWalkthrough]
 * @param {ActionParam.PrimitiveType<"string">} regulatoryFramework
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface completeComplianceWalkthrough extends ActionDefinition<completeComplianceWalkthrough.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'completeComplianceWalkthrough';
    description: 'Marks a compliance checklist walkthrough as completed by the robot, updating the completion percentage and compliance status.';
    displayName: 'Complete Compliance Walkthrough';
    modifiedEntities: {
      ComplianceChecklist: {
        created: true;
        modified: false;
      };
    };
    parameters: completeComplianceWalkthrough.ParamsDefinition;
    rid: 'ri.action.complete-compliance-walkthrough';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'complete-compliance-walkthrough';

    signatures: completeComplianceWalkthrough.Signatures;
  };
  apiName: 'completeComplianceWalkthrough';
  type: 'action';
  unsanitizedApiName: 'complete-compliance-walkthrough';
  osdkMetadata: typeof $osdkMetadata;
}

export const completeComplianceWalkthrough: completeComplianceWalkthrough = {
  apiName: 'completeComplianceWalkthrough',
  type: 'action',
  unsanitizedApiName: 'complete-compliance-walkthrough',
  osdkMetadata: $osdkMetadata,
};
