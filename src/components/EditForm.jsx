import React, { useState } from 'react';
import { useData } from '../context/DataContext';

const EditForm = ({ item, onClose }) => {
  const { editExpense, editIncome } = useData();

  const [form, setForm] = useState({
    type: item.type,
    reason: item.reason,
    amount: item.amount,
    date: item.date,
  });

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (item.type === 'income') {
      await editIncome(item._id, form);
    } else {
      await editExpense(item._id, form);
    }

    onClose();
  };

  return (
    <div className='fixed inset-0 bg-black/50 flex justify-center items-center'>
      <div className='bg-white p-5 rounded w-72'>
        <h2 className='text-lg font-bold mb-3'>Edit Entry</h2>

        <form onSubmit={handleSubmit} className='space-y-3'>
          <input
            type='text'
            value={form.reason}
            onChange={(e) => setForm({ ...form, reason: e.target.value })}
            className='w-full p-2 border rounded'
            placeholder='Reason'
          />

          <input
            type='number'
            value={form.amount}
            onChange={(e) => setForm({ ...form, amount: e.target.value })}
            className='w-full p-2 border rounded'
            placeholder='Amount'
          />

          <input
            type='date'
            value={form.date}
            onChange={(e) => setForm({ ...form, date: e.target.value })}
            className='w-full p-2 border rounded'
          />

          <button className='bg-green-600 w-full text-white py-2 rounded'>
            Save Changes
          </button>
        </form>

        <button onClick={onClose} className='underline mt-3 w-full text-center'>
          Cancel
        </button>
      </div>
    </div>
  );
};

export default EditForm;
