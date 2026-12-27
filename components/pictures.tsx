import type { ReactNode } from "react";

// The one real picture for each project. The homepage, the Work page and the case study top share it.
// It has no background of its own, so it sits on the project’s color.

type Load = { loading: "eager" | "lazy"; fetchPriority?: "high" };

// How wide the photo is shown, so a phone gets the smaller file.
const WIDE = "(max-width: 860px) 100vw, 60vw";
type PhoneProps = { src: string; alt: string; w: number; h: number; load: Load };

const Phone = ({ src, alt, w, h, load }: PhoneProps) => <img {...load} src={src} width={w} height={h} alt={alt} />;

const pictures: Record<string, (load: Load, sizes: string) => ReactNode> = {
  "/work/ctar-training": (load, sizes) => (
    <img {...load} className="pic-photo" src="/work/ctar/cover.webp" srcSet="/work/ctar/cover-1100.webp 1100w, /work/ctar/cover.webp 1680w" sizes={sizes} width={1680} height={1120} alt="Stock photo of an older woman looking closely at a spoonful of food before she eats it" />
  ),
  "/work/deskes": (load) => (
    <div className="pic-pair">
      <figure>
        <figcaption>What we tested</figcaption>
        <Phone load={load} src="/work/deskes/phone-today.webp" w={560} h={1153} alt="The platform’s home page on a phone. The bar at the top has only a menu button." />
      </figure>
      <figure>
        <figcaption>What we suggested</figcaption>
        <Phone load={load} src="/work/deskes/phone-suggested.webp" w={560} h={1154} alt="The same page with a plus button in the top bar, so people can post from any page." />
      </figure>
    </div>
  ),
  "/work/spendsense": (load) => (
    <div className="pic-phones">
      <Phone load={load} src="/work/spendsense/phone-home.webp" w={720} h={1499} alt="SpendSense home screen. Eating out is over budget, and there is a button called Reflect and Rebalance." />
      <Phone load={load} src="/work/spendsense/phone-rebalanced.webp" w={720} h={1509} alt="Budget Rebalanced. 40 dollars moved from groceries to eating out." />
      <Phone load={load} src="/work/spendsense/phone-goals.webp" w={720} h={1498} alt="Weekly goals and a chart of spending this month." />
    </div>
  ),
  "/work/pebble": (load) => (
    <img {...load} className="pic-sketch" src="/work/pebble/storyboard.webp" width={1150} height={530} alt="Teresa’s storyboard in blue pen and yellow marker. A nurse gives Pebble to a patient and their companion, the patient squeezes it, and they face the visit together." />
  ),
  "/work/notion": (load) => (
    <img {...load} className="pic-notes" src="/work/notion/themes.webp" width={1480} height={1159} alt="Yellow and pink sticky notes from the interviews, grouped into themes by hand" />
  ),
};

/** `first` is for the picture people see before they scroll. The others wait until they are close. */
export function Picture({ href, first, sizes = WIDE }: { href: string; first?: boolean; sizes?: string }) {
  const draw = pictures[href];
  if (!draw) throw new Error(`There is no picture for ${href} yet`);
  return <div className="pic">{draw(first ? { loading: "eager", fetchPriority: "high" } : { loading: "lazy" }, sizes)}</div>;
}
