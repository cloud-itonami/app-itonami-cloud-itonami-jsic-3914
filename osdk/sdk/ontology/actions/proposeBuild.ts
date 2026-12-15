import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace proposeBuild {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
    confidence: {
      displayName: 'Confidence';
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
    proposalType: {
      displayName: 'ProposalType';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    proposedAt: {
      displayName: 'ProposedAt';
      multiplicity: false;
      nullable: false;
      type: 'timestamp';
    };
    requiresGovernance: {
      displayName: 'RequiresGovernance';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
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
   * Creates a new ActorProposal record suggesting a build action for a given GameSpec.
   */
  export interface Params {
    readonly confidence: ActionParam.PrimitiveType<'double'>;

    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly proposalType: ActionParam.PrimitiveType<'string'>;

    readonly proposedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly requiresGovernance?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a new ActorProposal record suggesting a build action for a given GameSpec.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: proposeBuild.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<proposeBuild.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a new ActorProposal record suggesting a build action for a given GameSpec.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"double">} confidence
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"string">} proposalType
 * @param {ActionParam.PrimitiveType<"timestamp">} proposedAt
 * @param {ActionParam.PrimitiveType<"boolean">} [requiresGovernance]
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface proposeBuild extends ActionDefinition<proposeBuild.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'proposeBuild';
    description: 'Creates a new ActorProposal record suggesting a build action for a given GameSpec.';
    displayName: 'Propose Build';
    modifiedEntities: {
      ActorProposal: {
        created: true;
        modified: false;
      };
    };
    parameters: proposeBuild.ParamsDefinition;
    rid: 'ri.action.propose-build';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'propose-build';

    signatures: proposeBuild.Signatures;
  };
  apiName: 'proposeBuild';
  type: 'action';
  unsanitizedApiName: 'propose-build';
  osdkMetadata: typeof $osdkMetadata;
}

export const proposeBuild: proposeBuild = {
  apiName: 'proposeBuild',
  type: 'action',
  unsanitizedApiName: 'propose-build',
  osdkMetadata: $osdkMetadata,
};
