import Modal from './Modal.jsx';
import { AlertTriangle } from 'lucide-react';

export default function ConfirmDialog({ open, onClose, onConfirm, title, message, confirmLabel = 'Delete', isPending }) {
  return (
    <Modal
      open={open}
      onClose={onClose}
      title=" "
      size="sm"
      footer={
        <>
          <button
            onClick={onClose}
            className="px-4 py-2 rounded-lg text-sm font-medium text-slate-600 hover:bg-slate-100 transition-colors"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            disabled={isPending}
            className="px-4 py-2 rounded-lg text-sm font-medium bg-red-600 text-white hover:bg-red-700 disabled:opacity-60 transition-colors"
          >
            {isPending ? 'Deleting…' : confirmLabel}
          </button>
        </>
      }
    >
      <div className="flex flex-col items-center text-center py-2">
        <div className="w-12 h-12 rounded-full bg-red-100 flex items-center justify-center mb-4">
          <AlertTriangle size={22} className="text-red-600" />
        </div>
        <h3 className="text-base font-semibold text-slate-800 mb-2">{title || 'Confirm Delete'}</h3>
        <p className="text-sm text-slate-500">{message || 'This action cannot be undone.'}</p>
      </div>
    </Modal>
  );
}
