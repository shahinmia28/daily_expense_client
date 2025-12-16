import { createContext, useContext, useEffect, useState } from 'react';
import { API_URL } from '../components/Api';

const DataContext = createContext();

// const API_URL = 'http://localhost:5000/api';

export const DataProvider = ({ children }) => {
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);

  // 1) LOAD ALL DATA GLOBALLY
  useEffect(() => {
    fetchExpenses();
    fetchIncomes();
  }, []);

  // GET Expenses
  const fetchExpenses = async () => {
    const res = await fetch(`${API_URL}/expenses`);
    const data = await res.json();
    setExpenses(data);
  };

  // GET Incomes
  const fetchIncomes = async () => {
    const res = await fetch(`${API_URL}/incomes`);
    const data = await res.json();
    setIncomes(data);
  };

  // ADD Expense
  const addExpense = async (newExp) => {
    const res = await fetch(`${API_URL}/expenses`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newExp),
    });
    console.log(newExp);
    const data = await res.json();

    // UPDATE GLOBAL STATE immediately
    setExpenses((prev) => [data, ...prev]);
    if (res.status !== 201) {
      alert('Error: ' + data.message);
      console.log('Error', data);
      return;
    } else {
      console.log('Expense added');
    }
  };

  // ADD Income
  const addIncome = async (newInc) => {
    const res = await fetch(`${API_URL}/incomes`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newInc),
    });
    const data = await res.json();

    // UPDATE GLOBAL STATE immediately

    setIncomes((prev) => [data, ...prev]);

    // massage handling
    if (res.status !== 201) {
      alert('Error: ' + data.message);
      console.log('Error', data);
      return;
    } else {
      console.log('Incomes added');
    }
  };

  // ✅ UPDATE Expense
  const updateExpense = async (id, updatedData) => {
    const res = await fetch(`${API_URL}/expenses/update/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData),
    });

    const data = await res.json();

    if (!res.ok) {
      alert('Update Failed: ' + data.message);
      return;
    }

    // Update instantly in global state
    setExpenses((prev) => prev.map((item) => (item._id === id ? data : item)));
  };

  // ✅ UPDATE Income

  const updateIncome = async (id, updatedData) => {
    const res = await fetch(`${API_URL}/incomes/update/${id}`, {
      method: 'PUT',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(updatedData),
    });

    const data = await res.json();

    if (!res.ok) {
      alert('Update Failed: ' + data.message);
      return;
    }

    // Update instantly in global state
    setIncomes((prev) => prev.map((item) => (item._id === id ? data : item)));
  };

  // ✅ DELETE Expense
  const deleteExpense = async (id) => {
    const res = await fetch(`${API_URL}/expenses/delete/${id}`, {
      method: 'DELETE',
    });

    const data = await res.json();

    if (!res.ok) {
      alert('Delete Failed: ' + data.message);
      return;
    }

    // Remove from global state
    setExpenses((prev) => prev.filter((item) => item._id !== id));
  };
  // ✅ DELETE Expense
  const deleteIncome = async (id) => {
    const res = await fetch(`${API_URL}/incomes/delete/${id}`, {
      method: 'DELETE',
    });

    const data = await res.json();

    if (!res.ok) {
      alert('Delete Failed: ' + data.message);
      return;
    }

    // Remove from global state
    setIncomes((prev) => prev.filter((item) => item._id !== id));
  };

  // DELETE ALL
  const deleteAll = async () => {
    if (!window.confirm('আপনি কি সত্যিই সকল হিসাব মুছে ফেলতে চান?')) return;

    try {
      const res1 = await fetch(`${API_URL}/expenses/delete-all`, {
        method: 'DELETE',
      });
      const res2 = await fetch(`${API_URL}/incomes/delete-all`, {
        method: 'DELETE',
      });

      const data1 = await res1.json();
      const data2 = await res2.json();

      if (!res1.ok || !res2.ok) {
        return alert('Delete failed');
      }

      // Frontend state clear
      setExpenses([]);
      setIncomes([]);

      alert('সকল হিসাব সফলভাবে ডিলিট করা হয়েছে');
    } catch (error) {
      console.error(error);
      alert('Server Error');
    }
  };

  return (
    <DataContext.Provider
      value={{
        expenses,
        incomes,
        addExpense,
        addIncome,
        fetchExpenses,
        fetchIncomes,
        updateExpense,
        updateIncome,
        deleteExpense,
        deleteIncome,
        deleteAll,
      }}
    >
      {children}
    </DataContext.Provider>
  );
};

export const useData = () => useContext(DataContext);
