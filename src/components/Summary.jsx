import { useData } from '../context/DataContext';
import { NavLink } from 'react-router-dom';

const Summary = () => {
  const { expenses, incomes } = useData();

  const totalExpense = expenses.reduce((s, e) => s + e.amount, 0);
  const totalIncome = incomes.reduce((s, i) => s + i.amount, 0);

  return (
    <div className='grid grid-cols-3 gap-4'>
      <div className='p-2'>
        <NavLink
          to='/report'
          className='bg-white rounded-2xl p-4 shadow-lg hover:shadow-xl hover:-translate-y-1 transition-all duration-300 cursor-pointer flex flex-col items-center justify-center'
        >
          <div className='w-16 h-16 rounded-full bg-gradient-to-tr from-indigo-500 to-purple-600 flex justify-center items-center shadow-md'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              fill='none'
              viewBox='0 0 24 24'
              strokeWidth={2}
              stroke='white'
              className='w-9 h-9'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                d='M3 3v18h18M7 14l3-3 4 4 5-6'
              />
            </svg>
          </div>
          <p className='mt-3 text-sm font-bold text-gray-700'>Reports</p>
        </NavLink>
      </div>

      <div className='grid col-span-2 grid-flow-col grid-rows-3 gap-2 font-bold'>
        <div className='bg-gradient-to-r from-green-400 to-green-600 px-3 py-1 rounded-2xl shadow-lg text-white flex justify-between items-center'>
          <h3 className='text-md font-bold'>আয়</h3>
          <p className='text-md font-extrabold'>{totalIncome}৳</p>
        </div>

        <div className='bg-gradient-to-r from-red-400 to-red-600 px-3 py-1 rounded-2xl shadow-lg text-white flex justify-between items-center'>
          <h3 className='text-md font-bold'>ব্যয়</h3>
          <p className='text-md font-extrabold mt-1'>{totalExpense}৳</p>
        </div>

        <div className='bg-gradient-to-r from-teal-400 to-blue-500 px-3 py-1 rounded-2xl shadow-lg text-white flex justify-between items-center'>
          <h3 className='text-md font-bold'>ব্যালেন্স</h3>
          <p className='text-md font-extrabold mt-1'>
            {totalIncome - totalExpense}৳
          </p>
        </div>
      </div>
    </div>
  );
};

export default Summary;
