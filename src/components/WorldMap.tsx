import { useMemo, useState } from "react";
import {
  ComposableMap,
  Geographies,
  Geography,
  Sphere,
  ZoomableGroup,
} from "react-simple-maps";
import { findByGeo, type Country } from "../data/countries";
import { countriesInRegion, type Region } from "../data/regions";
import type { MapDefinition } from "../maps/types";
import { pickTierColor } from "../maps/types";
import { CountryPopup } from "./CountryPopup";
import { CountryHoverLabel } from "./CountryHoverLabel";

// Bundled Natural Earth 1:10m countries (TopoJSON, simplified + quantized).
// Higher resolution than world-atlas 1:50m and includes Northern Cyprus as a
// distinct feature (ADM0_A3 = "CYN").
const GEO_URL = `${import.meta.env.BASE_URL}countries-10m.json`;

type Props = {
  map: MapDefinition;
  region: Region;
};

type HoverState = {
  // Display label — country name when matched, otherwise NE feature name.
  label: string;
  country: Country | undefined;
  x: number;
  y: number;
};

function geoLabel(geo: { properties?: Record<string, unknown> }): string {
  const p = (geo.properties ?? {}) as Record<string, unknown>;
  const name = p.NAME ?? p.ADMIN ?? p.name;
  return typeof name === "string" ? name : "Unknown";
}

export function WorldMap({ map, region }: Props) {
  const [hover, setHover] = useState<HoverState | null>(null);
  const [selected, setSelected] = useState<Country | null>(null);

  const visibleSet = useMemo(() => countriesInRegion(region.id), [region.id]);
  const isWorldView = region.id === "WORLD";

  const projectionConfig = {
    rotate: region.projection.rotate,
    center: region.projection.center,
    scale: region.projection.scale,
  };

  return (
    <div className="map-stage" onClick={() => setSelected(null)}>
      <ComposableMap
        projection="geoEqualEarth"
        projectionConfig={projectionConfig}
        width={980}
        height={560}
        style={{ width: "100%", height: "100%" }}
      >
        <ZoomableGroup
          key={region.id}
          zoom={1}
          minZoom={0.8}
          maxZoom={8}
          translateExtent={[
            [-200, -200],
            [1180, 760],
          ]}
        >
          <Sphere
            id="globe-sphere"
            stroke="rgba(255,255,255,0.04)"
            strokeWidth={0.5}
            fill="#0c1018"
          />
          <Geographies geography={GEO_URL}>
            {({ geographies }) => {
              // Render selected country last so its halo isn't clipped by
              // neighbouring fills. Inside <Geographies> SVG order is paint order.
              const ordered = [...geographies].sort((a, b) => {
                const aSel = selected && findByGeo(a)?.iso3 === selected.iso3 ? 1 : 0;
                const bSel = selected && findByGeo(b)?.iso3 === selected.iso3 ? 1 : 0;
                return aSel - bSel;
              });
              return ordered.map((geo) => {
                const country = findByGeo(geo);

                // Hide out-of-region countries entirely when a region is picked.
                if (!isWorldView && (!country || !visibleSet.has(country.iso3))) {
                  return null;
                }

                const value = country ? map.getValue(country) : null;
                const fill = country
                  ? pickTierColor(map.tiers, map.noDataColor, value)
                  : map.noDataColor;
                const isSelected = !!selected && country?.iso3 === selected.iso3;
                const isClickable = !!country;

                return (
                  <Geography
                    key={geo.rsmKey}
                    geography={geo}
                    fill={fill}
                    stroke={isSelected ? "rgba(255,255,255,0.92)" : darken(fill, 0.45)}
                    strokeWidth={isSelected ? 1.2 : 0.7}
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                    onMouseEnter={(e) => {
                      setHover({
                        label: country?.name ?? geoLabel(geo),
                        country,
                        x: e.clientX,
                        y: e.clientY,
                      });
                    }}
                    onMouseMove={(e) => {
                      setHover({
                        label: country?.name ?? geoLabel(geo),
                        country,
                        x: e.clientX,
                        y: e.clientY,
                      });
                    }}
                    onMouseLeave={() => setHover(null)}
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!country) return;
                      setSelected((prev) =>
                        prev?.iso3 === country.iso3 ? null : country,
                      );
                    }}
                    style={{
                      default: {
                        outline: "none",
                        cursor: isClickable ? "pointer" : "default",
                        filter: isSelected
                          ? "drop-shadow(0 0 5px rgba(255,255,255,0.55)) drop-shadow(0 0 1px rgba(255,255,255,0.85))"
                          : "none",
                        transition: "filter 220ms ease",
                      },
                      hover: {
                        outline: "none",
                        fill: isClickable ? lighten(fill) : fill,
                        cursor: isClickable ? "pointer" : "default",
                        filter: isSelected
                          ? "drop-shadow(0 0 6px rgba(255,255,255,0.65)) drop-shadow(0 0 1px rgba(255,255,255,0.9))"
                          : "none",
                      },
                      pressed: { outline: "none" },
                    }}
                  />
                );
              });
            }}
          </Geographies>
        </ZoomableGroup>
      </ComposableMap>

      {hover && !selected && (
        <CountryHoverLabel
          label={hover.label}
          country={hover.country}
          map={map}
          x={hover.x}
          y={hover.y}
        />
      )}
      {selected && (
        <CountryPopup
          country={selected}
          map={map}
          onClose={() => setSelected(null)}
        />
      )}
    </div>
  );
}

// Slight lightening for hover effect — works on hex colors.
function lighten(hex: string, amount = 0.18): string {
  if (!hex.startsWith("#") || hex.length !== 7) return hex;
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const lr = Math.min(255, Math.round(r + (255 - r) * amount));
  const lg = Math.min(255, Math.round(g + (255 - g) * amount));
  const lb = Math.min(255, Math.round(b + (255 - b) * amount));
  return `#${[lr, lg, lb].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}

// Darken a hex colour by `amount` (0-1). Used to draw a country-coloured
// border that's always visible against its own fill, so adjacent countries
// in the same tier remain visually separated.
function darken(hex: string, amount = 0.4): string {
  if (!hex.startsWith("#") || hex.length !== 7) return "rgba(0,0,0,0.5)";
  const r = parseInt(hex.slice(1, 3), 16);
  const g = parseInt(hex.slice(3, 5), 16);
  const b = parseInt(hex.slice(5, 7), 16);
  const dr = Math.max(0, Math.round(r * (1 - amount)));
  const dg = Math.max(0, Math.round(g * (1 - amount)));
  const db = Math.max(0, Math.round(b * (1 - amount)));
  return `#${[dr, dg, db].map((v) => v.toString(16).padStart(2, "0")).join("")}`;
}
