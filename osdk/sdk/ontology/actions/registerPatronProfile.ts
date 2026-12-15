import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerPatronProfile {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    annualRevenue: {
      displayName: 'AnnualRevenue';
      multiplicity: false;
      nullable: true;
      type: 'double';
    };
    businessName: {
      displayName: 'BusinessName';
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
    industrySector: {
      displayName: 'IndustrySector';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    isActivePatron: {
      displayName: 'IsActivePatron';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    registrationDate: {
      displayName: 'RegistrationDate';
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
  };

  /**
   * Registers a new small-business patron in the practice system, creating their profile record for future engagement tracking.
   */
  export interface Params {
    readonly annualRevenue?: ActionParam.PrimitiveType<'double'> | null;

    readonly businessName: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly industrySector: ActionParam.PrimitiveType<'string'>;

    readonly isActivePatron?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly registrationDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Registers a new small-business patron in the practice system, creating their profile record for future engagement tracking.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerPatronProfile.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerPatronProfile.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new small-business patron in the practice system, creating their profile record for future engagement tracking.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} [annualRevenue]
 * @param {ActionParam.PrimitiveType<"string">} businessName
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} industrySector
 * @param {ActionParam.PrimitiveType<"boolean">} [isActivePatron]
 * @param {ActionParam.PrimitiveType<"timestamp">} registrationDate
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface registerPatronProfile extends ActionDefinition<registerPatronProfile.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerPatronProfile';
    description: 'Registers a new small-business patron in the practice system, creating their profile record for future engagement tracking.';
    displayName: 'Register Patron Profile';
    modifiedEntities: {
      PatronProfile: {
        created: true;
        modified: false;
      };
    };
    parameters: registerPatronProfile.ParamsDefinition;
    rid: 'ri.action.register-patron-profile';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-patron-profile';

    signatures: registerPatronProfile.Signatures;
  };
  apiName: 'registerPatronProfile';
  type: 'action';
  unsanitizedApiName: 'register-patron-profile';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerPatronProfile: registerPatronProfile = {
  apiName: 'registerPatronProfile',
  type: 'action',
  unsanitizedApiName: 'register-patron-profile',
  osdkMetadata: $osdkMetadata,
};
