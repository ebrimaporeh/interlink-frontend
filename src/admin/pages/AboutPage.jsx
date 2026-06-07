import { useState, useEffect } from 'react';
import FormField, { Input, Textarea, FileInput } from '../components/FormField.jsx';
import { useAbout, useUpdateAbout } from '../hooks/useContent';
import { Save, CheckCircle } from 'lucide-react';

export default function AboutPage() {
  const { data, isLoading } = useAbout();
  const updateMut = useUpdateAbout();
  const [form, setForm] = useState({});
  const [logo, setLogo] = useState(null);
  const [saved, setSaved] = useState(false);

  useEffect(() => {
    if (data) setForm({ ...data });
  }, [data]);

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.value }));

  const save = () => {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (v !== null && v !== undefined && typeof v !== 'object') fd.append(k, v);
    });
    if (logo) fd.append('logo', logo);
    updateMut.mutate(fd, {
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
      <div className="bg-white rounded-xl border border-slate-200 shadow-sm p-6 space-y-5">
        <h2 className="font-semibold text-slate-800 text-base">About Page Content</h2>

        <FormField label="College Name"><Input value={form.college_name ?? ''} onChange={set('college_name')} placeholder="Interlink Global College" /></FormField>
        <FormField label="Tagline / Headline"><Input value={form.tagline ?? ''} onChange={set('tagline')} placeholder="Empowering futures through technology" /></FormField>
        <FormField label="Mission Statement"><Textarea value={form.mission ?? ''} onChange={set('mission')} rows={4} placeholder="Our mission is to…" /></FormField>
        <FormField label="Vision Statement"><Textarea value={form.vision ?? ''} onChange={set('vision')} rows={3} placeholder="We envision…" /></FormField>
        <FormField label="History / Story"><Textarea value={form.history ?? ''} onChange={set('history')} rows={5} placeholder="Founded in…" /></FormField>
        <FormField label="Address"><Input value={form.address ?? ''} onChange={set('address')} placeholder="2nd Floor, Opposite Nice Building, Tabokoto" /></FormField>
        <FormField label="Phone"><Input value={form.phone ?? ''} onChange={set('phone')} placeholder="+220 7777 104" /></FormField>
        <FormField label="Email"><Input type="email" value={form.email ?? ''} onChange={set('email')} placeholder="info@interlinkglobal.edu" /></FormField>
        <FormField label="Opening Hours"><Input value={form.hours ?? ''} onChange={set('hours')} placeholder="Mon–Sat: 8am – 6pm" /></FormField>
        <FormField label="College Logo"><FileInput accept="image/*" onChange={(e) => setLogo(e.target.files[0])} /></FormField>
        <FormField label="Hero / Banner Image"><FileInput accept="image/*" onChange={(e) => setForm((f) => ({ ...f, _heroFile: e.target.files[0] }))} /></FormField>
      </div>

      <div className="flex items-center gap-3">
        <button
          onClick={save}
          disabled={updateMut.isPending}
          className="flex items-center gap-2 px-6 py-2.5 rounded-lg font-semibold text-sm disabled:opacity-60 transition-colors shadow" style={{ background: "var(--primary)", color: "var(--accent)" }}
        >
          <Save size={15} />
          {updateMut.isPending ? 'Saving…' : 'Save Changes'}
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
