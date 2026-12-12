export const MODEL_URL = `${import.meta.env.BASE_URL}model/scene.gltf`;
export const MODEL_POSITION: [number, number, number] = [0, 0, -100];

export const CAMERA_CONFIG = {
  fov: 30,
  near: 0.1,
  far: 2000,
  position: [0, 200, 900] as [number, number, number],
};

export const LIGHT_ORBIT_RADIUS = 400;
export const LIGHT_ORBIT_SPEED = 1.2;
export const MODEL_ROTATION_LIMIT = Math.PI / 2;
