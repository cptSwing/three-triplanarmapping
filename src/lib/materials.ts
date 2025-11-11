import { MeshStandardMaterial } from 'three';
import { createTriplanarMaterial } from './triplanarMaterial';
import { metalTextures, terrainTextures } from './textures';
import { TriplanarMaterialParams } from '../types/types';
import MeshTriplanarMaterial from '../classes/MeshTriplanarMaterial';

const terrain_triplanarParams: TriplanarMaterialParams = {
    map: terrainTextures.mapX,
    metalness: 0,
    roughness: 0.2,
    uniforms: {
        u_mapY: {
            value: terrainTextures.mapY,
        },
        u_mapZ: {
            value: terrainTextures.mapZ,
        },
        u_normalMapX: {
            value: terrainTextures.normalMapX,
        },
        u_normalMapY: {
            value: terrainTextures.normalMapY,
        },
        u_normalMapZ: {
            value: terrainTextures.normalMapZ,
        },
        u_roughnessMapX: {
            value: terrainTextures.roughnessMapX,
        },
        u_roughnessMapY: {
            value: terrainTextures.roughnessMapY,
        },
        u_roughnessMapZ: {
            value: terrainTextures.roughnessMapZ,
        },
        u_mapScale: {
            value: 1,
        },
        u_blendExponent: {
            value: 6,
        },
    },
};

const metal_triplanarParams: TriplanarMaterialParams = {
    map: metalTextures.mapX,
    metalness: 1,
    roughness: 0.2,
    uniforms: {
        u_mapY: {
            value: metalTextures.mapY,
        },
        u_mapZ: {
            value: metalTextures.mapZ,
        },
        u_normalMapX: {
            value: metalTextures.normalMapX,
        },
        u_normalMapY: {
            value: metalTextures.normalMapY,
        },
        u_normalMapZ: {
            value: metalTextures.normalMapZ,
        },
        u_roughnessMapX: {
            value: metalTextures.roughnessMapX,
        },
        u_roughnessMapY: {
            value: metalTextures.roughnessMapY,
        },
        u_roughnessMapZ: {
            value: metalTextures.roughnessMapZ,
        },
        u_mapScale: {
            value: 0.5,
        },
        u_blendExponent: {
            value: 6,
        },
    },
};

export const testing_triplanar_MAT = createTriplanarMaterial();
export const terrain_triplanar_MAT = createTriplanarMaterial(terrain_triplanarParams);
export const metal_triplanar_MAT = createTriplanarMaterial(metal_triplanarParams);

export const mirrorMaterial = new MeshStandardMaterial({ metalness: 1, roughness: 0 });

export const triplanarTest = new MeshTriplanarMaterial({
    mapX: terrainTextures.mapX,
    mapY: terrainTextures.mapY,
    mapZ: terrainTextures.mapZ,
    normalMapX: terrainTextures.normalMapX,
    normalMapY: terrainTextures.normalMapY,
    normalMapZ: terrainTextures.normalMapZ,
    roughnessMapX: terrainTextures.roughnessMapX,
    roughnessMapY: terrainTextures.roughnessMapY,
    roughnessMapZ: terrainTextures.roughnessMapZ,
});
