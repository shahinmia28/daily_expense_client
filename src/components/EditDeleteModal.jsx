import React, { useState } from 'react';
import { useData } from '../context/DataContext';

// Category Lists
const incomeCategories = [
  'বেতন',
  'ব্যবসার লাভ',
  'টিউশন ফি',
  'উপার্জন',
  'অন্যান্য আয়',
];

const expenseCategories = [
  'খাবার',
  'বাজার সদাই',
  'যাতায়াত',
  'ঔষধ',
  'বিল পরিশোধ',
  'বিনোদন',
  'অন্যান্য খরচ',
];

const EditDeleteModal = ({ item, onClose }) => {
  const { updateExpense, updateIncome, deleteExpense, deleteIncome } =
    useData();

  // Local states
  const [category, setCategory] = useState(item.reason);
  const [amount, setAmount] = useState(item.amount);
  const [date, setDate] = useState(item.date.split('T')[0]);

  // Category list based on type
  const categoryList =
    item.type === 'income' ? incomeCategories : expenseCategories;

  // Update handler
  const handleUpdate = async () => {
    const updatedData = { amount, reason: category, date };

    if (item.type === 'income') {
      await updateIncome(item._id, updatedData);
    } else {
      await updateExpense(item._id, updatedData);
    }
    onClose();
  };

  // Delete handler
  const handleDelete = async () => {
    if (!window.confirm('আপনি কি সত্যিই এই আইটেমটি ডিলিট করতে চান?')) return;

    if (item.type === 'income') {
      await deleteIncome(item._id);
    } else {
      await deleteExpense(item._id);
    }
    onClose();
  };

  // Header text and color
  const headerText = item.type === 'income' ? 'Income (আয়)' : 'Expense (খরচ)';
  const headerColor =
    item.type === 'income' ? 'text-green-600' : 'text-red-600';

  return (
    <div className='fixed inset-0 bg-black/40 backdrop-blur-sm flex items-center justify-center z-50'>
      <div className='bg-white/90 backdrop-blur-md shadow-xl rounded-2xl w-[90%] md:w-[420px] p-6 transform animate-modal'>
        {/* Header with color */}
        <h2
          className={`text-2xl font-semibold text-center mb-6 ${headerColor}`}
        >
          Edit {headerText}
        </h2>

        {/* CATEGORY DROPDOWN */}
        <label className='text-gray-700 font-medium mb-1 block'>Category</label>
        <select
          className='input-box'
          value={category}
          onChange={(e) => setCategory(e.target.value)}
        >
          <option value=''>-- Select Category --</option>
          {categoryList.map((cat, i) => (
            <option key={i} value={cat}>
              {cat}
            </option>
          ))}
        </select>

        {/* AMOUNT */}
        <label className='text-gray-700 font-medium mb-1 block mt-4'>
          Amount
        </label>
        <input
          type='number'
          className='input-box'
          value={amount}
          onChange={(e) => setAmount(e.target.value)}
        />

        {/* DATE */}
        <label className='text-gray-700 font-medium mb-1 block mt-4'>
          Date
        </label>
        <input
          type='date'
          className='input-box'
          value={date}
          onChange={(e) => setDate(e.target.value)}
        />

        {/* Buttons */}
        <div className='flex justify-between mt-6'>
          <button onClick={handleUpdate} className='btn-primary'>
            Update
          </button>

          <button onClick={handleDelete} className='btn-danger'>
            Delete
          </button>

          <button onClick={onClose} className='btn-gray'>
            Cancel
          </button>
        </div>
      </div>
    </div>
  );
};

export default EditDeleteModal;
