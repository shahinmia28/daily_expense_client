import { NavLink } from 'react-router-dom';
import { FaArrowTrendUp, FaArrowTrendDown } from 'react-icons/fa6';

// Glossy professional buttons
export default function FormButton() {
  return (
    <div className='grid grid-cols-2 gap-4 pb-4'>
      {/* Income */}
      <NavLink to={'/incomeform'}>
        <div className='w-full px-6 py-2 bg-gradient-to-br from-teal-400 via-teal-500 to-teal-600 text-white rounded-2xl shadow-xl flex flex-col items-center justify-center gap-1 cursor-pointer transform hover:scale-105 hover:-translate-y-1 hover:shadow-2xl duration-500'>
          <FaArrowTrendUp className='size-10 drop-shadow-[0_0_12px_rgba(45,212,191,0.8)]' />
          <span className='font-extrabold text-xl drop-shadow-md'>আয়</span>
        </div>
      </NavLink>

      {/* Expense */}
      <NavLink to={'/expenseform'}>
        <div className='w-full px-6 py-2  bg-gradient-to-br from-red-400 via-red-500 to-red-600 text-white rounded-2xl shadow-xl flex flex-col items-center justify-center gap-1 cursor-pointer transform hover:scale-105 hover:-translate-y-1 hover:shadow-2xl duration-500'>
          <FaArrowTrendDown className='size-10 drop-shadow-[0_0_12px_rgba(248,113,113,0.8)]' />
          <span className='font-extrabold text-xl drop-shadow-md'>ব্যয়</span>
        </div>
      </NavLink>
    </div>
  );
}
