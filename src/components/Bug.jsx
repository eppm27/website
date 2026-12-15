// A small drifting, wobbling, blinking bug. x and y are percentages of its dish.
// The outer box can be nudged by useShyBugs (via --px/--py); the inner one drifts.
const Bug = ({ x, y, size, color, delay = 0, duration = 9 }) => {
  const eye = Math.max(4, Math.round(size * 0.13));
  const gap = Math.round(size * 0.16);
  const offset = { animationDelay: `${delay}s` };

  return (
    <div
      className="bug"
      data-x={x}
      data-y={y}
      style={{
        left: `${x}%`,
        top: `${y}%`,
        width: size,
        height: size,
        marginLeft: -size / 2,
        marginTop: -size / 2,
      }}
    >
      <div className="drift" style={{ ...offset, animationDuration: `${duration}s` }}>
        <div className="blob bug-body" style={{ background: color, "--glow": color, ...offset }} />
        <div className="bug-eyes" style={{ gap }}>
          <i className="eye" style={{ width: eye, height: eye, ...offset }} />
          <i className="eye" style={{ width: eye, height: eye, ...offset }} />
        </div>
      </div>
    </div>
  );
};

export default Bug;
