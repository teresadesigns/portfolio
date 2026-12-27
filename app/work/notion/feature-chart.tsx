import { Bars } from "@/components/figures";

// How many of the 16 survey respondents said they have used each feature.
const features = [
  { label: "Pages and subpages", value: 15 },
  { label: "Table view", value: 15 },
  { label: "Blocks", value: 13 },
  { label: "Board view", value: 10 },
  { label: "Built-in templates", value: 10 },
  { label: "Own templates", value: 8 },
  { label: "Sharing", value: 8 },
  { label: "Gallery, list or timeline", value: 7 },
  { label: "Notion AI", value: 7 },
  { label: "Linked databases", value: 5 },
  { label: "Relations and rollups", value: 2 },
  { label: "Web clipper", value: 2 },
];

export function FeatureChart() {
  return (
    <Bars title="How many of the 16 people have used each feature" max={16} bars={features} short>
      Relations and rollups connect one table to another. Only 2 of the 16 people have used them.
    </Bars>
  );
}
