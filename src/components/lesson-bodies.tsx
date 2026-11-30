import type { ReactNode } from 'react'
import { AnatomyFigure, Callout, DefinitionBox, SpecTable } from './wiki'
import { EkgDivider, FlashCards, Quiz } from './study-tools'
import type { FlashCardData, QuizQuestion } from './study-tools'
import { AppendectomyCaseLab, BloodVesselLab, BrainLab, CabgLab, CardiacCycleLab, CholecystectomyCaseLab, ConductionLab, GiTractLab, IncisionsLab, InstrumentsLab, OperatingRoomLab } from './lesson-labs'
import AirwayLabCard from './AirwayLabCard'
import AnaesthesiaLabCard from './AnaesthesiaLabCard'
import BloodPressureLabCard from './BloodPressureLabCard'
import BrainLabCard from './BrainLabCard'
import EcgLabCard from './EcgLabCard'
import GasExchangeLabCard from './GasExchangeLabCard'
import LiverLabCard from './LiverLabCard'
import LungsLabCard from './LungsLabCard'
import MuscleLabCard from './MuscleLabCard'
import NephronLabCard from './NephronLabCard'
import NeuronLabCard from './NeuronLabCard'
import SkeletonLabCard from './SkeletonLabCard'
import ValveLabCard from './ValveLabCard'

/* ------------------------------------------------------------------ */
/* Complete lesson bodies: Lab → Reading chapter → Check yourself.     */
/* Every available lesson follows this exact anatomy.                  */
/* ------------------------------------------------------------------ */

function BodyShell({
  lab,
  chapterTitle,
  chapter,
  cards,
  questions,
  closing,
}: {
  lab: ReactNode
  chapterTitle: string
  chapter: ReactNode
  cards: FlashCardData[]
  questions: QuizQuestion[]
  closing: ReactNode
}) {
  return (
    <>
      <section aria-label="Interactive lab">
        <h2 className="mb-4 flex items-baseline gap-3 font-display text-[1.4rem] font-extrabold tracking-tight text-ink-950">
          <span className="font-mono text-sm font-normal text-arterial-500">A</span> The lab
        </h2>
        {lab}
      </section>

      <EkgDivider />

      <section aria-label="Reading chapter">
        <h2 className="mb-4 flex items-baseline gap-3 font-display text-[1.4rem] font-extrabold tracking-tight text-ink-950">
          <span className="font-mono text-sm font-normal text-arterial-500">B</span> The reading chapter
        </h2>
        <article className="rounded-[var(--radius-card)] border border-line bg-surface p-6 shadow-[var(--shadow-card)] sm:p-8">
          <h3 className="max-w-2xl font-display text-3xl font-extrabold leading-tight tracking-tight text-ink-950">
            {chapterTitle}
          </h3>
          {chapter}
        </article>
      </section>

      <EkgDivider />

      <section aria-label="Exercises">
        <h2 className="mb-4 flex items-baseline gap-3 font-display text-[1.4rem] font-extrabold tracking-tight text-ink-950">
          <span className="font-mono text-sm font-normal text-arterial-500">C</span> Check yourself
        </h2>
        <h3 className="mb-4 font-display text-lg font-bold tracking-tight text-ink-950">Flashcards — tap to flip</h3>
        <FlashCards cards={cards} />
        <h3 className="mb-4 mt-10 font-display text-lg font-bold tracking-tight text-ink-950">Quick quiz — three questions</h3>
        <Quiz questions={questions} />
      </section>

      <div className="mt-8">{closing}</div>
    </>
  )
}

/* ------------------------- Arteries, veins, capillaries ------------------------- */

export function VesselsLessonBody() {
  return (
    <BodyShell
      lab={<BloodVesselLab />}
      chapterTitle="Three Kinds of Pipe, Three Different Jobs"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              Every blood vessel is a tube, but the three kinds are built for opposite problems.{' '}
              <strong>Arteries</strong> have a pressure problem: blood arrives from the heart in
              pulses, so their walls are thick, elastic, and muscular. They stretch as each pulse
              arrives and recoil between beats, smoothing the flow. Their smaller branches, the{' '}
              <strong>arterioles</strong>, act as taps — by narrowing or widening, they decide how
              much blood each tissue receives and set much of the body&rsquo;s blood pressure.
            </p>
            <p>
              <strong>Capillaries</strong> have a distance problem. Exchange — oxygen out, carbon
              dioxide in, nutrients delivered, waste collected — happens by diffusion, and diffusion
              only works over tiny distances. So the capillary wall is a single layer of cells, the
              vessel is barely wider than a red blood cell, and because there are billions of them,
              their combined width is enormous. Blood slows down inside capillaries precisely
              because the road suddenly becomes very wide in total — and that slowness is the point:
              it buys time for exchange.
            </p>
            <p>
              <strong>Veins</strong> have a gravity problem. By the time blood reaches them, the
              heart&rsquo;s push is mostly spent, yet blood in the legs must climb back uphill. Veins
              answer with wide, thin-walled tubes that hold most of the blood volume, one-way{' '}
              <strong>valves</strong> that stop backflow, and help from the muscles around them —
              every step you take squeezes the deep veins and milks blood toward the heart.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Vessel', 'Wall', 'Defining job']}
              rows={[
                ['Artery', 'Thick, elastic, muscular', 'Carries blood away from the heart under pressure'],
                ['Capillary', 'One cell thick', 'Exchange between blood and tissue'],
                ['Vein', 'Thin, wide lumen, often valved', 'Returns blood to the heart at low pressure'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Endothelium" latin="endothelium">
              The single layer of flat cells lining every blood vessel — and the entire wall of a
              capillary. It is not a passive coating: it controls clotting, vessel tone, and what
              may pass between blood and tissue.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-vessels-gray448.png"
              alt="Gray's Anatomy plate 448: transverse section through a small artery and vein under magnification"
              caption="Real anatomy reference — a small artery and vein cut across and magnified ×350. The artery (left) is almost all wall; the vein is thin-walled with a wide, collapsing lumen — the same contrast the lab above draws as a diagram."
              credit="Gray's Anatomy (1918), plate 448 · Public domain · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Endothelium', latin: 'endothelium', back: 'The one-cell lining of all blood vessels. In capillaries it is the whole wall — the surface across which exchange happens.' },
        { term: 'Arteriole', latin: 'arteriola', back: 'A small muscular artery branch that works like a tap: narrowing raises resistance, widening lets more blood into a tissue.' },
        { term: 'Venous valve', latin: 'valva venosa', back: 'A pair of flaps inside many veins that let blood pass toward the heart and fold shut against backflow.' },
        { term: 'Vasoconstriction', latin: 'vasoconstrictio', back: 'Narrowing of a vessel by contraction of its smooth-muscle wall. The opposite, widening, is vasodilation.' },
      ]}
      questions={[
        {
          q: 'Which vessel has a wall only one cell thick?',
          options: ['Artery', 'Capillary', 'Vein', 'Arteriole'],
          answer: 1,
          why: 'The capillary — its wall is just endothelium, because diffusion across it is the whole job.',
        },
        {
          q: 'Why do veins in the legs need valves?',
          options: [
            'To speed the pulse up',
            'Because pressure is low and blood must not slip back down',
            'To filter the blood',
            'To make the blood blue',
          ],
          answer: 1,
          why: 'Venous pressure is too low to guarantee one-way flow against gravity, so valves block the backflow.',
        },
        {
          q: 'Which vessels act as the taps that control blood distribution and pressure?',
          options: ['Capillaries', 'Venous valves', 'Arterioles', 'The aorta alone'],
          answer: 2,
          why: 'Arterioles — their muscular walls narrow or widen to steer flow and set peripheral resistance.',
        },
      ]}
      closing={
        <Callout kind="key">
          Blood slows down in the capillaries even though each one is tiny — because their combined
          cross-section is the widest part of the whole circuit. Wide total road, slow traffic, time
          to trade.
        </Callout>
      }
    />
  )
}

/* ------------------------------ Lungs and pleura ------------------------------ */

export function LungsLessonBody() {
  return (
    <BodyShell
      lab={<LungsLabCard />}
      chapterTitle="Two Lungs, One Air Supply"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              The lungs sit on either side of the heart, and they are not twins. The{' '}
              <strong>right lung</strong> is wider and has <strong>three lobes</strong>; the{' '}
              <strong>left lung</strong> has <strong>two lobes</strong> and a{' '}
              <strong>cardiac notch</strong> — a bite taken out of its front edge where the heart
              sits. Air reaches them through one shared road: the <strong>trachea</strong> splits at
              its base into two <strong>bronchi</strong>, one entering each lung at the{' '}
              <strong>hilum</strong>, the doorway where bronchi, vessels, and nerves all pass.
            </p>
            <p>
              Each lung is wrapped in the <strong>pleura</strong>, a double membrane with a division
              of labour. The <strong>visceral pleura</strong> clings to the lung surface itself; the{' '}
              <strong>parietal pleura</strong> lines the chest wall and diaphragm. Between them lies
              the <strong>pleural cavity</strong> — not an open space, but a potential one, holding
              only a thin film of fluid. That film does two jobs at once: it lets the lung slide
              frictionlessly as it moves, and it couples the lung to the chest wall, so when the
              chest expands, the lung is pulled open with it.
            </p>
            <p>
              The pulling is done by muscle. The <strong>diaphragm</strong> domes up under the lungs
              at rest; when it contracts, it flattens downward, the chest cavity grows, pressure
              inside falls — and air flows in down the gradient. Relax it, and the elastic lungs
              recoil, pushing air back out. Breathing, mechanically, is just changing the size of a
              box and letting physics move the air — exactly what the lab above lets you play with.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Feature', 'Right lung', 'Left lung']}
              rows={[
                ['Lobes', 'Three (upper, middle, lower)', 'Two (upper, lower)'],
                ['Main bronchus', 'Wider, shorter, steeper', 'Narrower, longer, more angled'],
                ['Landmark', 'Horizontal + oblique fissures', 'Cardiac notch for the heart'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Pleural cavity" latin="cavitas pleuralis">
              The thin, fluid-filled potential space between the visceral and parietal pleura. Its
              fluid film makes the lung follow the chest wall — if air enters this space, the lung
              can peel away and collapse.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-lungs-gray962.png"
              alt="Gray's Anatomy plate 962: the lungs separated and cut away to expose the bronchi and bronchioles"
              caption="Real anatomy reference — the lungs pulled apart and cut to expose the bronchi and bronchioles inside: the branching air-tubes the breathing lab animates, drawn from a real dissection."
              credit="Gray's Anatomy (1918), plate 962 · Public domain · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Pleura', latin: 'pleura', back: 'The double membrane around each lung: visceral layer on the lung, parietal layer on the chest wall, fluid film between them.' },
        { term: 'Hilum', latin: 'hilum pulmonis', back: 'The doorway on the inner side of each lung where the bronchus, pulmonary vessels, and nerves enter and leave.' },
        { term: 'Lobe', latin: 'lobus', back: 'A major division of a lung, separated by fissures: three on the right, two on the left. Each lobe has its own bronchus and blood supply.' },
        { term: 'Diaphragm', latin: 'diaphragma', back: 'The dome-shaped muscle floor of the chest. It contracts and flattens to draw air in, and relaxes into its dome to let air out.' },
      ]}
      questions={[
        {
          q: 'How many lobes does the right lung have?',
          options: ['One', 'Two', 'Three', 'Four'],
          answer: 2,
          why: 'Three — upper, middle, and lower. The left lung has two, plus the cardiac notch.',
        },
        {
          q: 'Which pleural layer lies directly on the lung surface?',
          options: ['Parietal pleura', 'Visceral pleura', 'Pericardium', 'Peritoneum'],
          answer: 1,
          why: 'Visceral = on the organ itself. Parietal = on the surrounding wall.',
        },
        {
          q: 'When the diaphragm contracts, what happens?',
          options: [
            'It domes upward and pushes air out',
            'It flattens downward, the chest expands, and air flows in',
            'It closes the trachea',
            'Nothing — breathing is driven by the lungs themselves',
          ],
          answer: 1,
          why: 'Contraction flattens the dome, enlarging the chest cavity. Pressure falls and air follows the gradient in.',
        },
      ]}
      closing={
        <Callout kind="key">
          The lung has no muscle of its own for breathing in. It inflates because the pleural fluid
          film glues it to the moving chest wall and diaphragm — break that coupling with air in the
          pleural space (a pneumothorax) and the lung collapses away from the wall.
        </Callout>
      }
    />
  )
}

/* ------------------------------- Cardiac cycle ------------------------------- */

export function CardiacCycleLessonBody() {
  return (
    <BodyShell
      lab={<CardiacCycleLab />}
      chapterTitle="One Beat, Four Movements"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              One heartbeat — one <strong>cardiac cycle</strong> — takes about 0.8 seconds at rest,
              and everything in it is driven by pressure. Heart muscle contracts (
              <strong>systole</strong>) or relaxes (<strong>diastole</strong>); pressure rises and
              falls; and the valves, which have no muscles and make no decisions, are simply pushed
              open or shut by whichever side has the higher pressure. Learn the pressures and the
              valves explain themselves.
            </p>
            <p>
              The sequence runs: atria contract to top up the ventricles; the ventricles contract,
              closing the AV valves — that closure is the first heart sound, <strong>S1</strong>, the
              “lub” — and eject blood into the great arteries; the ventricles relax, the semilunar
              valves close to stop the blood falling back — <strong>S2</strong>, the “dub” — and
              finally the AV valves reopen and the ventricles refill, mostly passively, before the
              next beat. Two sounds, four movements, one pressure story.
            </p>
            <p>
              Diastole is not downtime. The left ventricle receives most of its own blood supply{' '}
              <em>during</em> diastole, because during systole its contracting wall squeezes its own
              coronary vessels shut. This is one reason a very fast heart rate is costly: the faster
              the beat, the shorter the diastole — and the less time the heart has to feed itself.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Phase', 'AV valves', 'Semilunar valves']}
              rows={[
                ['Atrial systole', 'Open — topping up', 'Closed'],
                ['Ventricular ejection', 'Closed (S1)', 'Open — blood leaves'],
                ['Early diastole', 'Closed', 'Closed (S2)'],
                ['Filling', 'Open — passive inflow', 'Closed'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Stroke volume" latin="volumen systolicum">
              The amount of blood one ventricle ejects in a single beat — roughly 70 mL at rest.
              Multiply it by heart rate and you get cardiac output, the heart&rsquo;s delivery rate
              per minute.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-cardiac-cycle-openstax.jpg"
              alt="OpenStax diagram of the phases of the cardiac cycle, showing the heart in atrial systole, ventricular systole, and diastole"
              caption="Real anatomy reference — the cardiac cycle as drawn in a standard anatomy textbook: the same phases you stepped through in the lab, shown as one continuous loop with valve states and pressures."
              credit="OpenStax Anatomy & Physiology, fig. 2027 · CC BY 3.0 · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'S1 — “lub”', latin: 'sonus primus', back: 'The first heart sound: the tricuspid and mitral (AV) valves closing as the ventricles begin to contract.' },
        { term: 'S2 — “dub”', latin: 'sonus secundus', back: 'The second heart sound: the aortic and pulmonary (semilunar) valves closing as the ventricles relax.' },
        { term: 'Stroke volume', latin: 'volumen systolicum', back: 'Blood ejected by one ventricle per beat — about 70 mL at rest. Stroke volume × heart rate = cardiac output.' },
        { term: 'Diastole', latin: 'diastole', back: 'The relaxation phase of the cycle. Chambers refill — and the left ventricle’s own coronary supply flows mainly during this phase.' },
      ]}
      questions={[
        {
          q: 'The first heart sound (S1) is the sound of…',
          options: [
            'The semilunar valves opening',
            'The AV valves closing',
            'Blood hitting the aorta wall',
            'The atria contracting',
          ],
          answer: 1,
          why: 'S1 = AV (tricuspid and mitral) valves closing at the start of ventricular systole.',
        },
        {
          q: 'During ventricular ejection, the valves are…',
          options: [
            'AV open, semilunar closed',
            'Both open',
            'AV closed, semilunar open',
            'Both closed',
          ],
          answer: 2,
          why: 'Pressure shuts the AV valves (preventing backflow into the atria) and forces the semilunar valves open.',
        },
        {
          q: 'Why does the left ventricle get much of its own blood flow during diastole?',
          options: [
            'The aorta is closed during systole',
            'Its contracting wall squeezes its own coronary vessels during systole',
            'Coronary arteries only exist on the left',
            'Blood flows backwards in diastole',
          ],
          answer: 1,
          why: 'Systole compresses the vessels inside the left ventricular wall; when the muscle relaxes in diastole, flow resumes.',
        },
      ]}
      closing={
        <Callout kind="key">
          Valves are passive doors. Every opening and closing in this lesson is a pressure
          difference doing the work — the heart&rsquo;s real skill is not moving its valves, but
          timing its pressures.
        </Callout>
      }
    />
  )
}

/* ---------------------------------- CABG ---------------------------------- */

export function CabgLessonBody() {
  return (
    <BodyShell
      lab={<CabgLab />}
      chapterTitle="A Detour for a Blocked Highway"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              A coronary bypass — <strong>CABG</strong>, pronounced “cabbage” — does not remove the
              blockage in a coronary artery. It builds a road around it. A spare vessel, the{' '}
              <strong>graft</strong>, is connected so that blood enters the coronary artery{' '}
              <em>beyond</em> the narrowed segment, re-supplying the heart muscle downstream. The
              plaque stays exactly where it was; the traffic simply stops needing that stretch of
              road.
            </p>
            <p>
              The graft material comes from the patient&rsquo;s own body. The{' '}
              <strong>internal thoracic artery</strong>, running inside the chest wall, can often be
              left attached at its origin and swung down to the heart. The{' '}
              <strong>saphenous vein</strong> from the leg is the classic alternative — it is sewn in
              reversed, so its own one-way valves do not block the new flow. The{' '}
              <strong>radial artery</strong> from the forearm is a third option. The far end of the
              graft is joined to the coronary artery with stitches finer than hair — that join is
              the <strong>anastomosis</strong>, and its quality decides much of the result.
            </p>
            <p>
              Operations vary: many are done with a heart-lung machine while the heart is still
              (“on-pump”), others on the beating heart (“off-pump”); some patients need one graft,
              others three or four in the same operation. What does not vary is the logic you played
              with above — find the starved territory, and give it a new supply line. A bypass
              treats the consequences of narrowed arteries, not the underlying disease, which is
              why medication and risk-factor control remain part of the treatment afterwards.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Graft source', 'Where it comes from', 'Notes']}
              rows={[
                ['Internal thoracic artery', 'Inside the chest wall', 'Often left attached at its origin; known for durability'],
                ['Saphenous vein', 'The leg', 'Sewn in reversed so its valves cannot block the new flow'],
                ['Radial artery', 'The forearm', 'A muscular artery; handled carefully to prevent spasm'],
              ]}
            />
          </div>
          <div className="mt-6">
            <Callout kind="warning" title="Scope of this lesson">
              This lesson explains how a bypass works as a concept. Whether any person needs one —
              or a stent, or medication alone — depends on their arteries, symptoms, and overall
              condition, and belongs to a cardiology and cardiac-surgery team, not a wiki.
            </Callout>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-cabg-grafts.jpg"
              alt="Medical illustration of a heart with three coronary bypass grafts in place: an internal mammary artery graft and two saphenous vein grafts"
              caption="Real anatomy reference — a heart carrying three bypass grafts: the internal mammary artery swung down from the chest wall, and saphenous vein grafts from the aorta, each sewn in beyond a blockage. This is the detour from the lab, drawn from real surgical anatomy."
              credit="Patrick J. Lynch, medical illustrator · CC BY 2.5 · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Anastomosis', latin: 'anastomosis', back: 'A surgical join between two vessels — here, the connection between the graft and the coronary artery beyond the blockage.' },
        { term: 'Graft', latin: 'insitio vascularis', back: 'A vessel used as a replacement pipe. In CABG it is the patient’s own artery or vein, rerouted to carry blood around a blockage.' },
        { term: 'Stenosis', latin: 'stenosis', back: 'An abnormal narrowing of a passage — in a coronary artery, usually caused by atherosclerotic plaque in the wall.' },
        { term: 'Ischemia', latin: 'ischaemia', back: 'Insufficient blood supply to a tissue. Heart muscle downstream of a severe stenosis becomes ischemic, especially when demand rises.' },
      ]}
      questions={[
        {
          q: 'Where is the far end of a bypass graft attached?',
          options: [
            'Into the blockage itself',
            'To the coronary artery beyond the blockage',
            'To the left atrium',
            'Around the aorta, as a band',
          ],
          answer: 1,
          why: 'Beyond (distal to) the narrowing — that is what lets blood re-enter and feed the starved muscle.',
        },
        {
          q: 'What does CABG do to the original plaque?',
          options: [
            'Dissolves it',
            'Removes it with the graft',
            'Leaves it in place and routes blood around it',
            'Crushes it flat, like a stent',
          ],
          answer: 2,
          why: 'A bypass is a detour, not a repair. Crushing plaque flat with a scaffold describes a stent — a different procedure.',
        },
        {
          q: 'Which graft is an artery taken from inside the chest wall?',
          options: ['Saphenous vein', 'Internal thoracic artery', 'Radial artery', 'Jugular vein'],
          answer: 1,
          why: 'The internal thoracic (mammary) artery — it can often stay attached at its origin and be swung down to the heart.',
        },
      ]}
      closing={
        <Callout kind="key">
          The whole operation is one sentence long: find the muscle that is starving, and sew it a
          new supply line past the blockage. Everything else — graft choice, pump or no pump, one
          graft or four — is engineering in service of that sentence.
        </Callout>
      }
    />
  )
}

/* ------------------- Operation case 1: appendicectomy ------------------- */

export function AppendectomyCaseBody() {
  return (
    <BodyShell
      lab={<AppendectomyCaseLab />}
      chapterTitle="The Pain That Moved"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              Every operation begins as a story, and appendicitis tells one of the most reliable
              stories in surgery. It usually starts with a blockage: a small hardened lump of faeces
              (an <strong>appendicolith</strong>) or swollen lymphoid tissue plugs the narrow lumen
              of the appendix. Bacteria multiply behind the blockage, the wall swells, and the organ
              begins to starve and inflame — <strong>acute appendicitis</strong>.
            </p>
            <p>
              The famous moving pain is physiology, not drama. Early on, the stretching appendix is
              served by <em>visceral</em> nerves that report vaguely to the midline — so the patient
              points at the umbilicus. Hours later the inflammation reaches the{' '}
              <em>parietal peritoneum</em>, the lining of the abdominal wall, which has precise
              localising nerves. Now the pain is sharp, and it sits exactly over the appendix, most
              often at <strong>McBurney’s point</strong>. When a patient describes pain that started
              in the middle and moved to the right lower quadrant, surgeons listen very carefully.
            </p>
            <p>
              The <strong>Alvarado score</strong> turns the story into arithmetic: points for
              migrating pain, nausea, tenderness, rebound, fever, and raised white cells. A score of
              7 or more makes appendicitis probable. The operation that answers it —{' '}
              <strong>appendicectomy</strong> (appendectomy in American spelling) — is usually
              laparoscopic: control the mesoappendix and its artery, tie the base, remove the organ,
              and send it to pathology. It is classified as an easy case not because it is trivial,
              but because the decision is clear and the steps are standard. The danger is never the
              operation; it is delay. A perforated appendix turns this tidy case into peritonitis —
              the same operation, a much sicker patient, and a far longer recovery.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Alvarado feature', 'Finding in this case', 'Points']}
              rows={[
                ['Migration of pain', 'Umbilicus → right lower quadrant', '1'],
                ['Anorexia / nausea', 'Nausea, one vomit, no appetite', '1'],
                ['Tenderness (right lower quadrant)', 'Present, with guarding', '2'],
                ['Rebound tenderness', 'Present', '1'],
                ['Fever', '37.9 °C', '1'],
                ['Raised white cells', 'WBC 14.2 with neutrophilia', '2'],
                ['Total', 'Probable appendicitis → theatre', '8 / 10'],
              ]}
            />
          </div>
          <div className="mt-6">
            <Callout kind="warning" title="Scope of this case">
              This is a teaching case with a fictional patient, written to explain how surgeons
              reason and operate. Real abdominal pain has many causes and always needs assessment
              by a clinician in person — a wiki score is never a diagnosis.
            </Callout>
          </div>
          <div className="mt-6 grid gap-6 sm:grid-cols-2">
            <AnatomyFigure
              src="/assets/refs/ref-appendix-gray536.png"
              alt="Gray's Anatomy plate 536: the caecum and vermiform appendix with their arteries, the appendicular artery labelled"
              caption="Real anatomy reference — the caecum and vermiform process (appendix) with their blood supply. Trace the appendicular artery into the mesoappendix: that is the vessel the surgeon seals and divides in step 3 of the operation."
              credit="Gray's Anatomy (1918), plate 536 · Public domain · via Wikimedia Commons"
            />
            <AnatomyFigure
              src="/assets/refs/ref-mcburney.jpg"
              alt="Photograph of a real abdomen marking McBurney's point between the umbilicus and the anterior superior iliac spine"
              caption="Real anatomy reference — McBurney's point (1) on a real abdomen: one third of the way from the anterior superior iliac spine (3) toward the umbilicus (2). This is the spot the examining hand presses in stage 2 of the case."
              credit="Photo: Steven Fruitsmaak · CC BY-SA 3.0 · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'McBurney’s point', latin: 'punctum McBurney', back: 'The surface landmark of the appendix base: one third of the way from the anterior superior iliac spine to the umbilicus. Maximal tenderness here is a classic sign of appendicitis.' },
        { term: 'Appendicolith', latin: 'appendicolithus', back: 'A small hardened stone of faecal material lodged in the appendix lumen. It blocks drainage, drives the inflammation, and predicts a higher risk of perforation.' },
        { term: 'Mesoappendix', latin: 'mesoappendix', back: 'The small fold of peritoneum that suspends the appendix and carries the appendicular artery. In the operation it is sealed and divided before the appendix base is tied.' },
        { term: 'Peritonitis', latin: 'peritonitis', back: 'Inflammation of the peritoneum, the lining of the abdominal cavity — what happens if an inflamed appendix perforates and spills its contents. The complication this case was raced against.' },
      ]}
      questions={[
        {
          q: 'Why does appendicitis pain move from the umbilicus to the right lower quadrant?',
          options: [
            'The appendix physically slides across the abdomen',
            'Early visceral pain is vague and midline; later the inflamed organ irritates the parietal peritoneum, which localises precisely',
            'Gas builds up and pushes the pain downward',
            'The patient only notices the real pain later',
          ],
          answer: 1,
          why: 'Two different nerve systems report in sequence: visceral afferents first (dull, central), then the parietal peritoneum (sharp, localised over the appendix).',
        },
        {
          q: 'An Alvarado score of 8 means…',
          options: [
            'Appendicitis is ruled out',
            'Observe for a week and rescan',
            'Appendicitis is probable — proceed toward surgery',
            'The appendix has already perforated',
          ],
          answer: 2,
          why: 'Scores of 7–10 are the “probable” band. Perforation is a separate finding (imaging, theatre, pathology) — the score itself never states it.',
        },
        {
          q: 'In the operation, why is the mesoappendix divided before the appendix base is tied?',
          options: [
            'It is only a ritual step',
            'It carries the appendicular artery — controlling it first frees the appendix and prevents bleeding',
            'It makes the specimen smaller',
            'It is where the appendicolith sits',
          ],
          answer: 1,
          why: 'The mesoappendix is the appendix’s supply line. Seal and divide it, and the organ is mobile with its blood supply already controlled.',
        },
      ]}
      closing={
        <Callout kind="key">
          The whole case is one chain: blockage → inflammation → a pain that moves → a score that
          convinces → a short operation that removes the problem. Learn to hear the story early,
          because in appendicitis the clock — not the surgery — is the dangerous part.
        </Callout>
      }
    />
  )
}

