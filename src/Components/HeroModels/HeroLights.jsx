import React from 'react'

const HeroLights = () => {
  return (
    <>

    <spotLight 
    position={[2, 5, 6]} 
    angle={0.15} 
    penumbra={1} 
    intensity={2} 
    color="4cc0f0"
     />

     <spotLight 
    position={[-3, 5, 6]} 
    angle={0.4} 
    penumbra={1} 
    intensity={60} 
    color="#9d4edd"
     />

    </>
  )
}

export default HeroLights
