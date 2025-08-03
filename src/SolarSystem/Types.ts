import type { Dimension } from "./Dimension";

export type Animation = {
    Rotation?: Dimension;
    Translation?: Dimension;
};

export type Transparency = {
    IsTransparent: boolean;
    Opacity: number;
};