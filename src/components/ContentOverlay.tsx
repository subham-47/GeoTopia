import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Gem,
  Layers,
  Mountain,
  Map as MapIcon,
  AlignJustify,
  Shell,
  Pickaxe,
  Satellite,
  Landmark,
  Bell,
  ArrowRight,
  type LucideIcon,
} from 'lucide-react';

// Strict TypeScript Interfaces to prevent build errors
interface Topic { id: string; icon: LucideIcon; name: string; desc: string; count: string; status: string; }
interface Exam { name: string; full: string; meta: string; href?: string; }
interface Mineral { name: string; formula: string; system: string; hardness: string; lustre: string; cleavage: string; sg: string; colorHex: string; }

const TOPICS: Topic[] = [
  { id: 'mineralogy', icon: Gem, name: 'Mineralogy', desc: 'Crystal systems, physical & optical properties, silicate classification', count: '48 subtopics', status: 'Active' },
  { id: 'petrology', icon: Layers, name: 'Petrology', desc: 'Igneous, sedimentary and metamorphic rocks — classification & textures', count: '52 subtopics', status: 'Active' },
  { id: 'structural', icon: Mountain, name: 'Structural Geology', desc: 'Folds, faults, joints, plate tectonics and geologic structures', count: '38 subtopics', status: 'Active' },
  { id: 'geomorphology', icon: MapIcon, name: 'Geomorphology', desc: 'Landforms, Davis cycle, erosion processes and geomorphic agents', count: '30 subtopics', status: 'Active' },
  { id: 'stratigraphy', icon: AlignJustify, name: 'Stratigraphy', desc: 'Rock sequences, geological time, stratigraphic principles', count: '28 subtopics', status: 'Active' },
  { id: 'palaeontology', icon: Shell, name: 'Palaeontology', desc: 'Fossils, index fossils, evolutionary record and biostratigraphy', count: '24 subtopics', status: 'Coming Soon' },
  { id: 'economic', icon: Pickaxe, name: 'Economic Geology', desc: 'Ore deposits, mineral resources, mining and India\'s wealth', count: '20 subtopics', status: 'Coming Soon' },
  { id: 'remote_sensing', icon: Satellite, name: 'Remote Sensing & GIS', desc: 'Satellite imagery, image interpretation, GIS for geologists', count: '16 subtopics', status: 'Coming Soon' },
];

const EXAMS: Exam[] = [
  { name: 'IIT JAM Geology', full: 'Joint Admission Test for M.Sc.', meta: 'IITs · Annual (Feb)' },
  { name: 'GSI Geologist', full: 'Geological Survey of India', meta: 'UPSC · Written + Interview', href: '/pyq/' },
  { name: 'PSU Recruitment', full: 'ONGC, Coal India, NMDC, MECL', meta: 'GATE Score / CBT' },
];

const MINERALS: Mineral[] = [
  { name: 'Quartz', formula: 'SiO₂', system: 'Trigonal', hardness: '7', lustre: 'Vitreous', cleavage: 'None', sg: '2.65', colorHex: '#d4e5ff' },
  { name: 'Orthoclase', formula: 'KAlSi₃O₈', system: 'Monoclinic', hardness: '6', lustre: 'Vitreous', cleavage: '2 dir @ 90°', sg: '2.56', colorHex: '#f0e0c0' },
  { name: 'Olivine', formula: '(Mg,Fe)₂SiO₄', system: 'Orthorhombic', hardness: '6.5', lustre: 'Vitreous', cleavage: 'Imperfect', sg: '3.27–4.37', colorHex: '#80a050' },
  { name: 'Biotite', formula: 'K(Mg,Fe)₃AlSi₃O₁₀(OH)₂', system: 'Monoclinic', hardness: '2.5', lustre: 'Pearly', cleavage: '1 perfect', sg: '2.8–3.4', colorHex: '#8b6914' },
  { name: 'Calcite', formula: 'CaCO₃', system: 'Trigonal', hardness: '3', lustre: 'Vitreous', cleavage: '3 dir @ 75°', sg: '2.71', colorHex: '#f0f0f8' },
  { name: 'Magnetite', formula: 'Fe₃O₄', system: 'Cubic', hardness: '6', lustre: 'Metallic', cleavage: 'None', sg: '5.18', colorHex: '#52677A' },
];

