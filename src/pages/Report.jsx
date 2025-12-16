import { useState } from 'react';
import { useData } from '../context/DataContext';
import { Pie } from 'react-chartjs-2';
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from 'chart.js';
import dayjs from 'dayjs';
import { FaArrowCircleLeft } from 'react-icons/fa';

ChartJS.register(ArcElement, Tooltip, Legend);
const Report = () => {
  const { expenses, incomes } = useData();
  const [viewType, setViewType] = useState('monthly'); // monthly / weekly

  const [selectedDate, setSelectedDate] = useState(
    dayjs().format('YYYY-MM-DD')
  );

  // Start & End date for filter
  const getRange = () => {
    const date = dayjs(selectedDate);

    if (viewType === 'monthly') {
      return {
        start: date.startOf('month').toISOString(),
        end: date.endOf('month').toISOString(),
      };
    } else {
      return {
        start: date.startOf('week').toISOString(),
        end: date.endOf('week').toISOString(),
      };
    }
  };

  const { start, end } = getRange();

  const filteredData = [...incomes, ...expenses].filter((item) => {
    const itemDate = new Date(item.date);
    return itemDate >= new Date(start) && itemDate <= new Date(end);
  });
  // pi chart
  const reasonMap = {};

  filteredData.forEach((item) => {
    if (reasonMap[item.reason]) {
      reasonMap[item.reason] += Number(item.amount);
    } else {
      reasonMap[item.reason] = Number(item.amount);
    }
  });

  const chartData = {
    labels: Object.keys(reasonMap),
    datasets: [
      {
        data: Object.values(reasonMap),
        backgroundColor: [
          '#FF6384',
          '#36A2EB',
          '#FFCE56',
          '#4BC0C0',
          '#9966FF',
          '#FF9F40',
          '#C9CBCF',
        ],
        borderWidth: 1,
      },
    ],
  };

  return (
    <div className='container m-auto w-[90%] md:w-[70%] lg:w-[50%]'>
      {/* Top Bar: Back Left + Monthly/Weekly Right */}
      <div className='flex justify-between items-center my-4'>
        {/* Back Button */}
        <button
          onClick={() => (window.location.href = '/')}
          className='flex items-center gap-2 text-white bg-gray-700 px-4 py-2 rounded-full shadow hover:bg-gray-800 transition'
        >
          <FaArrowCircleLeft /> Back
        </button>

        {/* Month / Week Toggle Buttons */}
        <div className='flex gap-2'>
          <button
            onClick={() => setViewType('monthly')}
            className={`px-4 py-2 rounded-full font-bold shadow transition 
          ${
            viewType === 'monthly'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
          >
            Monthly
          </button>

          <button
            onClick={() => setViewType('weekly')}
            className={`px-4 py-2 rounded-full font-bold shadow transition
          ${
            viewType === 'weekly'
              ? 'bg-blue-600 text-white shadow-lg'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
          >
            Weekly
          </button>
        </div>
      </div>
      <div className='max-w-md m-auto my-4 bg-white p-4 rounded shadow'>
        <Pie data={chartData} />
      </div>
    </div>
  );
};

export default Report;
