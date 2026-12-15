import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace flagRuleRevision {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    changeSummary: {
      displayName: 'ChangeSummary';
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
    isSuperseded: {
      displayName: 'IsSuperseded';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    publishedBy: {
      displayName: 'PublishedBy';
      multiplicity: false;
      nullable: true;
      type: 'string';
    };
    revisionDate: {
      displayName: 'RevisionDate';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    revisionId: {
      displayName: 'RevisionId';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    revisionNumber: {
      displayName: 'RevisionNumber';
      multiplicity: false;
      nullable: false;
      type: 'integer';
    };
    ruleId: {
      displayName: 'RuleId';
      multiplicity: false;
      nullable: true;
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
   * Marks a prior rule revision as superseded when a new revision is published.
   */
  export interface Params {
    readonly changeSummary: ActionParam.PrimitiveType<'string'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isSuperseded?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly publishedBy?: ActionParam.PrimitiveType<'string'> | null;

    readonly revisionDate: ActionParam.PrimitiveType<'timestamp'>;

    readonly revisionId: ActionParam.PrimitiveType<'string'>;

    readonly revisionNumber: ActionParam.PrimitiveType<'integer'>;

    readonly ruleId?: ActionParam.PrimitiveType<'string'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Marks a prior rule revision as superseded when a new revision is published.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: flagRuleRevision.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<flagRuleRevision.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Marks a prior rule revision as superseded when a new revision is published.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"string">} changeSummary
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isSuperseded]
 * @param {ActionParam.PrimitiveType<"string">} [publishedBy]
 * @param {ActionParam.PrimitiveType<"timestamp">} revisionDate
 * @param {ActionParam.PrimitiveType<"string">} revisionId
 * @param {ActionParam.PrimitiveType<"integer">} revisionNumber
 * @param {ActionParam.PrimitiveType<"string">} [ruleId]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface flagRuleRevision extends ActionDefinition<flagRuleRevision.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'flagRuleRevision';
    description: 'Marks a prior rule revision as superseded when a new revision is published.';
    displayName: 'Flag Rule Revision';
    modifiedEntities: {
      RuleRevision: {
        created: true;
        modified: false;
      };
    };
    parameters: flagRuleRevision.ParamsDefinition;
    rid: 'ri.action.flag-rule-revision';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'flag-rule-revision';

    signatures: flagRuleRevision.Signatures;
  };
  apiName: 'flagRuleRevision';
  type: 'action';
  unsanitizedApiName: 'flag-rule-revision';
  osdkMetadata: typeof $osdkMetadata;
}

export const flagRuleRevision: flagRuleRevision = {
  apiName: 'flagRuleRevision',
  type: 'action',
  unsanitizedApiName: 'flag-rule-revision',
  osdkMetadata: $osdkMetadata,
};
