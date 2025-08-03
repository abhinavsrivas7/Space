import { Dimension } from "../Dimension";
import { Sphere } from "../Sphere/Sphere";
import { useState, type JSX } from "react";
import type { PlanetProps } from "./Types";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

export const Planet = (props: PlanetProps): JSX.Element => {
    const [currentPosition, setCurrentPosition] = useState<Dimension>(
        new Dimension(props.RevolutionRadius, 0, 0)
    );

    const [rotationAndTilt, setRotationAndTilt] = useState<Dimension>(
        new Dimension(props.XTilt, 0.01, 0)
    );

    useFrame((state) => {
        setCurrentPosition(new Dimension(
            props.RevolutionRadius * Math.cos(state.clock.elapsedTime), 
            0, 
            props.RevolutionRadius * Math.sin(state.clock.elapsedTime)
        ));

        setRotationAndTilt(new Dimension(
            props.XTilt,
            rotationAndTilt.Y + 0.01,
            0
        ));
    });
    
    return <Sphere 
        Radius={props.PlanetRadius} 
        Position={new Dimension(props.RevolutionRadius, 0, 0)} 
        Texture={useTexture(`/textures/${props.Texture}`)} 
        Animation={{
            Translation: currentPosition,
            Rotation: rotationAndTilt
        }}
    />;
};