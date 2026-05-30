import React from 'react';
import { Play, Pause, RotateCcw } from 'lucide-react';

interface ControlsProps {
  isPlaying: boolean;
  playbackSpeed: number;
  onPlayToggle: () => void;
  onSpeedChange: (speed: number) => void;
  onReset: () => void;
}

export const Controls: React.FC<ControlsProps> = ({
  isPlaying,
  playbackSpeed,
  onPlayToggle,
  onSpeedChange,
  onReset,
}) => {
  return (
    <div className="glass-panel control-deck">
      {/* Bottom control items */}
      <div className="control-row-bottom">
        
        {/* Play/Pause Button */}
        <button
          onClick={onPlayToggle}
          className={`control-btn ${isPlaying ? 'active' : ''}`}
          title={isPlaying ? 'Pause Diagnostics Scan' : 'Start Autoplay Scan'}
        >
          {isPlaying ? <Pause size={18} /> : <Play size={18} />}
        </button>

        {/* Reset / Rewind Button */}
        <button
          onClick={onReset}
          className="control-btn"
          title="Reset sequence to Hospital Facade"
        >
          <RotateCcw size={18} />
        </button>

        {/* Spacer to replace removed visual track / scrubber */}
        <div style={{ flex: 1 }} />

        {/* Speed selectors */}
        <div style={{ display: 'flex', gap: '6px', alignItems: 'center', marginLeft: '8px' }}>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', color: 'var(--color-text-muted)', fontWeight: 700, marginRight: '4px' }}>
            SCAN SPD:
          </span>
          {[0.5, 1, 2].map((spd) => (
            <div
              key={spd}
              onClick={() => onSpeedChange(spd)}
              className={`speed-badge ${playbackSpeed === spd ? 'active' : ''}`}
            >
              {spd}x
            </div>
          ))}
        </div>

      </div>

    </div>
  );
};
