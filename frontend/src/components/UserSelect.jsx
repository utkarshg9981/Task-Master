import { useState, useEffect, useRef } from 'react';

const UserSelect = ({ users, value, onChange, required = true }) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [isOpen, setIsOpen] = useState(false);
  const [selectedUser, setSelectedUser] = useState(null);
  const dropdownRef = useRef(null);

  useEffect(() => {
    if (value && users.length > 0) {
      const user = users.find(u => u._id === value);
      setSelectedUser(user);
    } else {
      setSelectedUser(null);
    }
  }, [value, users]);

  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setIsOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredUsers = users.filter(user => {
    const search = searchTerm.toLowerCase();
    return (
      user.name.toLowerCase().includes(search) ||
      user.email.toLowerCase().includes(search)
    );
  });

  const handleSelectUser = (user) => {
    setSelectedUser(user);
    onChange(user._id);
    setSearchTerm('');
    setIsOpen(false);
  };

  const handleClearSelection = () => {
    setSelectedUser(null);
    onChange('');
    setSearchTerm('');
  };

  return (
    <div className="relative" ref={dropdownRef}>
      <label className="label">Assign To *</label>
      
      <div className="relative">
        {selectedUser ? (
          <div className="input-field flex items-center justify-between bg-white">
            <span className="text-gray-900">
              {selectedUser.name} <span className="text-gray-500">({selectedUser.email})</span>
            </span>
            <button
              type="button"
              onClick={handleClearSelection}
              className="text-gray-400 hover:text-gray-600 ml-2"
              aria-label="Clear selection"
            >
              ✕
            </button>
          </div>
        ) : (
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => {
              setSearchTerm(e.target.value);
              setIsOpen(true);
            }}
            onFocus={() => setIsOpen(true)}
            placeholder="Search by name or email..."
            className="input-field"
          />
        )}
      </div>

      {isOpen && filteredUsers.length > 0 && (
        <div className="absolute z-10 w-full mt-1 bg-white border border-gray-200 rounded-lg shadow-lg max-h-60 overflow-y-auto">
          {filteredUsers.length > 0 ? (
            <ul className="py-1">
              {filteredUsers.map((user) => (
                <li key={user._id}>
                  <button
                    type="button"
                    onClick={() => handleSelectUser(user)}
                    className="w-full text-left px-4 py-2 hover:bg-gray-100 transition-colors duration-150 focus:bg-gray-100 focus:outline-none"
                  >
                    <div className="font-medium text-gray-900">{user.name}</div>
                    <div className="text-sm text-gray-500">{user.email}</div>
                  </button>
                </li>
              ))}
            </ul>
          ) : (
            <div className="px-4 py-3 text-gray-500 text-center">
              No users found
            </div>
          )}
        </div>
      )}

      <input
        type="hidden"
        name="assignedTo"
        value={value || ''}
        required={required}
      />
    </div>
  );
};

export default UserSelect;
