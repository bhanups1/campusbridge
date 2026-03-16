import { useNavigate } from 'react-router-dom';
import { GraduationCap, BookOpen } from 'lucide-react';

const RoleSelectionPopup = ({ authType, onClose }) => {
  const navigate = useNavigate();

  const handleRoleSelect = (role) => {
    onClose();
    navigate(`/${role}/${authType}`);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-[1000]">
      <div className="bg-white rounded-xl p-8 max-w-md w-full mx-4">
        <h2 className="text-2xl font-bold text-center mb-6">Select Your Role</h2>
        <div className="grid grid-cols-2 gap-4">
          <button
            onClick={() => handleRoleSelect('student')}
            className="bg-blue-100 hover:bg-blue-200 text-blue-800 p-6 rounded-lg flex flex-col items-center transition-all"
          >
            <div className="bg-blue-500 text-white p-3 rounded-full mb-3">
              <GraduationCap size={24} />
            </div>
            <span className="font-medium">Student</span>
          </button>
          
          <button
            onClick={() => handleRoleSelect('faculty')}
            className="bg-purple-100 hover:bg-purple-200 text-purple-800 p-6 rounded-lg flex flex-col items-center transition-all"
          >
            <div className="bg-purple-500 text-white p-3 rounded-full mb-3">
              <BookOpen size={24} />
            </div>
            <span className="font-medium">Faculty</span>
          </button>
        </div>
        <button
          onClick={onClose}
          className="mt-6 text-gray-600 font-semibold hover:text-gray-700 mx-auto block"
        >
          Cancel
        </button>
      </div>
    </div>
  );
};

export default RoleSelectionPopup;