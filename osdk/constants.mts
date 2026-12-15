export const REPO_FULL_NAME = "cloud-itonami/app-itonami-cloud-itonami-assoc-9411-sau-fsc" as const;
export const ONTOLOGY_RID = "ri.ontology.main.ontology.cloud-itonami-app-itonami-cloud-itonami-assoc-94-v1" as const;
export const ONTOLOGY_NAMESPACE = "cloud.itonami.saufscindustryrulecatalog" as const;
export const ONTOLOGY_API_NAME = "cloudItonamiAppItonamiCloudItonamiAssoc9411SauFs" as const;
export const ONTOLOGY_DISPLAY_NAME = "FSC Industry Self-Regulatory Rule Catalog" as const;
export const ONTOLOGY_SUMMARY = "Ontology for tracking the Federation of Saudi Chambers (FSC) industry self-regulatory rules, member chambers, and compliance obligations aligned to ISIC 9411." as const;
export const INTERFACE_API_NAME = "DomainGovernedArtifact" as const;
export const SDK_PACKAGE_NAME = "@itonami/sau-fsc-industry-rule-catalog-osdk/1" as const;
export const GREEN_CROSS_ADR = "ADR-2608130100" as const;
export const CREDENTIAL_CARDS_ADR = "ADR-0093" as const;
export const RESERVED_YATAVERSE_PORT = 8788 as const;

export const EXECUTION_MODES = ["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"] as const;
export type ExecutionMode = (typeof EXECUTION_MODES)[number];

export const GOVERNANCE_STATUSES = ["admitted", "passed", "recorded", "blocked"] as const;
export type GovernanceStatus = (typeof GOVERNANCE_STATUSES)[number];

export const OBJECT_TYPE_PRIMARY_KEYS = {
  "FscRegulatoryRule": "ruleId",
  "MemberChamber": "chamberId",
  "ComplianceObligation": "obligationId",
  "AuditLedgerEntry": "entryId",
  "IscClassification": "isicCode",
  "RuleRevision": "revisionId"
} as const;
export const ACTION_BINDINGS = {
  "publish-regulatory-rule": {
    "objectType": "FscRegulatoryRule",
    "primaryKey": "ruleId"
  },
  "record-audit-entry": {
    "objectType": "AuditLedgerEntry",
    "primaryKey": "entryId"
  },
  "register-member-chamber": {
    "objectType": "MemberChamber",
    "primaryKey": "chamberId"
  },
  "flag-rule-revision": {
    "objectType": "RuleRevision",
    "primaryKey": "revisionId"
  },
  "verify-chamber-compliance": {
    "objectType": "MemberChamber",
    "primaryKey": "chamberId"
  }
} as const;
export type ActionApiName = keyof typeof ACTION_BINDINGS;
