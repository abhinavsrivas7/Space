import { Dimension } from "./Dimension";
import { Sphere } from "./Sphere/Sphere";
import { useState, type JSX } from "react";
import { useFrame } from "@react-three/fiber";
import { useTexture } from "@react-three/drei";

export const Sun = (): JSX.Element => {
    const [glowRadiusDelta, setGlowradiusDelta] = useState<number>(0);

    useFrame(() => {
        const current = Math.random();
        if(current > 0.5) setGlowradiusDelta(current - 0.5);
    });

    return <>
        <Sphere 
            Radius={2} 
            Position={new Dimension(0, 0, 0)} 
            Texture={useTexture(`/textures/sun.png`)} 
        />
        <Sphere
            Radius={1.6 + (glowRadiusDelta * 0.1)}
            Position={new Dimension(0, 0, -0.2)}
            Color="yellow"
            Transparency={{IsTransparent: true, Opacity: 0.06}}
        />
    </>;
};