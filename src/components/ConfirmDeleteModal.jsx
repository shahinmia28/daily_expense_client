import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ConfirmDeleteModal = ({ open, onClose, onConfirm }) => {
  const [text, setText] = useState('');

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className='fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50'
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className='bg-white dark:bg-gray-800 p-6 rounded-2xl w-80 shadow-xl'
          >
            <h2 className='text-xl font-bold text-red-600 mb-3 text-center'>
              ❗ সকল হিসাব ডিলিট করবেন?
            </h2>

            <p className='text-sm text-gray-700 dark:text-gray-300 mb-3 text-center'>
              নিশ্চিত করতে নিচে লিখুন:
              <span className='font-bold text-red-600'> DELETE </span>
            </p>

            <input
              type='text'
              value={text}
              onChange={(e) => setText(e.target.value)}
              placeholder='DELETE লিখুন'
              className='w-full border rounded-lg p-2 text-center focus:ring-2 focus:ring-red-500'
            />

            <div className='flex justify-between mt-4'>
              <button
                onClick={onClose}
                className='px-4 py-2 rounded-lg bg-gray-400 text-white hover:bg-gray-500 transition'
              >
                Cancel
              </button>

              <button
                disabled={text !== 'DELETE'}
                onClick={onConfirm}
                className={`px-4 py-2 rounded-lg text-white transition 
                ${
                  text === 'DELETE'
                    ? 'bg-red-600 hover:bg-red-700'
                    : 'bg-red-300 cursor-not-allowed'
                }`}
              >
                Confirm
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default ConfirmDeleteModal;
