import { MeshStandardMaterial, MeshStandardMaterialParameters, ShaderChunk, Texture } from 'three';
import triplanarVertexShader from '../lib/shaders/triplanar_VERT_class.glsl';
import triplanarFragmentShaderClass from '../lib/shaders/triplanar_FRAG_class.glsl';
import safeSign from 'glsl-functions/utility/safeSign.glsl';
import triBlend from '../lib/shaders/triBlend.frag';

class MeshTriplanarMaterial extends MeshStandardMaterial {
    _uniforms: TriplanarUniforms = {
        u_mapY: {
            value: null,
        },
        u_mapZ: {
            value: null,
        },
        u_normalMapY: {
            value: null,
        },
        u_normalMapZ: {
            value: null,
        },
        u_roughnessMapY: {
            value: null,
        },
        u_roughnessMapZ: {
            value: null,
        },
        u_mapScale: {
            value: 0.5,
        },
        u_blendExponent: {
            value: 6,
        },
    };

    set mapX(value: Texture | null) {
        this.map = value;
    }

    get mapX() {
        return this.map;
    }

    set mapY(value: Texture | null) {
        this._uniforms.u_mapY.value = value;
    }

    get mapY() {
        return this._uniforms.u_mapY.value;
    }

    set mapZ(value: Texture | null) {
        this._uniforms.u_mapZ.value = value;
    }

    get mapZ() {
        return this._uniforms.u_mapZ.value;
    }

    set normalMapX(value: Texture | null) {
        this.normalMap = value;
    }

    get normalMapX() {
        return this.normalMap;
    }

    set normalMapY(value: Texture | null) {
        this._uniforms.u_normalMapY.value = value;
    }

    get normalMapY() {
        return this._uniforms.u_normalMapY.value;
    }

    set normalMapZ(value: Texture | null) {
        this._uniforms.u_normalMapZ.value = value;
    }

    get normalMapZ() {
        return this._uniforms.u_normalMapZ.value;
    }

    set roughnessMapX(value: Texture | null) {
        this.roughnessMap = value;
    }

    get roughnessMapX() {
        return this.roughnessMap;
    }

    set roughnessMapY(value: Texture | null) {
        this._uniforms.u_roughnessMapY.value = value;
    }

    get roughnessMapY() {
        return this._uniforms.u_roughnessMapY.value;
    }

    set roughnessMapZ(value: Texture | null) {
        this._uniforms.u_roughnessMapZ.value = value;
    }

    get roughnessMapZ() {
        return this._uniforms.u_roughnessMapZ.value;
    }

    constructor(parameters: MeshTriplanarMaterialParameters) {
        const parentParameters: MeshStandardMaterialParameters = {
            map: parameters.mapX,
            normalMap: parameters.normalMapX,
            roughnessMap: parameters.roughnessMapX,
        };

        super(parentParameters);

        for (let key in parameters) {
            const uniformName = 'u_' + key;
            if (uniformName in this._uniforms) {
                this._uniforms[uniformName].value = parameters[key];
            }
        }

        this.customProgramCacheKey = function () {
            return Math.random().toString();
        };

        this.onBeforeCompile = (shader) => {
            Object.keys(this._uniforms).forEach((key) => {
                shader.uniforms[key] = this._uniforms[key];
            });

            shader.vertexShader = shader.vertexShader.replace('void main() {', vertGeneral);

            console.log('%c[MeshTriplanarMaterial]', 'color: #ac5665', `shader.vertexShader :`, shader.vertexShader);

            shader.fragmentShader =
                fragMethods +
                fragUniforms +
                shader.fragmentShader
                    .replace(
                        'void main() {',
                        `void main() {
                    ${fragGeneral}
                    `,
                    )
                    .replace('#include <map_fragment>', fragColor)
                    .replace('#include <roughnessmap_fragment>', fragRoughness)
                    .replace('#include <normal_fragment_maps>', fragNormal);

            console.log('%c[MeshTriplanarMaterial]', 'color: #365aa8', `shader.fragmentShader :`, shader.fragmentShader);
        };
    }
}

export default MeshTriplanarMaterial;

const varyings = `
    varying vec3 vPos;
    `;

const vertGeneral = /* glsl */ `
    void main() {
    `;

const fragUniforms = /* glsl */ `
    uniform sampler2D u_mapY;
    uniform sampler2D u_mapZ;
    uniform sampler2D u_normalMapY;
    uniform sampler2D u_normalMapZ;
    uniform sampler2D u_roughnessMapY;
    uniform sampler2D u_roughnessMapZ;
    uniform float u_mapScale;
    uniform float u_blendExponent;
    `;

