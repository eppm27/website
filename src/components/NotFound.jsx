import { useEffect } from "react";
import Bug from "./Bug";

// Any address that isn't a page here.
const NotFound = () => {
  useEffect(() => {
    document.title = "Specimen not found · Ei Phyu Phyu Mon";
    window.scrollTo({ top: 0, behavior: "instant" });
  }, []);

  return (
    <main id="main" className="band section not-found">
      <div className="wrap not-found-wrap">
        <div className="lens not-found-lens" aria-hidden="true">
          <Bug x={78} y={74} size={34} color="#FFB067" delay={-2} />
        </div>
        <div>
          <p className="hand latin">error 404 · Specimen absens</p>
          <h1 className="display report-title">This slide is empty</h1>
          <p className="card-blurb">Whatever lived at this address has wandered off. The rest of the lab is still here.</p>
          <div className="card-links">
            <a href="/" className="pill-yellow">back to the lab</a>
            <a href="/#specimens" className="pill-outline">see the specimens</a>
          </div>
        </div>
      </div>
    </main>
  );
};

export default NotFound;
