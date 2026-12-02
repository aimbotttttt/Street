import { Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';

const categories = [
  { name: 'Potholes', icon: 'dangerous', desc: 'Damaged road surface and holes' },
  { name: 'Street lights', icon: 'lightbulb', desc: 'Broken or non-working lights' },
  { name: 'Traffic signs', icon: 'traffic', desc: 'Missing or damaged signs & signals' },
  { name: 'Waterlogging', icon: 'water_drop', desc: 'Standing water after rain' },
  { name: 'Garbage & debris', icon: 'delete', desc: 'Roadside waste and fallen objects' },
  { name: 'Road cracks', icon: 'horizontal_rule', desc: 'Longitudinal and alligator cracks' },
];

export default function LandingPage() {
  const { isAuthenticated } = useAuth();

  return (
    <div className="min-h-screen flex flex-col bg-surface">
      <header className="bg-white border-b border-outline-variant sticky top-0 z-30">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          <Link to="/" className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded bg-primary text-white flex items-center justify-center">
              <span className="material-symbols-outlined">edit_road</span>
            </span>
            <span className="font-semibold text-lg text-on-surface tracking-tight">STREET</span>
          </Link>

          <nav className="hidden md:flex items-center gap-8 text-sm font-medium text-on-surface-variant">
            <a href="#how-it-works" className="hover:text-on-surface">How it works</a>
            <a href="#categories" className="hover:text-on-surface">Categories</a>
            <a href="#why-street" className="hover:text-on-surface">Why STREET</a>
          </nav>

          <div className="flex items-center gap-3">
            {isAuthenticated ? (
              <Link to="/dashboard" className="btn-primary text-sm px-4 py-2">
                Dashboard
              </Link>
            ) : (
              <>
                <Link to="/login" className="text-sm font-medium text-on-surface-variant hover:text-on-surface hidden sm:inline">
                  Sign in
                </Link>
                <Link to="/signup" className="btn-primary text-sm px-4 py-2">
                  Get started
                </Link>
              </>
            )}
          </div>
        </div>
      </header>

      <section className="bg-white border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 lg:py-24 grid lg:grid-cols-2 gap-12 items-center">
          <div>
            <h1 className="text-4xl sm:text-5xl font-semibold text-on-surface leading-tight tracking-tight text-balance">
              Report road problems.<br />
              <span className="text-secondary">Track them to resolution.</span>
            </h1>
            <p className="mt-5 text-lg text-on-surface-variant max-w-lg">
              STREET gives citizens a simple way to report potholes, broken lights, and other hazards — and gives authorities a clear workflow to verify, prioritise, and fix them.
            </p>
            <div className="mt-8 flex flex-wrap gap-3">
              <Link to={isAuthenticated ? '/dashboard' : '/signup'} className="btn-primary">
                Report a problem
              </Link>
              <a href="#how-it-works" className="btn-secondary">
                See how it works
              </a>
            </div>
          </div>
          <div className="hidden lg:block">
            <div className="aspect-[4/3] rounded-lg bg-surface-container border border-outline-variant flex items-center justify-center">
              <div className="text-center p-8">
                <span className="material-symbols-outlined text-6xl text-outline mb-4">map</span>
                <p className="text-on-surface-variant text-sm">Interactive map & report tracking<br />coming in the next phase</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="py-12 border-b border-outline-variant bg-surface">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 grid grid-cols-2 md:grid-cols-4 gap-6 text-center">
          {[
            { value: '1 platform', label: 'For citizens & authorities' },
            { value: 'GPS + photo', label: 'Accurate location & evidence' },
            { value: 'End-to-end', label: 'From report to resolution' },
            { value: 'Transparent', label: 'Track every status change' },
          ].map((item) => (
            <div key={item.label}>
              <div className="text-xl font-semibold text-on-surface">{item.value}</div>
              <div className="text-sm text-on-surface-variant mt-1">{item.label}</div>
            </div>
          ))}
        </div>
      </section>

      <section id="how-it-works" className="py-16 lg:py-20 bg-white border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold text-on-surface mb-3">How it works</h2>
          <p className="text-on-surface-variant max-w-2xl mb-10">
            A clear, shared workflow that connects citizens, municipal staff, and maintenance teams.
          </p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { step: '1', title: 'Report', desc: 'Submit with photo, category and GPS location in under two minutes.' },
              { step: '2', title: 'Verify', desc: 'Authority reviews evidence, checks for duplicates and sets priority.' },
              { step: '3', title: 'Assign & Fix', desc: 'Maintenance team receives the task, updates progress and uploads completion photos.' },
              { step: '4', title: 'Close', desc: 'Authority verifies the work and closes the report. You see the result.' },
            ].map((item) => (
              <div key={item.step} className="card p-5">
                <div className="w-8 h-8 rounded-full bg-secondary/10 text-secondary flex items-center justify-center text-sm font-semibold mb-3">
                  {item.step}
                </div>
                <h3 className="font-semibold text-on-surface mb-1">{item.title}</h3>
                <p className="text-sm text-on-surface-variant">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="categories" className="py-16 lg:py-20 bg-surface border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold text-on-surface mb-2">What you can report</h2>
          <p className="text-on-surface-variant mb-8">Common road and roadside issues covered by STREET.</p>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <div
                key={cat.name}
                className="card p-5 flex items-start gap-4 hover:border-primary transition-colors"
              >
                <span className="material-symbols-outlined text-2xl text-secondary mt-0.5">{cat.icon}</span>
                <div>
                  <h3 className="font-semibold text-on-surface">{cat.name}</h3>
                  <p className="text-sm text-on-surface-variant mt-0.5">{cat.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="why-street" className="py-16 lg:py-20 bg-white border-b border-outline-variant">
        <div className="max-w-6xl mx-auto px-4 sm:px-6">
          <h2 className="text-3xl font-semibold text-on-surface mb-8">Why STREET</h2>
          <div className="grid md:grid-cols-3 gap-8">
            {[
              { title: 'Faster reporting', desc: 'Create a report from your phone with photo and automatic GPS in a few taps.' },
              { title: 'Less duplication', desc: 'Nearby reports of the same type can be detected and supported instead of repeated.' },
              { title: 'Full transparency', desc: 'See the status of your report at every step, including completion evidence.' },
            ].map((item) => (
              <div key={item.title}>
                <h3 className="font-semibold text-on-surface mb-2">{item.title}</h3>
                <p className="text-on-surface-variant text-sm leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="py-16 lg:py-20 bg-primary text-white">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 text-center">
          <h2 className="text-3xl font-semibold mb-4">Ready to improve your streets?</h2>
          <p className="text-white/80 max-w-xl mx-auto mb-8">
            Join citizens and local authorities using STREET to make road maintenance faster, fairer and more transparent.
          </p>
          <Link
            to={isAuthenticated ? '/dashboard' : '/signup'}
            className="inline-flex items-center justify-center gap-2 rounded bg-secondary text-white px-6 py-3 text-sm font-semibold hover:bg-[#166534] transition-colors"
          >
            Get started free
          </Link>
        </div>
      </section>

      <footer className="bg-white border-t border-outline-variant py-10">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded bg-primary text-white flex items-center justify-center">
              <span className="material-symbols-outlined text-sm">edit_road</span>
            </span>
            <span className="font-semibold text-on-surface">STREET</span>
          </div>
          <p className="text-sm text-on-surface-variant">
            © {new Date().getFullYear()} STREET · Smart Technology for Road Evaluation, Engagement and Tracking
          </p>
        </div>
      </footer>
    </div>
  );
}
