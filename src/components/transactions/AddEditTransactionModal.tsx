import { useForm } from "react-hook-form";
import { useFinanceStore } from "../../store/useStore";
import type { Transaction } from "../../types";
import { useEffect } from "react";

const AddEditTransactionModal = () => {
  const modalType = useFinanceStore((s) => s.modalType);
  const selectedTransaction = useFinanceStore((s) => s.selectedTransaction);
  const categories = useFinanceStore((s) => s.categories);
  const closeModal = useFinanceStore((s) => s.closeModal);
  const addTransaction = useFinanceStore((s) => s.addTransaction);
  const editTransaction = useFinanceStore((s) => s.editTransaction);
  const { register, handleSubmit, reset } = useForm<Transaction>();

  useEffect(() => {
    if (modalType === "edit" && selectedTransaction) {
      reset(selectedTransaction);
    }
  }, [modalType, selectedTransaction, reset]);

  if (!modalType || modalType === "delete") return null;

  const onsubmit = (data: Transaction) => {
    const payload = {
      ...data,
      id: selectedTransaction?.id || crypto.randomUUID(),
      amount: Number(data.amount),
    };

    if (modalType === "edit") {
      editTransaction(payload);
    } else {
      addTransaction(payload);
    }

    reset();
    closeModal();
  };

  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50">
      <div className="w-[420px] bg-white rounded-2xl p-6 shadow-2xl">
        {/* Header */}
        <div className="flex justify-between items-start mb-5">
          <div>
            <h2 className="text-lg font-bold">
              {modalType === "edit" ? "Edit" : "Add"} Transaction
            </h2>
            <p className="text-sm text-gray-500">
              Document your wealth movement.
            </p>
          </div>
          <button
            onClick={closeModal}
            className="text-gray-400 hover:text-black text-lg"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit(onsubmit)} className="space-y-4">
          {/* Amount */}
          <div>
            <label className="text-xs font-semibold text-gray-500">
              AMOUNT
            </label>
            <input
              type="number"
              placeholder="$ 0.00"
              {...register("amount", { required: true })}
              className="w-full mt-1 px-4 py-3 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none text-lg font-semibold"
            />
            <p className="text-xs text-gray-400 mt-1">Current currency: USD</p>
          </div>

          {/* Type + Category */}
          <div className="grid grid-cols-2 gap-3">
            {/* Type */}
            <div>
              <label className="text-xs font-semibold text-gray-500">
                TRANSACTION TYPE
              </label>
              <select
                {...register("type", { required: true })}
                className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">Select Type</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
            </div>

            {/* Category */}
            <div>
              <label className="text-xs font-semibold text-gray-500">
                CATEGORY
              </label>
              <select
                {...register("category", { required: true })}
                className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
              >
                <option value="">Select Category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
            </div>
          </div>

          {/* Date + Description */}
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-gray-500">
                DATE
              </label>
              <input
                type="date"
                {...register("date", { required: true })}
                className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none"
              />
            </div>

            <div>
              <label className="text-xs font-semibold text-gray-500">
                DESCRIPTION
              </label>
              <textarea
                placeholder="e.g. Monthly maintenance"
                {...register("description")}
                className="w-full mt-1 px-3 py-2 rounded-lg border border-gray-200 focus:ring-2 focus:ring-blue-500 outline-none resize-none"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex justify-end gap-4 items-center pt-4">
            <button
              type="button"
              onClick={closeModal}
              className="bg-gray-300 text-gray-700 px-5 py-2.5 rounded-lg font-semibold shadow hover:brightness-110 active:scale-95 transition"
            >
              Cancel
            </button>
            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2.5 rounded-lg font-semibold shadow hover:brightness-110 active:scale-95 transition"
            >
              {modalType === "edit" ? "Edit" : "Add"} Transaction →
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default AddEditTransactionModal;
