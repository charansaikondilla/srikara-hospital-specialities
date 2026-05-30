import React from 'react';
import { ShieldCheck, Award, Users, Star } from 'lucide-react';

interface InfoSectionDetails {
  title: string;
  subtitle: string;
  description: string;
  specialties: string[];
  chiefDoctor: string;
  doctorRole: string;
  stats: { label: string; value: string }[];
}

const SECTION_DETAILS: Record<string, InfoSectionDetails> = {
  hospital: {
    title: 'Srikara Hospitals',
    subtitle: 'Redefining Healthcare Excellence',
    description: 'Srikara Hospitals is a premier multi-specialty healthcare provider, renowned for introducing cutting-edge robotic surgical technologies, smart modular ICUs, and comprehensive emergency care systems to patients worldwide.',
    specialties: [
      '24/7 Emergency & Level-1 Trauma Care',
      'Advanced Robotic Operation Theatres',
      'Accredited Multi-Specialty Clinics',
      'Comprehensive Diagnostic Imaging'
    ],
    chiefDoctor: 'Dr. S. Bhanu Prasad Rao',
    doctorRole: 'Chairman & Chief Orthopedic Surgeon',
    stats: [
      { label: 'Successful Cases', value: '50K+' },
      { label: 'Expert Doctors', value: '150+' },
      { label: 'Bed Capacity', value: '500+' }
    ]
  },
  brain: {
    title: 'Neuroscience Centre',
    subtitle: 'Advanced Brain & Spine Care',
    description: 'Our Neurosciences division utilizes state-of-the-art cerebral mapping, microscopic surgical navigation, and high-speed emergency stroke protocols to treat complex neurological and spinal conditions.',
    specialties: [
      '24/7 Hyperacute Stroke & Thrombolysis Care',
      'Minimally Invasive Micro-Spine Surgery',
      'Stereotactic Brain Tumor Resection',
      'Pediatric Neurosurgery & Epilepsy Care'
    ],
    chiefDoctor: 'Dr. K. Sudheer Kumar',
    doctorRole: 'HOD & Consultant Neurosurgeon',
    stats: [
      { label: 'Neuro Surgeries', value: '8K+' },
      { label: 'Stroke Success', value: '99%' },
      { label: 'Technicians', value: '24/7' }
    ]
  },
  lungs: {
    title: 'Pulmonology Centre',
    subtitle: 'Respiratory & Critical Care',
    description: 'Our Pulmonology department provides comprehensive respiratory care with advanced bronchoscopy suites, pulmonary function testing, and critical care ventilation systems for complex respiratory conditions.',
    specialties: [
      'Interventional Bronchoscopy & Thoracoscopy',
      'Advanced COPD & Asthma Management',
      'Sleep Medicine & Polysomnography',
      'Lung Cancer Screening & Immunotherapy'
    ],
    chiefDoctor: 'Dr. R. Venkat Reddy',
    doctorRole: 'Chief Pulmonologist',
    stats: [
      { label: 'Bronchoscopies', value: '5K+' },
      { label: 'ICU Ventilators', value: '50+' },
      { label: 'Recovery Rate', value: '97%' }
    ]
  },
  heart: {
    title: 'Cardio-Vascular Excellence',
    subtitle: 'Precision Cardiac Care & Surgery',
    description: 'Equipped with ultra-modern Cath Labs and specialized coronary units, the Srikara Cardiac team performs lifesaving interventional cardiology and open-heart bypass surgeries with excellent safety records.',
    specialties: [
      'Primary Percutaneous Coronary Angioplasty',
      'CABG (Coronary Artery Bypass Surgery)',
      'TAVI / TAVR (Valvular Heart Procedures)',
      'Advanced Heart Failure Management'
    ],
    chiefDoctor: 'Dr. P. Srinivas Rao',
    doctorRole: 'Chief Interventional Cardiologist',
    stats: [
      { label: 'Angioplasties', value: '15K+' },
      { label: 'Emergency Response', value: '<45m' },
      { label: 'Cardiac ICUs', value: '4' }
    ]
  },
  liver: {
    title: 'Gastroenterology Centre',
    subtitle: 'Hepato-Biliary & Abdominal Care',
    description: 'We offer diagnostic and therapeutic gastroenterology covering liver diseases, metabolic syndromes, and advanced endoscopic procedures using ultra-thin high-definition camera probes.',
    specialties: [
      'Advanced Therapeutic Endoscopy & ERCP',
      'Comprehensive Chronic Liver Clinic',
      'Laparoscopic Gastrointestinal Surgery',
      'Surgical Liver & Pancreas Care'
    ],
    chiefDoctor: 'Dr. G. Prasad',
    doctorRole: 'Chief Medical Gastroenterologist',
    stats: [
      { label: 'Endoscopies', value: '25K+' },
      { label: 'Laparoscopy Rate', value: '98%' },
      { label: 'GI Specialized ICU', value: 'Yes' }
    ]
  },
  kidneys: {
    title: 'Nephrology & Urology',
    subtitle: 'Advanced Renal & Urological Care',
    description: 'Our Nephrology department combines precision dialysis, transplant surgery, and robotic urological procedures to provide the gold standard in kidney and urinary tract care.',
    specialties: [
      'Robotic-Assisted Kidney Transplant',
      'Advanced Dialysis & Hemofiltration',
      'Laser Lithotripsy for Kidney Stones',
      'Pediatric Nephrology & Urology'
    ],
    chiefDoctor: 'Dr. M. Srinivas',
    doctorRole: 'Chief Nephrologist & Transplant Surgeon',
    stats: [
      { label: 'Transplants', value: '3K+' },
      { label: 'Dialysis Units', value: '30+' },
      { label: 'Stone Removal', value: '99%' }
    ]
  },
  networks: {
    title: 'Neuro-Vascular Networks',
    subtitle: 'Advanced Nerve & Capillary Pathways',
    description: 'Specialized diagnostic tracking of peripheral nervous systems and capillary pathways. We employ high-precision micro-vascular mapping to treat complex nerve compressions and ischemia.',
    specialties: [
      'Micro-vascular Decompression (MVD)',
      'Peripheral Nerve Regeneration Mapping',
      'Advanced Angiographic System Scans',
      'Endovascular Neuro-Interventions'
    ],
    chiefDoctor: 'Dr. A. Rajshekar',
    doctorRole: 'Chief Neuro-Vascular Surgeon',
    stats: [
      { label: 'Nerve Mappings', value: '6K+' },
      { label: 'Vascular Success', value: '98%' },
      { label: 'Tech Resolution', value: 'Ultra-HD' }
    ]
  },
  defense: {
    title: 'Lymphatic & Defense',
    subtitle: 'Immunology & Metabolic Defense',
    description: 'Focuses on the defense pathways of the human body, tracing lymph channels, nodes, and spleen filtration mechanics to diagnose auto-immune conditions and clinical metabolic syndromes.',
    specialties: [
      'Immunotherapy & Spleen Care Systems',
      'Advanced Lymphatic Leak Mapping',
      'Auto-immune Biomarker Analysis',
      'Onco-immunological Diagnostic Scans'
    ],
    chiefDoctor: 'Dr. G. Kalyan',
    doctorRole: 'HOD & Specialist in Immunological Medicine',
    stats: [
      { label: 'Immune Profiles', value: '4K+' },
      { label: 'Diagnosis Rate', value: '99%' },
      { label: 'Lymph Mapping', value: 'Robotic' }
    ]
  },
  bone: {
    title: 'Robotic Orthopedics',
    subtitle: 'Global Leaders in Joint Replacement',
    description: 'Srikara Hospitals is globally acclaimed for pioneering Robotic Knee & Hip Joint Replacements. Our robotic navigation offers sub-millimeter surgical accuracy, resulting in rapid recovery, minimal pain, and natural knee movement.',
    specialties: [
      'Robotic-Assisted Joint Replacement',
      'Arthroscopic Keyhole Sports Surgery',
      'Complex Fracture & Trauma Reconstruction',
      'Comprehensive Spine Decompression'
    ],
    chiefDoctor: 'Dr. Madan Mohan',
    doctorRole: 'Chief Robotic Joint Specialist',
    stats: [
      { label: 'Robotic Joints', value: '18K+' },
      { label: 'Patient Mobility', value: 'Same Day' },
      { label: 'Precision Accuracy', value: '<1mm' }
    ]
  }
};

