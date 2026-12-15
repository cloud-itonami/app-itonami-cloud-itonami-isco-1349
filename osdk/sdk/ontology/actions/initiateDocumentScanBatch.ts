import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace initiateDocumentScanBatch {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    batchLabel: {
      displayName: 'BatchLabel';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    createdAt: {
      displayName: 'CreatedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    documentCount: {
      displayName: 'DocumentCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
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
    robotId: {
      displayName: 'RobotId';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    scanCompletedAt: {
      displayName: 'ScanCompletedAt';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    scannedCount: {
      displayName: 'ScannedCount';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    scanStartedAt: {
      displayName: 'ScanStartedAt';
      multiplicity: false;
      nullable: true;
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
  };

  /**
   * Creates a new document scan batch and dispatches it to the document-handling robot for processing patron records.
   */
  export interface Params {
    readonly batchLabel: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly documentCount: ActionParam.PrimitiveType<'integer'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly robotId?: ActionParam.PrimitiveType<'string'> | null;

    readonly scanCompletedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly scannedCount: ActionParam.PrimitiveType<'integer'>;

    readonly scanStartedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new document scan batch and dispatches it to the document-handling robot for processing patron records.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: initiateDocumentScanBatch.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<initiateDocumentScanBatch.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new document scan batch and dispatches it to the document-handling robot for processing patron records.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} batchLabel
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"integer">} documentCount
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} [robotId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [scanCompletedAt]
 * @param {ActionParam.PrimitiveType<"integer">} scannedCount
 * @param {ActionParam.PrimitiveType<"timestamp">} [scanStartedAt]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface initiateDocumentScanBatch extends ActionDefinition<initiateDocumentScanBatch.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'initiateDocumentScanBatch';
    description: 'Creates a new document scan batch and dispatches it to the document-handling robot for processing patron records.';
    displayName: 'Initiate Document Scan Batch';
    modifiedEntities: {
      DocumentScanBatch: {
        created: true;
        modified: false;
      };
    };
    parameters: initiateDocumentScanBatch.ParamsDefinition;
    rid: 'ri.action.initiate-document-scan-batch';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'initiate-document-scan-batch';

    signatures: initiateDocumentScanBatch.Signatures;
  };
  apiName: 'initiateDocumentScanBatch';
  type: 'action';
  unsanitizedApiName: 'initiate-document-scan-batch';
  osdkMetadata: typeof $osdkMetadata;
}

export const initiateDocumentScanBatch: initiateDocumentScanBatch = {
  apiName: 'initiateDocumentScanBatch',
  type: 'action',
  unsanitizedApiName: 'initiate-document-scan-batch',
  osdkMetadata: $osdkMetadata,
};
