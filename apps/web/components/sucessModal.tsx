// SuccessModal.tsx
import React from 'react';

export const SuccessModal = ({
  isOpen,
  onClose,
  message,
  onNext,
}: {
  isOpen: boolean;
  onClose: () => void;
  message: string;
  onNext?: () => void
}) => {
  if (!isOpen) return null;
  
  const handleClose = () => {
  onClose();
  onNext?.();
};

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[999]">
      <div className="bg-white rounded-lg p-8 max-w-md w-full mx-4 shadow-xl">
        <div className="text-center">
          <div className="mx-auto flex items-center justify-center h-16 w-16 rounded-full bg-green-100 mb-4">
            <svg
              className="h-8 w-8 text-green-600"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="2"
                d="M5 13l4 4L19 7"
              />
            </svg>
          </div>

          <h3 className="text-lg font-semibold text-gray-900 mb-2">Success!</h3>
          <p className="text-gray-600 mb-6">{message}</p>

          <button
            onClick={handleClose}
            className="bg-[#6366f1] text-white px-6 py-2 rounded-md font-medium hover:bg-[#5855eb] transition-colors duration-200"
          >
            OK
          </button>
        </div>
      </div>
    </div>
  );
};
