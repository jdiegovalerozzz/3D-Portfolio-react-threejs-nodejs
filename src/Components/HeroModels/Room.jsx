import { useGLTF } from '@react-three/drei'

export function Room(props) {
  const { nodes, materials } = useGLTF('/models/surveillance_room.glb')
  return (
    <group {...props} dispose={null}>
      <group rotation={[-Math.PI / 2, 0, 0]} scale={0.192}>
        <group rotation={[Math.PI / 2, 0, 0]}>
          <group position={[10.911, -4.451, 11.013]}>
            <mesh geometry={nodes.Object_6.geometry} material={materials.Shading2_cables} />
            <mesh geometry={nodes.Object_7.geometry} material={materials.Shading2_cables} />
            <mesh geometry={nodes.Object_8.geometry} material={materials.Shading2_cables} />
          </group>
          <group position={[10.911, -4.451, 11.013]}>
            <mesh geometry={nodes.Object_10.geometry} material={materials.Shading1} />
            <mesh geometry={nodes.Object_11.geometry} material={materials.Shading1} />
          </group>
          <mesh geometry={nodes.Object_4.geometry} material={materials.material} position={[10.911, -4.451, 11.013]} />
          <mesh geometry={nodes.Object_13.geometry} material={materials.Lumires} position={[10.911, -4.451, 11.013]} />
          <mesh geometry={nodes.Object_15.geometry} material={materials.Shading1} position={[10.911, -4.451, 11.013]} />
        </group>
      </group>
    </group>
  )
}

useGLTF.preload('/models/surveillance_room.glb')
