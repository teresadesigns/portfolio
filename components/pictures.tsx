/* eslint-disable @next/next/no-img-element */
import type { ReactNode } from "react";

// The one real picture for each project. The homepage, the Work page and the case study top share it.
// It has no background of its own, so it sits on the project’s color.

const Phone = ({ src, alt, h }: { src: string; alt: string; h: number }) => <img src={src} width={src.includes("deskes") ? 560 : 720} height={h} alt={alt} />;

const pictures: Record<string, () => ReactNode> = {
  "/work/ctar-training": () => (
    <img className="pic-photo" src="/work/ctar/cover.jpg" width={2000} height={1333} alt="An older woman looking closely at a spoonful of food before she eats it" />
  ),
  "/work/deskes": () => (
    <div className="pic-pair">
      <figure>
        <figcaption>Now</figcaption>
        <Phone src="/work/deskes/phone-today.webp" h={1153} alt="The platform’s home page on a phone. The bar at the top has only a menu button." />
      </figure>
      <figure>
        <figcaption>What we suggested</figcaption>
        <Phone src="/work/deskes/phone-suggested.webp" h={1154} alt="The same page with a plus button in the top bar, so people can post from any page." />
      </figure>
    </div>
  ),
  "/work/spendsense": () => (
    <div className="pic-phones">
      <Phone src="/work/spendsense/phone-home.webp" h={1499} alt="SpendSense home screen. The eating out budget is over, and there is a button called Reflect and Rebalance." />
      <Phone src="/work/spendsense/phone-rebalanced.webp" h={1509} alt="Budget Rebalanced. 40 dollars moved from groceries to eating out." />
      <Phone src="/work/spendsense/phone-goals.webp" h={1498} alt="Weekly goals and a chart of spending this month." />
    </div>
  ),
  "/work/pebble": () => (
    <img className="pic-sketch" src="/work/pebble/storyboard.jpg" width={1150} height={530} alt="Teresa’s storyboard in blue pen and yellow marker. A nurse gives Pebble to a patient and their companion, the patient squeezes it, and they face the visit together." />
  ),
  "/work/notion": () => (
    <img className="pic-notes" src="/work/notion/themes.jpg" width={2000} height={1566} alt="Yellow and pink sticky notes from the interviews, grouped into themes by hand" />
  ),
};

export function Picture({ href }: { href: string }) {
  return <div className="pic">{pictures[href]?.()}</div>;
}
