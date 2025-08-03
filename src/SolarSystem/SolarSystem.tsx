import { Sun } from "./Sun";
import type { JSX } from "react";
import { Planet } from "./Planet/Planet";

export const SolarSystem = (): JSX.Element => {
    return <>
        <Sun />
        <Planet 
            PlanetRadius={0.5}
            RevolutionRadius={3}
            Texture="earth.jpg"
            XTilt={0.5}
            key="earth"
        />
        <Planet 
            PlanetRadius={0.5}
            RevolutionRadius={5}
            Texture="mars.jpg"
            XTilt={0}
            key="mars"
        />
        <Planet 
            PlanetRadius={1}
            RevolutionRadius={7}
            Texture="jupiter.jpg"
            XTilt={0}
            key="jupiter"
        />
    </>;
};