interface InfoCardProps {
  activeSectionId: string;
}

export const InfoCard: React.FC<InfoCardProps> = ({ activeSectionId }) => {
  const details = SECTION_DETAILS[activeSectionId] || SECTION_DETAILS.hospital;

  return (
    <div key={activeSectionId} className="glass-panel info-card-container slide-in">

      {/* Header */}
      <div>
        <div style={{ display: 'flex', alignItems: 'center', gap: '8px', marginBottom: '6px' }}>
          <span className="pulse-indicator"></span>
          <span style={{ fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.15em', color: 'var(--color-cyan)', fontWeight: 700 }}>
            Active Diagnostic HUD
          </span>
        </div>
        <h2 style={{ fontFamily: 'var(--font-title)', fontWeight: 800, fontSize: '22px', color: 'var(--color-text-main)', lineHeight: 1.2, margin: 0 }}>
          {details.title}
        </h2>
        <p style={{ fontSize: '13px', color: 'var(--color-cyan)', fontWeight: 500, marginTop: '2px' }}>
          {details.subtitle}
        </p>
      </div>

      {/* Stats row */}
      <div style={{ display: 'flex', justifyContent: 'space-between', gap: '10px', background: 'rgba(6,182,212,0.06)', padding: '12px', borderRadius: '10px', border: '1px solid rgba(6,182,212,0.12)' }}>
        {details.stats.map((st, i) => (
          <div key={i} style={{ textAlign: 'center', flex: 1 }}>
            <div style={{ fontSize: '16px', fontFamily: 'var(--font-title)', fontWeight: 800, color: 'var(--color-text-main)' }}>
              {st.value}
            </div>
            <div style={{ fontSize: '9px', textTransform: 'uppercase', color: 'var(--color-text-muted)', letterSpacing: '0.02em', marginTop: '2px' }}>
              {st.label}
            </div>
          </div>
        ))}
      </div>

      {/* Description */}
      <div>
        <p style={{ fontSize: '13px', lineHeight: 1.6, color: 'var(--color-text-muted)' }}>
          {details.description}
        </p>
      </div>

      {/* Specialties list */}
      <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        <h3 style={{ fontSize: '11px', textTransform: 'uppercase', letterSpacing: '0.08em', color: 'var(--color-text-main)', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px', margin: 0 }}>
          <ShieldCheck size={14} style={{ color: 'var(--color-cyan)' }} />
          Specialized Procedures
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          {details.specialties.map((spec, i) => (
            <div key={i} style={{ display: 'flex', alignItems: 'flex-start', gap: '8px', fontSize: '12px', color: 'var(--color-text-main)' }}>
              <Star size={10} style={{ color: 'var(--color-cyan)', marginTop: '4px', flexShrink: 0 }} />
              <span>{spec}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Chief Spotlight */}
      <div style={{ borderTop: '1px solid var(--color-glass-border)', paddingTop: '16px', display: 'flex', gap: '12px', alignItems: 'center' }}>
        <div style={{ width: '40px', height: '40px', borderRadius: '50%', background: 'linear-gradient(135deg, var(--color-primary), var(--color-cyan))', display: 'flex', justifyContent: 'center', alignItems: 'center', flexShrink: 0 }}>
          <Users size={18} style={{ color: '#fff' }} />
        </div>
        <div>
          <div style={{ display: 'flex', alignItems: 'center', gap: '4px' }}>
            <Award size={12} style={{ color: 'var(--color-cyan)' }} />
            <span style={{ fontSize: '9px', textTransform: 'uppercase', letterSpacing: '0.05em', color: 'var(--color-text-muted)', fontWeight: 600 }}>
              Specialist Spotlight
            </span>
          </div>
          <div style={{ fontSize: '13px', fontWeight: 700, color: 'var(--color-text-main)' }}>
            {details.chiefDoctor}
          </div>
          <div style={{ fontSize: '11px', color: 'var(--color-text-muted)' }}>
            {details.doctorRole}
          </div>
        </div>
      </div>

    </div>
  );
};
