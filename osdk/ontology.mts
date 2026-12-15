import {
  defineCreateObjectAction,
  defineInterface,
  defineLink,
  defineObject,
  defineSharedPropertyType,
} from "@osdk/maker";

const str = () => ({ type: "string" as const });
const int = () => ({ type: "integer" as const });
const dbl = () => ({ type: "double" as const });
const bool = () => ({ type: "boolean" as const });
const ts = () => ({ type: "timestamp" as const });

const oneOf = (values: readonly string[]) => ({
  type: "oneOf" as const,
  oneOf: values.map((value) => ({
    label: value,
    value: { type: "string" as const, string: value },
  })),
});

const reqStr = () => ({ customParameterType: "string" as const, required: true });
const reqInt = () => ({ customParameterType: "integer" as const, required: true });
const reqDbl = () => ({ customParameterType: "double" as const, required: true });
const reqBool = () => ({ customParameterType: "boolean" as const, required: true });
const reqTs = () => ({ customParameterType: "timestamp" as const, required: true });
const reqChoice = (values: readonly string[]) => ({
  customParameterType: "string" as const,
  required: true,
  allowedValues: oneOf(values),
});

export const sptValidationDigest = defineSharedPropertyType({
  apiName: "validationDigest",
  displayName: "Validation Digest",
  type: "string",
  description: "SHA-256 digest binding VALIDATE_ONLY admission to VALIDATE_AND_EXECUTE.",
});
export const sptExecutionMode = defineSharedPropertyType({
  apiName: "executionMode",
  displayName: "Execution Mode",
  type: "string",
  description: "Palantir OSDK governed execution mode.",
});
export const sptEgressPermitted = defineSharedPropertyType({
  apiName: "egressPermitted",
  displayName: "Egress Permitted",
  type: "boolean",
  description: "Green-Cross ADR-2608130100 egress posture (false by default).",
});
export const sptGovernanceStatus = defineSharedPropertyType({
  apiName: "governanceStatus",
  displayName: "Governance Status",
  type: "string",
  description: "Fail-closed OSDK governance state.",
});

export const domainGovernedArtifact = defineInterface({
  apiName: "DomainGovernedArtifact",
  displayName: "DomainGovernedArtifact",
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-jsic-3914 under ADR-2608130100 and ADR-0093.",
  properties: {
    validationDigest: sptValidationDigest,
    executionMode: sptExecutionMode,
    egressPermitted: sptEgressPermitted,
    governanceStatus: sptGovernanceStatus,
  },
});

const interfaceMapping = [
  {
    implements: domainGovernedArtifact,
    propertyMapping: [
      { interfaceProperty: "validationDigest", mapsTo: "validationDigest" },
      { interfaceProperty: "executionMode", mapsTo: "executionMode" },
      { interfaceProperty: "egressPermitted", mapsTo: "egressPermitted" },
      { interfaceProperty: "governanceStatus", mapsTo: "governanceStatus" },
    ],
  },
];

