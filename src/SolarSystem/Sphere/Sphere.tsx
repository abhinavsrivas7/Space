import { type Mesh } from "three";
import { useRef, type JSX } from "react";
import type { SphereProps } from "./Types";
import { useFrame } from "@react-three/fiber";

export const Sphere = (props: SphereProps): JSX.Element => {
    const meshRef = useRef<Mesh>(null);

    useFrame(() => {
        props.Animation?.Rotation?.AssignTo(meshRef.current?.rotation);
        props.Animation?.Translation?.AssignTo(meshRef.current?.position);
    });

    return <mesh 
        position={props.Position.ToVector()} 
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