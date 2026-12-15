export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-jsic-3914" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-jsic-391-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.gamesoftwareproduction" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiJsic3914" as const;
export const ONTOLOGY_DISPLAY_NAME = "Game Software Production Ontology" as const;
export const ONTOLOGY_SUMMARY = "Ontology for an independent game software production studio that models game specifications, build artifacts, governance decisions, and actor-driven production workflows." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/game-software-production-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "GameSpec": "entityId",
  "BuildArtifact": "entityId",
  "GovernanceDecision": "entityId",
  "ActorProposal": "entityId",
  "PhysicsProbe": "entityId",
  "ReleaseRecord": "entityId"
} as const;
export const ACTION_BINDINGS = {
  "propose-build": {
    "objectType": "ActorProposal",
    "primaryKey": "entityId"
  },
  "submit-governance-review": {
    "objectType": "GovernanceDecision",
    "primaryKey": "entityId"
  },
  "run-physics-probe": {
    "objectType": "PhysicsProbe",
    "primaryKey": "entityId"
  },
  "ship-release": {
    "objectType": "ReleaseRecord",
    "primaryKey": "entityId"
  },
  "approve-game-spec": {
    "objectType": "GameSpec",
    "primaryKey": "entityId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
