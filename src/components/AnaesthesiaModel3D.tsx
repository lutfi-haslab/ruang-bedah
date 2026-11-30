import AnatomyModel3D from './AnatomyModel3D'
import type { AnatomyModelConfig } from './AnatomyModel3D'

/* AnaesthesiaModel3D — the Anaesthesia lesson's 3D explorer, as a config
 * of the shared AnatomyModel3D viewer. It reuses the Brain lesson's mesh
 * (brain.glb — Nevit Dilmen's MRI reconstruction, CC BY-SA 3.0), but
 * labels the brain by what anaesthesia does to it: the cortex where
 * awareness lives, the lobes whose chatter falls silent, the cerebellum
 * whose movement control is switched off, and the brainstem, whose arousal
 * centres are the switch itself. The true targets — the thalamus and the
 * reticular activating system deep inside, and the GABA-A receptors the
 * drugs bind to all over the brain — are not visible on this external
 * surface; the caption says so, and the 2D lab shows the drug's journey
 * instead. Anchor positions are the Brain lesson's verified on-surface
 * points; +Z is anterior (frontal pole), the cerebellum sits
 * posterior-inferior under the occipital lobe. */

const ANAESTHESIA_CONFIG: AnatomyModelConfig = {
  modelUrl: '/assets/models/brain.glb',
  labels: [
    { name: 'Frontal lobe · awareness fades', pos: [-0.2, 0.55, 0.76] },
    { name: 'Parietal lobe · sensation quiets', pos: [-0.2, 0.93, 0.25] },
    { name: 'Temporal lobe · memory switches off', pos: [0.59, 0.16, 0.18] },
    { name: 'Occipital lobe · vision goes dark', pos: [-0.19, 0.45, -0.73] },
    { name: 'Cerebellum · movement, silenced', pos: [0.01, 0.12, -0.55] },
    { name: 'Brainstem · the arousal switch', pos: [-0.01, -0.42, -0.27] },
  ],
  color: 0xd9a08c,
  roughness: 0.5,
  clearcoat: 0.3,
  envIntensity: 0.8,
  keyIntensity: 1.8,
  mode: 'beat',
  motionLabel: 'Pulse',
  kicker: '3D EXPLORER · THREE.JS · DRAG TO ROTATE',
  caption:
    'The same brain as the Brain lesson — now read as the organ anaesthesia switches off. General anaesthetics work by quieting the cortex, where awareness lives, and the arousal centres of the brainstem, largely by boosting the brain’s own inhibitory GABA signalling. The thalamus and the reticular activating system — the relay and the switchboard of consciousness — lie deep inside and are not visible on this outer surface, and neither are the receptors the drugs bind to; the 2D monitor lab shows what happens inside instead. Watch for the faint pulse — a living brain swells slightly with every heartbeat, asleep or awake.',
  credit:
    '3D model: Nevit Dilmen · CC BY-SA 3.0 · via Wikimedia Commons / NIH 3D · decimated & optimised for the web (same mesh as the Brain lesson)',
  home: [1.9, 0.9, 3.5],
  initialRotY: 0.5,
}

export default function AnaesthesiaModel3D({ bare = false }: { bare?: boolean }) {
  return <AnatomyModel3D config={ANAESTHESIA_CONFIG} bare={bare} />
}
