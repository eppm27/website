import { useCallback, useRef } from "react";

const REACH = 20; // how close the pointer gets (in % of the dish) before a bug scoots
const PUSH = 11; // how far it scoots, in % of the dish

// Bugs inside `viewRef` (elements with data-x / data-y in %) shuffle away from the pointer,
// and anything using --lx / --ly (Ei's pupils) looks toward it.
export default function useShyBugs(viewRef) {
  const frame = useRef(0);

  const move = useCallback(
    (event) => {
      const view = viewRef.current;
      if (!view) return;
      const { clientX, clientY } = event;
      cancelAnimationFrame(frame.current);
      frame.current = requestAnimationFrame(() => {
        const rect = view.getBoundingClientRect();
        const px = ((clientX - rect.left) / rect.width) * 100;
        const py = ((clientY - rect.top) / rect.height) * 100;
        const unit = view.offsetWidth / 100;

        view.querySelectorAll(".bug[data-x]").forEach((bug) => {
          const dx = Number(bug.dataset.x) - px;
          const dy = Number(bug.dataset.y) - py;
          const distance = Math.hypot(dx, dy) || 0.01;
          const push = distance < REACH ? ((REACH - distance) / REACH) * PUSH : 0;
          bug.style.setProperty("--px", `${((dx / distance) * push * unit).toFixed(1)}px`);
          bug.style.setProperty("--py", `${((dy / distance) * push * unit).toFixed(1)}px`);
        });

        const lx = px - 50;
        const ly = py - 52;
        const length = Math.hypot(lx, ly) || 1;
        const look = Math.min(1, length / 30) * 3.2;
        view.style.setProperty("--lx", `${((lx / length) * look).toFixed(2)}px`);
        view.style.setProperty("--ly", `${((ly / length) * look).toFixed(2)}px`);
      });
    },
    [viewRef]
  );

  const leave = useCallback(() => {
    cancelAnimationFrame(frame.current);
    const view = viewRef.current;
    if (!view) return;
    view.querySelectorAll(".bug[data-x]").forEach((bug) => {
      bug.style.setProperty("--px", "0px");
      bug.style.setProperty("--py", "0px");
    });
    view.style.setProperty("--lx", "0px");
    view.style.setProperty("--ly", "0px");
  }, [viewRef]);

  return { onPointerMove: move, onPointerDown: move, onPointerLeave: leave };
}
