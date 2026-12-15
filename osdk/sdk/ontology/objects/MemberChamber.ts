import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { FscRegulatoryRule } from './FscRegulatoryRule.js';
import type { IscClassification } from './IscClassification.js';
import type {
  PropertyKeys as $PropertyKeys,
  ObjectTypeDefinition as $ObjectTypeDefinition,
  ObjectMetadata as $ObjectMetadata,
} from '@osdk/client';
import type {
  ObjectSet as $ObjectSet,
  Osdk as $Osdk,
  OsdkObject as $OsdkObject,
  PropertyValueWireToClient as $PropType,
  SingleLinkAccessor as $SingleLinkAccessor,
} from '@osdk/client';

export namespace MemberChamber {
  export type PropertyKeys =
    | 'chamberId'
    | 'chamberNameArabic'
    | 'chamberNameEnglish'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isComplianceVerified'
    | 'memberCount'
    | 'memberSince'
    | 'regionCode'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly applicableRules: FscRegulatoryRule.ObjectSet;
    readonly isicClassifications: IscClassification.ObjectSet;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChamberId'
     */
    readonly chamberId: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'ChamberNameArabic'
     */
    readonly chamberNameArabic: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ChamberNameEnglish'
     */
    readonly chamberNameEnglish: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'CreatedAt'
     */
    readonly createdAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'EgressPermitted'
     */
    readonly egressPermitted: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ExecutionMode'
     */
    readonly executionMode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'GovernanceStatus'
     */
    readonly governanceStatus: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'IsComplianceVerified'
     */
    readonly isComplianceVerified: $PropType['boolean'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberCount'
     */
    readonly memberCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'MemberSince'
     */
    readonly memberSince: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RegionCode'
     */
    readonly regionCode: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'UpdatedAt'
     */
    readonly updatedAt: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'ValidationDigest'
     */
    readonly validationDigest: $PropType['string'] | undefined;
  }
  export type StrictProps = Props;

  export interface ObjectSet extends $ObjectSet<MemberChamber, MemberChamber.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemberChamber.Props = keyof MemberChamber.Props,
  > = $Osdk.Instance<MemberChamber, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof MemberChamber.Props = keyof MemberChamber.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface MemberChamber extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'MemberChamber';
  primaryKeyApiName: 'chamberId';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: MemberChamber.ObjectSet;
    props: MemberChamber.Props;
    linksType: MemberChamber.Links;
    strictProps: MemberChamber.StrictProps;
    requiredProps: 'chamberId';
    apiName: 'MemberChamber';
    description: 'A Saudi chamber of commerce and industry that is a constituent member of the Federation of Saudi Chambers.';
    displayName: 'Member Chamber';
    icon: {
      type: 'blueprint';
      color: '#2D72D2';
      name: 'cube';
    };
    implements: [];
    interfaceMap: {
      DomainGovernedArtifact: {};
    };
    inverseInterfaceMap: {
      DomainGovernedArtifact: {};
    };
    links: {
      applicableRules: $ObjectMetadata.Link<FscRegulatoryRule, true>;
      isicClassifications: $ObjectMetadata.Link<IscClassification, true>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'chamberId';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChamberId'
       */
      chamberId: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChamberNameArabic'
       */
      chamberNameArabic: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ChamberNameEnglish'
       */
      chamberNameEnglish: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'CreatedAt'
       */
      createdAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'EgressPermitted'
       */
      egressPermitted: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ExecutionMode'
       */
      executionMode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'GovernanceStatus'
       */
      governanceStatus: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsComplianceVerified'
       */
      isComplianceVerified: $PropertyDef<'boolean', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberCount'
       */
      memberCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'MemberSince'
       */
      memberSince: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RegionCode'
       */
      regionCode: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'UpdatedAt'
       */
      updatedAt: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'ValidationDigest'
       */
      validationDigest: $PropertyDef<'string', 'nullable', 'single'>;
    };
    rid: 'ri.MemberChamber';
    status: 'ACTIVE';
    titleProperty: 'chamberId';
    type: 'object';
    visibility: undefined;
  };
}

export const MemberChamber = {
  type: 'object',
  apiName: 'MemberChamber',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'chamberId',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.MemberChamber',
  },
} satisfies MemberChamber & { internalDoNotUseMetadata: { rid: string } } as MemberChamber;
