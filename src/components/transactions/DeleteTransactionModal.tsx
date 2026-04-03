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
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="w-[380px] bg-white rounded-2xl p-6 shadow-2xl">
        <div className="flex items-start gap-3 mb-4">
          <div>
            <h2 className="text-lg font-semibold text-gray-800">
              Delete Transaction?
            </h2>
            <p className="text-sm text-gray-500 mt-1 leading-relaxed">
              This will permanently remove this transaction. This action cannot
              be undone.
            </p>
          </div>
        </div>

        <div className="flex justify-end gap-3 mt-6">
          <button
            onClick={closeModal}
            className="px-4 py-2 rounded-lg bg-gray-100 text-gray-700 font-medium hover:bg-gray-200 transition"
          >
            Cancel
          </button>

          <button
            onClick={handleDelete}
            className="px-4 py-2 rounded-lg bg-red-500 text-white font-semibold shadow hover:brightness-110 active:scale-95 transition"
          >
            Confirm Delete
          </button>
        </div>
      </div>
    </div>
  );
};

export default DeleteTransactionModal;
