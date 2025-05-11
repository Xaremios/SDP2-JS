import { Machine } from '@/types/machine';

type FloorPlanProps = {
  machines: { items: Machine[] };
  floorplanSvg: string;
};

export default function FloorPlan( { machines, floorplanSvg } : FloorPlanProps) {

  const parser = new DOMParser();
  const doc = parser.parseFromString(floorplanSvg, 'image/svg+xml');

  machines.items.forEach((machine) => {
    if(machine.x !== null && machine.y != null) {
      const circle = doc.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', machine.x.toString());
      circle.setAttribute('cy', machine.y.toString());
      circle.setAttribute('r', '20');
      circle.setAttribute('fill', 'red');
      circle.setAttribute('stroke', 'black');
      circle.setAttribute('stroke-width', '2');
      doc.querySelector('svg')?.appendChild(circle);
    }
  });

  const updatedFloorPlan = new XMLSerializer().serializeToString(doc);

  console.log(floorplanSvg);

  return (
    <div className="relative w-full h-full">
      <div
        className="w-full h-full"
        dangerouslySetInnerHTML={{ __html: updatedFloorPlan }}
      />
    </div>
  );
}