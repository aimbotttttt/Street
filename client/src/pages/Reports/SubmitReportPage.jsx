import { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import CitizenLayout from '../../components/layout/CitizenLayout';
import api from '../../services/api';

export default function SubmitReportPage() {
  const navigate = useNavigate();

  const [categories, setCategories] = useState([]);
  const [loadingCats, setLoadingCats] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [success, setSuccess] = useState(false);

  const [form, setForm] = useState({
    categoryId: '',
    title: '',
    description: '',
    address: '',
    latitude: '27.7172',
    longitude: '85.3240',
    priority: 'medium',
    photoUrl: '',
  });

  useEffect(() => {
    let cancelled = false;
    (async () => {
      try {
        const { data } = await api.get('/reports/categories');
        if (!cancelled) {
          const cats = data.data.categories || [];
          setCategories(cats);
          if (cats.length) {
            setForm((f) => ({ ...f, categoryId: cats[0].id }));
          }
        }
      } catch (err) {
        if (!cancelled) setError(err.response?.data?.message || 'Failed to load categories');
      } finally {
        if (!cancelled) setLoadingCats(false);
      }
    })();
    return () => {
      cancelled = true;
    };
  }, []);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    setError('');
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSubmitting(true);

    try {
      const payload = {
        categoryId: form.categoryId,
        title: form.title.trim(),
        description: form.description.trim() || null,
        address: form.address.trim() || null,
        latitude: Number(form.latitude),
        longitude: Number(form.longitude),
        priority: form.priority,
        photoUrl: form.photoUrl.trim() || null,
      };

      await api.post('/reports', payload);
      setSuccess(true);
      setTimeout(() => navigate('/reports'), 1200);
    } catch (err) {
      const msg =
        err.response?.data?.errors?.[0]?.message ||
        err.response?.data?.message ||
        'Failed to submit report. Please try again.';
      setError(msg);
    } finally {
      setSubmitting(false);
    }
  };

  if (success) {
    return (
      <CitizenLayout title="Submit a Road Problem">
        <div className="max-w-lg mx-auto card p-10 text-center">
          <span className="material-symbols-outlined text-5xl text-secondary mb-3">check_circle</span>
          <h2 className="text-lg font-semibold text-on-surface">Report submitted successfully</h2>
          <p className="text-sm text-on-surface-variant mt-1">Redirecting to My Reports…</p>
        </div>
      </CitizenLayout>
    );
  }

  return (
    <CitizenLayout
      title="Submit a Road Problem"
      headerRight={
        <Link to="/reports" className="text-sm font-semibold text-secondary hover:underline hidden sm:inline">
          My Reports
        </Link>
      }
    >
      <div className="max-w-5xl mx-auto">
        <p className="text-sm text-on-surface-variant mb-6">
          Describe the hazard, attach evidence, and pin the exact location so maintenance teams can respond quickly.
        </p>

        <form onSubmit={handleSubmit}>
          {error && (
            <div className="mb-5 rounded border border-error/30 bg-error/5 px-4 py-3 text-sm text-error">
              {error}
            </div>
          )}

          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 flex flex-col gap-5">
              <div className="card p-6 flex flex-col gap-5">
                <div>
                  <h2 className="text-lg font-semibold text-on-surface mb-1">Problem details</h2>
                  <p className="text-sm text-on-surface-variant">
                    Be specific so authorities can prioritise correctly.
                  </p>
                </div>

                <div className="grid sm:grid-cols-2 gap-4">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-on-surface">Problem category</span>
                    {loadingCats ? (
                      <span className="text-sm text-on-surface-variant py-2.5">Loading…</span>
                    ) : (
                      <select
                        name="categoryId"
                        value={form.categoryId}
                        onChange={handleChange}
                        required
                        className="input-field"
                      >
                        {categories.map((c) => (
                          <option key={c.id} value={c.id}>
                            {c.name}
                          </option>
                        ))}
                      </select>
                    )}
                  </label>

                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-on-surface">Severity level</span>
                    <select
                      name="priority"
                      value={form.priority}
                      onChange={handleChange}
                      className="input-field"
                    >
                      <option value="low">Low</option>
                      <option value="medium">Medium</option>
                      <option value="high">High</option>
                      <option value="critical">Critical</option>
                    </select>
                  </label>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-on-surface">Short summary</span>
                  <input
                    type="text"
                    name="title"
                    value={form.title}
                    onChange={handleChange}
                    required
                    minLength={5}
                    maxLength={200}
                    placeholder="e.g. Deep pothole in eastbound bike lane"
                    className="input-field"
                  />
                </label>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-on-surface">Description</span>
                  <textarea
                    name="description"
                    value={form.description}
                    onChange={handleChange}
                    rows={4}
                    maxLength={2000}
                    placeholder="Describe the hazard size, lane impact, or nearby landmarks…"
                    className="input-field resize-y"
                  />
                </label>

                <div className="flex flex-col gap-2">
                  <span className="text-xs font-semibold text-on-surface">Evidence photo</span>
                  <div className="rounded-md border border-dashed border-outline-variant bg-surface-container/50 px-4 py-6 text-center">
                    <span className="material-symbols-outlined text-3xl text-outline mb-2">add_a_photo</span>
                    <p className="text-sm text-on-surface-variant mb-3">
                      Paste an image URL for now. File upload comes later.
                    </p>
                    <input
                      type="url"
                      name="photoUrl"
                      value={form.photoUrl}
                      onChange={handleChange}
                      placeholder="https://…"
                      className="input-field max-w-md mx-auto"
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:col-span-5 flex flex-col gap-5">
              <div className="card p-6 flex flex-col gap-4">
                <div>
                  <h2 className="text-lg font-semibold text-on-surface mb-1">Pin exact location</h2>
                  <p className="text-sm text-on-surface-variant">
                    Enter coordinates or a street address. Map picker will be added soon.
                  </p>
                </div>

                <div className="relative rounded-md overflow-hidden border border-outline-variant bg-surface-container h-44 flex items-center justify-center">
                  <div className="text-center text-on-surface-variant">
                    <span className="material-symbols-outlined text-4xl text-secondary mb-1" style={{ fontVariationSettings: "'FILL' 1" }}>
                      location_on
                    </span>
                    <p className="text-xs">Location preview</p>
                  </div>
                </div>

                <label className="flex flex-col gap-1.5">
                  <span className="text-xs font-semibold text-on-surface">Street address or intersection</span>
                  <input
                    type="text"
                    name="address"
                    value={form.address}
                    onChange={handleChange}
                    maxLength={500}
                    placeholder="e.g. Elm St & 4th Ave, Downtown"
                    className="input-field"
                  />
                </label>

                <div className="grid grid-cols-2 gap-3">
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-on-surface">Latitude</span>
                    <input
                      type="number"
                      name="latitude"
                      value={form.latitude}
                      onChange={handleChange}
                      required
                      step="any"
                      min={-90}
                      max={90}
                      className="input-field font-mono text-sm"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="text-xs font-semibold text-on-surface">Longitude</span>
                    <input
                      type="number"
                      name="longitude"
                      value={form.longitude}
                      onChange={handleChange}
                      required
                      step="any"
                      min={-180}
                      max={180}
                      className="input-field font-mono text-sm"
                    />
                  </label>
                </div>

                <div className="flex items-center justify-between bg-surface-container rounded px-3.5 py-2.5">
                  <span className="text-xs font-semibold text-on-surface-variant">GPS Coordinates</span>
                  <span className="font-mono text-xs text-on-surface tabular-nums">
                    {Number(form.latitude).toFixed(4)}°, {Number(form.longitude).toFixed(4)}°
                  </span>
                </div>
              </div>

              <div className="card p-5 flex flex-col gap-3">
                <button
                  type="submit"
                  disabled={submitting || loadingCats}
                  className="btn-primary w-full justify-center py-3"
                >
                  {submitting ? 'Submitting…' : 'Submit report'}
                </button>
                <Link to="/reports" className="btn-secondary w-full justify-center text-center">
                  Cancel
                </Link>
                <p className="text-xs text-outline text-center">
                  Reports are reviewed by municipal authorities before assignment.
                </p>
              </div>
            </div>
          </div>
        </form>
      </div>
    </CitizenLayout>
  );
}
