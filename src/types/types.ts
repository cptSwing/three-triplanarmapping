import { MeshStandardMaterialParameters, Texture } from 'three';
import { AllMapNames } from './consts';

export type MapNames = keyof typeof AllMapNames;
export type MapUniformNames = NonNullable<(typeof AllMapNames)[keyof typeof AllMapNames]>;

export type TriplanarShaderUniforms = Record<MapUniformNames, { value: Texture }> & {
    u_mapScale: {
        value: number;
    };
    u_blendExponent: {
        value: number;
    };
};

export type TriplanarMaterialParams = Pick<MeshStandardMaterialParameters, 'map' | 'metalness' | 'roughness'> & {
    uniforms: TriplanarShaderUniforms;
};
