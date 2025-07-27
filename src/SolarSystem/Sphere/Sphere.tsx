import { type Mesh } from "three";
import { useRef, type JSX } from "react";
import type { SphereProps } from "./Types";
import { useFrame } from "@react-three/fiber";

export const Sphere = (props: SphereProps): JSX.Element => {
    const meshRef = useRef<Mesh>(null);

    useFrame(() => {
        if(meshRef.current && props.Animation?.Rotation) {
            meshRef.current.rotation.x = props.Animation.Rotation.X;
            meshRef.current.rotation.y = props.Animation.Rotation.Y;
            meshRef.current.rotation.z = props.Animation.Rotation.Z;
        }

        if(meshRef.current && props.Animation?.Translation) {
            meshRef.current.position.x = props.Animation.Translation.X;
            meshRef.current.position.y = props.Animation.Translation.Y;
            meshRef.current.position.z = props.Animation.Translation.Z;
        }
    });

    return <mesh 
        position={props.Position.GetVector()} 
        ref={meshRef}>
        <sphereGeometry args={[props.Radius]} />
        <meshStandardMaterial 
            map={props.Texture ?? null} 
            color={props.Color ?? ''}
            transparent={props.Transparency?.IsTransparent ?? false}
            opacity={props.Transparency?.Opacity ?? 1} 
        />
    </mesh>;
};