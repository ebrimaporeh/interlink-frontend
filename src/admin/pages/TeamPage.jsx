import { useState } from 'react';
import DataTable, { AvatarCell, BoolCell, TruncCell } from '../components/DataTable.jsx';
import Modal from '../components/Modal.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import FormField, { Input, Textarea, Checkbox, FileInput } from '../components/FormField.jsx';
import { useTeam, useCreateTeamMember, useUpdateTeamMember, useDeleteTeamMember } from '../hooks/useContent';

const BLANK = { name: '', position: '', bio: '', email: '', phone: '', linkedin_url: '', expertise: '', order: 0, is_active: true };

function extractErrors(mut) {
  const data = mut.error?.response?.data;
  if (!data || typeof data !== 'object' || Array.isArray(data)) return {};
  return data;
}

export default function TeamPage() {
  const { data, isLoading } = useTeam();
  const createMut = useCreateTeamMember();
  const updateMut = useUpdateTeamMember();
  const deleteMut = useDeleteTeamMember();

  const [modal, setModal] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [imageFile, setImageFile] = useState(null);
  const [imagePreview, setImagePreview] = useState(null);
  const [avatarPreviewUrl, setAvatarPreviewUrl] = useState(null);

  const openCreate = () => {
    setForm(BLANK);
    setImageFile(null);
    setImagePreview(null);
    setAvatarPreviewUrl(null);
    setModal({ mode: 'create' });
  };

  const openEdit = (row) => {
    setForm({
      name:         row.name         || '',
      role:         row.position         || '',
      bio:          row.bio          || '',
      email:        row.email        || '',
      phone:        row.phone        || '',
      linkedin_url: row.linkedin_url || '',
      expertise:    Array.isArray(row.expertise) ? row.expertise.join(', ') : (row.expertise || ''),
      order:        row.order        ?? 0,
      is_active:    row.is_active    ?? true,
    });
    setImageFile(null);
    setAvatarPreviewUrl(null);
    setImagePreview(row.image || row.avatar || null);
    setModal({ mode: 'edit', row });
  };

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const handleImageChange = (e) => {
    const f = e.target.files[0];
    if (!f) return;
    setImageFile(f);
    setAvatarPreviewUrl(URL.createObjectURL(f));
  };

  const save = () => {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (k === 'expertise') return; // handled separately
      if (v !== null && v !== undefined) fd.append(k, v);
    });
    // expertise: comma string → JSON array
    const tags = (form.expertise || '').split(',').map((s) => s.trim()).filter(Boolean);
    fd.append('expertise', JSON.stringify(tags));
    // image: only send a new file upload
    if (imageFile) fd.append('image', imageFile);

    const onSuccess = () => setModal(null);
    if (modal.mode === 'create') createMut.mutate(fd, { onSuccess });
    else updateMut.mutate({ id: modal.row.id, data: fd }, { onSuccess });
  };

  const isWorking = createMut.isPending || updateMut.isPending;
  const errors = extractErrors(modal?.mode === 'create' ? createMut : updateMut);
  const nonFieldErrors = errors.non_field_errors || (typeof errors.detail === 'string' ? [errors.detail] : null);

  const previewSrc = avatarPreviewUrl || imagePreview;

  const cols = [
    { key: 'name', label: 'Name', render: (r) => <AvatarCell src={r.avatar || r.image} name={r.name} /> },
    { key: 'position', label: 'Position' },
    { key: 'bio', label: 'Bio', render: (r) => <TruncCell value={r.bio} max={60} /> },
    { key: 'order', label: 'Order', width: '80px' },
    { key: 'is_active', label: 'Active', render: (r) => <BoolCell value={r.is_active} /> },
  ];

  return (
    <div className="space-y-6">
      <DataTable columns={cols} data={data} loading={isLoading} onAdd={openCreate} onEdit={openEdit} onDelete={setDeleteTarget} addLabel="Add Member" emptyMessage="No team members yet." />

      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.mode === 'edit' ? 'Edit Team Member' : 'Add Team Member'} size="lg"
        footer={<>
          <button onClick={() => setModal(null)} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
          <button onClick={save} disabled={isWorking} className="px-5 py-2 text-sm font-semibold rounded-lg disabled:opacity-60" style={{ background: "var(--primary)", color: "var(--accent)" }}>
            {isWorking ? 'Saving…' : 'Save Member'}
          </button>
        </>}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {nonFieldErrors && (
            <div className="sm:col-span-2 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
              {nonFieldErrors.join(' ')}
            </div>
          )}

          {/* Image preview + upload */}
          <div className="sm:col-span-2 flex items-center gap-4">
            {previewSrc ? (
              <img src={previewSrc} alt="Preview" className="w-16 h-16 rounded-full object-cover border border-slate-200 shrink-0" />
            ) : (
              <div className="w-16 h-16 rounded-full bg-slate-100 border border-slate-200 flex items-center justify-center shrink-0 text-slate-400 text-xl font-bold">
                {form.name?.[0]?.toUpperCase() || '?'}
              </div>
            )}
            <FormField label="Profile Photo" error={errors.image?.[0]} className="flex-1">
              <FileInput accept="image/*" onChange={handleImageChange} />
            </FormField>
          </div>

          <FormField label="Full Name" required error={errors.name?.[0]}><Input value={form.name} onChange={set('name')} placeholder="Mr. John Doe" /></FormField>
          <FormField label="Position / Title" required error={errors.position?.[0]}><Input value={form.position} onChange={set('position')} placeholder="Senior Instructor" /></FormField>
          <FormField label="Email" error={errors.email?.[0]}><Input type="email" value={form.email} onChange={set('email')} placeholder="john@interlink.edu" /></FormField>
          <FormField label="Phone" error={errors.phone?.[0]}><Input value={form.phone} onChange={set('phone')} placeholder="+220 7777 000" /></FormField>
          <FormField label="LinkedIn URL" error={errors.linkedin_url?.[0]}><Input type="url" value={form.linkedin_url} onChange={set('linkedin_url')} placeholder="https://linkedin.com/in/…" /></FormField>
          <FormField label="Display Order" error={errors.order?.[0]}><Input type="number" value={form.order} onChange={set('order')} placeholder="1" /></FormField>
          <FormField label="Expertise" hint="Comma-separated skills" error={errors.expertise?.[0]} className="sm:col-span-2">
            <Input value={form.expertise} onChange={set('expertise')} placeholder="Python, Web Development, Django" />
          </FormField>
          <div className="sm:col-span-2"><FormField label="Bio" error={errors.bio?.[0]}><Textarea value={form.bio} onChange={set('bio')} rows={3} placeholder="Brief biography…" /></FormField></div>
          <div className="flex items-end"><Checkbox label="Active / Visible" checked={!!form.is_active} onChange={set('is_active')} /></div>
        </div>
      </Modal>

      <ConfirmDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={() => deleteMut.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })} isPending={deleteMut.isPending} title="Remove Team Member" message={`Remove "${deleteTarget?.name}" from the team?`} />
    </div>
  );
}
