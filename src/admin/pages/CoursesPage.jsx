import { useState } from 'react';
import DataTable, { BadgeCell, BoolCell } from '../components/DataTable.jsx';
import Modal from '../components/Modal.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import FormField, { Input, Textarea, Select, Checkbox, FileInput } from '../components/FormField.jsx';
import { useCourses, useCourseCategories, useCreateCourse, useUpdateCourse, useDeleteCourse } from '../hooks/useCourses';

// Must match LEVEL_CHOICES in courses/models.py exactly
const LEVELS = [
  { value: 'certificate',      label: 'Certificate' },
  { value: 'diploma',          label: 'Diploma' },
  { value: 'advanced_diploma', label: 'Advanced Diploma' },
  { value: 'short_course',     label: 'Short Course' },
  { value: 'programming',      label: 'Programming' },
  { value: 'design',           label: 'Design' },
  { value: 'english',          label: 'English' },
];

const LEVEL_MAP = Object.fromEntries(LEVELS.map(l => [l.value, { label: l.label, class: 'bg-blue-100 text-blue-700' }]));

const BLANK = {
  title: '', category: '', level: 'certificate', duration: '',
  price: '', description: '', learning_outcomes: '', is_featured: false, is_active: true,
};

// Convert newline-separated text → JSON array string for the JSONField
const outcomesToJson = (text) => {
  if (!text || !text.trim()) return '[]';
  const lines = text.split('\n').map(l => l.trim()).filter(Boolean);
  return JSON.stringify(lines);
};

// Convert JSON array / plain string back to newline-separated text for the textarea
const outcomesToText = (val) => {
  if (!val) return '';
  if (Array.isArray(val)) return val.join('\n');
  try {
    const parsed = JSON.parse(val);
    return Array.isArray(parsed) ? parsed.join('\n') : String(val);
  } catch {
    return String(val);
  }
};

export default function CoursesPage() {
  const { data, isLoading } = useCourses();
  const { data: cats } = useCourseCategories();
  const createMut = useCreateCourse();
  const updateMut = useUpdateCourse();
  const deleteMut = useDeleteCourse();

  const [modal, setModal] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(BLANK);
  const [imageFile, setImageFile] = useState(null);

  const openCreate = () => { setForm(BLANK); setImageFile(null); setModal({ mode: 'create' }); };
  const openEdit = (row) => {
    setForm({
      ...BLANK, ...row,
      category: row.category?.id ?? row.category ?? '',
      learning_outcomes: outcomesToText(row.learning_outcomes),
    });
    setImageFile(null);
    setModal({ mode: 'edit', row });
  };

  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const buildFD = () => {
    const fd = new FormData();
    Object.entries(form).forEach(([k, v]) => {
      if (v === null || v === undefined) return;
      // Skip image URL strings — only send actual File objects via imageFile below
      if (k === 'image') return;
      // Convert learning_outcomes textarea text → JSON array for the backend JSONField
      if (k === 'learning_outcomes') { fd.append(k, outcomesToJson(v)); return; }
      fd.append(k, v);
    });
    // Append the actual File object under the model's field name: image
    if (imageFile) fd.append('image', imageFile);
    return fd;
  };

  const save = () => {
    const fd = buildFD();
    if (modal.mode === 'create') createMut.mutate(fd, { onSuccess: () => setModal(null) });
    else updateMut.mutate({ id: modal.row.id, data: fd }, { onSuccess: () => setModal(null) });
  };

  const catList = Array.isArray(cats?.results) ? cats.results : Array.isArray(cats) ? cats : [];
  const isWorking = createMut.isPending || updateMut.isPending;
  const saveError = createMut.error || updateMut.error;

  const columns = [
    { key: 'title', label: 'Title', searchKey: 'title', render: (r) => <span className="font-medium text-slate-800">{r.title}</span> },
    { key: 'category', label: 'Category', render: (r) => r.category?.name ?? r.category_name ?? '—' },
    { key: 'level', label: 'Level', render: (r) => <BadgeCell value={r.level} map={LEVEL_MAP} /> },
    { key: 'duration', label: 'Duration' },
    { key: 'price', label: 'Price', render: (r) => r.price ? `D${parseFloat(r.price).toLocaleString()}` : '—' },
    { key: 'is_featured', label: 'Featured', render: (r) => <BoolCell value={r.is_featured} /> },
    { key: 'is_active', label: 'Active', render: (r) => <BoolCell value={r.is_active} /> },
  ];

  return (
    <div className="space-y-6">
      <DataTable columns={columns} data={data} loading={isLoading}
        onAdd={openCreate} onEdit={openEdit} onDelete={setDeleteTarget}
        addLabel="Add Course" emptyMessage="No courses found. Add your first course." />

      <Modal open={!!modal} onClose={() => setModal(null)}
        title={modal?.mode === 'edit' ? 'Edit Course' : 'Add Course'} size="lg"
        footer={<>
          <button onClick={() => setModal(null)} className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-slate-100" style={{ color: 'var(--text-muted)' }}>Cancel</button>
          <button onClick={save} disabled={isWorking} className="px-5 py-2 text-sm font-semibold rounded-lg disabled:opacity-60" style={{ background: 'var(--primary)', color: 'var(--accent)' }}>
            {isWorking ? 'Saving…' : 'Save Course'}
          </button>
        </>}
      >
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <FormField label="Title" required>
            <Input value={form.title} onChange={set('title')} placeholder="Certificate in Computer Literacy" />
          </FormField>
          <FormField label="Duration">
            <Input value={form.duration} onChange={set('duration')} placeholder="e.g. 3 Months" />
          </FormField>
          <FormField label="Category">
            <Select value={form.category} onChange={set('category')}>
              <option value="">— Select —</option>
              {catList.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
            </Select>
          </FormField>
          <FormField label="Level">
            <Select value={form.level} onChange={set('level')}>
              {LEVELS.map(l => <option key={l.value} value={l.value}>{l.label}</option>)}
            </Select>
          </FormField>
          <FormField label="Price (Dalasi)">
            <Input type="number" value={form.price} onChange={set('price')} placeholder="3500" />
          </FormField>
          <FormField label="Course Image">
            <FileInput accept="image/*" onChange={(e) => setImageFile(e.target.files[0])} />
          </FormField>
          <div className="sm:col-span-2">
            <FormField label="Description">
              <Textarea value={form.description} onChange={set('description')} rows={3} placeholder="Course overview…" />
            </FormField>
          </div>
          <div className="sm:col-span-2">
            <FormField label="Learning Outcomes" hint="One outcome per line — saved as a list">
              <Textarea value={form.learning_outcomes} onChange={set('learning_outcomes')} rows={4}
                placeholder={'Understand computer basics\nUse Microsoft Office\nBrowse the internet safely'} />
            </FormField>
          </div>
          <div className="flex gap-6">
            <Checkbox label="Featured" checked={!!form.is_featured} onChange={set('is_featured')} />
            <Checkbox label="Active" checked={!!form.is_active} onChange={set('is_active')} />
          </div>
        </div>
        {saveError && (
          <div className="mt-3 p-3 rounded-lg bg-red-50 border border-red-200 text-sm text-red-700">
            {JSON.stringify(saveError.response?.data || saveError.message)}
          </div>
        )}
      </Modal>

      <ConfirmDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)}
        onConfirm={() => deleteMut.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })}
        isPending={deleteMut.isPending} title="Delete Course"
        message={`Delete "${deleteTarget?.title}"? This cannot be undone.`} />
    </div>
  );
}
