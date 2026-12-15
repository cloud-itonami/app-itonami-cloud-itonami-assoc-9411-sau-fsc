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
  description: "Common governed interface for cloud-itonami/app-itonami-cloud-itonami-assoc-9411-sau-fsc under ADR-2608130100 and ADR-0093.",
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

export const objFscRegulatoryRule = defineObject({
  apiName: "FscRegulatoryRule",
  displayName: "FSC Regulatory Rule",
  pluralDisplayName: "FSC Regulatory Rules",
  description: "A self-regulatory rule or code of conduct issued by the Federation of Saudi Chambers for member chambers and their constituents.",
  primaryKeyPropertyApiName: "ruleId",
  titlePropertyApiName: "ruleId",
  implementsInterfaces: interfaceMapping,
  properties: {
    ruleId: str(),
    ruleTitleArabic: str(),
    ruleTitleEnglish: str(),
    ruleCategory: str(),
    effectiveDate: ts(),
    revisionCount: int(),
    isActive: bool(),
    chamberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objMemberChamber = defineObject({
  apiName: "MemberChamber",
  displayName: "Member Chamber",
  pluralDisplayName: "Member Chambers",
  description: "A Saudi chamber of commerce and industry that is a constituent member of the Federation of Saudi Chambers.",
  primaryKeyPropertyApiName: "chamberId",
  titlePropertyApiName: "chamberId",
  implementsInterfaces: interfaceMapping,
  properties: {
    chamberId: str(),
    chamberNameArabic: str(),
    chamberNameEnglish: str(),
    regionCode: str(),
    memberSince: ts(),
    memberCount: int(),
    isComplianceVerified: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objComplianceObligation = defineObject({
  apiName: "ComplianceObligation",
  displayName: "Compliance Obligation",
  pluralDisplayName: "Compliance Obligations",
  description: "A specific obligation imposed on a member chamber or its constituents under an FSC regulatory rule.",
  primaryKeyPropertyApiName: "obligationId",
  titlePropertyApiName: "obligationId",
  implementsInterfaces: interfaceMapping,
  properties: {
    obligationId: str(),
    obligationDescription: str(),
    deadlineDays: int(),
    penaltyAmountSar: dbl(),
    isMandatory: bool(),
    lastAuditDate: ts(),
    ruleId: str(),
    entryId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objAuditLedgerEntry = defineObject({
  apiName: "AuditLedgerEntry",
  displayName: "Audit Ledger Entry",
  pluralDisplayName: "Audit Ledger Entrys",
  description: "An immutable record of a compliance audit or verification event against an FSC regulatory rule.",
  primaryKeyPropertyApiName: "entryId",
  titlePropertyApiName: "entryId",
  implementsInterfaces: interfaceMapping,
  properties: {
    entryId: str(),
    auditDate: ts(),
    auditResult: str(),
    findingsCount: int(),
    auditorId: str(),
    isFinalized: bool(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objIscClassification = defineObject({
  apiName: "IscClassification",
  displayName: "ISIC Classification",
  pluralDisplayName: "ISIC Classifications",
  description: "An ISIC (International Standard Industrial Classification) code entry relevant to the FSC member chambers and their business activities.",
  primaryKeyPropertyApiName: "isicCode",
  titlePropertyApiName: "isicCode",
  implementsInterfaces: interfaceMapping,
  properties: {
    isicCode: str(),
    isicDescription: str(),
    sectorLevel: int(),
    relatedChamberCount: int(),
    lastUpdated: ts(),
    chamberId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const objRuleRevision = defineObject({
  apiName: "RuleRevision",
  displayName: "Rule Revision",
  pluralDisplayName: "Rule Revisions",
  description: "A specific revision or amendment to an FSC regulatory rule, tracked for version history and audit trail.",
  primaryKeyPropertyApiName: "revisionId",
  titlePropertyApiName: "revisionId",
  implementsInterfaces: interfaceMapping,
  properties: {
    revisionId: str(),
    revisionNumber: int(),
    revisionDate: ts(),
    changeSummary: str(),
    isSuperseded: bool(),
    publishedBy: str(),
    ruleId: str(),
    validationDigest: str(),
    executionMode: str(),
    egressPermitted: bool(),
    governanceStatus: str(),
    createdAt: ts(),
    updatedAt: ts(),
  },
});

export const linkRuleImposesObligation = defineLink({
  apiName: "ruleImposesObligation",
  one: {
    object: objFscRegulatoryRule,
    metadata: {
      apiName: "imposedObligations",
      displayName: "imposedObligations",
      pluralDisplayName: "imposedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "sourceRule",
      displayName: "sourceRule",
      pluralDisplayName: "sourceRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const linkChamberSubjectToRule = defineLink({
  apiName: "chamberSubjectToRule",
  one: {
    object: objMemberChamber,
    metadata: {
      apiName: "applicableRules",
      displayName: "applicableRules",
      pluralDisplayName: "applicableRules",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objFscRegulatoryRule,
    metadata: {
      apiName: "subjectChamber",
      displayName: "subjectChamber",
      pluralDisplayName: "subjectChamber",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "chamberId",
});

export const linkAuditVerifiesObligation = defineLink({
  apiName: "auditVerifiesObligation",
  one: {
    object: objAuditLedgerEntry,
    metadata: {
      apiName: "auditedObligations",
      displayName: "auditedObligations",
      pluralDisplayName: "auditedObligations",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objComplianceObligation,
    metadata: {
      apiName: "auditEntry",
      displayName: "auditEntry",
      pluralDisplayName: "auditEntry",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "entryId",
});

export const linkChamberClassifiedBy = defineLink({
  apiName: "chamberClassifiedBy",
  one: {
    object: objMemberChamber,
    metadata: {
      apiName: "isicClassifications",
      displayName: "isicClassifications",
      pluralDisplayName: "isicClassifications",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objIscClassification,
    metadata: {
      apiName: "classifiedChamber",
      displayName: "classifiedChamber",
      pluralDisplayName: "classifiedChamber",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "chamberId",
});

export const linkRuleHasRevision = defineLink({
  apiName: "ruleHasRevision",
  one: {
    object: objFscRegulatoryRule,
    metadata: {
      apiName: "revisions",
      displayName: "revisions",
      pluralDisplayName: "revisions",
      visibility: "NORMAL",
    },
  },
  toMany: {
    object: objRuleRevision,
    metadata: {
      apiName: "parentRule",
      displayName: "parentRule",
      pluralDisplayName: "parentRule",
      visibility: "NORMAL",
    },
  },
  manyForeignKeyProperty: "ruleId",
});

export const actionPublishRegulatoryRule = defineCreateObjectAction({
  objectType: objFscRegulatoryRule,
  apiName: "publish-regulatory-rule",
  displayName: "Publish Regulatory Rule",
  description: "Publishes a new FSC self-regulatory rule into the catalog and sets it as active.",
  status: "active",
  parameterConfiguration: {
    ruleId: reqStr(),
    ruleTitleArabic: reqStr(),
    ruleTitleEnglish: reqStr(),
    ruleCategory: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRecordAuditEntry = defineCreateObjectAction({
  objectType: objAuditLedgerEntry,
  apiName: "record-audit-entry",
  displayName: "Record Audit Entry",
  description: "Creates an immutable audit ledger entry documenting a compliance verification event.",
  status: "active",
  parameterConfiguration: {
    entryId: reqStr(),
    auditDate: reqTs(),
    auditResult: reqStr(),
    findingsCount: reqInt(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionRegisterMemberChamber = defineCreateObjectAction({
  objectType: objMemberChamber,
  apiName: "register-member-chamber",
  displayName: "Register Member Chamber",
  description: "Registers a new Saudi chamber of commerce and industry as a member of the federation.",
  status: "active",
  parameterConfiguration: {
    chamberId: reqStr(),
    chamberNameArabic: reqStr(),
    chamberNameEnglish: reqStr(),
    regionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionFlagRuleRevision = defineCreateObjectAction({
  objectType: objRuleRevision,
  apiName: "flag-rule-revision",
  displayName: "Flag Rule Revision",
  description: "Marks a prior rule revision as superseded when a new revision is published.",
  status: "active",
  parameterConfiguration: {
    revisionId: reqStr(),
    revisionNumber: reqInt(),
    revisionDate: reqTs(),
    changeSummary: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});

export const actionVerifyChamberCompliance = defineCreateObjectAction({
  objectType: objMemberChamber,
  apiName: "verify-chamber-compliance",
  displayName: "Verify Chamber Compliance",
  description: "Updates a member chamber's compliance verification status based on the latest audit results.",
  status: "active",
  parameterConfiguration: {
    chamberId: reqStr(),
    chamberNameArabic: reqStr(),
    chamberNameEnglish: reqStr(),
    regionCode: reqStr(),
    egressPermitted: reqBool(),
    executionMode: reqChoice(["VALIDATE_ONLY", "VALIDATE_AND_EXECUTE"]),
    validationDigest: reqStr(),
    governanceStatus: reqChoice(["admitted", "passed", "recorded", "blocked"]),
    createdAt: reqTs(),
  },
});
