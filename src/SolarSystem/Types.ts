export class Dimension {
    X: number;
    Y: number;
    Z:number;

    constructor(x: number, y: number, z: number) {
        this.X = x;
        this.Y = y;
        this.Z = z;
    }

    GetVector = (): [x: number, y: number, z: number] => 
        [ this.X, this.Y, this.Z ];
};

export type Animation = {
    Rotation?: Dimension;
    Translation?: Dimension;
};

export type Transparency = {
    IsTransparent: boolean;
    Opacity: number;
};