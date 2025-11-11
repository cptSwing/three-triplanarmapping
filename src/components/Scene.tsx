import { Backdrop, Environment, OrbitControls, RoundedBox, Sphere } from '@react-three/drei';
import { Canvas } from '@react-three/fiber';
import { MathUtils } from 'three';
import { TeapotGeometry } from 'three-stdlib';
import { useMemo } from 'react';
import { metal_triplanar_MAT, mirrorMaterial, terrain_triplanar_MAT, testing_triplanar_MAT, triplanarTest } from '../lib/materials';

const Scene = () => {
    const teapotGeo_Memo = useMemo(() => new TeapotGeometry(2), []);

    return (
        <Canvas shadows={true}>
            <OrbitControls />
            <directionalLight color='white' position={[3, 7, 2]} intensity={1} castShadow target-position={[0, 0, 0]}>
                <orthographicCamera attach='shadow-camera' args={[-12.5, 12.5, 12.5, -12.5]} />
            </directionalLight>
            <directionalLight color='white' position={[-1, 5, 2]} intensity={0.3} target-position={[0, 0, 0]} />
            <directionalLight color='white' position={[0, 3, -3]} intensity={0.5} target-position={[0, 0, 0]} />

            <RoundedBox args={[2.5, 2.5, 2.5]} position={[0, 7.5, 4.5]} radius={0.25} bevelSegments={4} creaseAngle={0.5} material={testing_triplanar_MAT} />

            <Sphere args={[1.5]} position={[-5.5, 4, 0.5]} rotation={[0, MathUtils.degToRad(90), 0]} material={terrain_triplanar_MAT} castShadow />
            <mesh position={[0, 4.5, 0]} rotation={[0, MathUtils.degToRad(-45), 0]} geometry={teapotGeo_Memo} material={terrain_triplanar_MAT} castShadow />
            <RoundedBox
                args={[2.5, 2.5, 2.5]}
                position={[5.5, 4, 0.5]}
                radius={0.2}
                bevelSegments={4}
                creaseAngle={0.5}
                material={terrain_triplanar_MAT}
                castShadow
            />

            <Sphere args={[1.5]} position={[-5.5, 2, 8]} rotation={[0, MathUtils.degToRad(90), 0]} material={metal_triplanar_MAT} castShadow />
            <mesh position={[0, 2.5, 8]} rotation={[0, MathUtils.degToRad(-135), 0]} geometry={teapotGeo_Memo} material={metal_triplanar_MAT} castShadow />
            <RoundedBox
                args={[2.5, 2.5, 2.5]}
                position={[5.5, 2, 8]}
                radius={0.05}
                bevelSegments={4}
                creaseAngle={0.5}
                material={metal_triplanar_MAT}
                castShadow
            />

            <RoundedBox args={[5, 4, 3]} position={[0, 9, -6]} material={mirrorMaterial} />

            <RoundedBox args={[3, 5, 3]} position={[5, 5, 4]} material={triplanarTest} />

            <axesHelper args={[5]} position={[0, 9, -6]} />

            <Backdrop floor={1.5} segments={20} scale={[20, 6, 7]} position={[0, 0, -1]} receiveShadow>
                <meshStandardMaterial color='#353540' />
            </Backdrop>
            <Environment preset='city' background />
        </Canvas>
    );
};

export default Scene;
