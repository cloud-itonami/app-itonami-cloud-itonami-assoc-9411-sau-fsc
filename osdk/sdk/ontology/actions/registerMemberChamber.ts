import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace registerMemberChamber {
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
   * Registers a new Saudi chamber of commerce and industry as a member of the federation.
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
     * Registers a new Saudi chamber of commerce and industry as a member of the federation.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: registerMemberChamber.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<registerMemberChamber.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Registers a new Saudi chamber of commerce and industry as a member of the federation.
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
export interface registerMemberChamber extends ActionDefinition<registerMemberChamber.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'registerMemberChamber';
    description: 'Registers a new Saudi chamber of commerce and industry as a member of the federation.';
    displayName: 'Register Member Chamber';
    modifiedEntities: {
      MemberChamber: {
        created: true;
        modified: false;
      };
    };
    parameters: registerMemberChamber.ParamsDefinition;
    rid: 'ri.action.register-member-chamber';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'register-member-chamber';

    signatures: registerMemberChamber.Signatures;
  };
  apiName: 'registerMemberChamber';
  type: 'action';
  unsanitizedApiName: 'register-member-chamber';
  osdkMetadata: typeof $osdkMetadata;
}

export const registerMemberChamber: registerMemberChamber = {
  apiName: 'registerMemberChamber',
  type: 'action',
  unsanitizedApiName: 'register-member-chamber',
  osdkMetadata: $osdkMetadata,
};
