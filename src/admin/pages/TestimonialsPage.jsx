import { useState } from 'react';
import DataTable, { BoolCell, TruncCell } from '../components/DataTable.jsx';
import Modal from '../components/Modal.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import FormField, { Input, Textarea, Checkbox, FileInput } from '../components/FormField.jsx';
import { useTestimonials, useCreateTestimonial, useUpdateTestimonial, useDeleteTestimonial } from '../hooks/useContent';

const BLANK = { name: '', course: '', text: '', rating: 5, is_active: true };

export default function TestimonialsPage() {
  const { data, isLoading } = useTestimonials();
  const createMut = useCreateTestimonial();
  const updateMut = useUpdateTestimonial();
  const deleteMut = useDeleteTestimonial();

  const [modal, setModal] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [avatar, setAvatar] = useState(null);

  const openCreate = () => { setForm(BLANK); setAvatar(null); setModal({ mode: 'create' }); };
  const openEdit = (row) => { setForm({ ...BLANK, ...row }); setAvatar(null); setModal({ mode: 'edit', row }); };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const save = () => {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => { if (v !== null && v !== undefined) fd.append(k, v); });
    if (avatar) fd.append('avatar', avatar);
    if (modal.mode === 'create') createMut.mutate(fd, { onSuccess: () => setModal(null) });
    else updateMut.mutate({ id: modal.row.id, data: fd }, { onSuccess: () => setModal(null) });
  };

  const isWorking = createMut.isPending || updateMut.isPending;
  const stars = (n) => '★'.repeat(n) + '☆'.repeat(5 - n);

  const cols = [
    { key: 'name', label: 'Name', render: (r) => <span className="font-medium text-slate-800">{r.name}</span> },
    { key: 'course', label: 'Course' },
    { key: 'text', label: 'Quote', render: (r) => <TruncCell value={r.content} max={70} /> },
    { key: 'rating', label: 'Rating', render: (r) => <span className="text-yellow-500 text-xs">{stars(r.rating)}</span> },
    { key: 'is_active', label: 'Active', render: (r) => <BoolCell value={r.is_active} /> },
  ];

  return (
    <div className="space-y-6">
      <DataTable columns={cols} data={data} loading={isLoading} onAdd={openCreate} onEdit={openEdit} onDelete={setDeleteTarget} addLabel="Add Testimonial" emptyMessage="No testimonials yet." />

      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.mode === 'edit' ? 'Edit Testimonial' : 'Add Testimonial'} size="md"
        footer={<>
          <button onClick={() => setModal(null)} className="px-4 py-2 text-sm font-medium text-slate-600 hover:bg-slate-100 rounded-lg">Cancel</button>
          <button onClick={save} disabled={isWorking} className="px-5 py-2 text-sm font-semibold rounded-lg disabled:opacity-60" style={{ background: "var(--primary)", color: "var(--accent)" }}>
            {isWorking ? 'Saving…' : 'Save'}
          </button>
        </>}
      >
        <div className="space-y-4">
          <FormField label="Student Name" required><Input value={form.name} onChange={set('name')} placeholder="Fatou Jallow" /></FormField>
          <FormField label="Course Name"><Input value={form.course} onChange={set('course')} placeholder="Web Development Bootcamp" /></FormField>
          <FormField label="Rating (1–5)"><Input type="number" min="1" max="5" value={form.rating} onChange={set('rating')} /></FormField>
          <FormField label="Photo"><FileInput accept="image/*" onChange={(e) => setAvatar(e.target.files[0])} /></FormField>
          <FormField label="Quote" required><Textarea value={form.text} onChange={set('text')} rows={4} placeholder="The student's testimonial…" /></FormField>
          <Checkbox label="Active / Visible" checked={!!form.is_active} onChange={set('is_active')} />
        </div>
      </Modal>

      <ConfirmDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={() => deleteMut.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })} isPending={deleteMut.isPending} title="Delete Testimonial" message={`Delete testimonial from "${deleteTarget?.name}"?`} />
    </div>
  );
}
