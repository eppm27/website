import { useEffect, useRef, useState } from "react";

const MIN = 14;
// Room a label needs. Near the right edge it lines up with the box's right side instead.
const LABEL_ROOM = 250;
const pageWidth = () => document.documentElement.clientWidth || window.innerWidth;

// Annotation mode: drag anywhere to draw a labelled box, like the cell annotation tool.
// Boxes live in page coordinates, so they scroll with the page. Nothing is saved.
const Annotator = ({ active, onExit }) => {
  const [boxes, setBoxes] = useState([]);
  const [draft, setDraft] = useState(null);
  const [editing, setEditing] = useState(null);
  const start = useRef(null);

  useEffect(() => {
    if (!active) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape" && editing === null) onExit();
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [active, editing, onExit]);

  const point = (event) => ({ x: event.clientX + window.scrollX, y: event.clientY + window.scrollY });

  const down = (event) => {
    if (editing !== null) return;
    event.currentTarget.setPointerCapture(event.pointerId);
    start.current = point(event);
    setDraft({ ...start.current, w: 0, h: 0 });
  };

  const move = (event) => {
    if (!start.current) return;
    const p = point(event);
    setDraft({
      x: Math.min(p.x, start.current.x),
      y: Math.min(p.y, start.current.y),
      w: Math.abs(p.x - start.current.x),
      h: Math.abs(p.y - start.current.y),
    });
  };

  const up = () => {
    if (draft && draft.w > MIN && draft.h > MIN) {
      setBoxes((list) => [...list, { ...draft, label: `specimen #${list.length + 1}` }]);
      setEditing(boxes.length);
    }
    start.current = null;
    setDraft(null);
  };

  const rename = (index, label) =>
    setBoxes((list) => list.map((box, i) => (i === index ? { ...box, label } : box)));

  const shown = draft ? [...boxes, { ...draft, label: "" }] : boxes;

  return (
    <>
      {shown.length > 0 && (
        <div className="annot-boxes" aria-hidden={editing === null}>
          {shown.map((box, i) => (
            <div
              key={i}
              className={`annot-box ${box.x + LABEL_ROOM > pageWidth() ? "label-end" : ""}`}
              style={{ left: box.x, top: box.y, width: box.w, height: box.h }}
            >
              <svg width={box.w} height={box.h} aria-hidden="true">
                <rect className="annot-halo" x="2" y="2" width={Math.max(0, box.w - 4)} height={Math.max(0, box.h - 4)} rx="8" />
                <rect className="march" x="2" y="2" width={Math.max(0, box.w - 4)} height={Math.max(0, box.h - 4)} rx="8" />
              </svg>
              {box.label !== "" &&
                (editing === i ? (
                  <input
                    className="annot-label hand"
                    aria-label="Label for this box"
                    value={box.label}
                    autoFocus
                    onFocus={(event) => event.target.select()}
                    onChange={(event) => rename(i, event.target.value)}
                    onBlur={() => setEditing(null)}
                    onKeyDown={(event) => {
                      if (event.key === "Enter" || event.key === "Escape") setEditing(null);
                    }}
                  />
                ) : (
                  <span className="annot-label hand">{box.label}</span>
                ))}
            </div>
          ))}
        </div>
      )}

      {active && (
        <>
          <div
            className="annot-layer"
            onPointerDown={down}
            onPointerMove={move}
            onPointerUp={up}
            onPointerCancel={up}
            aria-hidden="true"
          />
          <div className="annot-bar" role="status">
            <span className="hand">annotation mode: drag to box anything</span>
            {boxes.length > 0 && (
              <button type="button" className="annot-button" onClick={() => setBoxes([])}>clear</button>
            )}
            <button type="button" className="annot-button dark" onClick={onExit}>done</button>
          </div>
        </>
      )}
    </>
  );
};

export default Annotator;
