import React from 'react';
import { Activity, ShieldAlert, Cpu } from 'lucide-react';

interface PreloaderProps {
  progress: number;
  onLaunch: () => void;
}

export const Preloader: React.FC<PreloaderProps> = ({ progress, onLaunch }) => {
  const isComplete = progress >= 100;

  return (
    <div className="loading-wrapper">
      {/* Tech Grid Effect inside loader */}
      <div className="medical-grid"></div>

      <div style={{ zIndex: 10, display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '32px', textAlign: 'center', padding: '0 24px' }}>
        
        {/* Hospital Branding */}
        <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
            <Activity style={{ color: '#06b6d4', width: '28px', height: '28px' }} className="pulse-icon" />
            <span style={{ fontFamily: 'var(--font-title)', fontWeight: 800, fontSize: '26px', letterSpacing: '0.05em', color: '#fff' }}>
              SRIKARA <span style={{ color: '#06b6d4' }}>HOSPITALS</span>
            </span>
          </div>
          <span style={{ fontSize: '11px', letterSpacing: '0.25em', color: 'var(--color-text-muted)', textTransform: 'uppercase', fontWeight: 600 }}>
            Robotic Joint Replacement & Multi-Specialty Centre
          </span>
        </div>

        {/* Custom Progress Ring */}
        <div className="loading-ring">
          <div className="loading-ring-circle"></div>
          <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 5 }}>
            <span style={{ fontSize: '28px', fontFamily: 'var(--font-title)', fontWeight: 800, color: '#fff' }}>
              {progress}%
            </span>
            <span style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-muted)', fontWeight: 600 }}>
              {isComplete ? 'Ready' : 'Preloading'}
            </span>
          </div>
        </div>

        {/* Dynamic Launch Button or Status Panel */}
        <div style={{ minHeight: '60px', display: 'flex', justifyContent: 'center', alignItems: 'center' }}>
          {isComplete ? (
            <button
              onClick={onLaunch}
              style={{
                background: 'linear-gradient(135deg, var(--color-cyan), var(--color-primary))',
                color: '#fff',
                border: 'none',
                fontFamily: 'var(--font-title)',
                fontWeight: 700,
                fontSize: '14px',
                letterSpacing: '0.1em',
                textTransform: 'uppercase',
                padding: '14px 36px',
                borderRadius: '30px',
                cursor: 'pointer',
                boxShadow: '0 0 20px rgba(6, 182, 212, 0.4)',
                transition: 'all 0.3s ease',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.transform = 'scale(1.05)';
                e.currentTarget.style.boxShadow = '0 0 30px rgba(6, 182, 212, 0.6)';
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.transform = 'scale(1)';
                e.currentTarget.style.boxShadow = '0 0 20px rgba(6, 182, 212, 0.4)';
              }}
            >
              LAUNCH EXPLORER
            </button>
          ) : (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '8px' }}>
              <span className="loading-subtext" style={{ color: 'var(--color-cyan)', fontWeight: 500 }}>
                Synthesizing 3D Anatomy Model...
              </span>
              <div style={{ display: 'flex', gap: '16px', fontSize: '11px', color: 'var(--color-text-muted)' }}>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <Cpu size={12} /> Systems Active
                </span>
                <span style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
                  <ShieldAlert size={12} /> Secure Connection
                </span>
              </div>
            </div>
          )}
        </div>

        {/* Bottom Hospital Certifications Panel */}
        <div style={{ display: 'flex', gap: '24px', borderTop: '1px solid rgba(255,255,255,0.05)', paddingTop: '24px', marginTop: '24px' }}>
          <div className="stat-badge">
            <span className="stat-val">224 HD</span>
            <span className="stat-lbl">Anatomy Frames</span>
          </div>
          <div className="stat-badge">
            <span className="stat-val">360°</span>
            <span className="stat-lbl">Rotational View</span>
          </div>
          <div className="stat-badge">
            <span className="stat-val">ROBOTIC</span>
            <span className="stat-lbl">Precision Care</span>
          </div>
        </div>

      </div>
    </div>
  );
};
