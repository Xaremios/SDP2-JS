import { Machine } from '@/types/machine';
import { machineStatus } from '@/utils/machineStatus.ts';
import { productionStatus } from '@/utils/productionStatus.ts';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../App.css';

type FloorPlanProps = {
  machines: { items: Machine[] };
  floorplanSvg: string;
  siteId: string | undefined;
};

export default function FloorPlan({ machines, floorplanSvg, siteId }: FloorPlanProps) {
  const [tooltip, setTooltip] = useState<{visible: boolean, x: number, y: number, text: string, color: string}>({
    visible: false,
    x: 0,
    y: 0,
    text: '',
    color: '',
  });

  const svgContainerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!svgContainerRef.current) return;

    const parser = new DOMParser();
    const doc = parser.parseFromString(floorplanSvg, 'image/svg+xml');
    const svgElement = doc.querySelector('svg');

    if (!svgElement) return;

    svgElement.setAttribute('viewBox', '0 0 1350 1350');
    svgElement.removeAttribute('width');
    svgElement.removeAttribute('height');

    machines.items.forEach((machine) => {
      if (machine.x !== null && machine.y != null) {
        const circle = doc.createElementNS('http://www.w3.org/2000/svg', 'circle');
        circle.setAttribute('cx', machine.x.toString());
        circle.setAttribute('cy', machine.y.toString());
        circle.setAttribute('r', '20');
        circle.setAttribute('class', 'machine-circle');
        circle.setAttribute('data-machine-name', machine.name);
        circle.setAttribute('data-machine-id', machine.id.toString());
        
        let color = '#EF4444';
        if (machine.status === machineStatus.RUNNING && machine.productionstatus === productionStatus.HEALTHY) 
          color = '#10B981';

        circle.setAttribute('fill', color);
        circle.setAttribute('data-status-color', color);
        svgElement.appendChild(circle);
      }
    });

    svgContainerRef.current.innerHTML = '';
    svgContainerRef.current.appendChild(svgElement);

    const circles = svgContainerRef.current.querySelectorAll('.machine-circle');
    circles.forEach((circle) => {
      const machineId = circle.getAttribute('data-machine-id');

      circle.addEventListener('mouseenter', (e) => {
        const target = e.target as SVGCircleElement;
        const rect = target.getBoundingClientRect();
        setTooltip({
          visible: true,
          x: rect.left,
          y: rect.top - 40,
          text: target.getAttribute('data-machine-name') || '',
          color: target.getAttribute('data-status-color') || '#3B82F6',
        });
      });

      circle.addEventListener('mouseleave', () => {
        setTooltip((prev) => ({...prev, visible: false}));
      });

      circle.addEventListener('click', (e) => {
        e.stopPropagation();
        if (siteId && machineId) {
          navigate(`/sites/${siteId}/machines/${machineId}`);
        }
      });
    });

    return () => {
      circles.forEach((circle) => {
        circle.replaceWith(circle.cloneNode(true)); // remove all listeners
      });
    };
  }, [machines, floorplanSvg, siteId, navigate]);

  return (
    <div className="floor-plan-container" ref={svgContainerRef}>
      {tooltip.visible && (
        <div 
          className="machine-tooltip"
          data-color={tooltip.color === '#10B981' ? 'green' : 'red'}
          style={{
            left: `${tooltip.x}px`,
            top: `${tooltip.y}px`,
          }}
        >
          <div className="machine-tooltip-indicator" />
          <span>{tooltip.text}</span>
        </div>
      )}
    </div>
  );
}