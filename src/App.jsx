import { Routes, Route } from 'react-router-dom';
import Home from './pages/Home';
import Header from './components/Header';
import IncomeForm from './pages/IncomeForm';
import ExpenseForm from './pages/ExpenseForm';
import Monthly from './pages/Monthly';
import Today from './pages/Today';
import All from './pages/All';
import Report from './pages/Report';

export default function App() {
  return (
    <div className='bg-gray-100 w-full p-2 min-h-screen'>
      <Header />
      <Routes>
        <Route path='/' element={<Home />} />
        <Route path='/incomeform' element={<IncomeForm />} />
        <Route path='/expenseform' element={<ExpenseForm />} />
        <Route path='/monthly' element={<Monthly />} />
        <Route path='/today' element={<Today />} />
        <Route path='/all' element={<All />} />
        <Route path='/report' element={<Report />} />
      </Routes>
    </div>
  );
}
