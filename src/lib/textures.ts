import { LinearSRGBColorSpace, RepeatWrapping, SRGBColorSpace, Texture, TextureLoader } from 'three';
import { MapNames } from '../types/types';

const textureLoader = new TextureLoader();

const testTextures = loadTextures({
    mapX: './textures/Testing_basecolorX.png',
    mapY: './textures/Testing_basecolorY.png',
    mapZ: './textures/Testing_basecolorZ.png',
    normalMapX: './textures/Testing_normalX.png',
    normalMapY: './textures/Testing_normalY.png',
    normalMapZ: './textures/Testing_normalZ.png',
    roughnessMapX: './textures/Testing_roughnessX.png',
    roughnessMapY: './textures/Testing_roughnessY.png',
    roughnessMapZ: './textures/Testing_roughnessZ.png',
});

const terrainTextures = loadTextures({
    mapX: './textures/Terrain_basecolorX.png',
    mapY: './textures/Terrain_basecolorY.png',
    mapZ: './textures/Terrain_basecolorZ.png',
    normalMapX: './textures/Terrain_normalX.png',
    normalMapY: './textures/Terrain_normalY.png',
    normalMapZ: './textures/Terrain_normalZ.png',
    roughnessMapX: './textures/Terrain_roughnessX.png',
    roughnessMapY: './textures/Terrain_roughnessY.png',
    roughnessMapZ: './textures/Terrain_roughnessZ.png',
});

const metalTextures = loadTextures({
    mapX: './textures/Metal_basecolorX.png',
    mapY: './textures/Metal_basecolorY.png',
    mapZ: './textures/Metal_basecolorZ.png',
    normalMapX: './textures/Metal_normalX.png',
    normalMapY: './textures/Metal_normalY.png',
    normalMapZ: './textures/Metal_normalZ.png',
    roughnessMapX: './textures/Metal_roughnessX.png',
    roughnessMapY: './textures/Metal_roughnessY.png',
    roughnessMapZ: './textures/Metal_roughnessZ.png',
});

export { testTextures, terrainTextures, metalTextures };

function loadTextures(urls: TextureURls) {
    const textures: Partial<Record<MapNames, Texture>> = {};

    let key: keyof TextureURls;
    for (key in urls) {
        textures[key] = textureLoader.load(urls[key]);
    }

    changeTextureProperties(textures);
    return textures as Record<MapNames, Texture>;
}

function changeTextureProperties(textures: Record<string, Texture>) {
    for (let key in textures) {
        const map = textures[key];
        if (key === 'mapX' || key === 'mapY' || key === 'mapZ') {
            map.colorSpace = SRGBColorSpace;
        } else {
            map.colorSpace = LinearSRGBColorSpace;
        }
        map.wrapS = RepeatWrapping;
        map.wrapT = RepeatWrapping;
    }
}

/* Local types */

type TextureURls = Record<MapNames, string>;
