import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace verifyChamberCompliance {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    chamberId: {
      displayName: 'ChamberId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chamberNameArabic: {
      displayName: 'ChamberNameArabic';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    chamberNameEnglish: {
      displayName: 'ChamberNameEnglish';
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
    isComplianceVerified: {
      displayName: 'IsComplianceVerified';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    memberCount: {
      displayName: 'MemberCount';
      multiplicity: false;
      nullable: true;
      type: 'integer';
    };
    memberSince: {
      displayName: 'MemberSince';
      multiplicity: false;
      nullable: true;
      type: 'timestamp';
    };
    regionCode: {
      displayName: 'RegionCode';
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
   * Updates a member chamber's compliance verification status based on the latest audit results.
   */
  export interface Params {
    readonly chamberId: ActionParam.PrimitiveType<'string'>;

    readonly chamberNameArabic: ActionParam.PrimitiveType<'string'>;

    readonly chamberNameEnglish: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isComplianceVerified?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly memberCount?: ActionParam.PrimitiveType<'integer'> | null;

    readonly memberSince?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly regionCode: ActionParam.PrimitiveType<'string'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Updates a member chamber's compliance verification status based on the latest audit results.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: verifyChamberCompliance.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<verifyChamberCompliance.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Updates a member chamber's compliance verification status based on the latest audit results.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} chamberId
 * @param {ActionParam.PrimitiveType<"string">} chamberNameArabic
 * @param {ActionParam.PrimitiveType<"string">} chamberNameEnglish
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isComplianceVerified]
 * @param {ActionParam.PrimitiveType<"integer">} [memberCount]
 * @param {ActionParam.PrimitiveType<"timestamp">} [memberSince]
 * @param {ActionParam.PrimitiveType<"string">} regionCode
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface verifyChamberCompliance extends ActionDefinition<verifyChamberCompliance.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'verifyChamberCompliance';
    description: "Updates a member chamber's compliance verification status based on the latest audit results.";
    displayName: 'Verify Chamber Compliance';
    modifiedEntities: {
      MemberChamber: {
        created: true;
        modified: false;
      };
    };
    parameters: verifyChamberCompliance.ParamsDefinition;
    rid: 'ri.action.verify-chamber-compliance';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'verify-chamber-compliance';

    signatures: verifyChamberCompliance.Signatures;
  };
  apiName: 'verifyChamberCompliance';
  type: 'action';
  unsanitizedApiName: 'verify-chamber-compliance';
  osdkMetadata: typeof $osdkMetadata;
}

export const verifyChamberCompliance: verifyChamberCompliance = {
  apiName: 'verifyChamberCompliance',
  type: 'action',
  unsanitizedApiName: 'verify-chamber-compliance',
  osdkMetadata: $osdkMetadata,
};
