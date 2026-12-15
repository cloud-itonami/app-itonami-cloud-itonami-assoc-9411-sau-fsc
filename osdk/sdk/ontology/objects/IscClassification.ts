import type { PropertyDef as $PropertyDef } from '@osdk/client';
import { $osdkMetadata } from '../../OntologyMetadata.js';
import type { $ExpectedClientVersion } from '../../OntologyMetadata.js';
import type { MemberChamber } from './MemberChamber.js';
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

export namespace IscClassification {
  export type PropertyKeys =
    | 'chamberId'
    | 'createdAt'
    | 'egressPermitted'
    | 'executionMode'
    | 'governanceStatus'
    | 'isicCode'
    | 'isicDescription'
    | 'lastUpdated'
    | 'relatedChamberCount'
    | 'sectorLevel'
    | 'updatedAt'
    | 'validationDigest';

  export interface Links {
    readonly classifiedChamber: $SingleLinkAccessor<MemberChamber>;
  }

  export interface Props {
    /**
     *   property status: active
     *
     *   display name: 'ChamberId'
     */
    readonly chamberId: $PropType['string'] | undefined;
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
     *   display name: 'IsicCode'
     */
    readonly isicCode: $PropType['string'];
    /**
     *   property status: active
     *
     *   display name: 'IsicDescription'
     */
    readonly isicDescription: $PropType['string'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'LastUpdated'
     */
    readonly lastUpdated: $PropType['timestamp'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'RelatedChamberCount'
     */
    readonly relatedChamberCount: $PropType['integer'] | undefined;
    /**
     *   property status: active
     *
     *   display name: 'SectorLevel'
     */
    readonly sectorLevel: $PropType['integer'] | undefined;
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

  export interface ObjectSet extends $ObjectSet<IscClassification, IscClassification.ObjectSet> {}

  export type OsdkInstance<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IscClassification.Props = keyof IscClassification.Props,
  > = $Osdk.Instance<IscClassification, OPTIONS, K>;

  /** @deprecated use OsdkInstance */
  export type OsdkObject<
    OPTIONS extends never | '$rid' = never,
    K extends keyof IscClassification.Props = keyof IscClassification.Props,
  > = OsdkInstance<OPTIONS, K>;
}

export interface IscClassification extends $ObjectTypeDefinition {
  osdkMetadata: typeof $osdkMetadata;
  type: 'object';
  apiName: 'IscClassification';
  primaryKeyApiName: 'isicCode';
  primaryKeyType: 'string';
  __DefinitionMetadata?: {
    objectSet: IscClassification.ObjectSet;
    props: IscClassification.Props;
    linksType: IscClassification.Links;
    strictProps: IscClassification.StrictProps;
    requiredProps: 'isicCode';
    apiName: 'IscClassification';
    description: 'An ISIC (International Standard Industrial Classification) code entry relevant to the FSC member chambers and their business activities.';
    displayName: 'ISIC Classification';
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
      classifiedChamber: $ObjectMetadata.Link<MemberChamber, false>;
    };
    pluralDisplayName: '';
    primaryKeyApiName: 'isicCode';
    primaryKeyType: 'string';
    properties: {
      /**
       *   property status: active
       *
       *   display name: 'ChamberId'
       */
      chamberId: $PropertyDef<'string', 'nullable', 'single'>;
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
       *   display name: 'IsicCode'
       */
      isicCode: $PropertyDef<'string', 'non-nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'IsicDescription'
       */
      isicDescription: $PropertyDef<'string', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'LastUpdated'
       */
      lastUpdated: $PropertyDef<'timestamp', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'RelatedChamberCount'
       */
      relatedChamberCount: $PropertyDef<'integer', 'nullable', 'single'>;
      /**
       *   property status: active
       *
       *   display name: 'SectorLevel'
       */
      sectorLevel: $PropertyDef<'integer', 'nullable', 'single'>;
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
    rid: 'ri.IscClassification';
    status: 'ACTIVE';
    titleProperty: 'isicCode';
    type: 'object';
    visibility: undefined;
  };
}

export const IscClassification = {
  type: 'object',
  apiName: 'IscClassification',
  osdkMetadata: $osdkMetadata,
  primaryKeyApiName: 'isicCode',
  primaryKeyType: 'string',
  internalDoNotUseMetadata: {
    rid: 'ri.IscClassification',
  },
} satisfies IscClassification & { internalDoNotUseMetadata: { rid: string } } as IscClassification;
