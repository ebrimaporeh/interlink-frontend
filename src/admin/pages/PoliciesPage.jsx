import { useState } from 'react';
import DataTable, { BoolCell, TruncCell } from '../components/DataTable.jsx';
import Modal from '../components/Modal.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import FormField, { Input, Select, Checkbox } from '../components/FormField.jsx';
import MarkdownEditor from '../components/MarkdownEditor.jsx';
import { usePolicies, usePolicyCategories, useCreatePolicy, useUpdatePolicy, useDeletePolicy } from '../hooks/useContent';

const BLANK = { title: '', category: '', content: '', order: 0, is_active: true };

export default function PoliciesPage() {
  const { data, isLoading } = usePolicies();
  const { data: cats } = usePolicyCategories();
  const createMut = useCreatePolicy();
  const updateMut = useUpdatePolicy();
  const deleteMut = useDeletePolicy();

  const [modal, setModal] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(BLANK);

  const openCreate = () => { setForm(BLANK); setModal({ mode: 'create' }); };
  const openEdit = (row) => {
    setForm({ ...BLANK, ...row, category: row.category?.id ?? row.category ?? '' });
    setModal({ mode: 'edit', row });
  };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const save = () => {
    if (modal.mode === 'create') createMut.mutate(form, { onSuccess: () => setModal(null) });
    else updateMut.mutate({ id: modal.row.id, data: form }, { onSuccess: () => setModal(null) });
  };

  const catList = Array.isArray(cats?.results) ? cats.results : Array.isArray(cats) ? cats : [];
  const isWorking = createMut.isPending || updateMut.isPending;

  const cols = [
    { key: 'title', label: 'Title', searchKey: 'title', render: (r) => <span className="font-medium text-slate-800">{r.title}</span> },
    { key: 'category', label: 'Category', render: (r) => r.category_name ?? r.category ?? '—' },
    { key: 'content', label: 'Preview', render: (r) => <TruncCell value={r.content?.replace(/<[^>]*>/g, '')} max={80} /> },
    { key: 'order', label: 'Order', width: '70px' },
    { key: 'is_active', label: 'Active', render: (r) => <BoolCell value={r.is_active} /> },
  ];

  return (
    <div className="space-y-6">
      <DataTable columns={cols} data={data} loading={isLoading} onAdd={openCreate} onEdit={openEdit} onDelete={setDeleteTarget} addLabel="Add Policy" emptyMessage="No policies yet." />

      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.mode === 'edit' ? 'Edit Policy' : 'Add Policy'} size="lg"
        footer={<>
          <button onClick={() => setModal(null)} className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-slate-100" style={{ color: 'var(--text-muted)' }}>Cancel</button>
          <button onClick={save} disabled={isWorking} className="px-5 py-2 text-sm font-semibold rounded-lg disabled:opacity-60" style={{ background: 'var(--primary)', color: 'var(--accent)' }}>
            {isWorking ? 'Saving…' : 'Save Policy'}
          </button>
        </>}
      >
        <div className="space-y-4">
          <FormField label="Title" required><Input value={form.title} onChange={set('title')} placeholder="Academic Integrity Policy" /></FormField>
          <div className="grid grid-cols-2 gap-4">
            <FormField label="Category">
              <Select value={form.category} onChange={set('category')}>
                <option value="">— None —</option>
                {catList.map((c) => <option key={c.id} value={c.id}>{c.name}</option>)}
              </Select>
            </FormField>
            <FormField label="Display Order"><Input type="number" value={form.order} onChange={set('order')} /></FormField>
          </div>
          <FormField label="Content" hint="Supports Markdown — live preview on the right">
            <MarkdownEditor
              value={form.content}
              onChange={(v) => setForm((f) => ({ ...f, content: v ?? '' }))}
              height={320}
              placeholder="Write the full policy content in Markdown…"
            />
          </FormField>
          <Checkbox label="Active / Visible" checked={!!form.is_active} onChange={set('is_active')} />
        </div>
      </Modal>

      <ConfirmDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={() => deleteMut.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })} isPending={deleteMut.isPending} title="Delete Policy" message={`Delete "${deleteTarget?.title}"?`} />
    </div>
  );
}
