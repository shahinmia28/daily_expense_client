import React, { useEffect, useState } from 'react';
import {
  FaCalendarAlt,
  FaMoneyBillWave,
  FaCreditCard,
  FaPlus,
} from 'react-icons/fa';
import { NavLink } from 'react-router-dom';
import BDDateTime from '../components/BDDateTime';
import { useData } from '../context/DataContext';

export default function ExpenseForm() {
  const [reason, setReason] = useState('');
  const [amount, setAmount] = useState('');
  const [date, setDate] = useState('');
  const { addExpense } = useData();

  const presets = [10, 20, 30, 40, 50, 60, 70, 80, 90, 100, 200, 300, 500];

  const handlePreset = (p) => setAmount(String(p));

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addExpense({
      reason,
      amount: Number(amount),
      date,
    });
    setReason('');
    setAmount('');
    setDate(BDDateTime());
  };

  useEffect(() => {
    setDate(BDDateTime());
  }, []);

  return (
    <div className='flex items-center justify-center p-4'>
      <form className='w-[90%] md:w-[70%] lg:w-[50%]' onSubmit={handleSubmit}>
        <div className='bg-white shadow-2xl rounded-2xl p-6 space-y-6'>
          {/* Header */}
          <h2 className='text-3xl font-bold text-center text-red-600'>
            নতুন ব্যয় যোগ করুন
          </h2>

          {/* Reason Input */}
          <div>
            <input
              type='text'
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              placeholder='ব্যয় কিভাবে হয়েছে ?'
              className='w-full border border-gray-300 rounded-lg p-3 text-lg placeholder-gray-400 focus:ring-2 focus:ring-red-400 focus:border-red-400 transition'
              required
            />
          </div>

          {/* Icon Tiles */}
          <div className='grid grid-cols-3 gap-4'>
            {[
              { label: 'বাজার', icon: <FaMoneyBillWave /> },
              { label: 'বিল', icon: <FaCreditCard /> },
              { label: 'অন্যান্য', icon: <FaPlus /> },
            ].map((item) => (
              <button
                key={item.label}
                type='button'
                onClick={() => setReason(item.label)}
                className={`flex flex-col items-center justify-center gap-2 py-4 rounded-xl border-2 transition ${
                  reason === item.label
                    ? 'border-red-500 bg-red-50 shadow-inner'
                    : 'border-gray-200 hover:border-red-400 hover:bg-red-50'
                }`}
              >
                <div className='text-2xl'>{item.icon}</div>
                <span className='text-sm font-medium'>{item.label}</span>
              </button>
            ))}
          </div>

          {/* Amount Input */}
          <div>
            <label className='block mb-2 text-gray-600 font-medium'>
              কত টাকা ?
            </label>
            <input
              type='number'
              inputMode='numeric'
              min='0'
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              placeholder='৳ কত টাকা ?'
              className='w-full border border-gray-300 rounded-lg p-3 text-lg placeholder-gray-400 focus:ring-2 focus:ring-red-400 focus:border-red-400 transition'
              required
            />
          </div>

          {/* Preset Buttons */}
          <div className='flex flex-wrap gap-2'>
            {presets.map((p) => (
              <button
                key={p}
                type='button'
                onClick={() => handlePreset(p)}
                className='px-4 py-2 bg-red-100 text-red-700 font-medium rounded-lg shadow-sm hover:bg-red-200 transition'
              >
                {p}
              </button>
            ))}
          </div>

          {/* Date Picker */}
          <div className='flex items-center gap-2 text-gray-600'>
            <FaCalendarAlt className='text-gray-500' />
            <input
              type='datetime-local'
              value={date}
              onChange={(e) => setDate(e.target.value)}
              className='ml-2 p-2 border border-gray-300 rounded-lg text-sm focus:ring-2 focus:ring-red-400 focus:border-red-400 transition'
            />
          </div>

          {/* Buttons */}
          <div className='flex items-center justify-between mt-4'>
            <NavLink
              to='/'
              className='px-6 py-2 rounded-full bg-gray-700 text-white font-medium shadow hover:bg-gray-800 transition'
            >
              ফিরে যান
            </NavLink>
            <button
              type='submit'
              className='px-6 py-2 rounded-full bg-gradient-to-r from-red-500 to-red-600 text-white font-medium shadow hover:from-red-600 hover:to-red-700 transition'
            >
              হিসাব করুন
            </button>
          </div>
        </div>
      </form>
    </div>
  );
}
