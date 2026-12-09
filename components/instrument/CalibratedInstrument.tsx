"use client";

import { ThreeEvent, useFrame, useThree } from "@react-three/fiber";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import AtmosphericField from "./AtmosphericField";
import CrystallineCore from "./CrystallineCore";
import GimbalAssembly from "./GimbalAssembly";
import StudioEnvironment from "./StudioEnvironment";
import { DISCIPLINE_MAP, DisciplineId } from "./types";

interface CalibratedInstrumentProps {
  discipline: DisciplineId;
  lite: boolean;
  still: boolean;
}

export default function CalibratedInstrument({
  discipline,
  lite,
  still,
}: CalibratedInstrumentProps) {
  const preset = DISCIPLINE_MAP[discipline];
  const rootRef = useRef<THREE.Group>(null);
  const { camera, invalidate } = useThree();

  const [hovered, setHovered] = useState(false);
  const dragState = useRef({
    active: false,
    lastX: 0,
    lastY: 0,
    offsetX: 0,
    offsetY: 0,
  });

  // Ensure demand-mode renders refresh when discipline changes
  useEffect(() => {
    invalidate();
  }, [discipline, invalidate]);

  useEffect(() => {
    const onPointerMove = (e: PointerEvent) => {
      if (!dragState.current.active) return;
      const dx = e.clientX - dragState.current.lastX;
      const dy = e.clientY - dragState.current.lastY;
      dragState.current.lastX = e.clientX;
      dragState.current.lastY = e.clientY;
      dragState.current.offsetY = THREE.MathUtils.clamp(
        dragState.current.offsetY + dx * 0.006,
        -1.25,
        1.25
      );
      dragState.current.offsetX = THREE.MathUtils.clamp(
        dragState.current.offsetX + dy * 0.005,
        -0.75,
        0.75
      );
      if (still) invalidate();
    };

    const onPointerUp = () => {
      if (!dragState.current.active) return;
      dragState.current.active = false;
      document.body.style.cursor = "";
    };

    window.addEventListener("pointermove", onPointerMove);
    window.addEventListener("pointerup", onPointerUp);
    window.addEventListener("pointercancel", onPointerUp);
    return () => {
      window.removeEventListener("pointermove", onPointerMove);
      window.removeEventListener("pointerup", onPointerUp);
      window.removeEventListener("pointercancel", onPointerUp);
      document.body.style.cursor = "";
    };
  }, [still, invalidate]);

  const handlePointerDown = (e: ThreeEvent<PointerEvent>) => {
    e.stopPropagation();
    dragState.current.active = true;
    dragState.current.lastX = e.clientX;
    dragState.current.lastY = e.clientY;
    document.body.style.cursor = "grabbing";
  };

  useFrame((state, delta) => {
    if (!rootRef.current) return;
    const dt = Math.min(delta, 0.05);

    const targetZ = lite ? 7.25 : 6.7;
    if (still) {
      camera.position.z = targetZ;
    } else {
      camera.position.z = THREE.MathUtils.damp(camera.position.z, targetZ, 5, dt);
    }

    if (!dragState.current.active) {
      dragState.current.offsetX = THREE.MathUtils.damp(dragState.current.offsetX, 0, 2.2, dt);
      dragState.current.offsetY = THREE.MathUtils.damp(dragState.current.offsetY, 0, 2.2, dt);
    }

    const pointerTiltX = still ? 0 : -state.pointer.y * 0.18;
    const pointerTiltY = still ? 0 : state.pointer.x * 0.24;
    const pointerRollZ = still ? 0 : -state.pointer.x * 0.08;

    rootRef.current.rotation.x = THREE.MathUtils.damp(
      rootRef.current.rotation.x,
      pointerTiltX + dragState.current.offsetX,
      4.5,
      dt
    );
    rootRef.current.rotation.y = THREE.MathUtils.damp(
      rootRef.current.rotation.y,
      pointerTiltY + dragState.current.offsetY,
      4.5,
      dt
    );
    rootRef.current.rotation.z = THREE.MathUtils.damp(
      rootRef.current.rotation.z,
      pointerRollZ,
      4.5,
      dt
    );
  });

  return (
    <>
      <StudioEnvironment
        accentHex={preset.accentHex}
        cobaltIntensity={preset.cobaltIntensity}
        still={still}
      />

      <group
        ref={rootRef}
        onPointerDown={handlePointerDown}
        onPointerOver={() => setHovered(true)}
        onPointerOut={() => setHovered(false)}
      >
        {/* Invisible interactive sphere for effortless pointer & drag capture */}
        <mesh visible={false}>
          <sphereGeometry args={[2.25, 16, 16]} />
          <meshBasicMaterial transparent opacity={0} />
        </mesh>

        <CrystallineCore preset={preset} lite={lite} still={still} hovered={hovered} />
        <GimbalAssembly preset={preset} still={still} hovered={hovered} />
        <AtmosphericField preset={preset} lite={lite} still={still} />
      </group>
    </>
  );
}
