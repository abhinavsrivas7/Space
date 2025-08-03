import { Color } from "three";
import type { JSX } from "react";
import { Dimension } from "./Dimension";
import { Sphere } from "./Sphere/Sphere";
import { SolarSystem } from "./SolarSystem";
import { useThree } from "@react-three/fiber";

export const Space = (): JSX.Element => {
    const { scene } = useThree();
    scene.background = new Color("black");

    return <>
        {Array.from({length: 200}).map(() => <Sphere 
            Position={new Dimension(
                (Math.random() * 10) * (Math.random() > 0.5 ? 1 : -1),
                (Math.random() * 10) * (Math.random() > 0.5 ? 1 : -1),
                (Math.random() * 10) * (Math.random() > 0.5 ? 1 : -1)
            )} 
            Radius={0.02} 
            Color="white" 
        />)}
        <SolarSystem />
    </>;
};