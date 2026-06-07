import { useState, useEffect } from 'react';
import FormField, { Input, Textarea, Checkbox } from '../components/FormField.jsx';
import { useHomepage, useUpdateHomepage } from '../hooks/useContent';
import { Save, CheckCircle, Info } from 'lucide-react';

export default function HomepagePage() {
  const { data, isLoading } = useHomepage();
  const updateMut = useUpdateHomepage();
  const [form, setForm] = useState({});
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data) setForm({ ...data });
  }, [data]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const save = () => {
    updateMut.mutate(form, {
      onSuccess: () => { setSaved(true); setTimeout(() => setSaved(false), 3000); },
    });
  };

  if (isLoading) return (
    <div className="flex items-center justify-center h-40">
      <div className="w-6 h-6 border-2 border-blue-600 border-t-transparent rounded-full animate-spin" />
    </div>
  );

  return (
    <div className="max-w-2xl space-y-6">
      <div className="flex items-start gap-3 p-4 bg-blue-50 border border-blue-200 rounded-xl text-sm text-blue-800">
        <Info size={16} className="flex-shrink-0 mt-0.5" />
        <p>These settings control what appears in the featured sections on the homepage. Enter comma-separated IDs for lists (e.g. courses to feature).</p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-5">
        <h2 className="font-semibold text-slate-800 text-base">Hero Section</h2>
        <FormField label="Hero Headline"><Input value={form.hero_headline ?? ''} onChange={set('hero_headline')} placeholder="Empowering Futures Through Technology" /></FormField>
        <FormField label="Hero Subheading"><Textarea value={form.hero_subheading ?? ''} onChange={set('hero_subheading')} rows={2} placeholder="Join thousands of graduates…" /></FormField>
        <FormField label="CTA Button Text"><Input value={form.cta_text ?? ''} onChange={set('cta_text')} placeholder="Explore Courses" /></FormField>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-5">
        <h2 className="font-semibold text-slate-800 text-base">Stats Bar</h2>
        <div className="grid grid-cols-3 gap-4">
          <FormField label="Graduates"><Input value={form.stat_graduates ?? ''} onChange={set('stat_graduates')} placeholder="1,200+" /></FormField>
          <FormField label="Programs"><Input value={form.stat_programs ?? ''} onChange={set('stat_programs')} placeholder="12+" /></FormField>
          <FormField label="Satisfaction"><Input value={form.stat_satisfaction ?? ''} onChange={set('stat_satisfaction')} placeholder="98%" /></FormField>
        </div>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-5">
        <h2 className="font-semibold text-slate-800 text-base">Featured Content</h2>
        <FormField label="Featured Course IDs" hint="Comma-separated IDs"><Input value={form.featured_course_ids ?? ''} onChange={set('featured_course_ids')} placeholder="1,2,3" /></FormField>
        <FormField label="Featured Resource IDs" hint="Comma-separated IDs"><Input value={form.featured_resource_ids ?? ''} onChange={set('featured_resource_ids')} placeholder="1,2" /></FormField>
        <FormField label="Featured Team Member IDs" hint="Comma-separated IDs"><Input value={form.featured_team_ids ?? ''} onChange={set('featured_team_ids')} placeholder="1,2,3,4" /></FormField>
        <FormField label="Featured Testimonial IDs" hint="Comma-separated IDs"><Input value={form.featured_testimonial_ids ?? ''} onChange={set('featured_testimonial_ids')} placeholder="1,2,3" /></FormField>
        <div className="flex flex-col gap-2">
          <Checkbox label="Show Blog Section" checked={!!form.show_blog} onChange={set('show_blog')} />
          <Checkbox label="Show Gallery Section" checked={!!form.show_gallery} onChange={set('show_gallery')} />
          <Checkbox label="Show Partners Section" checked={!!form.show_partners} onChange={set('show_partners')} />
        </div>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={save}
          disabled={updateMut.isPending}
          className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm disabled:opacity-60 transition-colors shadow" style={{ background: "var(--primary)", color: "var(--accent)" }}
        >
          <Save size={15} />
          {updateMut.isPending ? 'Saving…' : 'Save Settings'}
        </button>
        {saved && (
          <span className="flex items-center gap-1.5 text-green-600 text-sm font-medium">
            <CheckCircle size={15} /> Saved successfully
          </span>
        )}
      </div>
      {updateMut.error && <p className="text-sm text-red-600">Error: {updateMut.error.message}</p>}
    </div>
  );
}
