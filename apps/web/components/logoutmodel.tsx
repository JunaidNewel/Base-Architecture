'use client'

type LogoutModalProps = {
  isOpen: boolean;
  onClose: () => void;
  onConfirm: () => void;
};

const LogoutModal: React.FC<LogoutModalProps> = ({ isOpen, onClose, onConfirm }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 flex items-center justify-center bg-black bg-opacity-50 z-50">
      <div
        className="bg-white p-10 rounded-2xl shadow-[0_10px_30px_rgba(99,116,212,0.3)] h-[250px] w-[420px] text-center border border-[#6374D4]"
        style={{ boxShadow: '0 10px 30px rgba(99, 116, 212, 0.3)' }}
      >
        <h2 className="text-2xl font-bold mb-6 text-[#03002F] tracking-wide">
          Confirm Logout
        </h2>
        <p className="mb-10 text-[#03002F] font-medium text-base">
          Are you sure you want to log out?
        </p>
        <div className="flex justify-center gap-4">
          <button
            onClick={onConfirm}
            className="bg-gradient-to-r from-[#6374D4] to-[#5060b0] text-white w-[6rem] py-2 rounded-lg font-semibold shadow-md transition-transform duration-200 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-[#6374D4]/50"
          >
            Yes
          </button>

          <button
            onClick={onClose}
            className="bg-[#e2e6f9] text-[#03002F]  w-[6rem] py-2 rounded-lg font-semibold shadow-md transition-transform duration-200 hover:scale-105 hover:shadow-lg focus:outline-none focus:ring-4 focus:ring-[#6374D4]/50"
          >
            No
          </button>
        </div>
      </div>
    </div>

  );
};

export default LogoutModal;
