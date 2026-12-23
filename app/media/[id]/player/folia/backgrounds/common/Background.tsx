import React from "react";
import type { BackgroundRenderProps } from "../definition";
import GeometricBackground from "./GeometricBackground";

// src/components/visualizer/backgrounds/common/entry.tsx (render only)
// Upstream reads the layout options from the visualizer config; this port has no settings panel,
// so it renders the upstream defaults: cover colours off, shapes and vignette on.

const CommonBackground: React.FC<BackgroundRenderProps> = (props) => {
  const { theme, audioPower, audioBands, seed, staticMode, paused } = props;

  return (
    <div className="absolute inset-0 z-0 pointer-events-none">
      <div
        className="absolute inset-0 z-0 transition-all duration-1000"
        style={{
          backgroundColor: theme.backgroundColor,
        }}
      />
      {!staticMode && (
        <div className="absolute inset-0 z-0">
          <GeometricBackground
            theme={theme}
            audioPower={audioPower}
            audioBands={audioBands}
            seed={seed}
            hideShapes={false}
            disableVignette={false}
            paused={paused}
          />
        </div>
      )}
    </div>
  );
};

export default CommonBackground;
