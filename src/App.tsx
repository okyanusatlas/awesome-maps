import { useEffect, useMemo, useState } from "react";
import { WorldMap } from "./components/WorldMap";
import { MapSelector } from "./components/MapSelector";
import { RegionSelector } from "./components/RegionSelector";
import { Legend } from "./components/Legend";
import { findMap, MAPS } from "./maps/registry";
import { REGIONS } from "./data/regions";

function readHash(): URLSearchParams {
  return new URLSearchParams(window.location.hash.replace(/^#/, ""));
}

export default function App() {
  const [mapId, setMapId] = useState<string>(
    () => readHash().get("map") ?? MAPS[0].id,
  );
  const [regionId, setRegionId] = useState<string>(
    () => readHash().get("region") ?? "WORLD",
  );

  useEffect(() => {
    const params = new URLSearchParams();
    params.set("map", mapId);
    params.set("region", regionId);
    window.history.replaceState(null, "", `#${params.toString()}`);
  }, [mapId, regionId]);

  const map = useMemo(() => findMap(mapId) ?? MAPS[0], [mapId]);
  const region = useMemo(
    () => REGIONS.find((r) => r.id === regionId) ?? REGIONS[0],
    [regionId],
  );

  return (
    <div className="app">
      <header className="app__header">
        <div className="app__brand">
          <span className="app__brand-mark">◐</span>
          <span className="app__brand-name">Awesome Maps</span>
        </div>
        <div className="app__tagline">An interactive world data atlas</div>
      </header>

      <aside className="app__sidebar">
        <div className="controls">
          <MapSelector value={map.id} onChange={setMapId} />
          <RegionSelector value={region.id} onChange={setRegionId} />
        </div>
        <Legend map={map} />
        <footer className="app__footer">
          <p>Click a country for details. Drag to pan, scroll to zoom.</p>
          <p className="app__credit">
            Data: IMF World Economic Outlook · Wikipedia · Natural Earth.
          </p>
        </footer>
      </aside>

      <main className="app__map">
        <WorldMap map={map} region={region} />
      </main>
    </div>
  );
}