const fragMethods = /* glsl */ `
    ${triBlend}
    ${safeSign}
    `;

const fragGeneral = /* glsl */ `
    vec3 blending_factor = triBlend(vNormal, u_blendExponent);

    vec2 uvX = mvPosition.zy * u_mapScale;
    vec2 uvY = mvPosition.xz * u_mapScale;
    vec2 uvZ = mvPosition.xy * u_mapScale;

    // flip mirrored uv's
    vec3 axisSign = safeSign(vNormal);
    uvX.x *= -axisSign.x;
    uvY.x *= -axisSign.y;
    uvZ.x *= axisSign.z;
`;

const fragColor = /* glsl */ `
    #ifdef USE_MAP
        // get color values at texture, blend
        vec3 color_X = texture(map, uvX).rgb * blending_factor.x;
        vec3 color_Y = texture(u_mapY, uvY).rgb * blending_factor.y;
        vec3 color_Z = texture(u_mapZ, uvZ).rgb * blending_factor.z;

        vec3 tp_color = color_X + color_Y + color_Z;
        vec4 sampledDiffuseColor =  vec4(tp_color, opacity);

		#ifdef DECODE_VIDEO_TEXTURE
			sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
		#endif

		// diffuseColor.rgb *= tp_color;
		diffuseColor *= sampledDiffuseColor;

	#endif
`;

const fragRoughness = /* glsl */ `
    float roughnessFactor = roughness;

	#ifdef USE_ROUGHNESSMAP
        // get roughness values at texture, blend
        float roughness_X = texture(roughnessMap, uvX).r * blending_factor.x;
        float roughness_Y = texture(u_roughnessMapY, uvY).r * blending_factor.y;
        float roughness_Z = texture(u_roughnessMapZ, uvZ).r * blending_factor.z;

        // add blended roughness values for each axis, pass to CSM
        float tp_roughness = roughness_X + roughness_Y + roughness_Z;
        roughnessFactor = tp_roughness;
	#endif
`;

const fragNormal = /* glsl */ `
    #ifdef USE_NORMALMAP_OBJECTSPACE
		normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
		#ifdef FLIP_SIDED
			normal = - normal;
		#endif
		#ifdef DOUBLE_SIDED
			normal = normal * faceDirection;
		#endif
		normal = normalize( normalMatrix * normal );
	#elif defined( USE_NORMALMAP_TANGENTSPACE )
	    // get unpacked [-1,1] normal values at texture
        vec3 unpacked_normal_X = unpackRGBToNormal(texture(normalMap, uvX).rgb);
        vec3 unpacked_normal_Y = unpackRGBToNormal(texture(u_normalMapY, uvY).rgb);
        vec3 unpacked_normal_Z = unpackRGBToNormal(texture(u_normalMapZ, uvZ).rgb);

        // flip normal maps' x axis to account for flipped UVs
        unpacked_normal_X.x *= -axisSign.x;
        unpacked_normal_Y.x *= -axisSign.y;
        unpacked_normal_Z.x *= axisSign.z;

        // swizzle world normals to match tangent space and apply ala UDN normal blending
        vec3 tnormalX = vec3(unpacked_normal_X.xy + vNormal.zy, vNormal.x);
        vec3 tnormalY = vec3(unpacked_normal_Y.xy + vNormal.xz, vNormal.y);
        vec3 tnormalZ = vec3(unpacked_normal_Z.xy + vNormal.xy, vNormal.z);

        // swizzle tangent normals to match world normal and blend together, this variable is referenced in CMS's patchMap
        normal = normalize(tnormalX.zyx * blending_factor.x + tnormalY.xzy * blending_factor.y + tnormalZ.xyz * blending_factor.z);
	#elif defined( USE_BUMPMAP )
		normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
	#endif


`;

interface MeshTriplanarMaterialParameters extends Omit<MeshStandardMaterialParameters, 'map' | 'roughnessMap' | 'normalMap'> {
    mapX: Texture;
    mapY: Texture;
    mapZ: Texture;
    normalMapX: Texture;
    normalMapY: Texture;
    normalMapZ: Texture;
    roughnessMapX: Texture;
    roughnessMapY: Texture;
    roughnessMapZ: Texture;
}

type TriplanarUniforms = {
    u_mapY: {
        value: Texture | null;
    };
    u_mapZ: {
        value: Texture | null;
    };
    u_normalMapY: {
        value: Texture | null;
    };
    u_normalMapZ: {
        value: Texture | null;
    };
    u_roughnessMapY: {
        value: Texture | null;
    };
    u_roughnessMapZ: {
        value: Texture | null;
    };

    u_mapScale: {
        value: number;
    };
    u_blendExponent: {
        value: number;
    };
};