export default function ContentOverlay() {
  const [examTab, setExamTab] = useState<string>('profiles');

  return (
    <div className="w-full relative z-10 pointer-events-none">
      
      {/* ----------------------------- */}
      {/* MAIN CONTENT WRAPPER (Constrained Width) */}
      {/* ----------------------------- */}
      <div className="max-w-6xl mx-auto px-6 md:px-12 pb-24 space-y-24 text-[var(--text)]">
        
        {/* --- 3. BRANCHES OF GEOLOGY — Flush Hairline Grid --- */}
        <section id="topics" className="pointer-events-auto space-y-12">
          <div className="flex flex-wrap gap-4 justify-between items-end">
            <div>
              <p className="text-[var(--accent-text)] tracking-[0.25em] text-[10px] font-mono uppercase font-bold mb-3 flex items-center gap-3">
                <span className="w-6 h-[1px] bg-[var(--accent-text)]"></span> Library
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[var(--text)]">
                Branches of <span className="text-[var(--accent-text)]">Geology</span>
              </h2>
            </div>
            <Link
              to="/quiz"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.15em] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors border-b border-white/[0.16] hover:border-white pb-1"
            >
              Explore All Topics <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-px bg-white/[0.08] border border-white/[0.08]">
            {TOPICS.slice(0, 4).map((topic) => {
              const TopicIcon = topic.icon;
              return (
                <div
                  key={topic.id}
                  className="p-6 md:p-8 bg-[var(--bg)] hover:bg-white/[0.03] transition-colors duration-200 group cursor-pointer flex flex-col justify-between min-h-[184px]"
                >
                  <div>
                    <TopicIcon
                      className="w-5 h-5 text-[var(--text-muted)] group-hover:text-[var(--accent-text)] transition-colors mb-5"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                    <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--text)] mb-2">
                      {topic.name}
                    </h3>
                    <p className="text-xs text-[var(--text-muted)] leading-relaxed line-clamp-2">{topic.desc}</p>
                  </div>
                  <span className="mt-5 font-mono text-[10px] uppercase tracking-[0.16em] text-[var(--text-faint)]">
                    {topic.count}
                  </span>
                </div>
              );
            })}
          </div>
        </section>

        {/* --- 4. TARGET EXAMS — Editorial Index List --- */}
        <section id="exams" className="pointer-events-auto space-y-12">
          <div className="flex flex-wrap gap-6 justify-between items-end">
            <div>
              <p className="text-[var(--accent-text)] tracking-[0.25em] text-[10px] font-mono uppercase font-bold mb-3 flex items-center gap-3">
                <span className="w-6 h-[1px] bg-[var(--accent-text)]"></span> Career
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[var(--text)]">
                Target <span className="text-[var(--accent-text)]">Exams</span>
              </h2>
            </div>

            <div className="flex gap-6 border-b border-white/[0.08]">
              <button
                type="button"
                onClick={() => setExamTab('profiles')}
                className={`pb-2.5 -mb-px text-xs font-mono uppercase tracking-[0.14em] border-b transition-colors ${examTab === 'profiles' ? 'text-[var(--text)] border-[var(--accent-text)]' : 'text-[var(--text-muted)] border-transparent hover:text-[var(--text)]'}`}
              >
                Profiles
              </button>
              <button
                type="button"
                onClick={() => setExamTab('notifications')}
                className={`pb-2.5 -mb-px text-xs font-mono uppercase tracking-[0.14em] border-b transition-colors ${examTab === 'notifications' ? 'text-[var(--text)] border-[var(--accent-text)]' : 'text-[var(--text-muted)] border-transparent hover:text-[var(--text)]'}`}
              >
                Notifications
              </button>
              <button
                type="button"
                onClick={() => setExamTab('pyq')}
                className={`pb-2.5 -mb-px text-xs font-mono uppercase tracking-[0.14em] border-b transition-colors ${examTab === 'pyq' ? 'text-[var(--text)] border-[var(--accent-text)]' : 'text-[var(--text-muted)] border-transparent hover:text-[var(--text)]'}`}
              >
                PYQ Archive
              </button>
            </div>
          </div>

          {examTab === 'profiles' && (
            <div className="border-t border-white/[0.08]">
              {EXAMS.map((exam) => {
                const rowClass =
                  'group w-full grid grid-cols-[minmax(0,1fr)_auto] md:grid-cols-[minmax(0,1fr)_240px_auto] items-center gap-4 py-5 border-b border-white/[0.08] hover:bg-white/[0.03] px-2 -mx-2 transition-colors';
                const rowContent = (
                  <>
                    <div className="min-w-0">
                      <h3 className="font-display text-lg font-bold tracking-[-0.02em] text-[var(--text)] group-hover:text-[var(--accent-text)] transition-colors">
                        {exam.name}
                      </h3>
                      <p className="text-xs text-[var(--text-muted)] mt-0.5">{exam.full}</p>
                    </div>
                    <div className="hidden md:block font-mono text-xs text-[var(--text-muted)]">
                      {exam.meta}
                    </div>
                    <ArrowRight
                      className="w-4 h-4 text-[var(--text-faint)] group-hover:text-[var(--accent-text)] group-hover:translate-x-1 transition-all shrink-0"
                      strokeWidth={1.75}
                      aria-hidden="true"
                    />
                  </>
                );

                return exam.href ? (
                  <a key={exam.name} href={exam.href} className={rowClass}>
                    {rowContent}
                  </a>
                ) : (
                  <div key={exam.name} className={`${rowClass} cursor-pointer`}>
                    {rowContent}
                  </div>
                );
              })}
            </div>
          )}

          {examTab === 'notifications' && (
            <div className="py-12 px-6 text-center border-y border-white/[0.08]">
              <Bell className="w-5 h-5 mx-auto mb-3 text-[var(--text-muted)]" strokeWidth={1.75} aria-hidden="true" />
              <p className="text-[var(--text)] text-sm">No new exam notifications.</p>
              <p className="text-[var(--text-muted)] text-xs mt-1">Check back later for admit card and result updates.</p>
            </div>
          )}

          {examTab === 'pyq' && (
            <div className="py-10 px-6 md:px-8 border-y border-[var(--border-gold)] bg-[var(--surface-1)] flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
              <div className="space-y-2 max-w-xl">
                <div className="inline-flex items-center gap-2 text-[var(--accent-text)] font-mono text-[11px] uppercase tracking-[0.16em]">
                  <Landmark className="w-4 h-4" strokeWidth={1.75} aria-hidden="true" />
                  <span>GeoTopia PYQ Studio</span>
                </div>
                <p className="text-[var(--text-muted)] text-sm leading-relaxed">
                  Practice modular UPSC Combined Geo-Scientist (GSI) Prelims Paper II previous year questions with concept drills, instant explanations, and progress tracking.
                </p>
              </div>
              <a
                href="/pyq/"
                className="inline-flex items-center gap-2 px-6 py-2.5 rounded-full bg-[var(--accent-fill)] text-[var(--on-accent)] font-bold text-xs font-mono uppercase tracking-widest hover:bg-[var(--accent-fill-hover)] transition-all shrink-0"
              >
                Launch PYQ Studio →
              </a>
            </div>
          )}
        </section>

        {/* --- 5. MINERAL DATABASE — Scientific Specimen Strip --- */}
        <section id="minerals" className="pointer-events-auto space-y-12">
          <div className="flex flex-wrap gap-4 justify-between items-end">
            <div>
              <p className="text-[var(--accent-text)] tracking-[0.25em] text-[10px] font-mono uppercase font-bold mb-3 flex items-center gap-3">
                <span className="w-6 h-[1px] bg-[var(--accent-text)]"></span> GeoTopia Lab
              </p>
              <h2 className="font-display text-3xl md:text-4xl font-bold tracking-[-0.03em] text-[var(--text)]">
                Mineral <span className="text-[var(--accent-text)]">Database</span>
              </h2>
            </div>
            <Link
              to="/database"
              className="inline-flex items-center gap-1.5 text-xs font-mono uppercase tracking-[0.15em] text-[var(--text-muted)] hover:text-[var(--text)] transition-colors border-b border-white/[0.16] hover:border-white pb-1"
            >
              Open Full Tab <ArrowRight className="w-3.5 h-3.5" strokeWidth={1.75} aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3">
            {MINERALS.slice(0, 6).map((min) => (
              <Link
                key={min.name}
                to="/database"
                className="relative group overflow-hidden rounded-xl border border-white/[0.08] bg-[var(--surface-1)] hover:bg-[var(--surface-2)] hover:border-white/[0.20] transition-all p-5 flex flex-col gap-2"
              >
                <div
                  className="absolute top-0 left-0 right-0 h-[2px] opacity-80 group-hover:opacity-100 transition-opacity"
                  style={{ backgroundColor: min.colorHex }}
                />
                <h3 className="font-display text-base font-bold tracking-[-0.02em] text-[var(--text)]">
                  {min.name}
                </h3>
                <p className="text-xs font-mono text-[var(--text-muted)] group-hover:text-[var(--accent-text)] transition-colors truncate">
                  {min.formula}
                </p>
                <p className="text-[11px] font-mono text-[var(--text-muted)] pt-1 border-t border-white/[0.08]">
                  {min.system} · H {min.hardness}
                </p>
              </Link>
            ))}
          </div>
        </section>

      {/* END OF MAIN CONTENT WRAPPER */}
      </div>

      {/* ----------------------------- */}
      {/* CLEAN NIGHT FOOTER */}
      {/* ----------------------------- */}
      <footer
        id="contact"
        data-theme="night"
        className="w-full border-t border-white/[0.08] bg-[var(--bg-deep)] text-[var(--text)] pointer-events-auto"
      >
        <div className="max-w-7xl mx-auto px-6 py-12">
          
          {/* Top Grid Area: Brand + 2 Clean Link Columns */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 mb-10">
            
            {/* Column 1: Brand & Mission */}
            <div className="md:col-span-6 space-y-4">
              <div className="flex items-center gap-3">
                <img src="/geotopia-g6-mark-pyrite.svg" alt="GeoTopia" className="w-8 h-8 object-contain" />
                <span className="font-display text-xl font-bold text-[var(--text)] tracking-wide">GeoTopia</span>
              </div>
              <p className="text-sm text-[var(--text-muted)] leading-relaxed max-w-sm">
                Interactive 3D crystallography, IUGS petrology tools, and structured PYQ practice for earth science aspirants.
              </p>
              
              {/* Social Icons */}
              <div className="flex gap-2 pt-1">
                {/* LinkedIn */}
                <button type="button" aria-label="LinkedIn" className="w-8 h-8 rounded-full bg-white/[0.04] flex items-center justify-center border border-white/[0.08] hover:border-[var(--border-gold)] hover:text-[var(--accent-text)] transition-all text-[var(--text-muted)]">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-11 19h-3v-11h3v11zm-1.5-12.268c-.966 0-1.75-.79-1.75-1.764s.784-1.764 1.75-1.764 1.75.79 1.75 1.764-.783 1.764-1.75 1.764zm13.5 12.268h-3v-5.604c0-3.368-4-3.113-4 0v5.604h-3v-11h3v1.765c1.396-2.586 7-2.777 7 2.476v6.759z"/></svg>
                </button>
                {/* YouTube */}
                <button type="button" aria-label="YouTube" className="w-8 h-8 rounded-full bg-white/[0.04] flex items-center justify-center border border-white/[0.08] hover:border-[var(--border-gold)] hover:text-[var(--accent-text)] transition-all text-[var(--text-muted)]">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/></svg>
                </button>
                {/* Instagram */}
                <button type="button" aria-label="Instagram" className="w-8 h-8 rounded-full bg-white/[0.04] flex items-center justify-center border border-white/[0.08] hover:border-[var(--border-gold)] hover:text-[var(--accent-text)] transition-all text-[var(--text-muted)]">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.689.072 4.948.072 3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4s1.791-4 4-4 4 1.79 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
                </button>
                {/* X / Twitter */}
                <button type="button" aria-label="X" className="w-8 h-8 rounded-full bg-white/[0.04] flex items-center justify-center border border-white/[0.08] hover:border-[var(--border-gold)] hover:text-[var(--accent-text)] transition-all text-[var(--text-muted)]">
                  <svg className="w-3.5 h-3.5" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z"/></svg>
                </button>
              </div>
            </div>

            {/* Column 2: Platform */}
            <div className="md:col-span-3">
              <h4 className="text-[var(--text)] font-display font-semibold mb-4 tracking-wider text-xs uppercase">Platform</h4>
              <ul className="space-y-2.5 text-sm text-[var(--text-muted)]">
                <li><a href="/pyq/" className="text-[var(--accent-text)] hover:text-[var(--text)] transition-colors font-medium">PYQ Studio</a></li>
                <li><Link to="/lab/crystallography" className="hover:text-[var(--text)] transition-colors">Crystallography 3D</Link></li>
                <li><Link to="/lab/petrology/qapf" className="hover:text-[var(--text)] transition-colors">Petrology &amp; QAPF Lab</Link></li>
                <li><Link to="/timescale" className="hover:text-[var(--text)] transition-colors">Geological Time Scale</Link></li>
                <li><Link to="/database" className="hover:text-[var(--text)] transition-colors">Mineral Database</Link></li>
              </ul>
            </div>

            {/* Column 3: Legal & Support */}
            <div className="md:col-span-3">
              <h4 className="text-[var(--text)] font-display font-semibold mb-4 tracking-wider text-xs uppercase">Legal &amp; Support</h4>
              <ul className="space-y-2.5 text-sm text-[var(--text-muted)]">
                <li><button type="button" className="hover:text-[var(--text)] transition-colors">Privacy Policy</button></li>
                <li><button type="button" className="hover:text-[var(--text)] transition-colors">Terms of Service</button></li>
                <li><button type="button" className="hover:text-[var(--text)] transition-colors">Contact Us</button></li>
                <li><button type="button" className="hover:text-[var(--text)] transition-colors">Report a Bug</button></li>
              </ul>
            </div>

          </div>

          {/* Bottom Bar */}
          <div className="pt-6 border-t border-white/[0.08] flex flex-col sm:flex-row justify-between items-center gap-4">
            <p className="text-[var(--text-muted)] text-xs text-center sm:text-left">
              © {new Date().getFullYear()} GeoTopia. All rights reserved. Built for Earth Science Aspirants.
            </p>
            <button
              type="button"
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
              className="text-xs text-[var(--text-muted)] hover:text-[var(--text)] transition-colors flex items-center gap-1.5"
            >
              <svg className="w-3.5 h-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" /></svg>
              Back to top
            </button>
          </div>

        </div>
      </footer>
    </div>
  );
}