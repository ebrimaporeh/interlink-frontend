import { useState } from 'react';
import DataTable, { BoolCell, TruncCell } from '../components/DataTable.jsx';
import Modal from '../components/Modal.jsx';
import ConfirmDialog from '../components/ConfirmDialog.jsx';
import FormField, { Input, Checkbox } from '../components/FormField.jsx';
import MarkdownEditor from '../components/MarkdownEditor.jsx';
import { useFAQs, useCreateFAQ, useUpdateFAQ, useDeleteFAQ } from '../hooks/useContent';

const BLANK = { question: '', answer: '', category: '', order: 0, is_active: true };

export default function FAQsPage() {
  const { data, isLoading } = useFAQs();
  const createMut = useCreateFAQ();
  const updateMut = useUpdateFAQ();
  const deleteMut = useDeleteFAQ();

  const [modal, setModal] = useState(null);
  const [deleteTarget, setDeleteTarget] = useState(null);
  const [form, setForm] = useState(BLANK);

  const openCreate = () => { setForm(BLANK); setModal({ mode: 'create' }); };
  const openEdit = (row) => { setForm({ ...BLANK, ...row }); setModal({ mode: 'edit', row }); };
  const set = (k) => (e) => setForm((f) => ({ ...f, [k]: e.target.type === 'checkbox' ? e.target.checked : e.target.value }));

  const save = () => {
    const payload = { ...form };
    if (modal.mode === 'create') createMut.mutate(payload, { onSuccess: () => setModal(null) });
    else updateMut.mutate({ id: modal.row.id, data: payload }, { onSuccess: () => setModal(null) });
  };

  const isWorking = createMut.isPending || updateMut.isPending;

  const cols = [
    { key: 'question', label: 'Question', searchKey: 'question', render: (r) => <span className="font-medium text-slate-800">{r.question}</span> },
    { key: 'answer', label: 'Answer', render: (r) => <TruncCell value={r.answer} max={80} /> },
    { key: 'category', label: 'Category' },
    { key: 'order', label: 'Order', width: '70px' },
    { key: 'is_active', label: 'Active', render: (r) => <BoolCell value={r.is_active} /> },
  ];

  return (
    <div className="space-y-6">
      <DataTable columns={cols} data={data} loading={isLoading} onAdd={openCreate} onEdit={openEdit} onDelete={setDeleteTarget} addLabel="Add FAQ" emptyMessage="No FAQs yet." />

      <Modal open={!!modal} onClose={() => setModal(null)} title={modal?.mode === 'edit' ? 'Edit FAQ' : 'Add FAQ'} size="md"
        footer={<>
          <button onClick={() => setModal(null)} className="px-4 py-2 text-sm font-medium rounded-lg hover:bg-slate-100" style={{ color: 'var(--text-muted)' }}>Cancel</button>
          <button onClick={save} disabled={isWorking} className="px-5 py-2 text-sm font-semibold rounded-lg disabled:opacity-60" style={{ background: 'var(--primary)', color: 'var(--accent)' }}>
            {isWorking ? 'Saving…' : 'Save FAQ'}
          </button>
        </>}
      >
        <div className="space-y-4">
          <FormField label="Question" required><Input value={form.question} onChange={set('question')} placeholder="What are the admission requirements?" /></FormField>
          <FormField label="Category"><Input value={form.category} onChange={set('category')} placeholder="Admissions" /></FormField>
          <FormField label="Display Order"><Input type="number" value={form.order} onChange={set('order')} /></FormField>
          <FormField label="Answer" hint="Supports Markdown">
            <MarkdownEditor
              value={form.answer}
              onChange={(v) => setForm((f) => ({ ...f, answer: v ?? '' }))}
              height={260}
              placeholder="Write the answer in Markdown…"
            />
          </FormField>
          <Checkbox label="Active / Visible" checked={!!form.is_active} onChange={set('is_active')} />
        </div>
      </Modal>

      <ConfirmDialog open={!!deleteTarget} onClose={() => setDeleteTarget(null)} onConfirm={() => deleteMut.mutate(deleteTarget.id, { onSuccess: () => setDeleteTarget(null) })} isPending={deleteMut.isPending} title="Delete FAQ" message={`Delete this FAQ?`} />
    </div>
  );
}
