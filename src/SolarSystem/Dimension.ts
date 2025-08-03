import { Euler, Vector3 } from "three";

export class Dimension {
    X: number;
    Y: number;
    Z:number;

    constructor(x: number, y: number, z: number) {
        this.X = x;
        this.Y = y;
        this.Z = z;
    };

    ToVector = (): Vector3 => new Vector3(this.X, this.Y, this.Z);
    
    AssignTo = (position: Euler | Vector3 | undefined): void => {
        if(position) {
            position.x = this.X;
            position.y = this.Y;
            position.z = this.Z;
        }
    };
};