/* --------------------------- Conduction system --------------------------- */

export function ConductionLessonBody() {
  return (
    <BodyShell
      lab={<ConductionLab />}
      chapterTitle="A Heart That Beats Itself"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              The heart does not wait for orders from the brain. Scattered through it are{' '}
              <strong>pacemaker cells</strong> — muscle cells that have traded contraction for
              rhythm and generate their own electrical impulse, over and over, for a lifetime. The
              fastest of them, the <strong>sinoatrial (SA) node</strong>, sits in the wall of the{' '}
              <strong>right atrium</strong> near the entrance of the superior vena cava and fires
              about 60–100 times a minute at rest. It is the heart&rsquo;s natural pacemaker: every
              normal heartbeat begins there, as a spark that then has to travel.
            </p>
            <p>
              The route matters as much as the spark. The impulse spreads across both atria — the{' '}
              <strong>P wave</strong> on an ECG — and then reaches the{' '}
              <strong>atrioventricular (AV) node</strong>, where it is deliberately held for about{' '}
              <strong>0.12–0.20 seconds</strong>. That pause, the <strong>PR interval</strong>, is
              the key piece of engineering in the whole system: it lets the atria finish emptying
              into the ventricles before the ventricles contract. Without it, atria and ventricles
              would squeeze at the same moment and the top-up would be wasted. Past the node, the
              impulse sprints down the <strong>bundle of His</strong> and its branches and sprays
              out through the <strong>Purkinje fibers</strong>, so both ventricles depolarize — the{' '}
              <strong>QRS complex</strong> — and contract as one.
            </p>
            <p>
              Notice the wiring is tuned, not just connected. The AV node is slow because a pause
              is needed there; the His–Purkinje system is fast because synchrony is needed there.
              And the system has backups: if the SA node fails, the AV node can take over at about
              40–60 beats a minute, and if the AV node fails too, the ventricles fall back on their
              own escape rhythm of roughly 20–40. The brain does not keep the beat — the{' '}
              <strong>autonomic nervous system</strong> only adjusts the tempo, sympathetic speeding
              the SA node up, parasympathetic (vagus) slowing it down.
            </p>
            <p>
              When the wiring breaks, the ECG shows it. In <strong>heart block</strong>, the signal
              is delayed or stopped at the AV node: a first-degree block stretches the PR interval,
              while a complete (third-degree) block disconnects the two halves of the heart entirely
              — the atria keep their own rhythm and the ventricles escape slowly on their own. That
              is the failure the AV block demo in the lab above lets you play with.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Station', 'Where it sits', 'Speed / job']}
              rows={[
                ['SA node', 'Right atrium, near the SVC', '≈ 60–100/min — sets the pace'],
                ['Atrial muscle', 'Both atria', '≈ 1 m/s — spreads the spark (P wave)'],
                ['AV node', 'Floor of the right atrium, by the septum', '≈ 0.05 m/s — the deliberate delay'],
                ['Bundle of His', 'Down the septum', '≈ 2–4 m/s — the expressway'],
                ['Purkinje fibers', 'Through both ventricles', '≈ 2–4 m/s — both ventricles at once'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="PR interval" latin="intervallum PR">
              The time from the start of the P wave to the start of the QRS complex on an ECG —
              normally 0.12–0.20 seconds. It measures the AV nodal delay: the pause that lets the
              ventricles finish filling before they contract.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <Callout kind="warning" title="Scope of this lesson">
              This lesson describes normal conduction and one common failure pattern as concepts. A
              real ECG — its intervals, blocks, and what to do about them — is read by clinicians,
              not by a wiki.
            </Callout>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-conduction-openstax.jpg"
              alt="OpenStax illustration of the heart's conduction system: SA node, AV node, bundle of His, bundle branches, and Purkinje fibres"
              caption="Real anatomy reference — the conduction system drawn on the heart itself: SA node, AV node, the bundle of His, both bundle branches, and the Purkinje network — the wiring the lab traces signal by signal."
              credit="OpenStax Anatomy & Physiology, fig. 2018 · CC BY 3.0 · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'SA node', latin: 'nodus sinuatrialis', back: 'The heart’s natural pacemaker: a cluster of cells in the right atrium that fires on its own, 60–100 times a minute at rest.' },
        { term: 'AV node', latin: 'nodus atrioventricularis', back: 'The gatekeeper between atria and ventricles. It delays the impulse by about 0.12–0.20 seconds so the ventricles finish filling first.' },
        { term: 'Bundle of His', latin: 'fasciculus atrioventricularis', back: 'The fast conducting bundle that carries the impulse from the AV node down the septum, then splits into right and left branches.' },
        { term: 'Purkinje fibers', latin: 'fibrae Purkinje', back: 'The fast distribution network that sprays the impulse through both ventricles, so they contract together in one coordinated squeeze.' },
      ]}
      questions={[
        {
          q: 'Where does a normal heartbeat begin?',
          options: [
            'The AV node',
            'The SA node in the right atrium',
            'The bundle of His',
            'The left ventricle',
          ],
          answer: 1,
          why: 'The sinoatrial node fires on its own, 60–100 times a minute at rest — it is the heart’s natural pacemaker.',
        },
        {
          q: 'Why does the AV node delay the impulse?',
          options: [
            'To let the ventricles finish filling before they contract',
            'To save energy between beats',
            'To let the SA node rest',
            'To slow the blood down',
          ],
          answer: 0,
          why: 'The ~0.12–0.20 s delay (the PR interval) lets the atria finish their top-up. Without it, atria and ventricles would squeeze at once.',
        },
        {
          q: 'Which part of the conduction system carries the impulse fastest?',
          options: [
            'Atrial muscle',
            'The AV node',
            'The bundle of His and the Purkinje fibers',
            'Ventricular muscle',
          ],
          answer: 2,
          why: 'The His–Purkinje system conducts at 2–4 m/s — the expressway that lets both ventricles fire together.',
        },
      ]}
      closing={
        <Callout kind="key">
          The heart&rsquo;s wiring is tuned, not just connected: slow where a pause is needed (the
          AV node), fast where synchrony matters (the His–Purkinje system). Rhythm is not speed —
          it is timing.
        </Callout>
      }
    />
  )
}

/* ----------------------- The airway: nose to alveoli ----------------------- */

export function AirwayLessonBody() {
  return (
    <BodyShell
      lab={<AirwayLabCard />}
      chapterTitle="One Road In, Millions of Roads Out"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              Before a single molecule of oxygen reaches your blood, the air you breathe travels
              through about <strong>23 generations of branching tubes</strong> — from one nose to
              roughly 300 million alveoli. Almost all of that journey is preparation, not exchange:
              everything from the nose to the terminal bronchioles is the{' '}
              <strong>conducting zone</strong>, a road whose job is to deliver air in the right
              condition. Only the last stretch, the <strong>respiratory zone</strong>, actually
              trades gases with the blood.
            </p>
            <p>
              The nose does the conditioning. Its <strong>conchae</strong> — three scroll-shaped
              shelves of bone on each side — force incoming air through narrow, winding passages
              lined with warm, wet mucosa, so the air is heated to near body temperature and
              humidified on the way in. The same mucosa is sticky with mucus, which traps dust,
              pollen, and microbes; <strong>cilia</strong>, tiny beating hairs, then sweep the loaded
              mucus steadily toward the pharynx to be swallowed — the{' '}
              <strong>mucociliary escalator</strong>. Breathe through your mouth and all of this is
              skipped: the air arrives colder, drier, and dirtier, which is why a blocked nose
              leaves your throat raw by morning.
            </p>
            <p>
              The <strong>pharynx</strong> is the crossroads where air and food share one tube, and
              the <strong>larynx</strong> is the guard posted at the fork. When you swallow, the{' '}
              <strong>epiglottis</strong> — a flap of elastic cartilage — folds down over the larynx
              and the vocal folds close, so food is steered into the esophagus instead of the
              airway. The larynx earns its other name, the voice box, because those same folds
              vibrate as air passes, turning breath into sound. Below it, the{' '}
              <strong>trachea</strong> keeps the road open with its C-shaped cartilage rings, and at
              the <strong>carina</strong> the road forks into the two main bronchi — the right one
              wider, shorter, and steeper, which is why inhaled objects almost always land on the
              right.
            </p>
            <p>
              Then the tree takes over. Each bronchus divides again and again, the tubes getting
              narrower while their <em>total</em> cross-section grows — so the air slows down, the
              way a river slows as it spreads into a delta. That slowness matters: by the time air
              reaches the alveoli it is barely moving, which gives diffusion time to work. The
              alveoli themselves are the payoff — about 300 million sacs, each about 0.2–0.3 mm
              across, with a combined surface of roughly 70 square metres, wrapped in capillaries.
              Across walls one cell thick, oxygen slips into the blood and carbon dioxide slips out.
              A film of <strong>surfactant</strong> keeps the sacs from sticking shut at the end of
              each breath out.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Station', 'Size', 'Job']}
              rows={[
                ['Nasal cavity', 'a few mm between the conchae', 'Warm, moisten, and filter the air'],
                ['Pharynx', '≈ 12 cm long', 'Shared passage — route air down, food across'],
                ['Larynx', '≈ 4–5 cm long', 'Make sound; guard the airway when swallowing'],
                ['Trachea', '≈ 18–20 mm across', 'Hold the airway open with cartilage rings'],
                ['Main bronchi', '≈ 10–12 mm across', 'Split the air, right and left'],
                ['Bronchioles → alveoli', '≤ 1 mm → ≈ 0.2 mm', 'Deliver air slowly; exchange gases'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Mucociliary escalator" latin="scala mucociliaris">
              The conveyor belt of the airways: a layer of sticky mucus that traps dust and microbes,
              carried steadily upward by millions of beating cilia toward the pharynx, where it is
              swallowed. It is the airway’s self-cleaning system — and the reason a smoker’s morning
              cough exists: smoke paralyses the cilia, so the mucus has to be coughed out instead.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-airway-gray994.png"
              alt="Gray's Anatomy plate 994: a sagittal section through the nose, mouth, pharynx, and larynx, with the conchae, epiglottis, vocal folds, and trachea labelled"
              caption="Real anatomy reference — a sagittal section through the nose, mouth, pharynx, and larynx: the upper airway the lab traces, with the conchae, the epiglottis, the vocal folds, and the top of the trachea all labelled from a real dissection."
              credit="Gray's Anatomy (1918), plate 994 · Public domain · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Carina', latin: 'carina tracheae', back: 'The keel-shaped ridge at the base of the trachea where it splits into the two main bronchi. Touching it triggers a violent cough — the airway’s last alarm.' },
        { term: 'Epiglottis', latin: 'epiglottis', back: 'A flap of elastic cartilage that folds down over the larynx when you swallow, steering food into the esophagus instead of the airway.' },
        { term: 'Conchae', latin: 'conchae nasales', back: 'Curved shelves of bone inside the nasal cavity. They force incoming air through narrow, warm, moist passages so it is conditioned before it reaches the lungs.' },
        { term: 'Surfactant', latin: 'surfactans', back: 'A soap-like film of lipids and proteins coating the alveoli. It lowers surface tension so the tiny sacs do not collapse at the end of each breath out.' },
      ]}
      questions={[
        {
          q: 'What do the nasal conchae do to incoming air?',
          options: [
            'They close the airway when you swallow',
            'They force it through narrow, warm, moist passages so it is conditioned',
            'They produce the voice',
            'They filter blood before it reaches the lungs',
          ],
          answer: 1,
          why: 'The conchae turn the nasal cavity into a winding, warm, wet corridor — air leaves it near body temperature, humidified, and with dust trapped in mucus.',
        },
        {
          q: 'Why do inhaled objects usually end up in the right lung?',
          options: [
            'The left bronchus is blocked by the heart',
            'The right main bronchus is wider, shorter, and more vertical',
            'Air only flows to the right side',
            'The right lung has more lobes',
          ],
          answer: 1,
          why: 'The right main bronchus is the straighter continuation of the trachea — an object falling down the airway follows the wider, steeper path.',
        },
        {
          q: 'What keeps the trachea from collapsing when you breathe in?',
          options: [
            'The pleura pulling it open',
            'Muscles squeezing it from outside',
            'C-shaped rings of hyaline cartilage in its wall',
            'Air pressure from the lungs alone',
          ],
          answer: 2,
          why: 'Sixteen to twenty C-shaped cartilage rings act like the ribs of a hose, holding the windpipe open while the esophagus expands behind the open back of each C.',
        },
      ]}
      closing={
        <Callout kind="key">
          The airway is a filter, a heater, and a humidifier before it is a pipe — and a branching
          tree before it is a destination. Only at the very end, in the alveoli, does the air
          finally meet the blood.
        </Callout>
      }
    />
  )
}

/* ------------------- Surgical instruments ------------------- */

export function InstrumentsLessonBody() {
  return (
    <BodyShell
      lab={<InstrumentsLab />}
      chapterTitle="Eight Tools That Do Almost Everything"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              Walk into any operating room in the world and the scene on the tray is recognisable:
              a few dozen steel instruments, laid out in order on a green cloth. There are thousands
              of specialised instruments in the catalogues, but almost every operation is performed
              with a small cast of generalists — and they sort neatly by verb. Some{' '}
              <strong>cut</strong>, some <strong>clamp</strong>, some <strong>grasp</strong>, some{' '}
              <strong>hold the wound open</strong>, and one exists purely to <strong>sew</strong>.
              Learn the verbs and the tray stops being a pile of metal and becomes a sentence you
              can read.
            </p>
            <p>
              The cutting pair is the <strong>scalpel</strong> and the <strong>scissors</strong>. The
              scalpel — a handle with a disposable blade — makes the incision, cutting with the
              belly of the blade in a single stroke. Scissors continue the work inside: stout{' '}
              <strong>Mayo scissors</strong> for tough tissue, fine <strong>Metzenbaum scissors</strong>{' '}
              for delicate structures. Every cut creates the next problem, though: cut vessels
              bleed, and the wound keeps trying to close.
            </p>
            <p>
              Bleeding is answered by the <strong>haemostat</strong>, a clamp whose jaws lock with a
              ratchet — click, and the vessel stays shut without anyone squeezing. Holding tissue is
              the forceps family&rsquo;s work, and the family splits by temperament.{' '}
              <strong>Tissue forceps</strong> are tweezers held like a pen: no lock, no crush, just
              the surgeon&rsquo;s own pressure. The <strong>Allis forceps</strong> is the opposite —
              a locking clamp with teeth, built for a grip that never slips on tissue that is being
              removed anyway. Between them sits the golden rule of grasping: the gentler the tissue&rsquo;s
              future, the gentler the tool allowed to touch it.
            </p>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-instruments-tray.jpg"
              alt="A real set of surgical instruments — scalpel, scissors, forceps, clamps, and a probe — laid out on green surgical cloth in a steel tray"
              caption="Real instruments reference — a basic surgical set laid out on the green cloth, exactly as the scrub nurse arranges it: scalpel, scissors, forceps, and clamps in working order (a circumcision set — the same general instruments used across surgery)."
              credit="Photo by Dan Bollinger · CC BY-SA 4.0 · via Wikimedia Commons"
            />
          </div>
          <div className="prose-wiki mt-6 max-w-3xl">
            <p>
              Seeing is the <strong>retractor</strong>&rsquo;s department: its right-angled blade
              hooks the wound edges apart and holds them, turning a slit into a workspace. Beside
              it, <strong>sponge forceps</strong> grip folded gauze so the sponge — never a finger —
              mops blood and paints antiseptic inside the sterile field. And when the work is done,
              the <strong>needle holder</strong> closes the story: short, cross-hatched jaws built
              to drive a curved needle through tissue in an arc, stitch by stitch.
            </p>
            <p>
              One ritual guards the whole cast: <strong>the count</strong>. Before the operation,
              before closing, and at the end, the scrub nurse and circulating nurse count
              instruments, sponges, and sharps aloud, together, against the number recorded at the
              start. If the count is wrong, the wound is not closed until the missing item is
              found. Steel is easy to leave behind in a body cavity, and a retained sponge or
              instrument is one of surgery&rsquo;s classic never-events — prevented not by memory,
              but by arithmetic spoken out loud.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Instrument', 'Family', 'Defining job']}
              rows={[
                ['Scalpel', 'Cutting', 'Makes the incision with the belly of the blade'],
                ['Mayo scissors', 'Cutting', 'Cuts tough tissue, sutures, and dressings'],
                ['Haemostat', 'Clamping', 'Locks onto vessels to stop bleeding'],
                ['Tissue forceps', 'Grasping', 'Steadies tissue gently, held like a pen'],
                ['Allis forceps', 'Grasping', 'Toothed locking grip on tissue being removed'],
                ['Retractor', 'Exposing', 'Holds the wound open to create a workspace'],
                ['Sponge forceps', 'Exposing', 'Grips gauze to mop and prep inside the field'],
                ['Needle holder', 'Suturing', 'Drives the curved needle, stitch by stitch'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Mayo stand">
              The height-adjustable tray table that stands over the patient, holding the
              instruments currently in use within the surgeon&rsquo;s reach. Everything on it is
              inside the sterile field — one touch from unsterile hands and the field is broken.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <Callout kind="info">
              Many instruments carry the names of the surgeons who designed them — Kelly, Mayo,
              Allis, Adson. In theatre, tools are asked for by name, often by a silent open hand
              alone: the scrub nurse reads the hand, and the right instrument lands in it, handle
              first, ready to use.
            </Callout>
          </div>
        </>
      }
      cards={[
        { term: 'Scalpel', latin: 'scalpellum', back: 'The cutting tool: a handle plus a disposable blade. It cuts with the belly of the blade in one smooth stroke — the No. 10 blade makes most skin incisions.' },
        { term: 'Haemostat', latin: 'forceps haemostatica', back: 'A locking clamp for blood vessels. Its ratchet clicks shut and holds without squeezing. It crushes what it grips, so it never holds a needle and never clamps tissue that must survive.' },
        { term: 'Needle holder', latin: 'porta acus', back: 'Short, blunt, cross-hatched jaws made to grip a curved suture needle without it rotating. Driving a needle with a haemostat instead is the classic beginner mix-up — it damages both instruments.' },
        { term: 'The count', latin: 'numeratio instrumentorum', back: 'Instruments, sponges, and sharps are counted aloud before the operation, before closing, and at the end. A wrong count stops the closing until the missing item is found.' },
      ]}
      questions={[
        {
          q: 'A small vessel starts bleeding in the wound. Which instrument stops it precisely?',
          options: [
            'The Allis forceps',
            'The haemostat',
            'The sponge forceps',
            'The retractor',
          ],
          answer: 1,
          why: 'The haemostat is the locking clamp: it snaps onto the vessel and its ratchet holds it shut until the vessel can be tied off. The Allis would shred it, and the sponge forceps only mops.',
        },
        {
          q: 'Why must a suture needle be driven with a needle holder rather than a haemostat?',
          options: [
            'The needle holder is longer, so it reaches deeper',
            'Its short, cross-hatched jaws grip the needle without rotating or damaging it',
            'Haemostats are never sterile enough for sutures',
            'The needle holder cuts the thread afterwards',
          ],
          answer: 1,
          why: 'A needle holder is built for exactly one grip: short blunt jaws with a cross-hatched face that stop the curved needle twisting mid-stitch. A haemostat\'s fine jaws and ratchet are damaged by the needle — and the needle by them.',
        },
        {
          q: 'During the closing count, one sponge is missing. What happens next?',
          options: [
            'The wound is closed anyway; sponges dissolve',
            'It is noted in the chart and the operation continues',
            'The wound stays open while the team recounts and searches the field',
            'The anaesthetist is asked to check the chart',
          ],
          answer: 2,
          why: 'A retained sponge is a never-event. The count is repeated and the field, drapes, and floor are searched; the wound is not closed until the sponge is found or imaging proves it is not inside the patient.',
        },
      ]}
      closing={
        <Callout kind="key">
          The tray looks like a hundred tools, but it speaks four verbs — cut, clamp, hold, sew.
          Master those, plus the arithmetic of the count, and you can follow almost any operation
          ever performed.
        </Callout>
      }
    />
  )
}

/* ------------------------- The GI tract, end to end ------------------------- */

/* Note: this lesson has no 3D explorer. A search of Wikimedia Commons
 * (2026-11-18) found no openly licensed 3D model of the human digestive
 * tract — the Visible Human STL series covers liver, lung, heart, larynx,
 * kidney, eye, knee, and bronchi, but no stomach or intestine — so the
 * lesson ships with its animated 2D lab only. */

export function GiTractLessonBody() {
  return (
    <BodyShell
      lab={<GiTractLab />}
      chapterTitle="Nine Metres of Tube, One Long Job"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              The digestive tract is, at its simplest, one continuous tube about{' '}
              <strong>nine metres long</strong>, running from mouth to anus. Food enters at one
              end, and what the body cannot use leaves at the other — but between those two ends
              the tube changes character completely, station by station. The mouth chews, the
              esophagus carries, the stomach churns and acidifies, the small intestine absorbs,
              the large intestine reclaims water, and the rectum waits. Same tube, six different
              jobs.
            </p>
            <p>
              Underneath the variety, the wall is built the same way everywhere, in four layers.
              The <strong>mucosa</strong> lines the inside and does the secreting and absorbing;
              the <strong>submucosa</strong> beneath it carries blood vessels and nerves; the{' '}
              <strong>muscularis</strong> — two sheets of smooth muscle, one circular, one
              lengthwise — squeezes the tube in the waves of <strong>peristalsis</strong>; and
              the <strong>serosa</strong> wraps the outside. Each station specialises the same
              four-layer plan: the stomach adds a third muscle layer for churning, the small
              intestine folds its mucosa into millions of villi for absorption, the colon grows
              a huge bacterial population.
            </p>
            <p>
              Two controls run the whole journey. The first is peristalsis itself — a wave of
              contraction behind the food and relaxation ahead of it, so the bolus is always
              being handed forward, from the esophagus all the way to the rectum. The second is
              a series of <strong>sphincters</strong>, rings of muscle that act as gates: the
              lower esophageal sphincter keeps acid in the stomach, the pyloric sphincter
              meters chyme into the small intestine a squirt at a time, the ileocecal valve
              stops colonic bacteria washing back upstream, and the anal sphincters guard the
              exit. When a sphincter fails, the symptom names the gate — heartburn is a lower
              esophageal sphincter that will not stay shut.
            </p>
            <p>
              The tract does not work alone. Three helper organs feed into it: the{' '}
              <strong>liver</strong> makes bile, which the <strong>gallbladder</strong> stores and
              releases to emulsify fats into droplets small enough for enzymes to attack; and
              the <strong>pancreas</strong> pours in enzymes that finish digesting proteins,
              starches, and fats, plus bicarbonate to neutralise the stomach acid arriving from
              above. Without them, the small intestine could not do its job — which is why
              gallstones and pancreatitis are digestive diseases, even though neither organ is
              part of the tube itself.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Station', 'Length', 'Main job']}
              rows={[
                ['Mouth', '—', 'Chew food; saliva starts starch digestion'],
                ['Esophagus', '≈ 25 cm', 'Carry the bolus down by peristalsis'],
                ['Stomach', '≈ 25–30 cm', 'Churn with acid and pepsin; make chyme'],
                ['Small intestine', '≈ 6–7 m', 'Digest and absorb almost all nutrients'],
                ['Large intestine', '≈ 1.5 m', 'Reclaim water and salts; host the microbiome'],
                ['Rectum', '≈ 12–15 cm', 'Store stool until defecation'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Peristalsis" latin="peristalsis">
              The wave of coordinated muscle contraction that moves food along the gut: the
              circular muscle squeezes shut behind the bolus while the muscle ahead of it
              relaxes, so the food is handed forward one segment at a time. It is a reflex —
              you cannot start or stop it by will — and it runs the whole nine metres, from the
              esophagus to the rectum.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-gi-tract-ruiz.png"
              alt="A labelled diagram of the whole human digestive system: mouth, salivary glands, pharynx, esophagus, liver, gallbladder, stomach, pancreas, small intestine, large intestine, appendix, and anus"
              caption="Real anatomy reference — the whole digestive system, labelled from mouth to anus, with the helper organs in place: liver and gallbladder above the stomach, pancreas tucked behind it, and the appendix hanging from the caecum. Compare it with the lab above — the same road, drawn as a map instead of a journey."
              credit="Mariana Ruiz (LadyofHats) · Public domain · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Peristalsis', latin: 'peristalsis', back: 'A wave of muscle contraction behind the food and relaxation ahead of it, handing the bolus forward segment by segment. It is a reflex — you cannot will it to start or stop.' },
        { term: 'Chyme', latin: 'chymus', back: 'The creamy, acidic soup the stomach produces after two to four hours of churning food with gastric juice. It is squirted into the small intestine a little at a time.' },
        { term: 'Villi', latin: 'villi intestinales', back: 'Millions of tiny finger-like projections lining the small intestine. Together with the folds beneath them and the microvilli on each cell, they expand the absorbing surface to roughly 30 square metres.' },
        { term: 'Sphincter', latin: 'sphincter', back: 'A ring of muscle that acts as a gate between two parts of the tract — opening to let food pass, closing to stop it flowing back. The lower esophageal sphincter guards the stomach; heartburn is its failure.' },
      ]}
      questions={[
        {
          q: 'Where is almost all nutrient absorption done?',
          options: [
            'The stomach',
            'The small intestine',
            'The large intestine',
            'The esophagus',
          ],
          answer: 1,
          why: 'The small intestine — its villi give it roughly 30 square metres of absorbing surface, and it receives bile and pancreatic enzymes to finish digestion first.',
        },
        {
          q: 'What is the pH inside a working stomach?',
          options: [
            'About 7, neutral',
            'About 5, mildly acidic',
            'About 1.5–2, strongly acidic',
            'About 9, alkaline',
          ],
          answer: 2,
          why: 'Gastric juice is hydrochloric acid at about pH 1.5–2 — strong enough to kill most microbes and activate pepsin, which is why the stomach lining needs its protective mucus coat.',
        },
        {
          q: 'What does the large intestine mainly take back from the gut contents?',
          options: [
            'Glucose and amino acids',
            'Water and salts',
            'Bile and pancreatic enzymes',
            'Oxygen',
          ],
          answer: 1,
          why: 'Water and salts. By the time food reaches the colon, the nutrients are already absorbed; the colon’s job is recovery — which is why losing its water in diarrhoea causes dehydration so fast.',
        },
      ]}
      closing={
        <Callout kind="key">
          Digestion is mostly plumbing with chemistry: one tube, four layers, a wave that
          never stops, gates that open one at a time, and helpers standing outside the tube
          feeding in bile and enzymes. Follow the bolus and you have followed the whole story.
        </Callout>
      }
    />
  )
}

/* ------------------------- The Liver and Gallbladder ------------------------- */

export function LiverLessonBody() {
  return (
    <BodyShell
      lab={<LiverLabCard />}
      chapterTitle="The Body's Chemical Factory"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              The liver is the largest internal organ in the body — about{' '}
              <strong>1.5 kilograms</strong> in an adult, tucked under the diaphragm in the
              right upper corner of the abdomen, mostly hidden behind the ribs. It is a
              wedge: the <strong>right lobe</strong> is the big one, roughly five sixths of
              the mass, and the <strong>left lobe</strong> tapers to a thin point toward the
              midline. The seam between them, the <strong>falciform ligament</strong>, is
              visible on the front of the organ — a fold of peritoneum that once carried the
              umbilical vein, and whose lower edge survives as the round ligament. Most of
              the liver is wrapped in peritoneum, but one patch on its back — the{' '}
              <strong>bare area</strong> — presses directly against the diaphragm, with no
              covering at all.
            </p>
            <p>
              What makes the liver strange is its plumbing. It has <strong>two</strong> blood
              supplies: the <strong>hepatic artery</strong>, bringing oxygen-rich blood from
              the aorta, and the <strong>portal vein</strong>, bringing about three quarters
              of the total — blood that has just drained from the gut, loaded with the
              nutrients of your last meal and anything else the intestine absorbed. That
              blood does not go to the heart first. It goes through the liver first, and the
              liver decides what the rest of the body is allowed to see. Inside, the organ
              is a honeycomb of <strong>lobules</strong>, hexagonal units about a millimetre
              across: at each corner a portal triad (a branch of the portal vein, a branch
              of the hepatic artery, and a bile duct), and in the centre a vein that collects
              the blood after it has flowed past the hepatocytes through sieve-like{' '}
              <strong>sinusoids</strong>. Blood that leaves the lobules drains through the{' '}
              <strong>hepatic veins</strong> into the inferior vena cava, and only then to
              the heart.
            </p>
            <p>
              The work the hepatocytes do with that blood is the liver's whole reason for
              existing. They store glucose as <strong>glycogen</strong> after a meal and
              release it between meals, keeping blood sugar steady. They build the plasma
              proteins — <strong>albumin</strong>, which holds fluid in the bloodstream, and
              most of the <strong>clotting factors</strong>. They detoxify: ammonia from
              protein breakdown is converted to <strong>urea</strong> for the kidneys to
              excrete, and drugs and alcohol are broken down. They store{' '}
              <strong>vitamin B12</strong>, iron, and vitamins A and D. And they make{' '}
              <strong>bile</strong> — roughly 800 to 1,000 millilitres a day — which flows
              the opposite way through the lobule, out through the ducts, to the gallbladder
              and the gut.
            </p>
            <p>
              The <strong>gallbladder</strong> is not a factory but a warehouse: a
              pear-shaped pouch holding 30 to 50 millilitres, tucked into a fossa on the
              liver's underside. Between meals it fills with bile, drawing water out until
              the bile is up to ten times more concentrated. When fatty food reaches the
              small intestine, the gut releases the hormone cholecystokinin, the gallbladder
              contracts, and bile shoots down the common bile duct into the duodenum, where
              its salts break fat into droplets small enough for enzymes to attack. And the
              liver has one more trick no other internal organ shares: cut away part of it,
              and the remainder <strong>regrows</strong> to full size — which is why a
              healthy person can donate part of their liver to someone else and both end up
              with a whole one.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Structure', 'Where it is', 'What it does']}
              rows={[
                ['Right lobe', 'Under the right ribs', 'About five sixths of the liver’s mass'],
                ['Left lobe', 'Toward the midline', 'Smaller; tapers to a point'],
                ['Falciform ligament', 'Front of the liver, between the lobes', 'The seam between them; remnant of the umbilical vein'],
                ['Porta hepatis', 'On the liver’s underside', 'The gateway — portal vein and hepatic artery in, common hepatic duct out'],
                ['Hepatic lobule', 'Everywhere — the liver is built of them', 'The functional unit: hepatocytes around sinusoids, central vein in the middle'],
                ['Gallbladder', 'In a fossa on the liver’s underside', 'Stores and concentrates bile; releases it when fat arrives'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Hepatocyte" latin="hepatocytus">
              The liver cell — and the cell that does nearly all of the liver’s work. A
              hepatocyte takes up nutrients and toxins from the blood flowing past it in the
              sinusoids, stores glucose as glycogen, builds plasma proteins, converts ammonia
              to urea, breaks down drugs and alcohol, and secretes bile into the canaliculi
              between neighbouring cells. About 80% of the liver’s mass is hepatocytes.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-liver-gray1086.png"
              alt="Gray's Anatomy plate 1086: the inferior (visceral) surface of the liver, labelled — left and right lobes, gallbladder, quadrate and caudate lobes, portal vein, hepatic artery, and common bile duct"
              caption="Real anatomy reference — the liver from underneath, its visceral surface: the gallbladder (green) sitting in its fossa, the porta hepatis with the hepatic artery, portal vein, and common bile duct, and the quadrate and caudate lobes between them. Compare it with the lab above — the same organ, drawn as a map instead of a factory."
              credit="Gray's Anatomy (1918), plate 1086 · Public domain · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Hepatocyte', latin: 'hepatocytus', back: 'The liver cell. It takes up nutrients and toxins from the blood in the sinusoids, stores glucose as glycogen, builds plasma proteins, converts ammonia to urea, breaks down drugs and alcohol, and secretes bile.' },
        { term: 'Portal vein', latin: 'vena portae hepatis', back: 'The vein that carries nutrient-rich blood from the gut to the liver — about 75% of the liver’s blood supply. Everything absorbed from the intestine passes through the liver before it can reach the rest of the body.' },
        { term: 'Bile', latin: 'bilis', back: 'A green-yellow fluid made by hepatocytes from cholesterol, bile salts, and bilirubin. Stored and concentrated in the gallbladder, it is released into the duodenum to emulsify fats into droplets enzymes can attack.' },
        { term: 'Gallbladder', latin: 'vesica biliaris', back: 'A pear-shaped pouch holding 30–50 mL, tucked into a fossa on the liver’s underside. It makes nothing — it stores bile, concentrates it up to ten times, and squeezes it out when fatty food arrives in the gut.' },
      ]}
      questions={[
        {
          q: 'Which vessel brings most of the liver’s blood?',
          options: [
            'The hepatic artery',
            'The hepatic vein',
            'The portal vein',
            'The inferior vena cava',
          ],
          answer: 2,
          why: 'The portal vein — about 75% of the liver’s blood. It carries nutrient-rich blood straight from the gut, so the liver can sort it before it reaches the rest of the body.',
        },
        {
          q: 'What does the gallbladder actually do?',
          options: [
            'It makes bile',
            'It stores and concentrates bile',
            'It filters the blood',
            'It makes digestive enzymes',
          ],
          answer: 1,
          why: 'It stores and concentrates bile — the liver makes the bile. The gallbladder draws water out until the bile is up to ten times more concentrated, then squeezes it out when fat arrives in the duodenum.',
        },
        {
          q: 'After blood has passed through a liver lobule, where does it go next?',
          options: [
            'Back into the portal vein',
            'Into the central vein, then the hepatic veins and the inferior vena cava',
            'Into the bile ducts',
            'Into the gallbladder',
          ],
          answer: 1,
          why: 'Blood flows from the portal triads at the lobule’s corners, through the sinusoids past the hepatocytes, to the central vein — then out via the hepatic veins into the inferior vena cava and on to the heart.',
        },
      ]}
      closing={
        <Callout kind="key">
          The liver is the body’s checkpoint: everything absorbed from the gut passes
          through it before it is allowed into the general circulation. Two blood supplies
          in, one cleaned stream out — and a side product, bile, that the gallbladder
          stores until the next fatty meal calls for it.
        </Callout>
      }
    />
  )
}

/* ------------------------- The Brain: Lobes and Landmarks ------------------------- */

export function BrainLessonBody() {
  return (
    <BodyShell
      lab={<BrainLabCard />}
      chapterTitle="Four Lobes, One Map, and a Switchboard Inside"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              The brain weighs about <strong>1.4 kilograms</strong> — roughly 2% of body mass —
              yet burns about <strong>20% of the body&rsquo;s energy</strong>, and it does so
              with about <strong>86 billion neurons</strong> wired together by something like
              100 trillion connections. Most of that mass is the <strong>cerebrum</strong>, the
              big folded dome: two hemispheres, split by the longitudinal fissure, joined
              underneath by the <strong>corpus callosum</strong>, a thick band of fibres that
              lets the halves talk. The outside of each hemisphere is the{' '}
              <strong>cerebral cortex</strong>, a sheet of grey matter only 2–4 millimetres
              thick — folded into ridges (<strong>gyri</strong>) and grooves (
              <strong>sulci</strong>) so that a sheet the size of a newspaper page fits inside
              the skull. The folding is the point: more cortex in the same skull.
            </p>
            <p>
              The cortex is not one uniform sheet but a map, divided into{' '}
              <strong>four lobes</strong> by the sulci that cross it. The{' '}
              <strong>frontal lobe</strong> sits at the front, behind the forehead: it plans,
              decides, holds back — and along its back edge runs the strip that moves the body,
              the primary motor cortex. The <strong>parietal lobe</strong> sits behind the
              central sulcus: its front strip feels touch, temperature, and pain, and the rest
              of it maps where your limbs are without you looking. The{' '}
              <strong>temporal lobe</strong> sits below the lateral sulcus: it hears, it
              understands words, and buried deep inside it the hippocampus lays down new
              memories. The <strong>occipital lobe</strong>, the smallest, sits at the back
              and does almost nothing but see — the primary visual cortex turns the retina&rsquo;s
              signals into the world you look at. The borders are real landmarks you can
              find on any brain: the <strong>central sulcus</strong> between frontal and
              parietal, the <strong>lateral sulcus</strong> above the temporal lobe.
            </p>
            <p>
              Under the cerebrum, the rest of the brain does the jobs the lobes cannot. The{' '}
              <strong>cerebellum</strong> — the &ldquo;little brain&rdquo; tucked under the
              occipital lobe — never starts a movement, but it polishes every one: timing,
              balance, and the smoothness you only notice when it is gone. The{' '}
              <strong>brainstem</strong> — midbrain, pons, and medulla — is the stalk the
              whole brain sits on: every signal between brain and body passes through it, and
              it runs the jobs you cannot stop, breathing and heartbeat among them. And deep
              in the middle sits the <strong>thalamus</strong>, the switchboard: almost every
              sense knocks on it first, and it routes each signal to exactly the patch of
              cortex that knows what to do with it. Smell is the only sense that skips the
              queue.
            </p>
            <p>
              The lab above follows one signal through the whole map: a touch on the fingertip
              climbs the spinal cord, passes the brainstem, is relayed by the thalamus, and
              lands on the sensory strip of the parietal lobe — where it becomes a feeling.
              The frontal lobe answers on the motor strip, and the command races back down
              to pull the hand away. Both strips are body maps, and both are distorted the
              same way: the fingers and lips take up far more cortex than the back or the
              legs, because that is where the receptors — and the dexterity — are densest.
              Damage a patch of the map and you lose exactly that patch&rsquo;s job, which is
              why neurologists read symptoms the way you would read a map: find the missing
              function, find the lobe.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Structure', 'Landmark that bounds it', 'What it does']}
              rows={[
                ['Frontal lobe', 'Central sulcus behind it', 'Plans, decides, holds back; the motor strip moves the body; Broca’s area speaks'],
                ['Parietal lobe', 'Central sulcus in front, lateral sulcus below', 'The sensory strip feels touch and pain; maps where the limbs are'],
                ['Temporal lobe', 'Lateral sulcus above it', 'Hears; Wernicke’s area understands words; the hippocampus makes memories'],
                ['Occipital lobe', 'Parieto-occipital sulcus in front', 'Sees — the primary visual cortex at the very back of the brain'],
                ['Cerebellum', 'Under the occipital lobe', 'Polishes movement: timing, coordination, balance'],
                ['Brainstem', 'The stalk under the cerebrum', 'All traffic between brain and body; breathing and heartbeat run here'],
                ['Thalamus', 'Deep in the middle, under the cortex', 'The switchboard — relays almost every sense to the right patch of cortex'],
                ['Corpus callosum', 'Between the two hemispheres', 'The fibre bridge that lets the left and right halves talk to each other'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Cerebral cortex" latin="cortex cerebri">
              The outer sheet of the cerebrum — grey matter, 2–4 millimetres thick, folded
              into gyri and sulci so that roughly a newspaper page of it fits inside the
              skull. It is where sensation becomes perception, where decisions are made, and
              where movement is commanded. Everything under it — thalamus, brainstem,
              cerebellum — exists to feed it signals and carry out its orders.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-brain-openstax-lobes.jpg"
              alt="OpenStax figure of the lobes of the cerebral cortex: a lateral view of the brain with the frontal, parietal, temporal, and occipital lobes coloured and labelled, with the central sulcus, precentral and postcentral gyri, and lateral sulcus marked"
              caption="Real anatomy reference — the four lobes as a map, coloured and labelled: frontal in front, parietal behind the central sulcus, temporal below the lateral sulcus, occipital at the back — with the precentral gyrus (movement) and postcentral gyrus (feeling) straddling the central sulcus, exactly as the lab above shows them. Compare it with the lab — the same landmarks, drawn as a map instead of a journey."
              credit="OpenStax, Anatomy and Physiology 2e, Figure 13.7 “Lobes of the Cerebral Cortex” · CC BY 4.0 · via openstax.org"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Neuron', latin: 'neuron', back: 'The brain’s signalling cell: about 86 billion of them, each with branches (dendrites) that listen and one long fibre (the axon) that talks. Neurons do not touch — they pass signals across tiny gaps called synapses.' },
        { term: 'Sulcus', latin: 'sulcus', back: 'A groove in the folded cortex — the valleys between the ridges (gyri). The big sulci are landmarks: the central sulcus divides frontal from parietal lobe, the lateral sulcus marks the top of the temporal lobe.' },
        { term: 'Thalamus', latin: 'thalamus', back: 'The egg-shaped relay station deep in the middle of the brain. Almost every sense passes through it on the way to the cortex, which routes each signal to exactly the patch that knows what to do with it. Smell is the only exception.' },
        { term: 'Corpus callosum', latin: 'corpus callosum', back: 'The thick band of about 200 million fibres joining the two cerebral hemispheres, so the halves can share what each one knows. Cut it, and the two halves start working — and answering — on their own.' },
      ]}
      questions={[
        {
          q: 'Which sulcus separates the frontal lobe from the parietal lobe?',
          options: [
            'The lateral sulcus',
            'The central sulcus',
            'The longitudinal fissure',
            'The parieto-occipital sulcus',
          ],
          answer: 1,
          why: 'The central sulcus — it runs diagonally across the top of the hemisphere. The motor strip sits just in front of it (frontal side), the sensory strip just behind it (parietal side).',
        },
        {
          q: 'Which structure relays almost all sensory signals to the cortex?',
          options: [
            'The cerebellum',
            'The corpus callosum',
            'The thalamus',
            'The medulla',
          ],
          answer: 2,
          why: 'The thalamus — the brain’s switchboard, buried deep under the cortex. Every sense except smell passes through it before reaching the patch of cortex that handles it.',
        },
        {
          q: 'Which lobe holds the primary visual cortex?',
          options: [
            'The frontal lobe',
            'The parietal lobe',
            'The temporal lobe',
            'The occipital lobe',
          ],
          answer: 3,
          why: 'The occipital lobe, at the very back of the brain — the smallest lobe, and almost entirely devoted to turning the retina’s signals into sight.',
        },
      ]}
      closing={
        <Callout kind="key">
          The brain is a map, and the sulci are its borders: every patch of cortex has one
          job, and the landmarks tell you which patch you are looking at. Follow a signal
          from fingertip to thalamus to cortex and back, and you have followed the whole
          story — sensation in, decision made, movement out.
        </Callout>
      }
    />
  )
}

/* ------------------- Operation case 2: cholecystectomy ------------------- */

export function CholecystectomyCaseBody() {
  return (
    <BodyShell
      lab={<CholecystectomyCaseLab />}
      chapterTitle="The Pain That Kept Coming Back"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              This patient’s story has two chapters, and telling them apart is the whole diagnosis.
              For months she had <strong>biliary colic</strong>: a gallstone would drift into the
              neck of the gallbladder and briefly block the cystic duct, the gallbladder would
              squeeze against the blockage — pain — and then the stone would fall back, the duct
              would drain, and within the hour everything settled. Colic is a plumbing spasm: severe,
              but it leaves no inflammation behind, no fever, and normal blood tests. This time the
              stone did not fall back. Impacted in the cystic duct, it trapped bile inside; the wall
              swelled, its blood supply suffered, bacteria joined in — and colic became{' '}
              <strong>acute cholecystitis</strong>, an inflamed organ that will not settle on its own.
            </p>
            <p>
              <strong>Murphy’s sign</strong> is that inflammation made palpable. The gallbladder hangs
              from the underside of the liver, just below the right ribs. When the patient breathes
              in deeply, the diaphragm pushes the liver — and the gallbladder riding on it — downward,
              straight onto the examiner’s waiting hand. A healthy gallbladder slides past without
              complaint; an inflamed one collides, hurts sharply, and the patient catches her breath
              and stops inspiring. The sign is the organ reporting its own tenderness.
            </p>
            <p>
              The <strong>Tokyo Guidelines</strong> turn the diagnosis into three groups of evidence:
              local signs (Murphy’s sign, right-upper-quadrant pain, tenderness or a palpable mass),
              systemic inflammation (fever, raised CRP, raised white cell count), and imaging
              (gallstones with a thickened wall, pericholecystic fluid, a positive sonographic
              Murphy). One finding from each group makes the diagnosis definite — and this case has
              findings in all three, several times over.
            </p>
            <p>
              Why not simply cool it down with antibiotics and operate later, at leisure? Because
              antibiotics treat the flare, not the stone. The impacted stone stays, attacks recur —
              often within weeks — and the delayed operation is frequently the harder one, dissected
              through tissue scarred by repeated inflammation. For a patient fit for anaesthesia, the
              Tokyo Guidelines favour <strong>early laparoscopic cholecystectomy</strong> during the
              same admission: remove the gallbladder while the anatomy is still readable.
            </p>
            <p>
              The operation’s danger zone is <strong>Calot’s triangle</strong> (the hepatocystic
              triangle), bordered by the cystic duct, the common hepatic duct, and the edge of the
              liver. Through or near it pass the cystic artery and, in a significant minority of
              people, variant bile ducts and arteries that do not read the textbook. The defence is
              the <strong>Critical View of Safety</strong>, Strasberg’s discipline from 1995: before
              anything is clipped, the triangle is cleared of fat and fibrous tissue, the lower
              gallbladder is lifted off the liver bed, and the surgeon must see{' '}
              <em>exactly two</em> structures entering the gallbladder — the cystic duct and the
              cystic artery. Nothing else may be divided, because nothing else has been proven.
            </p>
            <p>
              The feared complication explains the ritual. <strong>Bile duct injury</strong> —
              clipping or dividing the common bile duct after mistaking it for the cystic duct — is
              rarely a slip of the hand; it is almost always an error of identification, the duct
              looking exactly like what the surgeon expected to see. Its consequences are severe:
              leaking bile, strictures, repeated procedures, sometimes major reconstructive surgery.
              The Critical View exists to make identity a demonstrated fact rather than an
              assumption — and when the view cannot be achieved, the professional move is to bail
              out: drain the gallbladder, remove only part of it, or convert to open surgery. Pride
              is not a structure in Calot’s triangle.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Tokyo Guidelines group', 'Criterion', 'Finding in this case']}
              rows={[
                ['Local signs', 'Murphy’s sign', 'Positive — the breath catches on deep inspiration'],
                ['Local signs', 'RUQ pain / tenderness / mass', '18 hours of constant right-upper-quadrant pain, tender'],
                ['Systemic signs', 'Fever', '38.4 °C'],
                ['Systemic signs', 'Raised inflammatory markers', 'WBC 13.6, CRP 118'],
                ['Imaging', 'Gallstones, thickened wall (≥ 4 mm)', 'Multiple stones, wall 5 mm'],
                ['Imaging', 'Pericholecystic fluid / sonographic Murphy', 'Rim of fluid present; probe tenderness positive'],
                ['Verdict', 'One finding from each group', 'Definite acute cholecystitis'],
              ]}
            />
          </div>
          <div className="mt-6">
            <Callout kind="warning" title="Scope of this case">
              This is a teaching case with a fictional patient, written to explain how surgeons
              reason and operate. Real right-upper-abdominal pain has many causes and always needs
              assessment by a clinician in person — a wiki score is never a diagnosis.
            </Callout>
          </div>
          <div className="prose-wiki mt-6 max-w-3xl">
            <p>
              Ultrasound was this case’s first-line scan — fast, free of radiation, and superb at
              finding stones and a thickened wall. But medicine owns several ways of seeing inside
              the body, and each one sees a different truth. The three real scans below — a CT
              slice, a chest radiograph, and an MRI — show what each method would, and would
              not, tell the team looking after this patient.
            </p>
          </div>
          <div className="mt-6 grid gap-6 md:grid-cols-3">
            <AnatomyFigure
              src="/assets/refs/scan-ct-abdomen.png"
              alt="Axial CT scan of a normal abdomen and pelvis"
              caption="Body scan — CT (computed tomography) builds the body as a stack of cross-section slices: fast, detailed, and the scan reached for when the diagnosis is uncertain or a complication such as perforation or an abscess is suspected. Here ultrasound answered first; CT is the trouble-shooter standing behind it."
              credit="CT: Mikael Häggström, M.D. · CC0 · via Wikimedia Commons"
            />
            <AnatomyFigure
              src="/assets/refs/scan-xray-chest.png"
              alt="Chest X-ray (radiograph) of the thorax"
              caption="Body scan — a plain X-ray is a single projection shadow: excellent for chest and bone, but almost blind to the gallbladder. Most gallstones share the density of the soft tissue around them — only the calcified minority show up — which is why this is not the gallbladder test."
              credit="Radiograph: Cecco · Public domain · via Wikimedia Commons"
            />
            <AnatomyFigure
              src="/assets/refs/scan-mri-brain.png"
              alt="Sagittal MRI scan of a human brain (T1 FLAIR)"
              caption="Body scan — MRI builds images from magnetic fields and radio waves: no ionising radiation, and the finest soft-tissue contrast of the three. In gallbladder medicine its variant MRCP turns that contrast onto the bile ducts themselves, mapping them when a stone is suspected of escaping into the common bile duct."
              credit="MRI: Osirinisaboon · CC0 · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Murphy’s sign', latin: 'signum Murphy', back: 'Inspiratory arrest when the examiner’s hand, pressed under the right costal margin, meets the descending inflamed gallbladder as the patient breathes in. A positive sign points to gallbladder inflammation.' },
        { term: 'Calot’s triangle', latin: 'trigonum cystohepaticum', back: 'The hepatocystic triangle, bordered by the cystic duct, the common hepatic duct, and the edge of the liver. The cystic artery runs inside it — and variant ducts and arteries hide there too. It is the dissection field of cholecystectomy, and the place where misidentification happens.' },
        { term: 'Critical View of Safety', latin: 'visus criticus securitatis', back: 'Strasberg’s safety standard, proven before anything is clipped: (1) Calot’s triangle cleared of fat and fibrous tissue, (2) the lower gallbladder separated from the liver bed, (3) exactly two structures seen entering the gallbladder — the cystic duct and the cystic artery.' },
        { term: 'Biliary colic', latin: 'colica biliaris', back: 'Pain from a gallstone temporarily obstructing the cystic duct: severe right-upper-quadrant pain, often after fatty meals, that settles completely within about six hours — no fever, no inflammation. Pain that persists with fever is no longer colic; it is cholecystitis.' },
      ]}
      questions={[
        {
          q: 'What separates this attack from her months of biliary colic?',
          options: [
            'The pain is under the right ribs instead of the left',
            'Colic settles within hours and leaves no inflammation; this pain persisted 18 hours with fever and raised inflammatory markers — the gallbladder wall itself is now inflamed',
            'Colic is caused by gallstones, cholecystitis is not',
            'She vomited during this attack',
          ],
          answer: 1,
          why: 'A stone briefly stuck is colic; a stone impacted in the cystic duct with an inflamed wall is acute cholecystitis. Duration plus systemic inflammation is the dividing line.',
        },
        {
          q: 'Why must the Critical View of Safety be achieved before anything is clipped?',
          options: [
            'It makes the operation faster',
            'It is a traditional pause with no practical purpose',
            'It proves the structures about to be divided enter the gallbladder — the catastrophic error in this operation is mistaking the common bile duct for the cystic duct and dividing it',
            'The clips only grip properly after the view is achieved',
          ],
          answer: 2,
          why: 'Bile duct injury is almost always an identification error, not a slip of the hand. The Critical View makes identity a demonstrated fact — and if it cannot be achieved, the safe move is to bail out, never to guess.',
        },
        {
          q: 'A stone is now suspected inside the common bile duct. Which scan maps the bile ducts?',
          options: [
            'A plain abdominal X-ray',
            'MRCP — the MRI variant that images the bile and pancreatic ducts',
            'A chest X-ray',
            'A CT scan of the chest',
          ],
          answer: 1,
          why: 'MRCP uses MRI sequences that make static fluid — bile — glow, drawing a map of the whole duct system with no incision and no injected dye. Plain X-rays barely show gallstones at all, and only the calcified minority.',
        },
      ]}
      closing={
        <Callout kind="key">
          Appendicitis is a race against the clock; cholecystectomy is a test of identification.
          The medium case in one line: the operation is safe when the surgeon proves what each
          structure is before dividing anything.
        </Callout>
      }
    />
  )
}

/* ------------------------- Neurons and the Synapse ------------------------- */

export function NeuronLessonBody() {
  return (
    <BodyShell
      lab={<NeuronLabCard />}
      chapterTitle="One Cell, One Spark — and 86 Billion of Them"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              Every thought you have ever had, every memory, every flinch from a hot stove, is
              a chain of sparks jumping between cells. The cell that carries the spark is the{' '}
              <strong>neuron</strong> — and the whole nervous system, all 86 billion of them, is
              built from variations on one shape: branches that listen, a body that decides, one
              long fibre that talks, and a hand-off at the end. Learn this one cell and you have
              the alphabet of the entire brain.
            </p>
            <p>
              The listening branches are the <strong>dendrites</strong>. They bristle with
              synapses from other neurons, and each incoming signal arrives as a small{' '}
              <strong>graded potential</strong> — a slight rise or fall in voltage that fades as
              it travels. The <strong>soma</strong>, the cell body, adds them all up: excitation
              against inhibition, signals close together in time and space reinforcing each
              other. This is <strong>summation</strong>, and it happens at the{' '}
              <strong>axon hillock</strong>, the trigger zone where the axon leaves the soma.
            </p>
            <p>
              If the summed voltage crosses about <strong>−55 mV</strong>, the hillock fires an{' '}
              <strong>action potential</strong>: voltage-gated sodium channels fly open, sodium
              rushes in, and the membrane voltage shoots to about <strong>+30 mV</strong> in
              roughly a millisecond, then potassium channels open and drag it back down — with a
              brief overshoot below resting level, the refractory period, during which the cell
              cannot fire again. The spike is <strong>all or nothing</strong>: a stronger
              stimulus never makes a bigger spike, only more spikes, more often. That is why
              the code of the nervous system is written in frequency, not amplitude.
            </p>
            <p>
              The spike then travels the <strong>axon</strong>, and how fast it travels depends
              on insulation. Most long axons are wrapped in <strong>myelin</strong> — fatty
              segments laid down by Schwann cells outside the brain and cord, and by
              oligodendrocytes inside it. Myelin stops the current leaking out through the
              membrane, so the spike is reborn only at the bare gaps between segments, the{' '}
              <strong>nodes of Ranvier</strong>, jumping from node to node in what is called{' '}
              <strong>saltatory conduction</strong> — up to 100 metres per second. Strip the
              myelin away, as multiple sclerosis does, and the same spike crawls at about 1 m/s,
              rebuilt at every point along the fibre. Speed, in the nervous system, is mostly
              insulation.
            </p>
            <p>
              At the end of the axon, the spike reaches the <strong>synaptic terminals</strong>,
              the boutons. Calcium rushes in, vesicles full of{' '}
              <strong>neurotransmitter</strong> fuse with the membrane and spill their contents
              into the <strong>synaptic cleft</strong> — a gap about 20 nanometres wide. The
              chemical drifts across, binds receptors on the next neuron, and opens its channels:
              the signal is electrical again. Neurons never touch each other. Everything you
              experience is a chain of these hand-offs — electricity, chemistry, electricity —
              repeated across some 100 trillion synapses.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Structure', 'What it is', 'What it does']}
              rows={[
                ['Dendrites', 'Branching processes off the soma', 'Listen — collect graded potentials from other neurons’ synapses'],
                ['Soma', 'The cell body, with the nucleus', 'Adds the signals up; makes the proteins the cell runs on'],
                ['Axon hillock', 'The trigger zone where the axon starts', 'Decides: cross −55 mV and the cell fires, or it stays silent'],
                ['Axon', 'One long fibre, up to a metre in places', 'Carries the action potential away from the soma'],
                ['Myelin sheath', 'Fatty insulation in segments', 'Stops the signal leaking; makes conduction up to 100× faster'],
                ['Node of Ranvier', 'Bare gap between myelin segments', 'Rebuilds the spike, node after node — saltatory conduction'],
                ['Synaptic terminal', 'Bouton at the axon’s end', 'Releases neurotransmitter into the cleft when the spike arrives'],
                ['Synaptic cleft', 'The ~20 nm gap between neurons', 'Where the chemical message crosses from one cell to the next'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Action potential" latin="potentia actionis">
              A brief, all-or-none reversal of the membrane voltage — from the resting
              potential of about −70 mV up to about +30 mV and back, in roughly a millisecond.
              It is triggered at the axon hillock when summation crosses threshold, travels
              unchanged down the axon, and ends by releasing neurotransmitter at the synapse.
              Every signal in the nervous system is a train of these identical spikes; what
              varies is how often they come.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-neuron-openstax.jpg"
              alt="OpenStax figure of a neuron: an irregular cell body with a purple nucleus, branching dendrites on the left, a long axon to the right wrapped in segments of myelin sheath with nodes of Ranvier between them, and branched synaptic terminals at the end"
              caption="Real anatomy reference — the neuron as a textbook draws it: dendrites listening on the left, the soma with its nucleus in the middle, the long axon wrapped in myelin segments with bare nodes of Ranvier between them, and the branched terminals at the end. The lab above follows exactly this shape — and the 3D explorer shows the same cell as it really looks, mapped from electron-microscope slices."
              credit="OpenStax, Anatomy and Physiology 2e, Figure 12.8 “The Neuron” · CC BY 4.0 · via openstax.org"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Neuron', latin: 'neuron', back: 'The signalling cell of the nervous system: about 86 billion of them. Dendrites listen, the soma adds the signals up, the axon carries the spike, and the synapse hands it on — chemically — to the next cell.' },
        { term: 'Action potential', latin: 'potentia actionis', back: 'The all-or-none spike: membrane voltage shooting from −70 mV to about +30 mV in a millisecond when the axon hillock crosses threshold. Always the same size — stronger stimuli make more spikes, not bigger ones.' },
        { term: 'Myelin sheath', latin: 'vagina myelinica', back: 'Fatty insulation wrapped around the axon in segments. It stops the signal leaking out, so the spike jumps from node to node — up to 100 m/s instead of about 1 m/s. Made by Schwann cells outside the brain and cord, oligodendrocytes inside it.' },
        { term: 'Synapse', latin: 'synapsis', back: 'The hand-off between two neurons: the spike triggers vesicles to spill neurotransmitter into a ~20 nm cleft, and the chemical opens channels on the next cell. Neurons never touch — every signal crosses this gap.' },
      ]}
      questions={[
        {
          q: 'What happens at the axon hillock when the summed signal crosses about −55 mV?',
          options: [
            'The neuron releases neurotransmitter',
            'An action potential fires — all or nothing',
            'The myelin sheath is rebuilt',
            'The dendrites grow new branches',
          ],
          answer: 1,
          why: 'The hillock is the trigger zone. Cross threshold and voltage-gated sodium channels open, firing a full action potential; stay below it and nothing happens at all. The spike is always the same size.',
        },
        {
          q: 'Why does myelin make conduction so much faster?',
          options: [
            'It makes the axon thicker, so more current fits',
            'It stops the signal leaking out, so the spike jumps node to node',
            'It adds extra sodium channels along the axon',
            'It shortens the axon',
          ],
          answer: 1,
          why: 'Myelin insulates the axon, so the current cannot leak out through the membrane — the spike is reborn only at the nodes of Ranvier. That saltatory conduction reaches ~100 m/s, against ~1 m/s in a bare axon.',
        },
        {
          q: 'What crosses the synaptic cleft?',
          options: [
            'An action potential, travelling directly',
            'Sodium ions through a gap junction',
            'Neurotransmitter, released from vesicles',
            'The axon itself, reaching across',
          ],
          answer: 2,
          why: 'The cleft is a ~20 nm gap the spike cannot cross electrically. The spike triggers vesicles to spill neurotransmitter, the chemical drifts across, and it opens channels on the next neuron — electricity, then chemistry, then electricity again.',
        },
      ]}
      closing={
        <Callout kind="key">
          One cell, one rule: listen on the dendrites, add it up in the soma, fire at the
          hillock if the sum crosses threshold, jump the myelinated axon node to node, and hand
          the message on chemically at the synapse. Everything the brain does — every memory,
          every movement, every word — is this five-step journey, repeated 86 billion times.
        </Callout>
      }
    />
  )
}

/* ------------------------- The skeleton: 206 bones ------------------------- */

export function SkeletonLessonBody() {
  return (
    <BodyShell
      lab={<SkeletonLabCard />}
      chapterTitle="206 Bones, One Frame — and Every One Earns Its Place"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              Count the bones in an adult and you get <strong>206</strong> — no more, no less,
              in almost every healthy adult. But the number is not the point. The point is the
              division of labour: the skeleton is two skeletons in one. The{' '}
              <strong>axial skeleton</strong> — skull, spine, and rib cage, 80 bones — is the
              central pillar: it protects the brain, the spinal cord, the heart, and the lungs,
              and it carries the weight. The <strong>appendicular skeleton</strong> — shoulders,
              arms, pelvis, and legs, 126 bones — is the machinery bolted onto the pillar: it
              moves you, lifts things, and walks you around.
            </p>
            <p>
              Bone looks dead — dry, white, still — but living bone is anything but. It is a
              tissue that rebuilds itself constantly: <strong>osteoclasts</strong> dissolve old
              bone and <strong>osteoblasts</strong> lay down new bone, so your whole skeleton is
              replaced roughly once a decade. That is why a broken bone can heal, why astronauts
              lose bone in weightlessness, and why the load in the lab above matters: bone
              grows stronger exactly where it is loaded, and weaker where it is not.
            </p>
            <p>
              The spine is the most honest example. Twenty-four vertebrae stack into a column
              that is strong enough to carry the trunk and flexible enough to bend, twist, and
              absorb a landing — because the vertebrae are separated by{' '}
              <strong>intervertebral discs</strong>, pads of cartilage with a jelly centre that
              squash a fraction of a millimetre with every step. The discs are also why you are
              about a centimetre taller in the morning than at night: they rehydrate while you
              sleep and compress again during the day.
            </p>
            <p>
              The skeleton has two jobs nobody sees. Inside many bones,{' '}
              <strong>red bone marrow</strong> makes your blood — about 100 billion new blood
              cells every day, red cells, white cells, and platelets, all born in the marrow of
              the pelvis, the spine, the ribs, and the ends of the long bones. And the bones are
              the body&apos;s calcium bank: 99% of your calcium sits in bone, lent out to the
              blood whenever nerves and muscles need it, paid back with every meal.
            </p>
            <p>
              You were not born with 206 bones. A newborn has around{' '}
              <strong>300 bones</strong>, many of them separate pieces of cartilage that slowly
              ossify and fuse as you grow — the skull of a baby has soft spots, the fontanelles,
              where the plates have not yet met. By your mid-twenties the fusing is mostly done
              and the count settles at 206. The smallest bone in the body, the{' '}
              <strong>stapes</strong> in the middle ear, is about 3 millimetres long; the
              longest, the <strong>femur</strong>, is about 50 centimetres. Both do exactly one
              job, and the whole frame depends on both.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Region', 'Bones', 'What it does']}
              rows={[
                ['Skull', '22', 'Protects the brain; houses the senses; the mandible chews and speaks'],
                ['Spine', '26', '24 vertebrae + sacrum + coccyx — carries the trunk, protects the cord, bends and absorbs shock'],
                ['Rib cage', '25', '24 ribs + sternum — shields heart and lungs, swings open to breathe'],
                ['Shoulder girdle', '4', '2 clavicles + 2 scapulae — hangs the arms off the trunk for maximum reach'],
                ['Pelvis', '2', '2 hip bones — the keystone: hands the trunk’s weight to the legs'],
                ['Arms (both)', '60', '30 per side — reach, lift, throw, and write; no body weight to carry'],
                ['Legs (both)', '60', '30 per side — walk, run, and stand; the femur is the longest bone'],
                ['Hyoid + ear ossicles', '7', '1 hyoid (anchors the tongue) + 6 ossicles (3 per ear, carry sound)'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Axial skeleton" latin="skeleton axiale">
              The 80 bones of the body&apos;s central axis: the skull (22), the spine (26),
              the rib cage (25), the hyoid (1), and the six tiny ear ossicles. Everything else —
              the 126 bones of the shoulders, arms, pelvis, and legs — is the appendicular
              skeleton, attached to the axis. The axis protects and carries; the appendages move.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-skeleton-openstax.jpg"
              alt="OpenStax figure of the axial and appendicular skeleton: two full-body skeletons, front view on the left and back view on the right, the axial bones coloured blue and the appendicular bones in bone colour, with the major bones labelled"
              caption="Real anatomy reference — the whole skeleton, front and back: the axial skeleton (skull, spine, rib cage) in blue, the appendicular skeleton (limbs and girdles) in bone colour. The lab above follows exactly this division — and the 3D explorer shows the same bones as they really look, except the clavicles, forearms, hands and feet, which this open dataset does not publish."
              credit="OpenStax, Anatomy and Physiology 2e, Figure 7.2 “Axial and Appendicular Skeleton” · CC BY 4.0 · via openstax.org"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Skeleton', latin: 'skeleton', back: 'The body’s frame: 206 bones in the adult, divided into the axial skeleton (80 — skull, spine, rib cage) and the appendicular skeleton (126 — shoulders, arms, pelvis, legs). It supports, protects, moves, makes blood, and stores calcium.' },
        { term: 'Axial skeleton', latin: 'skeleton axiale', back: 'The 80 bones of the central axis — skull, spine, rib cage, hyoid, and ear ossicles. Its jobs are protection (brain, cord, heart, lungs) and carrying the body’s weight.' },
        { term: 'Appendicular skeleton', latin: 'skeleton appendiculare', back: 'The 126 bones bolted onto the axis — shoulder girdle, arms, pelvis, and legs. Its jobs are movement: walking, running, reaching, lifting, and the fine work of the hands.' },
        { term: 'Vertebra', latin: 'vertebra', back: 'One of the 24 bones of the spine (7 cervical, 12 thoracic, 5 lumbar), stacked with a disc of cartilage between each pair. Together they form a column that is strong enough to carry the trunk and flexible enough to bend.' },
      ]}
      questions={[
        {
          q: 'How many bones does a typical adult skeleton have?',
          options: ['186', '206', '226', '300'],
          answer: 1,
          why: '206 in the adult. A newborn has around 300 bones, but many fuse together as the cartilage ossifies — the skull plates, the sacrum, and the hip bones among them — so the count settles at 206 by the mid-twenties.',
        },
        {
          q: 'Which bone is the longest and strongest in the human body?',
          options: [
            'The humerus, in the upper arm',
            'The tibia, the shin bone',
            'The femur, the thigh bone',
            'The pelvis, the hip bone',
          ],
          answer: 2,
          why: 'The femur: about 50 cm long in an adult, and the strongest bone because it carries the whole weight of the trunk on every step. It angles slightly inward as it rises, so the load lands dead centre over the knee.',
        },
        {
          q: 'The skull, the spine, and the rib cage belong to which division of the skeleton?',
          options: [
            'The appendicular skeleton',
            'The axial skeleton',
            'The sesamoid skeleton',
            'The visceral skeleton',
          ],
          answer: 1,
          why: 'The axial skeleton — the 80 bones of the central axis. Its jobs are protection and carrying weight. The appendicular skeleton (126 bones) is the shoulders, arms, pelvis, and legs — the machinery for movement.',
        },
      ]}
      closing={
        <Callout kind="key">
          Two skeletons in one: an axial pillar of 80 bones that protects the brain, cord,
          heart, and lungs and carries the weight — and an appendicular machine of 126 bones
          that moves you. Every step you take is a load travelling from the arches of the feet,
          up the legs, through the keystone of the pelvis, up the spring of the spine, to the
          helmet of the skull — and the bones grow stronger exactly where that load lands.
        </Callout>
      }
    />
  )
}

/* ------------------------- Muscles: how movement is made ------------------------- */

export function MusclesLessonBody() {
  return (
    <BodyShell
      lab={<MuscleLabCard />}
      chapterTitle="Six Hundred Muscles, One Trick: Pull"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              You own about <strong>600 skeletal muscles</strong>, and together they are roughly{' '}
              <strong>40% of your body mass</strong> — the largest organ system you have, hiding
              in plain sight. Every step, every word, every blink is a muscle shortening on
              command. And every one of them knows exactly one trick: <strong>pull</strong>.
              A muscle can only shorten and drag its two ends toward each other. It can never
              push. That single fact explains the whole design of the body: muscles always work
              in <strong>antagonistic pairs</strong>. The biceps flexes the elbow; the triceps
              extends it. When one shortens, the other must lengthen and let go — the curl in
              the lab above is the two of them negotiating.
            </p>
            <p>
              Zoom into a muscle and it is bundles inside bundles. A whole muscle is wrapped in
              fascia; inside it, <strong>fascicles</strong> — bundles of muscle fibres — run in
              parallel; each <strong>fibre</strong> is a single long cell packed with{' '}
              <strong>myofibrils</strong>; and each myofibril is a chain of{' '}
              <strong>sarcomeres</strong>, the tiny contractile units that do the actual pulling.
              At each end, the muscle narrows into a <strong>tendon</strong>, a cord of dense
              connective tissue that anchors it to bone. The attachment that stays mostly still
              is the <strong>origin</strong>; the one that moves is the{' '}
              <strong>insertion</strong>. The biceps originates on the scapula and inserts just
              below the elbow — so when it shortens, the forearm has nowhere to go but up.
            </p>
            <p>
              Inside a sarcomere, two kinds of protein filament overlap: thin{' '}
              <strong>actin</strong> filaments anchored to the Z-discs at each end, and thick{' '}
              <strong>myosin</strong> filaments in the middle, studded with little heads. When a
              nerve fires, <strong>calcium</strong> floods out of the sarcoplasmic reticulum and
              pulls <strong>tropomyosin</strong> off the actin binding sites. The myosin heads —
              already cocked and loaded with energy — grab the actin, pivot, and drag it toward
              the centre. The filaments themselves never shorten; they <strong>slide</strong>{' '}
              past each other, and the Z-discs are pulled together. That is the{' '}
              <strong>sliding filament theory</strong>, and the four steps in the lab are its
              cross-bridge cycle: bind, power stroke, detach, re-cock.
            </p>
            <p>
              The fuel for all of it is <strong>ATP</strong>, and its job is more subtle than
              most people think. ATP does not power the pull itself — the power stroke runs on
              energy stored in the cocked head from the ATP split <em>before</em> it bound.
              Fresh ATP is what lets the head <em>let go</em> and re-cock for the next pull.
              Without it, the heads stay locked to actin — which is why a body stiffens after
              death, in rigor mortis. While you are alive, the cycle repeats about five times a
              second per head, and thousands of heads pulling in step add up to the force that
              lifts a dumbbell — or your whole body off the ground.
            </p>
            <p>
              Not all muscle is the same. <strong>Skeletal muscle</strong> is voluntary and
              striated — the striped pattern you see under a microscope is the regular overlap
              of actin and myosin. <strong>Cardiac muscle</strong>, in the heart, is striated
              too but beats on its own, its cells joined by intercalated discs so the whole
              chamber contracts as one. <strong>Smooth muscle</strong> — in the walls of the
              gut, the blood vessels, the airways — has no stripes and no conscious control; it
              squeezes slowly and does not tire. And within skeletal muscle, fibres come in two
              flavours: slow-twitch (type I), built for endurance, and fast-twitch (type II),
              built for power. Your mix is mostly set at birth — sprinters are born with more
              fast fibres, marathoners with more slow ones — but training decides how many of
              the fibres you have are recruited, and how big they grow.
            </p>
            <p>
              Strength training, for the record, does not give you more muscle fibres. You are
              born with essentially all you will ever have. What grows is each fibre: more
              myofibrils packed inside it, a thicker belly, a stronger tendon. And the ache the
              day after a hard session — delayed-onset muscle soreness — is not lactic acid,
              which clears within the hour. It is microscopic damage to the fibres themselves,
              and the repair that follows is exactly how the muscle gets stronger.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Muscle', 'Origin → insertion', 'What it does']}
              rows={[
                ['Biceps brachii', 'Scapula → radial tuberosity', 'Flexes the elbow; turns the palm up (supination)'],
                ['Triceps brachii', 'Scapula & humerus → olecranon', 'Extends the elbow — the biceps’ antagonist'],
                ['Quadriceps femoris', 'Pelvis & femur → tibial tuberosity', 'Extends the knee; stands you up, climbs stairs, kicks'],
                ['Gastrocnemius', 'Femoral condyles → heel bone (Achilles tendon)', 'Points the foot down; pushes you off the ground'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Sarcomere" latin="sarcomerum">
              The contractile unit of a muscle fibre: the segment of a myofibril between two
              Z-discs, about 2.2 micrometres long at rest. Inside it, thin actin filaments
              anchored to the Z-discs overlap thick myosin filaments in the middle. When the
              myosin heads row along the actin, the Z-discs are pulled together and the
              sarcomere shortens — and a million sarcomeres shortening end to end is a muscle
              contracting.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-muscles-gray525.png"
              alt="Gray's Anatomy plate 525: the muscles of the arm — biceps brachii in front, triceps behind, deltoid above, with the pectoralis major and coracobrachialis"
              caption="Real anatomy reference — the muscles of the arm, drawn from dissection: the biceps brachii running down the front of the arm to the forearm, the triceps behind it, the deltoid capping the shoulder. The lab above curls this exact arm — and the 3D explorer shows the biceps itself, segmented from a whole-body MRI, as two separate heads."
              credit="Gray's Anatomy (1918), plate 525 · Public domain · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Sarcomere', latin: 'sarcomerum', back: 'The contractile unit of a muscle fibre — the segment of a myofibril between two Z-discs, about 2.2 µm at rest. Myosin heads row along actin inside it, pulling the Z-discs together so the sarcomere — and the whole muscle — shortens.' },
        { term: 'Myosin', latin: 'myosinum', back: 'The thick filament protein of the sarcomere. Its heads bind actin, pivot in the power stroke to drag actin toward the centre, then detach when fresh ATP binds and re-cock for the next pull. Thousands of heads pulling in step make the muscle’s force.' },
        { term: 'Actin', latin: 'actinum', back: 'The thin filament protein of the sarcomere, anchored to the Z-discs. Myosin heads grab it and pull it toward the centre during contraction. At rest its binding sites are covered by tropomyosin until calcium arrives.' },
        { term: 'Tendon', latin: 'tendo', back: 'A cord of dense connective tissue that anchors muscle to bone. It does not contract — it transmits the muscle’s pull to the skeleton. The biceps tendon inserts on the radius; the Achilles tendon joins the calf muscles to the heel bone.' },
      ]}
      questions={[
        {
          q: 'Why do muscles always work in antagonistic pairs, like biceps and triceps?',
          options: [
            'Because one muscle is always stronger than the other',
            'Because a muscle can only pull — it can never push a joint back',
            'Because the brain can only control one muscle at a time',
            'Because tendons only attach to one side of a joint',
          ],
          answer: 1,
          why: 'A muscle shortens and pulls its ends together — it has no way to push. So every joint needs an opposing muscle to return it: the biceps flexes the elbow, the triceps extends it, and each must lengthen while the other shortens.',
        },
        {
          q: 'In the sliding filament theory, what actually shortens when a muscle contracts?',
          options: [
            'The actin and myosin filaments themselves shrink',
            'The sarcomere shortens as the filaments slide past each other',
            'The tendon stretches and pulls the bone',
            'The Z-discs dissolve and reform closer together',
          ],
          answer: 1,
          why: 'The filaments keep their length — they slide past each other, and the Z-discs are pulled together, so the sarcomere narrows from about 2.2 µm to about 1.6 µm. A million sarcomeres shortening end to end is the muscle contracting.',
        },
        {
          q: 'What is ATP’s key job in the cross-bridge cycle?',
          options: [
            'It powers the power stroke directly',
            'It lets the myosin head detach from actin and re-cock for the next pull',
            'It releases calcium from the sarcoplasmic reticulum',
            'It builds new actin filaments during exercise',
          ],
          answer: 1,
          why: 'The power stroke runs on energy stored in the cocked head from an ATP split earlier. Fresh ATP is what makes the head let go of actin and re-cock — without it, heads stay locked, which is why a body stiffens in rigor mortis.',
        },
      ]}
      closing={
        <Callout kind="key">
          One trick, six hundred times over: a muscle only pulls. The biceps shortens, the
          forearm rises; the triceps yields, then pulls it back down. Inside, the trick is the
          cross-bridge cycle — myosin heads rowing along actin, five pulls a second, powered
          by ATP and switched on by calcium — repeated in a million sarcomeres at once, in
          every muscle you own, every time you move.
        </Callout>
      }
    />
  )
}

/* ------------------------- Blood pressure and flow ------------------------- */

export function BloodPressureLessonBody() {
  return (
    <BodyShell
      lab={<BloodPressureLabCard />}
      chapterTitle="Pressure Is the Product of Flow and Resistance"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              Blood pressure is not a property of the blood. It is a property of the{' '}
              <strong>container</strong> — the pressure the blood exerts on the walls of the
              arteries as the heart drives it around. And it obeys one short equation:{' '}
              <strong>mean arterial pressure = cardiac output × total peripheral resistance</strong>.
              The heart sets the flow; the arterioles set the resistance. Change either one and
              the pressure moves — which is why the body controls pressure mostly at the
              arterioles, not at the heart.
            </p>
            <p>
              <strong>Cardiac output</strong> is the volume the heart pumps per minute: heart
              rate × stroke volume. At rest, about 70 beats a minute × 70 millilitres a beat ≈{' '}
              <strong>4.9 litres a minute</strong> — your entire blood volume, roughly 5 litres,
              passes through the heart about once a minute. In hard exercise the heart rate can
              more than double and each beat gets bigger, pushing output past{' '}
              <strong>16 litres a minute</strong>. Yet blood pressure rises only modestly in
              exercise, because the vessels in the working muscles dilate and let the extra
              flow through — flow up, resistance down, pressure nearly steady. The lab above
              lets you run that trade-off yourself.
            </p>
            <p>
              <strong>Resistance</strong> lives in the arterioles, the smallest arteries, whose
              smooth muscle can narrow or widen them on demand. The physics is unforgiving:{' '}
              <strong>resistance is proportional to 1/r⁴</strong> (Poiseuille&rsquo;s law), so
              halving a vessel&rsquo;s radius multiplies its resistance sixteen times. That
              fourth power is why a small squeeze of the arterioles — by adrenaline, by cold,
              by the sympathetic nervous system — raises pressure so fast, and why the drugs
              that treat high blood pressure so often work by relaxing those same walls. The
              big arteries, by contrast, are elastic reservoirs: the aorta stretches with each
              heartbeat and recoils between beats, smoothing the pulses into a steadier flow
              downstream. That recoil is the <strong>Windkessel effect</strong> — the aorta as
              a rubber balloon in the circuit.
            </p>
            <p>
              The two numbers on a blood pressure reading are the peaks and troughs of the
              wave in the lab. <strong>Systolic</strong> pressure — the top number, around 120
              mmHg at rest — is the peak as the left ventricle contracts and ejects blood.{' '}
              <strong>Diastolic</strong> — the bottom number, around 80 mmHg — is the trough
              between beats, held up by the elastic recoil of the arteries. The difference
              between them is the <strong>pulse pressure</strong> (about 40 mmHg), and the{' '}
              <strong>mean arterial pressure</strong> — the average pressure actually driving
              blood into the tissues — is roughly diastolic plus a third of the pulse pressure:
              about <strong>93 mmHg</strong> for a 120/80 reading. Organs care about the mean,
              not the peak: below about 60 mmHg the brain and kidneys stop being perfused
              properly, which is why a falling mean pressure is an emergency even when the
              heart is still beating.
            </p>
            <p>
              Measuring it is a piece of applied physics. A cuff squeezes the upper arm until
              it stops the blood in the brachial artery, then slowly releases. The first
              tapping sounds heard through the stethoscope — <strong>Korotkoff sounds</strong>{' '}
              — mark the systolic pressure, when blood first forces its way through; the
              moment the sounds disappear marks the diastolic, when flow becomes continuous
              again. Modern automatic cuffs do the same job with a pressure sensor instead of
              an ear, but the principle is unchanged since 1905.
            </p>
            <p>
              When pressure stays high, it is usually the resistance side of the equation that
              has gone wrong: arterioles chronically constricted, or the vessel walls stiffened
              so they no longer stretch and recoil. That is <strong>hypertension</strong> —
              usually defined as 140/90 mmHg or above on repeated readings — and it is
              dangerous precisely because it is silent. The heart works against a higher load
              every minute of every day, the artery walls take more stress, and the damage
              accumulates in the heart, brain, kidneys, and eyes for years before any symptom
              appears. The good news is written into the same equation: regular exercise,
              less salt, and the right drugs each pull one of the two terms down — output, or
              resistance — and the pressure follows.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Measure', 'Typical at rest', 'What sets it']}
              rows={[
                ['Systolic pressure', '≈ 120 mmHg', 'Stroke volume and how hard the ventricle contracts'],
                ['Diastolic pressure', '≈ 80 mmHg', 'Arterial recoil and how fast blood runs off into the tissues'],
                ['Pulse pressure', '≈ 40 mmHg', 'Stroke volume and arterial stiffness — widens with age'],
                ['Mean arterial pressure', '≈ 93 mmHg', 'Cardiac output × total peripheral resistance'],
                ['Cardiac output', '≈ 4.9 L/min', 'Heart rate × stroke volume'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Mean arterial pressure" latin="pressio arterialis media">
              The average pressure in the arteries over one heartbeat — the pressure that
              actually drives blood through the organs. Roughly diastolic pressure plus a
              third of the pulse pressure (about 93 mmHg for a 120/80 reading). Below about
              60 mmHg, the brain and kidneys are no longer perfused well enough to work.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <Callout kind="warning">
              This lesson is concept education, not medical advice. Blood pressure numbers
              are interpreted by clinicians in the context of the whole person — a single
              reading, a home cuff, or a number from a website is never a diagnosis. If
              your readings are repeatedly above 140/90 mmHg, or you feel unwell, talk to a
              clinician.
            </Callout>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-aorta-gray506.png"
              alt="Gray's Anatomy plate 506: the arch of the aorta with its three great branches — brachiocephalic, left common carotid, left subclavian — and the descending aorta"
              caption="Real anatomy reference — the arch of the aorta, the great elastic vessel that takes the full force of every heartbeat: it stretches as the ventricle ejects blood and recoils between beats, smoothing the pulses into the steady flow the tissues need. Its three branches feed the arms and the head; the descending aorta carries on down to the body. The lab above shows what happens downstream, where the arterioles turn that flow into pressure."
              credit="Gray's Anatomy (1918), plate 506 · Public domain · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Mean arterial pressure', latin: 'pressio arterialis media', back: 'The average arterial pressure over one heartbeat — diastolic plus a third of the pulse pressure, about 93 mmHg for a 120/80 reading. It is the pressure that actually drives blood into the organs, and it equals cardiac output × total peripheral resistance.' },
        { term: 'Systolic pressure', latin: 'pressio systolica', back: 'The peak arterial pressure, reached as the left ventricle contracts and ejects blood — the top number of a reading, about 120 mmHg at rest. It rises with stroke volume and with how hard the ventricle contracts.' },
        { term: 'Diastolic pressure', latin: 'pressio diastolica', back: 'The lowest arterial pressure, between heartbeats — the bottom number, about 80 mmHg at rest. It is held up by the elastic recoil of the arteries after the ventricle has finished ejecting.' },
        { term: 'Total peripheral resistance', latin: 'resistentia peripherica totalis', back: 'The combined resistance of all the arterioles — the main thing the body adjusts to control blood pressure. Resistance is proportional to 1/r⁴, so narrowing an arteriole by a little raises resistance (and pressure) a lot.' },
      ]}
      questions={[
        {
          q: 'If total peripheral resistance doubles while cardiac output stays the same, what happens to mean arterial pressure?',
          options: [
            'It stays the same — only the heart sets pressure',
            'It halves',
            'It doubles',
            'It falls to zero',
          ],
          answer: 2,
          why: 'MAP = cardiac output × total peripheral resistance. With output unchanged, doubling the resistance doubles the pressure — the same pump pushing the same flow through a tighter circuit.',
        },
        {
          q: 'Why does systolic pressure rise much more than diastolic pressure during exercise?',
          options: [
            'The arterioles constrict in the muscles',
            'Cardiac output rises a lot, but the muscle vessels dilate and let the extra flow through',
            'The heart stops beating between contractions',
            'Blood volume doubles during exercise',
          ],
          answer: 1,
          why: 'In exercise the heart pumps up to three or four times more blood, which pushes the systolic peak up — but the vessels in the working muscles dilate, so resistance falls and the diastolic trough barely moves. Flow up, resistance down, pressure nearly steady.',
        },
        {
          q: 'An arteriole narrows to half its radius. By roughly how much does its resistance rise?',
          options: [
            'Two times',
            'Four times',
            'Eight times',
            'Sixteen times',
          ],
          answer: 3,
          why: 'Poiseuille’s law: resistance is proportional to 1/r⁴. Halving the radius multiplies resistance by 2⁴ = 16 — which is why the arterioles, with their smooth muscle, are the body’s main pressure control.',
        },
      ]}
      closing={
        <Callout kind="key">
          One equation runs the whole lesson: mean arterial pressure = cardiac output × total
          peripheral resistance. The heart sets the flow, the arterioles set the resistance —
          and because resistance depends on the radius to the fourth power, a small squeeze of
          a vessel moves pressure a lot. That is why exercise raises output four-fold while
          pressure climbs only a little, and why high blood pressure is usually a resistance
          problem, not a heart problem.
        </Callout>
      }
    />
  )
}

/* ------------------------- Reading an ECG ------------------------- */

export function EcgLessonBody() {
  return (
    <BodyShell
      lab={<EcgLabCard />}
      chapterTitle="The Heart, Written in Electricity"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              An <strong>electrocardiogram</strong> — ECG, or EKG from the German{' '}
              <em className="latin">Elektrokardiogramm</em> — is a recording of the heart&rsquo;s
              electricity, picked up by electrodes stuck to the skin. Every heartbeat writes the
              same three shapes onto the paper: a small rounded <strong>P wave</strong>, a tall
              sharp <strong>QRS complex</strong>, and a broad rounded <strong>T wave</strong>. The
              lab above is a Lead II trace — the classic teaching lead, which looks at the heart
              from the right arm toward the left leg, roughly along the direction the impulse
              travels. Willem Einthoven built the first practical ECG in 1903 and won the Nobel
              Prize for it in 1924; the machine on the ward today is a direct descendant of his
              string galvanometer.
            </p>
            <p>
              The key idea is that the ECG records <strong>electricity, not squeezing</strong>.
              Each wave is a chamber depolarizing or repolarizing — a wave of charge sweeping
              through muscle — and the contraction follows a fraction of a second behind. The{' '}
              <strong>P wave</strong> is the atria depolarizing (and then contracting); the{' '}
              <strong>QRS complex</strong> is the ventricles depolarizing (and then contracting);
              the <strong>T wave</strong> is the ventricles repolarizing, resetting their
              electrical state so they can fire again. The atria repolarize too, but their
              signal is small and hides inside the much bigger QRS, so you never see it. That is
              why the order of the waves is also the order of the heartbeat — spark, spread,
              pause, sprint, squeeze — the same sequence the Conduction System lesson traces
              station by station.
            </p>
            <p>
              Between the waves sit the <strong>segments</strong> and <strong>intervals</strong>,
              and the distinction matters. A segment is the flat line between two waves; an
              interval is a segment plus at least one wave. The <strong>PR interval</strong> — from
              the start of the P wave to the start of the QRS — is normally 0.12–0.20 seconds, and
              it measures the AV nodal delay, the pause that lets the ventricles finish filling.
              The <strong>QRS duration</strong> is normally under 0.12 seconds; a wider QRS means
              the ventricles are depolarizing slowly or out of step. The <strong>QT interval</strong>{' '}
              — from the start of the QRS to the end of the T wave, roughly 0.36–0.44 seconds at
              rest — covers the whole electrical systole, and it stretches as the heart rate
              slows. The <strong>ST segment</strong> should sit on the baseline; a raised or
              lowered ST is one of the classic warning signs in a chest-pain ECG.
            </p>
            <p>
              Reading it starts with the grid. ECG paper runs at <strong>25 mm per second</strong>{' '}
              and 10 mm per millivolt, so one small square (1 mm) is <strong>0.04 seconds</strong>{' '}
              across and 0.1 millivolts tall. Heart rate falls straight out of the grid: count the
              large squares between two R peaks and divide 300 by that number — 300, 150, 100, 75,
              60, 50 for one through six large squares, the sequence every student memorizes. The
              trace in the lab is drawn to a fixed width so the waves stay readable, but the
              reference figure below is the real thing: a strip on true grid paper, then the same
              beat enlarged and labelled.
            </p>
            <p>
              What the ECG is good at, and what it is not, is worth saying plainly. It shows
              rhythm and rate, conduction blocks, signs of ischaemia, and clues to chamber
              enlargement — all from a painless, ten-second recording. What it does not show is how
              strongly the heart squeezes; that is the echocardiogram&rsquo;s job. And a normal ECG
              does not rule out heart disease. It is one instrument in the examination, and its
              reading belongs to clinicians who see it alongside the patient.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Wave / interval', 'What it records', 'Normal timing']}
              rows={[
                ['P wave', 'Atria depolarizing, then contracting', '≈ 0.08 s, small and rounded'],
                ['PR interval', 'P start to QRS start — the AV nodal delay', '0.12–0.20 s'],
                ['QRS complex', 'Ventricles depolarizing, then contracting', 'Under 0.12 s, tall and sharp'],
                ['ST segment', 'Ventricles fully depolarized, ejecting', 'Flat on the baseline'],
                ['T wave', 'Ventricles repolarizing, resetting', '≈ 0.16 s, same direction as R'],
                ['QT interval', 'QRS start to T end — whole electrical systole', '≈ 0.36–0.44 s at rest'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Electrocardiogram" latin="electrocardiogramma">
              A recording of the heart&rsquo;s electrical activity from electrodes on the skin —
              the summed depolarization and repolarization of the chambers, written as the P wave,
              the QRS complex, and the T wave. It shows electricity, not the squeeze itself: the
              contraction follows the wave by a fraction of a second.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <Callout kind="warning" title="Scope of this lesson">
              This lesson teaches how to read the shapes of a normal ECG as concepts. A real ECG
              — its intervals, blocks, and what to do about them — is read by clinicians, not by a
              wiki, and never from a single strip alone.
            </Callout>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-ecg-openstax.jpg"
              alt="OpenStax electrocardiogram figure: a real ECG strip on grid paper above, and the same beat enlarged and labelled below — P wave, Q, R, S, T wave, PR interval, QT interval, P-R and S-T segments, QRS complex"
              caption="Real anatomy reference — the OpenStax electrocardiogram: a real strip on grid paper (one small square is 0.04 seconds), then the same beat enlarged and labelled — P wave, QRS complex, T wave, and the PR and QT intervals. The lab above traces the same shapes, one beat at a time."
              credit="OpenStax Anatomy & Physiology, fig. 2022 · CC BY 3.0 · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Electrocardiogram', latin: 'electrocardiogramma', back: 'A recording of the heart’s electrical activity from electrodes on the skin — the P wave, the QRS complex, and the T wave. It shows electricity, not the squeeze: the contraction follows each wave by a fraction of a second.' },
        { term: 'P wave', latin: 'unda P', back: 'The small rounded wave of atrial depolarization — the spark from the SA node spreading across both atria, which then contract and top up the ventricles. Small because the atria are thin-walled.' },
        { term: 'QRS complex', latin: 'complexus QRS', back: 'The tall, sharp spike of ventricular depolarization: Q the first small dip, R the tall peak, S the dip after. The ventricles begin to contract as the R wave peaks.' },
        { term: 'PR interval', latin: 'intervallum PR', back: 'From the start of the P wave to the start of the QRS — normally 0.12–0.20 seconds. It measures the AV nodal delay: the pause that lets the ventricles finish filling before they contract.' },
      ]}
      questions={[
        {
          q: 'The P wave on an ECG records…',
          options: [
            'The atria depolarizing',
            'The ventricles depolarizing',
            'The ventricles repolarizing',
            'The AV node firing on its own',
          ],
          answer: 0,
          why: 'The P wave is the atria depolarizing as the spark spreads from the SA node — small and rounded, because the atrial walls are thin. The ventricles get the tall QRS.',
        },
        {
          q: 'Why is the PR interval normally 0.12–0.20 seconds?',
          options: [
            'The signal travels slowly through the ventricles',
            'The AV node deliberately delays the impulse so the ventricles finish filling',
            'The SA node needs time to recharge',
            'The paper runs slowly between the waves',
          ],
          answer: 1,
          why: 'The AV node holds the impulse for about 0.12–0.20 seconds — the PR interval — so the atria finish their top-up before the ventricles contract. Without the pause, atria and ventricles would squeeze at once.',
        },
        {
          q: 'On ECG paper running at 25 mm/s, one small square (1 mm) across represents…',
          options: [
            '0.04 seconds',
            '0.4 seconds',
            '1 second',
            '10 millivolts',
          ],
          answer: 0,
          why: 'At 25 mm per second, 1 mm is 1/25 of a second — 0.04 s. That is why heart rate is 300 divided by the number of large squares between two R peaks.',
        },
      ]}
      closing={
        <Callout kind="key">
          An ECG is a recording of electricity, not of squeezing: P is the atria depolarizing,
          QRS is the ventricles depolarizing, T is the ventricles resetting — and the intervals
          between them are the timing of the whole heartbeat. Read the waves, and you are reading
          the conduction system the previous lesson traced.
        </Callout>
      }
    />
  )
}

/* --------------------- Breathing and gas exchange --------------------- */

export function GasExchangeLessonBody() {
  return (
    <BodyShell
      lab={<GasExchangeLabCard />}
      chapterTitle="One Gradient, One Very Thin Wall"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              Breathing moves air in and out of the lungs, but breathing itself does not put
              oxygen into the blood. That last step — the one this lesson is about — happens
              silently, in about <strong>300 million tiny sacs</strong> called{' '}
              <strong>alveoli</strong>, each roughly 0.2 mm across. A red blood cell spends
              about <strong>0.75 seconds</strong> in the capillary wrapped around one alveolus,
              and in that three-quarter of a second it picks up a full load of oxygen and drops
              off its carbon dioxide. No pump pushes the gases across, and no valve opens for
              them. They cross because of a difference in pressure — and because the wall
              between them is almost nothing.
            </p>
            <p>
              The pressure that matters is the <strong>partial pressure</strong> of each gas:
              the share of the total air pressure that one gas contributes. Air in an alveolus
              holds oxygen at about <strong>104 mmHg</strong>; the venous blood arriving at the
              capillary holds oxygen at only <strong>40 mmHg</strong>. Gases always diffuse from
              high partial pressure to low, so oxygen flows across — and it keeps flowing until
              the two sides match, which is why the arterial blood leaving the lung sits at
              about <strong>100 mmHg</strong>, nearly equal to the air it came from. Carbon
              dioxide runs the same rule in reverse: venous blood arrives at{' '}
              <strong>46 mmHg</strong>, alveolar air sits at <strong>40 mmHg</strong>, so CO₂
              leaves the blood and rides out on the next breath.
            </p>
            <p>
              What makes the crossing fast enough is the <strong>blood–air barrier</strong>:
              about <strong>0.3 µm</strong> thick, a sandwich of three layers fused into one —
              the flat <strong>type I pneumocyte</strong> lining the alveolus, a shared{' '}
              <strong>basal lamina</strong>, and the <strong>capillary endothelium</strong>. A
              type I cell is so thin it is mostly nucleus and a wisp of cytoplasm, and these
              cells cover about 95% of the alveolar surface. Diffusion across 0.3 µm takes
              roughly a quarter of a second, which is why the blood is fully equilibrated long
              before its 0.75-second transit ends — and why, even in hard exercise, when the
              transit shortens to about 0.3 seconds, the blood still leaves loaded. The lab
              above lets you run that race faster and watch the cells stay red.
            </p>
            <p>
              Once inside the blood, oxygen does not float free. Almost all of it binds to{' '}
              <strong>haemoglobin</strong> inside the red blood cells — about 270 million
              haemoglobin molecules per cell, four oxygen molecules each — and arterial blood
              leaves the lung about <strong>98% saturated</strong>. At the tissues the rule
              reverses: working muscle pulls the local oxygen pressure down to 20–40 mmHg, the
              gradient flips, and haemoglobin unloads. Carbon dioxide travels the other way in
              three forms: most of it — about 70% — as <strong>bicarbonate ions</strong> in the
              plasma (CO₂ + water ⇌ carbonic acid ⇌ bicarbonate + hydrogen ion, sped up by the
              enzyme carbonic anhydrase inside red cells), about 20% bound to haemoglobin as{' '}
              <strong>carbaminohaemoglobin</strong>, and the rest dissolved in the plasma. At
              the lung the reactions run backwards, CO₂ is rebuilt as a gas, and it diffuses
              out — about twenty times faster than oxygen, because it dissolves so much more
              readily.
            </p>
            <p>
              Two details keep the whole system from collapsing. The first is{' '}
              <strong>surfactant</strong>, a soapy film made by the{' '}
              <strong>type II pneumocytes</strong> — the plump neighbours of the flat type I
              cells, which also divide to replace them when they are damaged. Surfactant lowers
              surface tension inside the alveolus; without it, the smallest sacs would collapse
              shut under their own surface tension (Laplace&rsquo;s law: the smaller the bubble,
              the higher the pressure needed to keep it open). Premature babies, born before
              surfactant production starts, and adults with acute respiratory distress syndrome
              both suffer the same failure — alveoli that will not stay open. The second is
              matching: each alveolus must be both <strong>ventilated</strong> (reached by air)
              and <strong>perfused</strong> (reached by blood). The lung keeps ventilation and
              perfusion roughly matched — a V/Q ratio near 0.8 — and when they fall out of step,
              as in pneumonia or a pulmonary embolism, blood passes through without being loaded
              and arterial oxygen falls.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Gas', 'Alveolar air', 'Blood — arriving → leaving']}
              rows={[
                ['Oxygen (PO₂)', '104 mmHg', '40 mmHg in → ~100 mmHg out'],
                ['Carbon dioxide (PCO₂)', '40 mmHg', '46 mmHg in → 40 mmHg out'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Partial pressure" latin="pressio partialis">
              The pressure one gas contributes to a mixture, in proportion to its share of the
              molecules. Oxygen is about 21% of air, so at sea level (760 mmHg) its partial
              pressure is about 160 mmHg in dry air — and 104 mmHg inside the alveolus, where
              water vapour and carbon dioxide take their share. Gases diffuse from high to low
              partial pressure, never the other way.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-gas-exchange-cross.png"
              alt="Labelled cross-section of an alveolus with capillaries: oxygen diffusing from alveolar air through the blood–air barrier into an oxygenated red blood cell, carbon dioxide diffusing out, with type I and type II pneumocytes, surfactant, basal lamina and an alveolar macrophage"
              caption="Real anatomy reference — a labelled cross-section of one alveolus and its capillaries: oxygen crossing the blood–air barrier (type I pneumocyte + basal lamina + capillary endothelium) into an oxygenated red blood cell, carbon dioxide crossing back out, with a surfactant-making type II pneumocyte and an alveolar macrophage on patrol. The lab above animates the same crossing, one molecule at a time."
              credit="Delmalani18 · CC BY-SA 4.0 · via Wikimedia Commons — rasterised to PNG for the lesson page"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Alveolus', latin: 'alveolus pulmonis', back: 'One air sac, about 0.2 mm across. Roughly 300 million of them give the lungs about 70 m² of exchange surface — the whole gas trade happens here, not in the big airways.' },
        { term: 'Blood–air barrier', latin: 'membrana alveolocapillaris', back: 'The ~0.3 µm sandwich oxygen and carbon dioxide diffuse across: a flat type I pneumocyte, a shared basal lamina, and the capillary endothelium, fused into one wall.' },
        { term: 'Haemoglobin', latin: 'haemoglobinum', back: 'The protein inside red blood cells that carries oxygen: about 270 million molecules per cell, four O₂ each. Arterial blood leaves the lung ~98% saturated; at the tissues the gradient flips and it unloads.' },
        { term: 'Surfactant', latin: 'surfactans', back: 'A soapy film made by type II pneumocytes that lowers surface tension inside the alveolus and keeps the smallest sacs from collapsing shut. Missing in premature babies and in ARDS.' },
      ]}
      questions={[
        {
          q: 'What pushes oxygen from the alveolus into the blood?',
          options: [
            'The diaphragm squeezes it across',
            'The partial-pressure gradient: 104 mmHg in the air, 40 mmHg in the blood',
            'Haemoglobin pulls it through the wall',
            'The capillary valves open one way',
          ],
          answer: 1,
          why: 'Diffusion follows the partial-pressure gradient. Oxygen at 104 mmHg in alveolar air flows toward 40 mmHg in venous blood until the two sides nearly match — blood leaves at about 100 mmHg.',
        },
        {
          q: 'How thick is the blood–air barrier?',
          options: [
            'About 0.3 µm — three cell layers fused into one',
            'About 3 µm',
            'About 30 µm',
            'About 300 µm, like a sheet of paper',
          ],
          answer: 0,
          why: 'About 0.3 µm: a type I pneumocyte, a basal lamina, and the capillary endothelium. Diffusion across it takes roughly a quarter of a second — faster than the blood’s 0.75-second transit.',
        },
        {
          q: 'Most of the carbon dioxide in the blood travels as…',
          options: [
            'Gas bubbles in the plasma',
            'Carbaminohaemoglobin alone',
            'Bicarbonate ions (HCO₃⁻) in the plasma',
            'Dissolved in the red cells’ nuclei',
          ],
          answer: 2,
          why: 'About 70% of CO₂ travels as bicarbonate ions in the plasma, made inside red cells by carbonic anhydrase. At the lung the reaction runs backwards, CO₂ is rebuilt as a gas, and it diffuses out.',
        },
      ]}
      closing={
        <Callout kind="key">
          The whole exchange is one gradient and one very thin wall: 104 mmHg of oxygen on the
          air side, 40 on the blood side, and 0.3 µm of tissue between them. That is why a red
          blood cell can be fully loaded in a quarter of a second — and why anything that
          thickens the wall, or floods the alveolus, starves the blood of oxygen.
        </Callout>
      }
    />
  )
}

/* ------------------------- The nephron ------------------------- */

export function NephronLessonBody() {
  return (
    <BodyShell
      lab={<NephronLabCard />}
      chapterTitle="180 Litres In, 1.5 Litres Out"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              Your kidneys filter your entire blood volume about <strong>40 times a day</strong>.
              Each kidney holds roughly <strong>one million nephrons</strong> — microscopic
              filtration units, each about a millimetre long — and together they form about{' '}
              <strong>180 litres of filtrate every day</strong>. That is more than three bathtubs
              of fluid squeezed out of the blood. Almost all of it is taken straight back: what
              finally leaves as urine is only <strong>1 to 2 litres</strong>. The nephron is not
              really a filter that throws things away. It is a filter that throws almost
              everything away and then carefully takes back what matters.
            </p>
            <p>
              It starts in the <strong>glomerulus</strong>, a tuft of capillaries held at unusually
              high pressure — about <strong>55 mmHg</strong>, against roughly 15 in most other
              capillaries — because the arteriole leaving it is narrower than the one entering.
              That pressure pushes plasma through the <strong>filtration membrane</strong>, three
              layers that work as one sieve: the fenestrated endothelium of the capillary, a
              basement membrane, and the slit diaphragms between the foot processes of{' '}
              <strong>podocytes</strong> wrapped around the outside. Water, salts, glucose, amino
              acids and urea pass through. Blood cells and plasma proteins are too big, and stay
              in the blood. The net driving pressure is small — about 10 mmHg once the blood&rsquo;s
              osmotic pull (~30 mmHg) and the pressure inside the capsule (~15 mmHg) push back —
              but across a million glomeruli it adds up to a{' '}
              <strong>glomerular filtration rate (GFR) of about 125 mL per minute</strong>.
            </p>
            <p>
              The filtrate then travels the tubule, and the tubule gives most of it back. The{' '}
              <strong>proximal convoluted tubule</strong> does the heavy lifting: about{' '}
              <strong>65% of the filtrate</strong>, including <em className="latin">all</em> of the
              glucose and amino acids, most of the sodium and water, and half the urea. Its cells
              are lined with a dense brush border of microvilli and packed with mitochondria —
              reabsorption is active work, and it costs energy. Glucose is reclaimed by
              transporters with a hard limit: when blood glucose rises past about 180 mg/dL, as in
              uncontrolled diabetes, the transporters saturate and glucose spills into the urine.
              That is why sweet-smelling urine was once a diagnostic sign.
            </p>
            <p>
              The <strong>loop of Henle</strong> is the kidney&rsquo;s cleverest trick. It dives
              down into the medulla and comes back up, and its two limbs do opposite jobs: the
              descending limb lets water out, the ascending limb pumps salt out but is waterproof.
              The arrangement — the <strong>countercurrent multiplier</strong> — builds a salt
              gradient in the medulla that grows steadily deeper, reaching about{' '}
              <strong>1200 mOsm/kg at the tip of the papilla</strong>, four times saltier than
              blood. Nothing is filtered or excreted by the loop itself; it exists to build the
              gradient that the collecting duct will use. The <strong>distal convoluted
              tubule</strong> then fine-tunes: sodium and calcium adjusted under hormonal control,
              and potassium and hydrogen ions <strong>secreted</strong> into the tubule — the
              nephron adding things to the waste, not just removing them.
            </p>
            <p>
              The last word belongs to the <strong>collecting duct</strong>, and to{' '}
              <strong>antidiuretic hormone (ADH, vasopressin)</strong>. ADH inserts aquaporin
              water channels into the duct&rsquo;s walls: when ADH is high — dehydration, blood
              loss — water pours back into the salty medulla and urine comes out small, dark and
              concentrated; when ADH is low, the channels are withdrawn, water stays in the duct,
              and urine comes out large and dilute. Alcohol suppresses ADH, which is why a night
              of drinking sends you to the bathroom and leaves you dehydrated. Aldosterone acts
              here too, trading sodium reabsorption for potassium secretion. When the kidneys
              fail, none of this regulation happens: waste accumulates, fluid and potassium rise,
              and the only substitutes are dialysis or a transplant — a machine or a donor doing
              the work of two million nephrons.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Segment', 'What happens', 'How much']}
              rows={[
                ['Glomerulus', 'Filtration — plasma forced through the membrane into Bowman’s capsule', '~180 L / day of filtrate; cells & proteins stay in blood'],
                ['Proximal tubule', 'Reabsorption — glucose, amino acids, salts, water taken back', '~65% of filtrate; all glucose (up to the transport maximum)'],
                ['Loop of Henle', 'Countercurrent multiplier — builds the medullary salt gradient', 'Medulla up to ~1200 mOsm / kg at the papilla'],
                ['Distal tubule', 'Fine-tuning + secretion — Na⁺/Ca²⁺ adjusted; K⁺, H⁺, drugs secreted', 'Small volumes, large control'],
                ['Collecting duct', 'ADH-controlled water reabsorption — the final decision on urine volume', 'Urine out: ~0.6 L / day (ADH high) to ~2.6 L / day (ADH low)'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Glomerular filtration rate (GFR)" latin="filtratio glomerularis">
              The volume of filtrate the glomeruli form per minute — about 125 mL/min in a healthy
              adult, or roughly 180 litres a day. GFR is the single most used number in kidney
              medicine: it is estimated from blood creatinine (eGFR) and staged to grade chronic
              kidney disease, from stage 1 (≥90 mL/min) down to stage 5 (&lt;15 mL/min, kidney
              failure).
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-nephron-openstax.jpg"
              alt="OpenStax diagram of a nephron showing the glomerulus, proximal tubule, loop of Henle, distal tubule and collecting duct, with arrows for secretion and reabsorption"
              caption="Real anatomy reference — the nephron drawn as a textbook diagram: glomerulus and Bowman’s capsule at the top, the proximal tubule, the hairpin loop of Henle diving into the medulla, the distal tubule, and the collecting duct, with reabsorption and secretion marked along the way. The lab above animates the same journey, one filtrate dot at a time."
              credit="OpenStax College, Anatomy & Physiology — File:2618 Nephron Secretion Reabsorption.jpg · CC BY 3.0 · via Wikimedia Commons"
            />
          </div>
        </>
      }
      cards={[
        { term: 'Nephron', latin: 'nephron', back: 'The kidney’s functional unit: one glomerulus plus its tubule (proximal tubule, loop of Henle, distal tubule, collecting duct). About one million per kidney; each filters, reabsorbs, secretes — and together they decide what leaves as urine.' },
        { term: 'Glomerulus', latin: 'glomerulus renalis', back: 'A tuft of high-pressure capillaries where filtration happens. Blood enters through a wide afferent arteriole and leaves through a narrower efferent one, so pressure inside stays near 55 mmHg — high enough to push ~180 L of filtrate a day through the membrane.' },
        { term: 'Glomerular filtration rate', latin: 'filtratio glomerularis', back: 'The volume filtered per minute — about 125 mL/min in a healthy adult. Estimated from blood creatinine as eGFR, it is the number kidney disease is staged by: below 15 mL/min is kidney failure.' },
        { term: 'Antidiuretic hormone (ADH)', latin: 'vasopressinum', back: 'The hormone that decides how much water the collecting duct reclaims, by inserting aquaporin channels into its walls. High ADH: small, concentrated urine. Low ADH: large, dilute urine. Alcohol suppresses it — hence the bathroom trips.' },
      ]}
      questions={[
        {
          q: 'How much filtrate do healthy kidneys form in a day — and how much leaves as urine?',
          options: [
            'About 1.5 L of filtrate, all of it leaves as urine',
            'About 18 L of filtrate, about 1.5 L leaves as urine',
            'About 180 L of filtrate, about 1–2 L leaves as urine',
            'About 1800 L of filtrate, about 18 L leaves as urine',
          ],
          answer: 2,
          why: 'GFR is about 125 mL/min, which is roughly 180 litres a day. About 99% is reabsorbed along the tubule, so only 1–2 litres leave as urine.',
        },
        {
          q: 'Where is all of the glucose in the filtrate reabsorbed — and what happens when blood sugar is very high?',
          options: [
            'In the collecting duct; it is always reabsorbed no matter how high blood sugar is',
            'In the proximal tubule; above ~180 mg/dL the transporters saturate and glucose spills into the urine',
            'In the loop of Henle; it is converted to urea there',
            'In the glomerulus; glucose never enters the filtrate at all',
          ],
          answer: 1,
          why: 'The proximal tubule reclaims all the glucose — about 65% of the filtrate goes back here. Its transporters have a maximum rate, so in uncontrolled diabetes glucose exceeds it and appears in the urine.',
        },
        {
          q: 'You are dehydrated, so ADH is high. What does your kidney do?',
          options: [
            'It filters more blood to flush the system out',
            'It inserts aquaporins into the collecting duct, reclaims water, and makes small, concentrated urine',
            'It shuts the glomeruli down until you drink',
            'It secretes extra water into the distal tubule',
          ],
          answer: 1,
          why: 'ADH inserts aquaporin water channels into the collecting duct, so water is reabsorbed into the salty medulla and urine comes out small and concentrated — about 0.6 L a day at full ADH.',
        },
      ]}
      closing={
        <Callout kind="key">
          The kidney filters 180 litres a day and keeps 99% of it. Filtration is the easy part —
          pressure does it for free. The real work is the taking back: glucose and salts in the
          proximal tubule, a salt gradient built by the loop of Henle, and one hormone, ADH,
          deciding at the collecting duct how much water you can afford to lose.
        </Callout>
      }
    />
  )
}

/* ------------------- The operating room and sterile technique ------------------- */

/* Note: this lesson has no 3D explorer. A search of Wikimedia Commons
 * (2026-11-28) found no openly licensed 3D model of an operating room,
 * an operating table, or anything surgical — the Commons STL searches for
 * "operating room", "surgery", "operating table", and "sterile" all
 * returned zero results — so the lesson ships with its animated 2D lab
 * only. A single instrument model would not represent the room the lesson
 * is about, and a bad model forced in for the sake of 3D would teach the
 * wrong thing. */

export function OperatingRoomLessonBody() {
  return (
    <BodyShell
      lab={<OperatingRoomLab />}
      chapterTitle="One Room, Two Worlds — and a Line Between Them"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              An operating room looks like one room, but it is really two worlds sharing a floor.
              Inside the dashed green line lies the <strong>sterile field</strong> — the draped
              patient, the instruments on the Mayo stand, and the gloved hands of the scrubbed team.
              Outside it lies everything else: the anaesthetist at the head of the table, the
              circulating nurse, the doors, the corridor air. The whole discipline of the operating
              room is keeping those two worlds apart, because the patient&rsquo;s open wound has no
              skin left to defend it — the room&rsquo;s discipline is the defence.
            </p>
            <p>
              The room itself is built to help. Filtered air falls straight down over the table in
              a <strong>laminar flow</strong>, washing skin cells and dust away from the wound
              before they can settle. The doors stay closed once the patient is draped, because
              every opening lets unfiltered corridor air in and breaks the pressure that keeps clean
              air flowing out. Traffic is kept to a minimum, and nobody leans over the wound — that
              would put a person between the clean air and the patient it is protecting.
            </p>
            <p>
              The people are sorted the same way. The <strong>scrubbed team</strong> — surgeon,
              assistant, scrub nurse — have scrubbed, gowned, and gloved, and they are sterile from
              the chest to the waist and from the fingertips to the elbows. The{' '}
              <strong>circulating nurse</strong> never scrubbed in: she runs the room from the
              unsterile side, opening packs for the scrub nurse, fetching instruments, and counting
              sponges aloud. The <strong>anaesthetist</strong> guards the airway and the
              patient&rsquo;s physiology from behind a screen of drapes at the head of the table.
              Each person knows which world they belong to, and the line between them is never
              crossed casually.
            </p>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-operating-room.jpg"
              alt="A real operating room: two surgeons and a nurse in gowns, caps, and masks performing a thoracoscopy, with the patient draped and the operating lights above"
              caption="Real operating room reference — two surgeons and a nurse, gowned, capped, and masked, performing a thoracoscopy: the patient draped, the team in the sterile field, the lights above. Compare it with the map in the lab: the same zones, in real life."
              credit="Photo by John Crawford, National Cancer Institute · Public domain · via Wikimedia Commons"
            />
          </div>
          <div className="prose-wiki mt-6 max-w-3xl">
            <p>
              Sterility is not a feeling, it is a state — and it is lost in a single touch. That
              is why the scrub is a ritual with a fixed order: <strong>scrub</strong> the hands and
              forearms for two to five minutes, <strong>dry</strong> them with a sterile towel
              while holding them up, <strong>gown</strong> without letting the hands leave the
              sleeves, <strong>glove</strong> with the closed-cuff technique so bare skin never
              touches the outside of a glove — and only then <strong>enter the field</strong>, hands
              clasped in front, above the waist. Every step exists because a specific mistake used
              to happen there.
            </p>
            <p>
              The rule that holds it all together is the <strong>sterile box</strong>: from the
              chest to the waist, and from the fingertips to the elbows, in front of the body. Hands
              stay inside it, above the waist, for the whole operation. A hand that drops below the
              waist, a glove that touches a mask, a back turned to the field — each is a break, and
              a break means re-gloving at best and re-scrubbing at worst. Nobody in the room is
              embarrassed to call one out; the quietest person in theatre is allowed — expected —
              to say &ldquo;you&rsquo;re contaminated&rdquo; to the most senior surgeon there.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Zone or role', 'Sterile?', 'Defining rule']}
              rows={[
                ['Sterile field (draped patient, Mayo stand)', 'Yes', 'Only sterile items may touch it'],
                ['Scrubbed team (surgeon, assistant, scrub nurse)', 'Yes', 'Hands in front, above the waist, inside the sterile box'],
                ['Circulating nurse', 'No', 'Opens packs and fetches; never touches the field'],
                ['Anaesthetist', 'No', 'Guards the airway behind the drape screen'],
                ['Laminar airflow', 'Clean air', 'Falls over the table; never lean between it and the wound'],
                ['Doors & traffic', 'No', 'Kept closed once draped; every opening lets microbes in'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Aseptic technique">
              The set of practices that keeps microbes out of the sterile field: scrubbing, gowning,
              and gloving, sterile drapes and instruments, and the discipline of never letting
              anything unsterile cross the line. It is distinct from <em className="latin">antisepsis</em> —
              killing microbes on skin with soap or iodine — and from <em className="latin">sterilisation</em>,
              killing all microbes on instruments with heat or gas. Asepsis is the behaviour; the
              other two are the chemistry.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <Callout kind="warning">
              This lesson teaches the concepts behind the operating room, not the practice. Scrubbing,
              gowning, and sterile technique are learned supervised, in a real theatre, with an
              instructor watching — never from a web page alone. The stakes are a real
              patient&rsquo;s wound, and a break in technique is a surgical site infection waiting
              to happen.
            </Callout>
          </div>
          <div className="mt-6">
            <Callout kind="info">
              The word &ldquo;sterile&rdquo; has a strict meaning: free of all living microbes. A
              gown is sterile at the front and unsterile at the back — not because the fabric
              differs, but because the back is unwatched and therefore cannot be vouched for.
              Sterility is as much about what you can see and guarantee as about what was
              sterilised.
            </Callout>
          </div>
        </>
      }
      cards={[
        { term: 'Sterile field', latin: 'campus sterilis', back: 'The draped patient, the Mayo stand, and everything inside the dashed line. Only sterile items may touch it — one unsterile touch breaks it, not bends it.' },
        { term: 'The sterile box', latin: 'capsa sterilis', back: 'The space from chest to waist and fingertips to elbows, in front of the body. Scrubbed hands live inside it for the whole operation — never below the waist, never behind the back.' },
        { term: 'Laminar airflow', latin: 'fluxus laminaris', back: 'Filtered air falling straight down over the operating table, washing skin cells and dust away from the wound. Never lean over the wound — you would stand between the clean air and the patient.' },
        { term: 'Circulating nurse', latin: 'nutrix circulans', back: 'The unsterile nurse who runs the room: she opens sterile packs for the scrub nurse, fetches instruments, counts sponges aloud, and documents — she never touches the field herself.' },
      ]}
      questions={[
        {
          q: 'The surgeon’s glove brushes their mask while adjusting it. What is the correct response?',
          options: [
            'Carry on — the mask is part of the sterile setup',
            'Wipe the glove on the sterile drape to clean it',
            'The glove is contaminated and must be changed',
            'Spray the glove with antiseptic and continue',
          ],
          answer: 2,
          why: 'The mask is wet with breath and covered in microbes from the mouth and nose. A glove that touches it is unsterile, and so is everything it touches next — it must be changed before the hand goes back to the field.',
        },
        {
          q: 'Where do a scrubbed surgeon’s hands belong during the operation?',
          options: [
            'Resting on the Mayo stand between steps',
            'In front of the body, above the waist, inside the sterile box',
            'At the sides, hanging naturally, to rest the shoulders',
            'Behind the back while listening to the anaesthetist',
          ],
          answer: 1,
          why: 'The sterile box runs from chest to waist, fingertips to elbows, in front of the body. Hands below the waist or behind the back have left it — the gown there is unsterile and the air below the table is the dirtiest in the room.',
        },
        {
          q: 'Why does the circulating nurse never scrub in?',
          options: [
            'She is not trained in surgery',
            'Her job is the unsterile side of the room: opening packs, fetching, counting, documenting',
            'Only doctors are allowed to be sterile',
            'Sterile gowns do not fit over her uniform',
          ],
          answer: 1,
          why: 'The room needs someone on the unsterile side. The circulating nurse opens sterile packs for the scrub nurse to take from, fetches extra instruments, and counts sponges — work that can only be done by unsterile hands.',
        },
      ]}
      closing={
        <Callout kind="key">
          The operating room is two worlds and one line. The field, the team, and the airflow are
          built to keep microbes out of an open wound — and the whole system rests on a piece of
          geometry you can remember with your own body: hands in front, above the waist, until
          the operation ends.
        </Callout>
      }
    />
  )
}

/* ------------------------- Incisions, sutures, and stitches ------------------------- */

/* Note: this lesson has no 3D explorer. A search of Wikimedia Commons
 * (2026-11-29) found no openly licensed 3D model for this topic: the
 * `filetype:stl` searches for "suture needle", "surgical suture",
 * "suturing", "wound", "surgical needle", "surgical instrument",
 * "needle holder", "dermis", "epidermis", and "skin cross section" all
 * returned 0 hits, and no Vh-m-skin.stl / Vh-f-skin.stl exists. The only
 * skin STL on Commons is "3DPX-008679 Foot Skin Nevit Dilmen.stl" — a
 * patient foot's outer surface, with no layers to label and nothing to do
 * with incision or suturing technique. BodyParts3D publishes a whole-body
 * skin surface (FJ2810), but its layers are not visible or labellable on
 * it, so it would teach nothing about the cut. The lesson ships with its
 * animated 2D lab only, and the lab itself zooms into the layers — which
 * is where this lesson lives. */

export function IncisionsLessonBody() {
  return (
    <BodyShell
      lab={<IncisionsLab />}
      chapterTitle="Open Cleanly, Close Gently — the Logic of the Cut and the Stitch"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              Every operation begins with a cut and ends with stitches, and both are planned
              before the scalpel touches skin. The surgeon does not simply cut where the
              problem is: she cuts along <strong>Langer&rsquo;s lines</strong> — the direction
              the skin&rsquo;s collagen fibres run — because a cut parallel to those lines
              falls closed on its own and heals into a thin scar, while a cut across them
              gapes open and heals wide. On the face the lines follow the wrinkles; on the
              limbs they run lengthwise. The first decision of surgery is a piece of
              geometry, made with a pen on the skin before anything is cut.
            </p>
            <p>
              The cut itself is a journey through layers, and each layer behaves differently.
              The <strong>epidermis</strong> is paper-thin and has no blood vessels: a cut
              that stays inside it does not bleed. The <strong>dermis</strong> is the tough,
              living layer — collagen for strength, vessels that bleed, nerves that feel.
              Below it lies <strong>fat</strong>, soft and nearly bloodless, and below that
              the <strong>fascia</strong>, a sheet so strong that deep stitches anchor to
              it. A good incision knows exactly which layer it is in at every moment, and
              a good closure rebuilds them one by one, leaving no empty space behind —
              because an empty space fills with blood or fluid, and fluid is where
              infection starts.
            </p>
            <p>
              Suturing is the same discipline in reverse. The needle is curved because the
              hand turns, it does not push straight: the surgeon follows the arc, biting
              the <strong>dermis</strong> on both sides of the wound — never the epidermis
              alone, which tears — and taking equal bites so the edges meet level. The
              knot is tied flat and off to one side, never on top of the healing edges.
              And the tension is the whole art: tight enough that the edges touch, loose
              enough that blood still reaches them. A stitch pulled too tight strangles
              the tissue it was meant to save — the edges turn white, then black — while
              a stitch left too loose lets the wound gape, and a gaping wound heals
              slowly, if it heals at all.
            </p>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-skin-openstax.jpg"
              alt="The structure of the skin: epidermis on top, dermis with hair follicles, glands and vessels beneath it, and hypodermis (subcutaneous fat) below"
              caption="Real anatomy reference — the skin as a textbook draws it: the thin epidermis on top, the dermis with its hair follicles, sweat glands and vessels beneath it, and the fatty hypodermis below. The lab above cuts through exactly these layers — and the stitch must bite the dermis, the only layer strong enough to hold it."
              credit="OpenStax College, Anatomy & Physiology, Figure 5.1 · CC BY 3.0 · via Wikimedia Commons"
            />
          </div>
          <div className="prose-wiki mt-6 max-w-3xl">
            <p>
              What the stitch is made of matters as much as how it is tied. Some threads
              are <strong>absorbable</strong> — the body dissolves them over days or weeks,
              so they are used deep inside, where nobody can take them out. Others are{' '}
              <strong>non-absorbable</strong> — nylon or polypropylene — and stay until
              someone removes them: about five to seven days on the face, where the blood
              supply is rich and healing is fast, seven to ten days on the trunk and
              limbs, and longer over a joint, where every movement tugs the wound open.
              A stitch left in too long leaves track marks — the little cross-hatch scars
              that say the thread stayed past its welcome.
            </p>
            <p>
              Then the wound heals in three overlapping phases, and the scar is the
              receipt. First <strong>inflammation</strong>: blood clots, white cells clean
              the wound, and the edges swell and redden for a few days. Then{' '}
              <strong>proliferation</strong>: new vessels and collagen fill the gap, and
              the surface re-epithelialises — the wound closes. Then{' '}
              <strong>remodelling</strong>, which takes months: the collagen reorganises
              along the lines of tension, and the scar fades and flattens. A scar never
              regains the full strength of uninjured skin — about 80% at best — which is
              why a surgeon&rsquo;s real product is not the stitch, but the scar that
              remains after it is gone.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Layer the cut crosses', 'What happens', 'What the closure must do']}
              rows={[
                ['Epidermis', 'No bleeding — no vessels; stings only via the nerves below', 'Edges must meet exactly, or the scar steps'],
                ['Dermis', 'Bleeds; this is the strong layer', 'The stitch must bite here — it is what holds'],
                ['Subcutaneous fat', 'Little bleeding; leaves a space if not closed', 'Close layer by layer — no dead space for fluid to collect'],
                ['Fascia', 'Tough, nearly bloodless sheet', 'Deep stitches anchor here for strength'],
                ['Muscle', 'Bleeds freely; cut across, it loses function', 'Split along the fibres instead of cutting across them'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Langer's lines">
              The lines along which the skin&rsquo;s collagen fibres run — the direction of
              least tension. An incision made parallel to them falls closed on its own
              and heals into a narrow scar; one made across them gapes and heals wide.
              Named after the Austrian anatomist Karl Langer, who mapped them in 1861 by
              puncturing cadaver skin with a round awl and watching the holes stretch
              into slits along the fibre direction.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Stitch pattern', 'How it works', 'When it is chosen']}
              rows={[
                ['Simple interrupted', 'One stitch, one knot, repeated down the wound', 'Most wounds — each stitch stands alone if one fails'],
                ['Continuous (running)', 'One thread zig-zagging with a knot at each end', 'Long, straight wounds — fast and evenly tensioned'],
                ['Vertical mattress', 'A wide deep bite, then a narrow shallow one', 'Thick skin that must heal with its edges everted, not inverted'],
              ]}
            />
          </div>
          <div className="mt-6">
            <Callout kind="warning">
              This lesson teaches the concepts behind incisions and sutures, not the
              practice. Cutting skin and placing stitches are learned supervised, on
              models and then on real patients with an instructor watching — never from
              a web page alone. The stakes are a real person&rsquo;s wound, and a badly
              placed stitch is an infection or a scar that lasts a lifetime.
            </Callout>
          </div>
          <div className="mt-6">
            <Callout kind="info">
              A scar&rsquo;s final strength is about 80% of uninjured skin — and that
              takes a year or more of remodelling to reach. This is why surgeons protect
              a fresh wound from tension for weeks after the stitches come out: the
              thread is gone, but the scar is still earning its strength.
            </Callout>
          </div>
        </>
      }
      cards={[
        { term: "Langer's lines", latin: 'lineae Langeri', back: 'The direction the skin’s collagen fibres run. Cut parallel to them and the wound falls closed and heals narrow; cut across them and it gapes and heals wide. The first decision of surgery is geometry, drawn on the skin with a pen.' },
        { term: 'Dermis', latin: 'dermis · corium', back: 'The tough, living layer under the epidermis: collagen for strength, vessels that bleed, nerves that feel. A suture must bite the dermis — a stitch in the epidermis alone tears straight out.' },
        { term: 'Simple interrupted suture', latin: 'sutura interrupta', back: 'One stitch, one knot, repeated down the wound. Each stitch stands alone, so if one fails the rest still hold — the most common pattern, and the most forgiving to learn.' },
        { term: 'Absorbable suture', latin: 'sutura absorbilis', back: 'A thread the body dissolves over days or weeks, used deep inside where nobody can take it out. Non-absorbable threads — nylon, polypropylene — stay until someone removes them, about 5–7 days on the face and 7–10 days on the trunk and limbs.' },
      ]}
      questions={[
        {
          q: 'A surgeon plans an incision on the forearm. Why does she draw it along Langer’s lines rather than across them?',
          options: [
            'The lines mark where the nerves run, so cutting along them avoids numbness',
            'A cut parallel to the lines falls closed on its own and heals into a narrow scar',
            'The lines are where the skin is thinnest, so the cut bleeds less',
            'Cutting along the lines means the scar will match the bone underneath',
          ],
          answer: 1,
          why: 'Langer’s lines follow the direction of the skin’s collagen fibres — the direction of least tension. A cut along them is pulled closed by the skin itself; a cut across them is pulled open, and heals into a wide scar.',
        },
        {
          q: 'The stitch is pulled so tight that the skin edges turn white. What is wrong?',
          options: [
            'Nothing — white edges mean the wound is sealed against infection',
            'The thread is the wrong colour and should be changed',
            'The stitch is strangulating the tissue: blood cannot reach the edges, so they will not heal',
            'The knot is too small and needs another throw',
          ],
          answer: 2,
          why: 'White edges mean the blood has been squeezed out of them. A stitch must approximate the edges — bring them just together — not strangle them. Ischaemic edges die instead of healing, and a dead edge is an open door for infection.',
        },
        {
          q: 'Why must a suture bite the dermis, not just the epidermis?',
          options: [
            'The epidermis is too deep for the needle to reach',
            'The dermis is where the collagen is — it is the only layer strong enough to hold a stitch',
            'Stitches in the epidermis dissolve too quickly',
            'The epidermis has no nerves, so the patient cannot feel the stitch',
          ],
          answer: 1,
          why: 'The epidermis is a thin sheet of cells with no structural strength; a stitch through it alone tears out under the slightest tension. The dermis is dense collagen — the skin’s structural layer — so the needle must bite deep enough to grip it.',
        },
      ]}
      closing={
        <Callout kind="key">
          A good operation is two promises: a cut that respects the layers it crosses,
          and a stitch that brings the edges together without strangling them. The
          scar that remains is the receipt — narrow when the cut followed the
          skin&rsquo;s own lines, and flat when the stitch held just tight enough.
        </Callout>
      }
    />
  )
}

/* ------------------------- Anaesthesia: putting physiology to sleep ------------------------- */

/* Note: this lesson's 3D explorer reuses the Brain lesson's mesh
 * (brain.glb — Nevit Dilmen, CC BY-SA 3.0) with anaesthesia-mapped
 * labels, following the ECG and Gas Exchange precedent: the brain is the
 * organ anaesthesia acts on, and no separate anaesthesia-machine STL
 * exists on Wikimedia Commons (searched `filetype:stl` for "anesthesia",
 * "anaesthesia", "anesthesia machine", "laryngoscope", "endotracheal",
 * and "brainstem" — 0 hits each, verified 2026-11-30). The caption says
 * honestly that the thalamus, the reticular activating system and the
 * receptors themselves lie inside the brain and are not visible on the
 * external surface; the 2D monitor lab shows what happens inside. */

export function AnaesthesiaLessonBody() {
  return (
    <BodyShell
      lab={<AnaesthesiaLabCard />}
      chapterTitle="Putting Physiology to Sleep — How Anaesthesia Switches Consciousness Off, and Back On Again"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              General anaesthesia is the most extraordinary routine in medicine: a
              person is made unconscious, unfeeling, and unmoving — and then brought
              back, on purpose, a few hours later. It is not sleep. A sleeping person
              wakes when you shake them; an anaesthetised person does not, because
              the drugs have switched off the brain&rsquo;s ability to be woken. And
              unlike sleep, it is fully reversible and fully controlled: the
              anaesthetist chooses the depth, watches it second by second on the
              monitor, and reverses it at the end. The first public demonstration
              was ether in Boston in 1846; before that, surgery meant holding a
              conscious patient down.
            </p>
            <p>
              The drugs work by turning the brain&rsquo;s own brakes up. Most general
              anaesthetics — propofol given through a vein, sevoflurane breathed in
              as a gas — boost <strong>GABA</strong>, the brain&rsquo;s main inhibitory
              signal, the chemical that tells neurons to quiet down. Quieted enough,
              the cortex stops producing awareness, the <strong>thalamus</strong> —
              the relay station that forwards sensation to the cortex — stops
              forwarding, and the <strong>reticular activating system</strong> in the
              brainstem, the switch that keeps us awake, is switched off. The
              regions do not just go quiet individually: they stop talking to each
              other. That breakdown of communication between brain regions is, as
              far as we can tell, what unconsciousness actually is.
            </p>
            <p>
              But unconsciousness alone is not enough for surgery. Three more things
              are needed, and the anaesthetist provides each one separately. Pain
              signals are blocked with an <strong>opioid</strong> such as fentanyl —
              the brain may be asleep, but the spinal cord still receives the cut,
              and without analgesia the body still reacts with surging heart rate and
              blood pressure. Movement is prevented with a <strong>muscle
              relaxant</strong> such as rocuronium, which blocks the junction where
              nerves meet muscle — so completely that the patient cannot breathe,
              which is why a ventilator takes over the breathing and the anaesthetist
              watches the exhaled carbon dioxide on the monitor. And memory is
              prevented by the anaesthetic itself: the patient must wake with no
              memory of the operation at all.
            </p>
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-anaesthesia-machine.jpg"
              alt="A modern anaesthesia workstation: the machine that delivers anaesthetic gas and oxygen, monitors the patient, and ventilates their lungs during surgery"
              caption="Real anatomy reference — the anaesthesia workstation, the machine at the head of the operating table. It mixes oxygen with anaesthetic gas, ventilates the patient's lungs, and watches the heart, blood pressure, oxygen, and exhaled carbon dioxide — the same numbers the lab's monitor shows. The anaesthetist stands here for the whole operation, titrating the drugs to the person in front of them."
              credit="Photo by DiverDave · CC BY-SA 3.0 · via Wikimedia Commons"
            />
          </div>
          <div className="prose-wiki mt-6 max-w-3xl">
            <p>
              The operation runs in three acts. <strong>Induction</strong> is the
              going-under: propofol through the vein, seconds to work, the patient
              drifting off mid-sentence. <strong>Maintenance</strong> is the long
              middle: sevoflurane gas keeps the depth steady, the relaxant keeps
              the body still, the ventilator breathes, and the anaesthetist&rsquo;s
              eyes rarely leave the monitor — heart rate, blood pressure, oxygen
              saturation, exhaled carbon dioxide, and the depth index (BIS), held
              in its target band of 40 to 60. <strong>Emergence</strong> is the
              waking: the gas is switched off, the relaxant is reversed, the drugs
              wash out through the lungs and the liver, and the patient opens
              their eyes in recovery, usually remembering nothing after the mask.
            </p>
            <p>
              It is remarkably safe — and the safety is the monitoring, not the
              drugs. Accidental awareness during general anaesthesia, waking up
              during the operation, happens in roughly 1 in 19,000 anaesthetics,
              and the monitor is what keeps it that rare: a rising depth index or
              a climbing heart rate is the early warning that the patient is
              getting light, long before they could ever wake. The commonest
              complaints afterwards are far more ordinary — nausea, a sore throat
              from the breathing tube, grogginess — and the anaesthetist&rsquo;s job
              does not end when the patient wakes: they stay responsible until
              the patient is safely awake, breathing well, and out of pain.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Drug', 'Given how', 'What it does']}
              rows={[
                ['Propofol', 'Into a vein (IV bolus)', 'Switches consciousness off in seconds — the induction drug; also drops the blood pressure, which the anaesthetist expects'],
                ['Sevoflurane', 'Breathed in as a gas', 'Keeps the patient asleep for the whole operation; switched off to wake them, and breathed straight back out'],
                ['Fentanyl', 'Into a vein (opioid)', 'Blocks pain — the spinal cord still receives the cut, so analgesia is given even though the patient is unconscious'],
                ['Rocuronium', 'Into a vein (muscle relaxant)', 'Blocks the nerve–muscle junction so the patient cannot move — including the breathing muscles, so a ventilator takes over'],
              ]}
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="General anaesthesia">
              A reversible, drug-induced state with four parts: unconsciousness (no
              awareness), amnesia (no memory of the operation), analgesia (no pain),
              and muscle relaxation (no movement). It is not sleep — a sleeping
              person can be woken by a shake, an anaesthetised person cannot — and
              it is given only with full monitoring of the heart, blood pressure,
              oxygen, and breathing, because the same drugs that switch off
              consciousness also switch off the drive to breathe.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Phase', 'What the patient experiences', 'What the anaesthetist watches']}
              rows={[
                ['Induction', 'Drifting off mid-sentence; nothing after the mask', 'Blood pressure dipping from propofol; the airway, as the breathing tube goes in'],
                ['Maintenance', 'Nothing — no awareness, no memory, no pain', 'Depth (BIS 40–60), heart rate, blood pressure, oxygen, exhaled CO₂'],
                ['Emergence', 'Waking in recovery, groggy, usually remembering nothing', 'Breathing returning on its own; the tube coming out only once the patient can protect their airway'],
              ]}
            />
          </div>
          <div className="mt-6">
            <Callout kind="warning">
              This lesson teaches the concepts behind anaesthesia, not the practice.
              Anaesthesia is given only by trained professionals, with monitoring,
              oxygen, and resuscitation equipment at hand — the drugs that switch
              off consciousness also switch off breathing, and the margin between
              asleep and dangerously deep is measured in minutes and milligrams.
              Decisions about anaesthesia belong to clinicians, never to a web page.
            </Callout>
          </div>
          <div className="mt-6">
            <Callout kind="info">
              The depth of anaesthesia is measured, not guessed: the BIS index
              (bispectral index) turns the brain&rsquo;s electrical activity into a
              number from 0 to 100 — 90 to 100 is awake, 40 to 60 is the target
              band for surgery, below 40 is deeper than needed. Accidental
              awareness during general anaesthesia is rare, about 1 in 19,000
              anaesthetics (NAP5, UK), and the monitor is what keeps it that rare.
            </Callout>
          </div>
        </>
      }
      cards={[
        { term: 'General anaesthesia', latin: 'anaesthesia generalis', back: 'A reversible, drug-induced state: no awareness, no memory of the operation, no pain, no movement. It is not sleep — a sleeping person wakes when shaken, an anaesthetised person does not — and it is given only with full monitoring, because the same drugs also switch off breathing.' },
        { term: 'Propofol', latin: 'propofolum', back: 'The milky-white drug given through a vein to put a patient under: it switches consciousness off in seconds by boosting GABA, the brain’s inhibitory signal. It also relaxes the blood vessels, so blood pressure dips — the anaesthetist expects it and watches for it.' },
        { term: 'BIS', latin: 'bispectral index', back: 'A number from 0 to 100 that turns the brain’s electrical activity (the EEG) into a depth reading: 90–100 is awake, 40–60 is the target band for surgery, below 40 is deeper than needed. It is the anaesthetist’s early warning that a patient is getting light.' },
        { term: 'Muscle relaxant', latin: 'relaxans musculorum', back: 'A drug such as rocuronium that blocks the junction where nerves meet muscle, so the patient cannot move at all — including the diaphragm and breathing muscles. That is why a ventilator breathes for the patient during surgery, and why the relaxant is reversed before waking.' },
      ]}
      questions={[
        {
          q: 'Why is general anaesthesia not the same as sleep?',
          options: [
            'Sleep is deeper than anaesthesia, so it is harder to wake from',
            'A sleeping person wakes when shaken; an anaesthetised person cannot be woken, because the drugs have switched off the brain’s ability to be woken',
            'Anaesthesia only affects the muscles, while sleep affects the brain',
            'There is no difference — anaesthesia is just medically induced sleep',
          ],
          answer: 1,
          why: 'Sleep is a reversible state the brain enters and leaves on its own; a shake or a loud noise wakes a sleeper. Anaesthesia switches off the brainstem’s arousal system and breaks communication between brain regions, so no stimulus wakes the patient — only the drugs wearing off does.',
        },
        {
          q: 'The monitor shows a BIS of 48 during surgery. What does that mean?',
          options: [
            'The patient is awake and aware of the operation',
            'The patient is in the target band for surgical anaesthesia — deep enough for no awareness, light enough not to over-suppress the body',
            'The patient is dangerously deep and must be woken immediately',
            'The monitor has failed and the number cannot be trusted',
          ],
          answer: 1,
          why: 'BIS runs 0–100: 90–100 is awake, 40–60 is the target band for surgery, below 40 is deeper than needed. At 48 the patient is asleep with no awareness and no memory, while the heart and blood pressure are not over-suppressed — exactly where the anaesthetist wants them.',
        },
        {
          q: 'A muscle relaxant such as rocuronium is given during surgery. Why must a ventilator breathe for the patient?',
          options: [
            'The relaxant puts the patient to sleep, and sleeping people stop breathing',
            'The relaxant blocks the nerve–muscle junction everywhere — including the diaphragm and breathing muscles — so the patient cannot breathe on their own',
            'The ventilator is needed to deliver the sevoflurane gas, and breathing is a side effect',
            'The relaxant makes the lungs collapse, so air must be forced in',
          ],
          answer: 1,
          why: 'Muscle relaxants block the junction where motor nerves meet muscle fibres, all over the body — not just the arms and legs. The diaphragm is a muscle too, so once it is relaxed the patient cannot draw a breath, and the ventilator takes over until the relaxant is reversed.',
        },
      ]}
      closing={
        <Callout kind="key">
          Anaesthesia is three promises kept at once: the patient feels nothing,
          moves nothing, and remembers nothing — while the breathing and the blood
          pressure stay safe. The drugs make the promises; the monitor, and the
          anaesthetist watching it, keep them.
        </Callout>
      }
    />
  )
}

/* ------------------------- Valve replacement ------------------------- */

export function ValveLessonBody() {
  return (
    <BodyShell
      lab={<ValveLabCard />}
      chapterTitle="One-Way Gates, Swapped"
      chapter={
        <>
          <div className="prose-wiki mt-4 max-w-3xl">
            <p>
              The heart has four one-way gates, and each one does the same job in a
              different place: open when blood must pass, shut when it must not fall
              back. The <strong>aortic valve</strong> is the exit gate of the left
              ventricle, between the ventricle and the aorta. With every heartbeat it
              opens for a fraction of a second — the three thin <strong>cusps</strong>{' '}
              swing apart and blood leaves for the body — then snaps shut as the
              ventricle relaxes. The seal is elegant: the pressure of the blood
              already in the aorta presses the cusps together, so the harder the
              blood pushes back, the tighter the gate seals.
            </p>
            <p>
              A valve fails in two opposite ways. In <strong>stenosis</strong> it
              will not open: years of wear stiffen the cusps and crust them with
              calcium until the gate barely parts, and the ventricle must push blood
              through a keyhole. The pressure gradient across the valve climbs — 40
              mmHg or more where a healthy valve shows almost none — and the
              ventricle&rsquo;s muscle thickens to cope, the way any muscle thickens
              against a heavier load. In <strong>regurgitation</strong> the valve
              will not close: the cusps no longer meet, blood falls back into the
              ventricle with every beat, and the chamber dilates to hold the extra
              volume. Severe symptomatic aortic stenosis — breathlessness, chest
              pain, fainting on exertion — is the classic reason a valve is
              replaced: once symptoms appear, the valve does not heal itself.
            </p>
            <p>
              There are two routes in. In <strong>SAVR</strong> — surgical aortic
              valve replacement, the operation in the lab above — the chest is
              opened, the heart–lung machine takes over the circulation, the aorta
              is opened and the diseased cusps are cut out, and the new valve is
              sewn into the annulus, the fibrous ring the cusps hung from. In{' '}
              <strong>TAVR</strong> — transcatheter replacement — the new valve
              travels on a catheter through the groin and is opened up <em>inside</em>{' '}
              the old valve: the old cusps are pushed aside, not removed, and there
              is no chest opening and no heart–lung machine. TAVR suits patients
              for whom open surgery carries high risk; SAVR remains the standard
              for younger, lower-risk patients, because its long-term record is
              the longest we have.
            </p>
            <p>
              The new valve itself is a trade-off, made with the patient, not for
              them. A <strong>mechanical</strong> valve — two carbon discs, the one
              in the lab — lasts for decades, but blood sees a foreign surface, so
              the patient takes the blood thinner warfarin for life and may hear a
              faint click with every beat. A <strong>tissue</strong> valve — pig
              valve or cow pericardium shaped into cusps — needs no lifelong
              thinner and sounds like nothing at all, but it wears out in roughly
              ten to fifteen years, and a worn tissue valve means a second
              procedure. Decades without a second operation, or a daily pill
              forever: that is the real choice, and it turns on the patient&rsquo;s
              age, their other conditions, and what they are willing to live with.
            </p>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Valve', 'Sits between', 'Its job']}
              rows={[
                ['Aortic valve', 'Left ventricle → aorta', 'Lets blood out to the body; stops it falling back into the ventricle'],
                ['Mitral valve', 'Left atrium → left ventricle', 'Lets the ventricle fill; stops blood washing back into the atrium'],
                ['Pulmonary valve', 'Right ventricle → pulmonary artery', 'Lets blood out to the lungs; stops it falling back'],
                ['Tricuspid valve', 'Right atrium → right ventricle', 'Lets the right ventricle fill; stops blood washing back into the atrium'],
              ]}
            />
          </div>
          <div className="mt-6">
            <AnatomyFigure
              src="/assets/refs/ref-aortic-valve-gray497.png"
              alt="Gray's Anatomy plate 497: the three cusps of the aortic valve with the sinuses of Valsalva and the origin of the coronary arteries"
              caption="Real anatomy reference — the three cusps of the aortic valve, drawn from dissection more than a century ago: the pockets that catch blood and seal shut, with the sinuses of Valsalva behind them and the coronary arteries leaving just above. Compare with the 3D explorer — the same three cusps, the same three-pointed star."
              credit="Gray's Anatomy (1918), plate 497 · Public domain · via Wikimedia Commons"
            />
          </div>
          <div className="mt-6">
            <DefinitionBox term="Stenosis">
              An abnormal narrowing of a passage. In a valve, cusps stiffened by wear
              and calcium that can no longer open fully — the heart must push blood
              through a keyhole, and the pressure gradient across the valve climbs.
              Its opposite is regurgitation: a valve that can no longer close, so
              blood leaks backwards through it.
            </DefinitionBox>
          </div>
          <div className="mt-6">
            <SpecTable
              head={['Replacement', 'Lifespan', 'The trade-off']}
              rows={[
                ['Mechanical — two carbon discs', 'Decades', 'Lifelong warfarin (a blood thinner) and a faint click with every beat'],
                ['Tissue — pig valve or cow pericardium', 'Roughly 10–15 years', 'No lifelong thinner, but it wears out — a worn tissue valve means a second procedure'],
              ]}
            />
          </div>
          <div className="mt-6">
            <Callout kind="warning" title="Scope of this lesson">
              This lesson explains how a valve replacement works as a concept. Whether
              any person needs one — and whether the route is SAVR or TAVR, mechanical
              or tissue — depends on their valve, symptoms, age, and overall condition,
              and belongs to a cardiology and cardiac-surgery team, not a wiki.
            </Callout>
          </div>
        </>
      }
      cards={[
        { term: 'Stenosis', latin: 'stenosis', back: 'An abnormal narrowing of a passage. In a valve, cusps stiffened by wear and calcium that cannot open fully — the heart must push blood through a keyhole, and the pressure gradient across the valve climbs.' },
        { term: 'Regurgitation', latin: 'regurgitatio', back: 'A valve that does not close properly, so blood leaks backwards through it. In the aortic valve, blood falls back into the left ventricle with every beat — the ventricle dilates to hold the extra volume.' },
        { term: 'Prosthesis', latin: 'prosthesis', back: 'An artificial replacement for a body part. A valve prosthesis is a mechanical (carbon discs) or tissue (animal pericardium) valve sewn into the annulus where the diseased valve was removed.' },
        { term: 'Annulus', latin: 'anulus fibrosus', back: 'The fibrous ring at the base of a valve — the frame the cusps hang from. In a valve replacement the surgeon sews the new valve to this ring, and measures it first to choose the size.' },
      ]}
      questions={[
        {
          q: 'Which valve sits between the left ventricle and the aorta?',
          options: ['Mitral valve', 'Aortic valve', 'Tricuspid valve', 'Pulmonary valve'],
          answer: 1,
          why: 'The aortic valve is the exit gate of the left ventricle — it opens so blood can leave for the body, then seals so blood cannot fall back. The mitral valve is the ventricle’s entrance gate, from the left atrium.',
        },
        {
          q: 'A stenotic aortic valve forces the left ventricle to…',
          options: [
            'Pump against a high pressure gradient, so its muscle thickens',
            'Pump less blood with each beat, so it shrinks',
            'Beat slower, so the gradient falls',
            'Push blood backwards into the left atrium',
          ],
          answer: 0,
          why: 'A stenotic valve barely opens, so the ventricle pushes blood through a keyhole against a gradient of 40 mmHg or more — and like any muscle against a heavier load, its wall thickens. Pushing blood back into the atrium is a mitral problem, not an aortic one.',
        },
        {
          q: 'A patient chooses a mechanical valve over a tissue valve mainly because…',
          options: [
            'It never needs blood thinners',
            'It lasts for decades — at the price of lifelong warfarin',
            'It is sewn in without opening the chest',
            'It grows with the patient',
          ],
          answer: 1,
          why: 'A mechanical valve lasts for decades, but blood sees a foreign surface, so warfarin is taken for life. A tissue valve needs no lifelong thinner but wears out in roughly 10–15 years. The chest-opening question is SAVR versus TAVR, not mechanical versus tissue.',
        },
      ]}
      closing={
        <Callout kind="key">
          A valve is a one-way gate: open when blood must pass, shut when it must not
          fall back. Replacing one is not a repair of the old gate — it is a swap:
          the diseased cusps come out, and a new gate, mechanical or tissue, is sewn
          into the same ring. The engineering question is never whether the new gate
          opens. It is whether it seals — and for how long.
        </Callout>
      }
    />
  )
}
