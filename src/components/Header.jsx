import { NavLink } from 'react-router-dom';
import { TbCurrencyTaka } from 'react-icons/tb';
import { useData } from '../context/DataContext';

const Header = () => {
  const { expenses, incomes } = useData();

  const totalExpense = expenses.reduce((s, e) => s + e.amount, 0);
  const totalIncome = incomes.reduce((s, i) => s + i.amount, 0);
  const balance = totalIncome - totalExpense;

  return (
    <div className='w-full flex justify-center my-4'>
      <div
        className='
        w-[90%] md:w-[70%] lg:w-[50%]
        bg-gradient-to-r from-teal-500 to-green-500
        text-white p-4 rounded-2xl shadow-xl
        flex justify-between items-center
        backdrop-blur-md border border-white/20
      '
      >
        {/* Left Side Logo + Title */}
        <NavLink to='/' className='flex items-center gap-3'>
          <div className='w-10 h-10 rounded-xl bg-white/20 backdrop-blur-md flex justify-center items-center shadow-md'>
            <svg
              xmlns='http://www.w3.org/2000/svg'
              className='w-6 h-6 text-white'
              fill='none'
              viewBox='0 0 24 24'
              stroke='currentColor'
            >
              <path
                strokeLinecap='round'
                strokeLinejoin='round'
                strokeWidth='2'
                d='M3 3v18h18M7 14l3-3 4 4 5-6'
              />
            </svg>
          </div>
          <h1 className='text-xl font-bold'>আমার হিসাব</h1>
        </NavLink>

        {/* Right Side Balance */}
        <div className='flex items-center gap-3 bg-white/20 px-4 py-2 rounded-xl shadow-md backdrop-blur-md'>
          <h1 className='text-lg font-semibold'>ব্যালেন্স</h1>
          <p className='flex items-center text-xl font-extrabold'>
            <TbCurrencyTaka size={26} />
            {balance}
          </p>
        </div>
      </div>
    </div>
  );
};

export default Header;
