import { Canvas } from '@react-three/fiber'
import { OrbitControls } from '@react-three/drei'
import { useMediaQuery } from 'react-responsive';
import { Room } from './Room'
import HeroLights from './HeroLights';
import Particles from './Particles'; 

const HeroExperience = () => {
const isTablet = useMediaQuery({ query: '(max-width: 1024px)' });
const isMobile = useMediaQuery({ query: '(max-width: 768px)' });


  return (
    <Canvas camera={{ position: [0, 0, 15], fov: 45 }} >
        

        <OrbitControls 
          enableZoom={false}
          enablePan={false}
          maxDistance={13}
          minDistance={13}
          maxPolarAngle={Math.PI / 2}
          minPolarAngle={Math.PI / 5}
        />
    
        <HeroLights />

        <Particles count={100} />
        <group 
        scale={isMobile ? 0.7 : isTablet ? 0.7 : 0.9}
        position={[0, 0, 0]}
        rotation={[0, -Math.PI / 4, 0]}
        >
         <Room />


        </group>


    </Canvas>
  )
}

export default HeroExperience
