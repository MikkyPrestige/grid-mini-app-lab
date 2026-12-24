import { useEffect, useState, type PointerEvent } from 'react';
import type { Box } from './layout';

export const CORNERS = {
  nw: { x: -1, y: -1, className: 'top-0 left-0 cursor-nwse-resize' },
  ne: { x: 1, y: -1, className: 'top-0 right-0 cursor-nesw-resize' },
  sw: { x: -1, y: 1, className: 'bottom-0 left-0 cursor-nesw-resize' },
  se: { x: 1, y: 1, className: 'right-0 bottom-0 cursor-nwse-resize' },
} as const;

export type Corner = keyof typeof CORNERS;

interface Drag {
  box: Box;
  corner: Corner;
  startX: number;
  startY: number; // page coordinates, so scrolling during a drag counts
  dx: number;
  dy: number;
  clientY: number;
}

const EDGE = 60;

/** Tracks a corner drag. Nothing changes until release; Escape cancels. */
export function useCornerResize(
  onCommit: (box: Box, corner: Corner, dx: number, dy: number) => void,
) {
  const [drag, setDrag] = useState<Drag | null>(null);
  const active = drag !== null;

  // Scroll while the pointer rests near the top or bottom of the window.
  useEffect(() => {
    if (!active) return;
    let frame = requestAnimationFrame(function tick() {
      setDrag((current) => {
        if (!current) return current;
        const { clientY } = current;
        const speed = clientY > window.innerHeight - EDGE ? 12 : clientY < EDGE ? -12 : 0;
        if (speed) window.scrollBy(0, speed);
        const dy = clientY + window.scrollY - current.startY;
        return dy === current.dy ? current : { ...current, dy };
      });
      frame = requestAnimationFrame(tick);
    });
    const cancel = (event: KeyboardEvent) => event.key === 'Escape' && setDrag(null);
    window.addEventListener('keydown', cancel);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener('keydown', cancel);
    };
  }, [active]);

  const handlers = (box: Box, corner: Corner) => ({
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (event.button !== 0) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      const { clientX, clientY } = event;
      const startY = clientY + window.scrollY;
      setDrag({ box, corner, startX: clientX, startY, dx: 0, dy: 0, clientY });
    },
    onPointerMove(event: PointerEvent<HTMLElement>) {
      const { clientX, clientY } = event;
      setDrag(
        (current) =>
          current && {
            ...current,
            clientY,
            dx: clientX - current.startX,
            dy: clientY + window.scrollY - current.startY,
          },
      );
    },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      if (!drag) return;
      const dx = event.clientX - drag.startX;
      const dy = event.clientY + window.scrollY - drag.startY;
      onCommit(drag.box, drag.corner, dx, dy);
      setDrag(null);
    },
    onPointerCancel: () => setDrag(null),
  });

  return { drag, handlers };
}
