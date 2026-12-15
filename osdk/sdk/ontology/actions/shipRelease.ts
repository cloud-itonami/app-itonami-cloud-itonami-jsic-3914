import type {
  ActionDefinition,
  ActionMetadata,
  ActionParam,
  ActionReturnTypeForOptions,
  ApplyActionOptions,
  ApplyBatchActionOptions,
} from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';

export namespace shipRelease {
  // Represents the definition of the parameters for the action
  export type ParamsDefinition = {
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
    isPublic: {
      displayName: 'IsPublic';
      multiplicity: false;
      nullable: true;
      type: 'boolean';
    };
    releaseNotes: {
      displayName: 'ReleaseNotes';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    releaseVersion: {
      displayName: 'ReleaseVersion';
      multiplicity: false;
      nullable: false;
      type: 'string';
    };
    shippedAt: {
      displayName: 'ShippedAt';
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
   * Creates a ReleaseRecord linking an approved BuildArtifact and its authorizing GovernanceDecision.
   */
  export interface Params {
    readonly createdAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly egressPermitted: ActionParam.PrimitiveType<'boolean'>;

    readonly entityId: ActionParam.PrimitiveType<'string'>;

    readonly executionMode: ActionParam.PrimitiveType<'string'>;

    readonly governanceStatus: ActionParam.PrimitiveType<'string'>;

    readonly isPublic?: ActionParam.PrimitiveType<'boolean'> | null;

    readonly releaseNotes: ActionParam.PrimitiveType<'string'>;

    readonly releaseVersion: ActionParam.PrimitiveType<'string'>;

    readonly shippedAt: ActionParam.PrimitiveType<'timestamp'>;

    readonly updatedAt?: ActionParam.PrimitiveType<'timestamp'> | null;

    readonly validationDigest: ActionParam.PrimitiveType<'string'>;
  }

  // Represents a fqn of the action
  export interface Signatures {
    /**
     * Creates a ReleaseRecord linking an approved BuildArtifact and its authorizing GovernanceDecision.
     */
    applyAction<OP extends ApplyActionOptions>(
      args: shipRelease.Params,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;

    batchApplyAction<OP extends ApplyBatchActionOptions>(
      args: ReadonlyArray<shipRelease.Params>,
      options?: OP,
    ): Promise<ActionReturnTypeForOptions<OP>>;
  }
}

/**
 * Creates a ReleaseRecord linking an approved BuildArtifact and its authorizing GovernanceDecision.
 *
 * **Note on null values:** _For optional parameters, explicitly providing a null value instead of undefined
 * can change the behavior of the applied action. If prefills are configured, null prevents them
 * from being applied. If a parameter modifies an object's property, null will clear the data from
 * the object, whereas undefined would not modify that property._
 * @param {ActionParam.PrimitiveType<"timestamp">} createdAt
 * @param {ActionParam.PrimitiveType<"boolean">} egressPermitted
 * @param {ActionParam.PrimitiveType<"string">} entityId
 * @param {ActionParam.PrimitiveType<"string">} executionMode
 * @param {ActionParam.PrimitiveType<"string">} governanceStatus
 * @param {ActionParam.PrimitiveType<"boolean">} [isPublic]
 * @param {ActionParam.PrimitiveType<"string">} releaseNotes
 * @param {ActionParam.PrimitiveType<"string">} releaseVersion
 * @param {ActionParam.PrimitiveType<"timestamp">} shippedAt
 * @param {ActionParam.PrimitiveType<"timestamp">} [updatedAt]
 * @param {ActionParam.PrimitiveType<"string">} validationDigest
 */
export interface shipRelease extends ActionDefinition<shipRelease.Signatures> {
  __DefinitionMetadata?: {
    apiName: 'shipRelease';
    description: 'Creates a ReleaseRecord linking an approved BuildArtifact and its authorizing GovernanceDecision.';
    displayName: 'Ship Release';
    modifiedEntities: {
      ReleaseRecord: {
        created: true;
        modified: false;
      };
    };
    parameters: shipRelease.ParamsDefinition;
    rid: 'ri.action.ship-release';
    status: 'ACTIVE';
    type: 'action';
    unsanitizedApiName: 'ship-release';

    signatures: shipRelease.Signatures;
  };
  apiName: 'shipRelease';
  type: 'action';
  unsanitizedApiName: 'ship-release';
  osdkMetadata: typeof $osdkMetadata;
}

export const shipRelease: shipRelease = {
  apiName: 'shipRelease',
  type: 'action',
  unsanitizedApiName: 'ship-release',
  osdkMetadata: $osdkMetadata,
};
