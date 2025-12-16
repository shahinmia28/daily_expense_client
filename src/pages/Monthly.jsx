import React, { useState } from 'react';
import { useData } from '../context/DataContext';
import {
  FaHome,
  FaArrowCircleLeft,
  FaArrowLeft,
  FaArrowRight,
} from 'react-icons/fa';
import EditDeleteModal from '../components/EditDeleteModal';
import EditForm from '../components/EditForm';

const Monthly = () => {
  const { expenses, incomes } = useData();

  const monthNames = [
    'January',
    'February',
    'March',
    'April',
    'May',
    'June',
    'July',
    'August',
    'September',
    'October',
    'November',
    'December',
  ];

  const today = new Date();
  const [selectedMonthIndex, setSelectedMonthIndex] = useState(
    today.getMonth()
  );
  const [selectedYear, setSelectedYear] = useState(today.getFullYear());

  const selectedMonth = monthNames[selectedMonthIndex];

  const [selectedItem, setSelectedItem] = useState(null);
  const [showOptionModal, setShowOptionModal] = useState(false);
  const [showEditForm, setShowEditForm] = useState(false);

  const combinedData = [...incomes, ...expenses];

  const filteredData = combinedData.filter((item) => {
    const date = new Date(item.date);
    return (
      date.getMonth() === selectedMonthIndex &&
      date.getFullYear() === selectedYear
    );
  });

  const totalIncome = filteredData
    .filter((i) => i.type === 'income')
    .reduce((sum, i) => sum + Number(i.amount), 0);

  const totalExpense = filteredData
    .filter((i) => i.type === 'expense')
    .reduce((sum, i) => sum + Number(i.amount), 0);

  const balance = totalIncome - totalExpense;

  const formatDate = (dateStr) => {
    return new Date(dateStr).toLocaleDateString('en-GB', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
  };

  const changeMonthBy = (delta) => {
    let newIndex = selectedMonthIndex + delta;
    let newYear = selectedYear;

    if (newIndex < 0) {
      newIndex = 11;
      newYear -= 1;
    } else if (newIndex > 11) {
      newIndex = 0;
      newYear += 1;
    }

    setSelectedMonthIndex(newIndex);
    setSelectedYear(newYear);
  };

  return (
    <div className='container mx-auto w-[95%] md:w-[75%] lg:w-[50%] pb-5'>
      {/* Back Button */}
      <button
        onClick={() => (window.location.href = '/')}
        className='flex items-center gap-2 mb-4 text-white bg-gray-700 px-4 py-2 rounded-full shadow hover:bg-gray-800 transition'
      >
        <FaArrowCircleLeft /> Back
      </button>

      {/* Header + Summary */}
      <div className='grid grid-cols-1 md:grid-cols-3 gap-4 mb-6'>
        <div className='md:col-span-2 bg-gradient-to-r from-green-500 via-green-600 to-green-700 text-white rounded-2xl p-4 shadow-lg flex items-center justify-center'>
          <h2 className='text-2xl md:text-3xl font-bold text-center'>
            মাসিক হিসাব ({selectedMonth} {selectedYear})
          </h2>
        </div>

        <div className='md:col-span-1 grid grid-rows-3 gap-1'>
          <div className='bg-green-500 text-white rounded-2xl px-4 py-2 shadow flex justify-between items-center'>
            <h3 className='font-semibold'>আয়</h3>
            <p className='font-bold'>{totalIncome}৳</p>
          </div>
          <div className='bg-red-500 text-white rounded-2xl px-4 py-2 shadow flex justify-between items-center'>
            <h3 className='font-semibold'>ব্যয়</h3>
            <p className='font-bold'>{totalExpense}৳</p>
          </div>
          <div className='bg-teal-500 text-white rounded-2xl px-4 py-2 shadow flex justify-between items-center'>
            <h3 className='font-semibold'>ব্যালেন্স</h3>
            <p className='font-bold'>{balance}৳</p>
          </div>
        </div>
      </div>

      {/* Month Selector with Arrows */}
      <div className='flex justify-between items-center mb-3 gap-2'>
        <button
          onClick={() => changeMonthBy(-1)}
          className='bg-gray-200 p-2 rounded hover:bg-gray-300 transition'
        >
          <FaArrowLeft />
        </button>
        <select
          value={selectedMonth}
          onChange={(e) =>
            setSelectedMonthIndex(monthNames.indexOf(e.target.value))
          }
          className='flex-1 p-2 rounded border border-gray-400 outline-none'
        >
          {monthNames.map((m) => (
            <option key={m}>{m}</option>
          ))}
        </select>
        <button
          onClick={() => changeMonthBy(1)}
          className='bg-gray-200 p-2 rounded hover:bg-gray-300 transition'
        >
          <FaArrowRight />
        </button>
      </div>

      {/* Card Style Table */}
      <div className='bg-white rounded-2xl shadow overflow-auto p-4'>
        {filteredData.length === 0 && (
          <p className='text-center text-gray-500'>এই মাসে কোনো হিসাব নেই</p>
        )}
        {filteredData.map((item) => (
          <div
            key={item._id}
            className={`flex justify-between items-center p-3 rounded-xl shadow mb-2 transition cursor-pointer ${
              item.type === 'income'
                ? 'bg-green-50 hover:bg-green-100'
                : 'bg-red-50 hover:bg-red-100'
            }`}
            onClick={() => {
              setSelectedItem(item);
              setShowOptionModal(true);
            }}
          >
            <span className='w-1/4'>{formatDate(item.date)}</span>
            <span
              className={`w-1/4 font-bold ${
                item.type === 'income' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {item.type === 'income' ? 'আয়' : 'ব্যয়'}
            </span>
            <span className='w-1/4'>{item.reason}</span>
            <span
              className={`w-1/4 font-bold ${
                item.type === 'income' ? 'text-green-600' : 'text-red-600'
              }`}
            >
              {item.type === 'income' ? `৳${item.amount}` : `-৳${item.amount}`}
            </span>
          </div>
        ))}
      </div>

      {/* Edit/Delete Modal */}
      {showOptionModal && (
        <EditDeleteModal
          item={selectedItem}
          onClose={() => setShowOptionModal(false)}
          onEdit={() => {
            setShowOptionModal(false);
            setShowEditForm(true);
          }}
        />
      )}

      {/* Edit Form Modal */}
      {showEditForm && (
        <EditForm item={selectedItem} onClose={() => setShowEditForm(false)} />
      )}

      {/* Home Button */}
      <button
        onClick={() => (window.location.href = '/')}
        className='fixed bottom-6 right-6 bg-green-600 text-white p-4 rounded-full shadow-xl hover:bg-green-700 transition'
      >
        <FaHome />
      </button>
    </div>
  );
};

export default Monthly;
