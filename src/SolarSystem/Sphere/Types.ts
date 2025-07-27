import type { Texture } from "three";

import { 
    Dimension, 
    type Animation, 
    type Transparency 
} from "../Types";

export type SphereProps = {
    Radius: number;
    Position: Dimension;
    Texture?: Texture;
    Color?: string;
    Animation?: Animation;
    Transparency?: Transparency;
};