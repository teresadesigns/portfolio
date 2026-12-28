import { CaseStudy, studyMetadata } from "@/components/case-study";
import { Figure, InShort, Rows, Section, Steps } from "@/components/parts";
import { HapticPatterns } from "./haptic-patterns";
import { PebbleDemo } from "./pebble-demo";
import "./pebble.css";

const href = "/work/pebble";

export const metadata = studyMetadata(href);

const observations = [
  { title: "Family", body: "Many people came with someone, and they looked after each other while they waited." },
  { title: "Hands", body: "People leaned on the desk and rested their hands there while they asked for help." },
  { title: "Attention", body: "Most people sat quietly on their phones. I think they already had a lot on their minds." },
];

const rounds = [
  { title: "Learning the gestures", body: "They did every task with only the instruction card.", note: "The card was enough for this one person." },
  { title: "“Your companion is coming”", body: "I made two versions, rising pulses and one long, slow buzz. They picked the pulses, and the slow buzz felt annoying.", note: "The demo uses the rising pulses." },
  { title: "“Not yet” or “coming”", body: "They could not tell what the two patterns meant.", note: "In the demo, each answer also has a light. “Not yet” is orange, and “coming” is green." },
  { title: "Soothing", body: "They liked the idea of using the modes together, but the breathing buzz felt flat.", note: "The demo shows the breath only with light. The buzz still has to rise and fall like a real breath." },
];

const nextSteps = [
  { title: "Add a switch between soothing and calling", body: "It would be a small slider that people can feel with a finger, so they don’t mix up the two." },
  { title: "Show that a call is on its way", body: "Right now, the signal after a call is short and easy to miss. It should also work for people who are colorblind." },
  { title: "Test it with patients and nurses", body: "I only tested with one person, so I can’t say yet if Pebble helps people feel calmer." },
];

