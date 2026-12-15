// Two lab switches: fluorescence (a dark, glowing theme) and annotation (draw boxes on the page).
const ModeToggles = ({ fluor, onFluor, annotate, onAnnotate }) => (
  <div className="mode-toggles">
    <button
      type="button"
      className="mode-button"
      aria-pressed={fluor}
      onClick={onFluor}
      title="Fluorescence mode"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.6 10.8c.6.5 1 1.2 1 2V16h5.2v-.2c0-.8.4-1.5 1-2A6 6 0 0 0 12 3z" />
      </svg>
      <span className="sr-only">Fluorescence mode</span>
    </button>
    <button
      type="button"
      className="mode-button"
      aria-pressed={annotate}
      onClick={onAnnotate}
      title="Annotation mode: draw boxes on the page"
    >
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M4 20l1.2-4.6L15.6 5a2 2 0 0 1 2.8 0l.6.6a2 2 0 0 1 0 2.8L8.6 18.8 4 20z" />
        <path d="M13.5 7l3.5 3.5" />
      </svg>
      <span className="sr-only">Annotation mode</span>
    </button>
  </div>
);

export default ModeToggles;
