import { Machine } from '@/types/machine';
import { machineStatus } from '@/utils/machineStatus.ts';
import { productionStatus } from '@/utils/productionStatus.ts';

type FloorPlanProps = {
  machines: { items: Machine[] };
  floorplanSvg: string;
};

export default function FloorPlan({ machines, floorplanSvg }: FloorPlanProps) {
  const parser = new DOMParser();
  const doc = parser.parseFromString(floorplanSvg, 'image/svg+xml');

  machines.items.forEach((machine) => {
    if (machine.x !== null && machine.y != null) {
      const circle = doc.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', machine.x.toString());
      circle.setAttribute('cy', machine.y.toString());
      circle.setAttribute('r', '20');
      circle.setAttribute('fill', '#3B82F6');
      circle.setAttribute('pointer-events', 'auto');
      circle.setAttribute('style', 'transition: fill 0.3s ease; cursor: pointer;');
      circle.setAttribute('class', 'machine-circle');

      doc.querySelector('svg')?.appendChild(circle);
    }
  });

  const svgElement = doc.querySelector('svg');

  if (svgElement) {
    svgElement.setAttribute('viewBox', '0 0 1350 1350');
    svgElement.removeAttribute('width');
    svgElement.removeAttribute('height');
    
    // Voeg een style element toe voor de hover effecten
    const style = doc.createElementNS('http://www.w3.org/2000/svg', 'style');
    style.textContent = `
      .machine-circle:hover {
        fill: #C10007;
      }
    `;
    svgElement.insertBefore(style, svgElement.firstChild);
  }

  const updatedFloorPlan = new XMLSerializer().serializeToString(doc);

  return (
    <div
      dangerouslySetInnerHTML={{ __html: updatedFloorPlan }}
    />
  );
}