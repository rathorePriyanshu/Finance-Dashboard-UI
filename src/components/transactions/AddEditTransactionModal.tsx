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
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<Transaction>();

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
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 px-4">
      <div className="w-full max-w-md sm:max-w-lg bg-white dark:bg-slate-900 rounded-2xl p-5 sm:p-6 shadow-2xl transition-colors">
        <div className="flex justify-between items-start mb-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900 dark:text-white">
              {modalType === "edit" ? "Edit" : "Add"} Transaction
            </h2>
            <p className="text-sm text-slate-500 dark:text-slate-400">
              Document your wealth movement.
            </p>
          </div>

          <button
            onClick={closeModal}
            className="text-slate-400 hover:text-slate-900 dark:hover:text-white text-lg transition"
          >
            ✕
          </button>
        </div>

        <form onSubmit={handleSubmit(onsubmit)} className="space-y-4">
          <div>
            <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
              AMOUNT
            </label>
            <input
              type="number"
              placeholder="$ 0.00"
              {...register("amount", {
                required: "Amount required",
                min: { value: 1, message: "Invalid amount" },
              })}
              className="w-full mt-1 px-4 py-3 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500/30 outline-none  text-lg font-semibold"
            />
            <p className="text-xs text-slate-400 dark:text-slate-500 mt-1">
              Current currency: USD
            </p>
            {errors.amount && (
              <p className="text-red-500 text-xs">{errors.amount.message}</p>
            )}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                TRANSACTION TYPE
              </label>
              <select
                {...register("type", {
                  required: "Transaction type is required",
                })}
                className="w-full mt-1 px-3 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500/30 outline-none"
              >
                <option value="">Select Type</option>
                <option value="income">Income</option>
                <option value="expense">Expense</option>
              </select>
              {errors.type && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.type.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                CATEGORY
              </label>
              <select
                {...register("category", { required: "Category is required" })}
                className="w-full mt-1 px-3 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500/30 outline-none"
              >
                <option value="">Select Category</option>
                {categories.map((category) => (
                  <option key={category} value={category}>
                    {category}
                  </option>
                ))}
              </select>
              {errors.category && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.category.message}
                </p>
              )}
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div>
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                DATE
              </label>
              <input
                type="date"
                {...register("date", { required: "Date is required" })}
                className="w-full mt-1 px-3 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500/30 outline-none"
              />
              {errors.date && (
                <p className="text-red-500 text-xs mt-1">
                  {errors.date.message}
                </p>
              )}
            </div>

            <div>
              <label className="text-xs font-semibold text-slate-500 dark:text-slate-400">
                DESCRIPTION
              </label>
              <textarea
                placeholder="e.g. Monthly maintenance"
                {...register("description")}
                className="w-full mt-1 px-3 py-2 rounded-lg bg-white dark:bg-slate-800 text-slate-900 dark:text-white border border-slate-200 dark:border-slate-700 focus:ring-2 focus:ring-blue-500/30 outline-none resize-none"
              />
            </div>
          </div>

          {/* Footer */}
          <div className="flex flex-col sm:flex-row justify-end gap-3 pt-4">
            <button
              type="button"
              onClick={closeModal}
              className="w-full sm:w-auto bg-slate-200 dark:bg-slate-700 text-slate-700 dark:text-slate-200 px-5 py-2.5 rounded-lg font-semibold hover:brightness-110 active:scale-95 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="w-full sm:w-auto bg-blue-600 text-white  px-5 py-2.5 rounded-lg font-semibold shadow  hover:brightness-110 active:scale-95 transition"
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
