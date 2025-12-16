import { BsFillCalendar2EventFill } from 'react-icons/bs';
import { IoCalendarNumberSharp } from 'react-icons/io5';
import { TbCashRegister } from 'react-icons/tb';
import { NavLink } from 'react-router-dom';

export default function CardMenu() {
  return (
    <div className='grid grid-cols-3 gap-4 py-4'>
      {/* Today */}
      <NavLink to={'/today'}>
        <div className='w-full h-40 md:h-60 bg-white/80 rounded-2xl m-auto flex gap-3 flex-col items-center justify-center shadow-xl hover:shadow-2xl hover:scale-105 hover:-translate-y-1 duration-500 cursor-pointer border border-teal-100 hover:border-teal-300 backdrop-blur-sm'>
          <BsFillCalendar2EventFill className='size-14 text-teal-500 drop-shadow-[0_0_10px_rgba(20,184,166,0.6)] hover:drop-shadow-[0_0_16px_rgba(20,184,166,1)] duration-500' />
          <span className='font-extrabold text-xl text-teal-900'>আজ</span>
        </div>
      </NavLink>

      {/* Monthly */}
      <NavLink to={'/monthly'}>
        <div className='w-full h-40 md:h-60 bg-white/80 rounded-2xl m-auto flex gap-3 flex-col items-center justify-center shadow-xl hover:shadow-2xl hover:scale-105 hover:-translate-y-1 duration-500 cursor-pointer border border-blue-100 hover:border-blue-300 backdrop-blur-sm'>
          <IoCalendarNumberSharp className='size-14 text-blue-500 drop-shadow-[0_0_10px_rgba(59,130,246,0.6)] hover:drop-shadow-[0_0_16px_rgba(59,130,246,1)] duration-500' />
          <span className='font-extrabold text-xl text-blue-900'>মাসিক</span>
        </div>
      </NavLink>

      {/* All Records */}
      <NavLink to={'/all'}>
        <div className='w-full h-40 md:h-60 bg-white/80 rounded-2xl m-auto flex gap-3 flex-col items-center justify-center shadow-xl hover:shadow-2xl hover:scale-105 hover:-translate-y-1 duration-500 cursor-pointer border border-purple-100 hover:border-purple-300 backdrop-blur-sm'>
          <TbCashRegister className='size-14 text-purple-500 drop-shadow-[0_0_10px_rgba(147,51,234,0.6)] hover:drop-shadow-[0_0_16px_rgba(147,51,234,1)] duration-500' />
          <span className='font-extrabold text-xl text-purple-900'>
            সমস্ত হিসাব
          </span>
        </div>
      </NavLink>
    </div>
  );
}
