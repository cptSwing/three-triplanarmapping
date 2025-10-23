/* map names and their corresponding shader uniform names. mapX is null, since mapX is set to the baseColor 'map' */
const BaseColorMapNames = { mapX: null, mapY: 'u_mapY', mapZ: 'u_mapZ' } as const;
const NormalMapNames = { normalMapX: 'u_normalMapX', normalMapY: 'u_normalMapY', normalMapZ: 'u_normalMapZ' } as const;
const RoughnessMapNames = { roughnessMapX: 'u_roughnessMapX', roughnessMapY: 'u_roughnessMapY', roughnessMapZ: 'u_roughnessMapZ' } as const;

export const AllMapNames = {
    ...BaseColorMapNames,
    ...NormalMapNames,
    ...RoughnessMapNames,
} as const;
