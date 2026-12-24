import { useEffect, useState, type MouseEvent, type PointerEvent } from 'react';

interface Drag<T> {
  item: T;
  startX: number;
  startY: number; // page coordinates, so scrolling during a drag counts
  dx: number;
  dy: number;
  clientY: number;
  moved: boolean;
}

const EDGE = 60;
const THRESHOLD = 6; // Smaller movements are clicks.

/** A pointer drag with edge scrolling. Nothing changes until release; Escape cancels. */
export function useDrag<T>(onDrop: (item: T, dx: number, dy: number) => void) {
  const [drag, setDrag] = useState<Drag<T> | null>(null);
  const active = drag !== null;

  const at = (current: Drag<T>, clientX: number, clientY: number): Drag<T> => {
    const dx = clientX - current.startX;
    const dy = clientY + window.scrollY - current.startY;
    const moved = current.moved || Math.hypot(dx, dy) > THRESHOLD;
    return { ...current, clientY, dx, dy, moved };
  };

  useEffect(() => {
    if (!active) return;
    let frame = requestAnimationFrame(function tick() {
      setDrag((current) => {
        if (!current?.moved) return current;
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

  const handlers = (item: T) => ({
    onPointerDown(event: PointerEvent<HTMLElement>) {
      if (event.button !== 0) return;
      event.preventDefault();
      event.currentTarget.setPointerCapture(event.pointerId);
      delete event.currentTarget.dataset.dragged;
      const { clientX: startX, clientY } = event;
      const startY = clientY + window.scrollY;
      setDrag({ item, startX, startY, dx: 0, dy: 0, clientY, moved: false });
    },
    onPointerMove(event: PointerEvent<HTMLElement>) {
      const { clientX, clientY } = event;
      setDrag((current) => current && at(current, clientX, clientY));
    },
    onPointerUp(event: PointerEvent<HTMLElement>) {
      if (!drag) return;
      const end = at(drag, event.clientX, event.clientY);
      if (end.moved) {
        // Stops the click that follows a drag from toggling the selection.
        event.currentTarget.dataset.dragged = 'true';
        onDrop(end.item, end.dx, end.dy);
      }
      setDrag(null);
    },
    onPointerCancel: () => setDrag(null),
  });

  return { drag: drag?.moved ? drag : null, handlers };
}

export const followsDrag = (event: MouseEvent<HTMLElement>) =>
  event.currentTarget.dataset.dragged === 'true' && event.detail > 0;
