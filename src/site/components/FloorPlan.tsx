import { Machine } from '@/types/machine';
import { machineStatus } from '@/utils/machineStatus';
import { productionStatus } from '@/utils/productionStatus';
import { useState, useRef, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import '../../App.css';

type FloorPlanProps = {
  machines: { items: Machine[] };
  floorplanSvg: string;
  siteId?: string;
};

export default function FloorPlan({ machines, floorplanSvg, siteId }: FloorPlanProps) {
  const [tooltip, setTooltip] = useState({ visible: false, x: 0, y: 0, text: '', color: '' });
  const svgContainerRef = useRef<HTMLDivElement>(null);
  const navigate = useNavigate();

  useEffect(() => {
    if (!svgContainerRef.current) 
      return;

    // Parse and prepare SVG
    const doc = new DOMParser().parseFromString(floorplanSvg, 'image/svg+xml');
    const svgElement = doc.querySelector('svg');
    if (!svgElement) 
      return;

    // Set SVG attributes
    svgElement.setAttribute('viewBox', '0 0 1350 1350');
    svgElement.removeAttribute('width');
    svgElement.removeAttribute('height');

    // Add machine circles
    machines.items.forEach(({ id, x, y, name, status, productionstatus }) => {
      if (x == null || y == null) 
        return;

      const color = (status === machineStatus.RUNNING && productionstatus === productionStatus.HEALTHY) 
        ? '#10B981' : '#EF4444';

      const circle = document.createElementNS('http://www.w3.org/2000/svg', 'circle');
      circle.setAttribute('cx', x.toString());
      circle.setAttribute('cy', y.toString());
      circle.setAttribute('r', '20');
      circle.setAttribute('class', 'machine-circle');
      circle.setAttribute('fill', color);
      circle.setAttribute('data-machine-name', name);
      circle.setAttribute('data-machine-id', id.toString());
      circle.setAttribute('data-status-color', color);

      svgElement.appendChild(circle);
    });

    // Inject SVG into DOM
    svgContainerRef.current.innerHTML = '';
    svgContainerRef.current.appendChild(svgElement);

    // Add event listeners
    const handleMouseEnter = (e: Event) => {
      const target = e.target as SVGCircleElement;
      const { left, top } = target.getBoundingClientRect();
      
      setTooltip({
        visible: true,
        x: left,
        y: top - 40,
        text: target.getAttribute('data-machine-name') || '',
        color: target.getAttribute('data-status-color') || '#3B82F6',
      });
    };

    const handleMouseLeave = () => {
      setTooltip((prev) => ({...prev, visible: false}));
    };

    const handleClick = (e: Event) => {
      e.stopPropagation();
      const machineId = (e.target as SVGCircleElement).getAttribute('data-machine-id');
      if (siteId && machineId) 
        navigate(`/sites/${siteId}/machines/${machineId}`);
    };

    const circles = svgContainerRef.current.querySelectorAll('.machine-circle');
    circles.forEach((circle) => {
      circle.addEventListener('mouseenter', handleMouseEnter);
      circle.addEventListener('mouseleave', handleMouseLeave);
      circle.addEventListener('click', handleClick);
    });

    return () => circles.forEach((circle) => {
      circle.removeEventListener('mouseenter', handleMouseEnter);
      circle.removeEventListener('mouseleave', handleMouseLeave);
      circle.removeEventListener('click', handleClick);
    });
  }, [machines, floorplanSvg, siteId, navigate]);

  if (!tooltip.visible) 
    return <div className="floor-plan-container" ref={svgContainerRef} />;

  return (
    <div className="floor-plan-container" ref={svgContainerRef}>
      <div 
        className="machine-tooltip"
        data-color={tooltip.color === '#10B981' ? 'green' : 'red'}
        style={{ left: `${tooltip.x}px`, top: `${tooltip.y}px` }}
      >
        <div className="machine-tooltip-indicator" />
        <span>{tooltip.text}</span>
      </div>
    </div>
  );
}