export default function PebbleCaseStudy() {
  return (
    <CaseStudy
      href={href}
      lede="A small object for patients at a clinic. They can squeeze it to feel calmer, or to call the person who came with them."
      numbers={[
        { n: "10", text: "ideas I sketched before this one" },
        { n: "3", text: "gestures to learn, with no screen" },
        { n: "1", text: "person tested the vibrations by touch" },
      ]}
      facts={[
        ["My role", "Interaction designer. I did the hospital visit, the sketches, the prototype and the test."],
        ["When", "Autumn 2026, final project, HCDE\u00a0536 Interaction Design, UW"],
        ["The demo", "This is my prototype. The vibrations are the files I made in Hapticlabs, and here you hear them as sound. The light, warmth and cooling are simulated, and the closing hand is a 3D animation."],
      ]}
      live={<PebbleDemo />}
    >

      <InShort
        items={[
          { title: "The problem", body: "Some patients feel nervous at a clinic, and it can be hard to ask for support out loud." },
          { title: "What I made", body: "I sketched ten ideas, designed the vibration patterns in Hapticlabs, and built an interactive prototype with them." },
          { title: "What I learned", body: "One person tested the vibrations. They learned the gestures from a card, but they could not tell what two of the vibrations meant. In the critique, my classmates said calling and soothing were easy to mix up." },
        ]}
      />

      <Section title="Many people do not come alone" short="The visit">
        <p className="cs-lead">I spent time in the main lobby of UW Medical Center, and I watched how people waited and asked for help.</p>
        <Rows rows={observations} />
        <p>
          I chose not to sit inside a clinic waiting room, because it felt too private to watch patients there. That made me think about how hard it can be to ask for support out loud.
        </p>
        <p>
          So my idea changed. At first I wanted to help older adults while they wait. Now I want to help any patient feel calm and reach the person they came with.
        </p>
      </Section>

      <Section title="From ten ideas to one" short="Ten ideas">
        <p className="cs-lead">Pebble joins two of my ten ideas. One is squeezing to feel calm, and the other is squeezing to call family.</p>
        <p>
          The ideas start when people look for the way and end when they wait for a ride. My top three were all about soothing.
        </p>
        <Figure
          src="/work/pebble/ideas.webp"
          width={1412}
          height={1660}
          alt="Ten concept sketches in blue and yellow, with three ideas about soothing outlined in bold"
          caption="My top three have a bold outline. One helps you breathe slowly when you squeeze it, one calls your family in, and one is an arm band that soothes you while it reads your heart rate."
        />
        <p>
          Then I tried different shapes, like a donut, a cuff, a bracelet, a ring and a clip. I chose the pebble because it fits in the palm and it is easy to squeeze.
        </p>
        <Figure
          small
          src="/work/pebble/forms.webp"
          width={965}
          height={445}
          alt="Sketches of a pebble, a donut, a bracelet and a cuff"
          caption="Some of the shapes I tried"
        />
        <Figure
          src="/work/pebble/sketch.webp"
          width={1624}
          height={805}
          alt="Sketch of Pebble from the top, left and bottom, with a light in the indent and an elastic strap around the hand"
          caption={"The shape I chose, about 7\u00a0×\u00a05\u00a0×\u00a02\u00a0cm, with a strap to hold it in the palm"}
        />
      </Section>

      <Section title="Squeeze it, and it answers" short="How it works">
        <p className="cs-lead">There is no screen and no sound for the patient. They feel the answer in their hand, and a small light shows it too.</p>
        <Rows
          rows={[
            { title: "Hold for 2 seconds", body: "Turns soothing on or off. It starts with warmth." },
            { title: "Squeeze twice", body: "Changes the mode, from warmth to cooling to a breathing light." },
            { title: "Hold for 5 seconds", body: "Calls the companion the patient approved at check-in." },
            { title: "During an exam", body: "The call waits, and Pebble tells the patient “not yet.” It goes through when the exam is over." },
            { title: "The light", body: "Two quick green blinks mean Pebble got it. Orange means “not yet.” Three green blinks mean the companion is coming." },
          ]}
        />
        <p>
          <a href="#try">You can try all of this at the top of the page.</a> There I split calling and soothing into two buttons. In my design, they share the same squeeze.
        </p>
        <Figure
          src="/work/pebble/storyboard.webp"
          width={1150}
          height={530}
          alt="Storyboard of a visit, with check-in with a nurse, holding Pebble on the arm or in the hand, soothing, then a squeeze that calls the companion so they face the visit together"
          caption="An early storyboard. When the patient squeezes, the companion feels a buzz and the nurse gets a note. I took the nurse’s note out later."
        />
      </Section>

      <Section title="Designing the vibrations" short="Vibrations">
        <p className="cs-lead">I used Hapticlabs, a tool for making vibration patterns, to give each answer its own feeling.</p>
        <HapticPatterns />
        <p>
          I first designed the patterns on my phone. When I played them on the Hapticlabs kit, they felt different from what I wanted. Next time, I will tune them on the device I test with.
        </p>
      </Section>

      <Section title="Testing it in the hand" short="The test">
        <p className="cs-lead">A screen can’t show how a vibration feels, so I made a Pebble that someone could hold.</p>
        <Figure
          small
          src="/work/pebble/prototype.webp"
          width={960}
          height={560}
          alt="A hand squeezing a colorful knitted sock with a wire going to a small vibration kit, next to a laptop"
          caption="My first prototype, a knitted sock around a small vibration motor, connected to the Hapticlabs kit"
        />
        <p>
          I tested it with one person who knows me and the project. They held the sock while I played each vibration from Hapticlabs, out of their sight. I did not explain a pattern before they felt it. This version had no light or warmth.
        </p>
        <Rows rows={rounds} />
        <p>
          They also told me that Pebble would feel unnecessary at urgent care, because there you only want to see the doctor soon. So now I design it for regular clinic visits.
        </p>
      </Section>

      <Section title="A nurse should not see every call" short="Privacy">
        <p className="cs-lead">My classmates liked the soothing part. The calling part needed more work.</p>
        <Rows
          rows={[
            { title: "Before", body: "Every call went to a nurse first, and the nurse chose “accept” or “not yet.”" },
            { title: "What my classmates said", body: "This is a private moment. If a nurse sees every call, patients may not trust Pebble, and nurses get more work." },
            { title: "Now", body: "The patient approves their companion at check-in, and the call goes straight to them. It only waits during an exam." },
          ]}
        />
        <p>
          One problem is still open. Calling and soothing both start with a squeeze, so my classmates worried that people would call someone by mistake.
        </p>
      </Section>

      <Section title="What I would do next" short="What’s next">
        <Steps steps={nextSteps} />
      </Section>
    </CaseStudy>
  );
}
