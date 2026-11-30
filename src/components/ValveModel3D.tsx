import AnatomyModel3D from './AnatomyModel3D'
import type { AnatomyModelConfig } from './AnatomyModel3D'

/* ValveModel3D — the Valve Replacement lesson's 3D explorer. Model: a real
 * aortic valve from a whole-body MRI segmentation (BodyParts3D, DBCLS):
 * the three pocket-shaped cusps — right coronary, left coronary, and
 * non-coronary — shown closed, the way they sit between beats. The mesh is
 * a static segmentation, so it does not open: the 2D lab shows the
 * opening, and this explorer shows the thing itself.
 * Orientation verified visually before labelling (front/side/top renders
 * + marker overlay, valve-src/): the three cusps meet in the middle like
 * a three-pointed star seen from above; anatomical right = model -X. */

const VALVE_CONFIG: AnatomyModelConfig = {
  modelUrl: '/assets/models/valve.glb',
  labels: [
    { name: 'Right coronary cusp', pos: [-0.468, -0.208, -0.425] },
    { name: 'Left coronary cusp', pos: [-0.119, -0.232, 0.815] },
    { name: 'Non-coronary cusp', pos: [0.312, 0.049, -0.348] },
    { name: 'Annulus — the sewn ring', pos: [-0.491, -0.551, 0.686] },
    { name: 'Free edges meet here', pos: [-0.3, 0.093, -0.296] },
  ],
  color: 0xc98a7a,
  roughness: 0.5,
  clearcoat: 0.3,
  envIntensity: 0.85,
  keyIntensity: 1.3,
  mode: 'sway',
  motionLabel: 'Slow turn',
  kicker: '3D EXPLORER · THREE.JS · DRAG TO ROTATE',
  caption:
    'The real thing — a human aortic valve from a body scan, shown closed: three pocket-shaped cusps meeting in the middle, the seal that stops blood falling back into the ventricle. Turn it over and find the ring they hang from — the annulus, the exact ring a surgeon sews the new valve to. The mesh is a static segmentation, so it cannot open: the 2D lab shows the opening, this shows the valve itself.',
  credit:
    '3D model: BodyParts3D, © The Database Center for Life Science · CC BY 4.0 · right/left coronary + non-coronary cusps (FMA7252/7253/7254) · cleaned & optimised for the web',
  home: [1.7, 1.4, 2.9],
  initialRotY: 0.3,
}

export default function ValveModel3D({ bare = false }: { bare?: boolean }) {
  return <AnatomyModel3D config={VALVE_CONFIG} bare={bare} />
}
