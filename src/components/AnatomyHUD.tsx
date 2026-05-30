/* eslint-disable react-refresh/only-export-components */
import React from 'react';
import { Home, Brain, Heart, Activity, Bone } from 'lucide-react';

export interface Section {
  id: string;
  name: string;
  startFrame: number;
  endFrame: number;
  icon: React.ElementType;
}

// 5 premium phases for Version 1.0 (224-frame interactive sequence)
export const SECTIONS: Section[] = [
  { id: 'hospital',  name: '🏥 Srikara Hospital',    startFrame: 1,   endFrame: 25,  icon: Home },
  { id: 'brain',     name: '🧠 Brain (Neuro)',        startFrame: 26,  endFrame: 80,  icon: Brain },
  { id: 'heart',     name: '🫀 Heart (Cardio)',       startFrame: 81,  endFrame: 128, icon: Heart },
  { id: 'liver',     name: '🥗 Abdomen (Gastro)',     startFrame: 129, endFrame: 170, icon: Activity },
  { id: 'bone',      name: '🦴 Bones & Joints',       startFrame: 171, endFrame: 224, icon: Bone },
];

interface AnatomyHUDProps {
  currentFrame: number;
  activeSectionId: string;
  onSectionSelect: (section: Section) => void;
}

export const AnatomyHUD: React.FC<AnatomyHUDProps> = ({
  currentFrame,
  activeSectionId,
  onSectionSelect,
}) => {
  return (
    <div className="glass-panel hud-sidebar">
      {SECTIONS.map((sec, idx) => {
        const Icon = sec.icon;
        const isActive = activeSectionId === sec.id;
        const isLast = idx === SECTIONS.length - 1;

        // Line is active if current frame is past this section
        const isLineActive = currentFrame >= sec.endFrame;

        return (
          <div
            key={sec.id}
            className={`hud-node ${isActive ? 'active' : ''}`}
            onClick={() => onSectionSelect(sec)}
            title={sec.name}
          >
            {/* Connection Line */}
            {!isLast && (
              <div className={`hud-node-line ${isLineActive ? 'active' : ''}`} />
            )}

            {/* Glowing Icon Node */}
            <div className="hud-node-circle">
              <Icon size={16} />
            </div>

            {/* Slide-out Node Label */}
            <div className="hud-node-label">
              <div style={{ display: 'flex', flexDirection: 'column' }}>
                <span style={{ fontSize: '9px', color: 'var(--color-cyan)', fontWeight: 700 }}>
                  PHASE 0{idx + 1}
                </span>
                <span style={{ fontSize: '11px', fontWeight: 600 }}>
                  {sec.name.replace(/^[^\s]+\s+/, '')}
                </span>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
};