export const objGameSpec = defineObject({
  apiName: "GameSpec",
  displayName: "Game Specification",
  pluralDisplayName: "Game Specifications",
  description: "A data-driven game design document that defines the playable title's mechanics, assets, and progression rules.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    title: str(),
    genre: str(),
    version: str(),
    isApproved: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objBuildArtifact = defineObject({
  apiName: "BuildArtifact",
  displayName: "Build Artifact",
  pluralDisplayName: "Build Artifacts",
  description: "A compiled, playable build of a game specification produced by the build pipeline.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    buildNumber: int(),
    platform: str(),
    artifactPath: str(),
    buildDurationMs: int(),
    producedAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objGovernanceDecision = defineObject({
  apiName: "GovernanceDecision",
  displayName: "Governance Decision",
  pluralDisplayName: "Governance Decisions",
  description: "An independent approval or rejection record issued by the GameProductionGovernor before any commit is allowed.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    decision: str(),
    rationale: str(),
    decidedAt: ts(),
    isBinding: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objActorProposal = defineObject({
  apiName: "ActorProposal",
  displayName: "Actor Proposal",
  pluralDisplayName: "Actor Proposals",
  description: "A proposal generated by the GameOps advisor actor suggesting a new build or release action.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    proposalType: str(),
    confidence: dbl(),
    proposedAt: ts(),
    requiresGovernance: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objPhysicsProbe = defineObject({
  apiName: "PhysicsProbe",
  displayName: "Physics Probe",
  pluralDisplayName: "Physics Probes",
  description: "An automated measurement probe that validates game physics invariants such as damage thresholds and spawn-rate sustainability.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    probeName: str(),
    measuredValue: dbl(),
    threshold: dbl(),
    passed: bool(),
    ranAt: ts(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objReleaseRecord = defineObject({
  apiName: "ReleaseRecord",
  displayName: "Release Record",
  pluralDisplayName: "Release Records",
  description: "A shipped release entry tracking the final artifact, its governance chain, and distribution metadata.",
  primaryKeyPropertyApiName: "entityId",
  titlePropertyApiName: "entityId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entityId: str(),
    releaseVersion: str(),
    releaseNotes: str(),
    shippedAt: ts(),
    isPublic: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkGameSpecBuildArtifacts = defineLink({
  apiName: "gameSpecBuildArtifacts",
  one: {
    object: objGameSpec,
    metadata: {
      apiName: "buildArtifacts",
      displayName: "buildArtifacts",
      pluralDisplayName: "buildArtifacts",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objBuildArtifact,
    metadata: {
      apiName: "sourceGameSpec",
      displayName: "sourceGameSpec",
      pluralDisplayName: "sourceGameSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkActorProposalGovernanceDecisions = defineLink({
  apiName: "actorProposalGovernanceDecisions",
  one: {
    object: objActorProposal,
    metadata: {
      apiName: "governanceDecisions",
      displayName: "governanceDecisions",
      pluralDisplayName: "governanceDecisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "originatingProposal",
      displayName: "originatingProposal",
      pluralDisplayName: "originatingProposal",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGameSpecPhysicsProbes = defineLink({
  apiName: "gameSpecPhysicsProbes",
  one: {
    object: objGameSpec,
    metadata: {
      apiName: "physicsProbes",
      displayName: "physicsProbes",
      pluralDisplayName: "physicsProbes",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objPhysicsProbe,
    metadata: {
      apiName: "validatedGameSpec",
      displayName: "validatedGameSpec",
      pluralDisplayName: "validatedGameSpec",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkBuildArtifactReleaseRecords = defineLink({
  apiName: "buildArtifactReleaseRecords",
  one: {
    object: objBuildArtifact,
    metadata: {
      apiName: "releaseRecords",
      displayName: "releaseRecords",
      pluralDisplayName: "releaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReleaseRecord,
    metadata: {
      apiName: "sourceBuildArtifact",
      displayName: "sourceBuildArtifact",
      pluralDisplayName: "sourceBuildArtifact",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const linkGovernanceDecisionReleaseRecords = defineLink({
  apiName: "governanceDecisionReleaseRecords",
  one: {
    object: objGovernanceDecision,
    metadata: {
      apiName: "releaseRecords",
      displayName: "releaseRecords",
      pluralDisplayName: "releaseRecords",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objReleaseRecord,
    metadata: {
      apiName: "authorizingDecision",
      displayName: "authorizingDecision",
      pluralDisplayName: "authorizingDecision",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entityId",
});

export const actionProposeBuild = defineCreateObjectAction({
  objectType: objActorProposal,
  apiName: "propose-build",
  displayName: "Propose Build",
  description: "Creates a new ActorProposal record suggesting a build action for a given GameSpec.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    proposalType: reqStr(),
    confidence: reqDbl(),
    proposedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionSubmitGovernanceReview = defineCreateObjectAction({
  objectType: objGovernanceDecision,
  apiName: "submit-governance-review",
  displayName: "Submit Governance Review",
  description: "Records a new GovernanceDecision evaluating an ActorProposal before commit.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    decision: reqStr(),
    rationale: reqStr(),
    decidedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRunPhysicsProbe = defineCreateObjectAction({
  objectType: objPhysicsProbe,
  apiName: "run-physics-probe",
  displayName: "Run Physics Probe",
  description: "Executes an automated physics invariant check against a GameSpec and logs the result.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    probeName: reqStr(),
    measuredValue: reqDbl(),
    threshold: reqDbl(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionShipRelease = defineCreateObjectAction({
  objectType: objReleaseRecord,
  apiName: "ship-release",
  displayName: "Ship Release",
  description: "Creates a ReleaseRecord linking an approved BuildArtifact and its authorizing GovernanceDecision.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    releaseVersion: reqStr(),
    releaseNotes: reqStr(),
    shippedAt: reqTs(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionApproveGameSpec = defineCreateObjectAction({
  objectType: objGameSpec,
  apiName: "approve-game-spec",
  displayName: "Approve Game Spec",
  description: "Marks a GameSpec as governor-approved, enabling downstream build proposals.",
  status: "active",
  parameterConfiguration: {
    entityId: reqStr(),
    title: reqStr(),
    genre: reqStr(),
    version: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
