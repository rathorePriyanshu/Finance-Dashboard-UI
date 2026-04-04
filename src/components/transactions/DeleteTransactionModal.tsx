import { useFinanceStore } from "../../store/useStore";

const DeleteTransactionModal = () => {
  const modalType = useFinanceStore((s) => s.modalType);
  const selectedTransaction = useFinanceStore((s) => s.selectedTransaction);
  const closeModal = useFinanceStore((s) => s.closeModal);
  const deleteTransaction = useFinanceStore((s) => s.deleteTransaction);

  if (modalType !== "delete" || !selectedTransaction) return null;

  const handleDelete = () => {
    if (selectedTransaction) {
      deleteTransaction(selectedTransaction.id);
      closeModal();
    }
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 px-4">
      <div className="w-full max-w-sm sm:max-w-md bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 shadow-2xl transition-colors">
        {/* Content */}
        <div className="flex items-start gap-3 mb-4">
          <div>
            <h2 className="text-lg font-semibold text-slate-900 dark:text-white">
              Delete Transaction?
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400 mt-1 leading-relaxed">
              This will permanently remove this transaction. This action cannot
              be undone.
            </p>
          </div>
        </div>

        {/* Actions */}
        <div className="flex flex-col sm:flex-row justify-end gap-3 mt-6">
          <button
            onClick={closeModal}
            className="w-full sm:w-auto px-4 py-2 rounded-lg 
        bg-slate-100 dark:bg-slate-800 
        text-slate-700 dark:text-slate-300 
        font-medium transition hover:bg-slate-200 dark:hover:bg-slate-700"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            className="w-full sm:w-auto px-4 py-2 rounded-lg 
        bg-red-500 text-white font-semibold shadow 
        transition hover:brightness-110 active:scale-95"
          >
            Confirm Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteTransactionModal;
