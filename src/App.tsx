import { type JSX } from 'react';
import { Canvas } from '@react-three/fiber';
import { Space } from './SolarSystem/Space';
import { OrbitControls } from '@react-three/drei';

export const App = (): JSX.Element => {
  return <Canvas>
    <ambientLight />
    <OrbitControls />
    <Space />
  </Canvas>;
};
