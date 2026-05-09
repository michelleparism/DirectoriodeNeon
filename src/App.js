import React, { useState, useEffect } from 'react';
import UserCard from './components/UserCard';
import UserForm from './components/UserForm';
import Filter from './components/Filter';
import './index.css';

function App() {
  const [users, setUsers] = useState([]);
  const [filterCity, setFilterCity] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  // Form State
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [userToEdit, setUserToEdit] = useState(null);

  // Initialize data: Load from LocalStorage or Fetch from API
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        const storedUsers = localStorage.getItem('neonApp_users');
        
        if (storedUsers && storedUsers !== '[]') {
          // Use persisted data
          setUsers(JSON.parse(storedUsers));
          setLoading(false);
        } else {
          // Fetch from public API
          const response = await fetch('https://jsonplaceholder.typicode.com/users');
          if (!response.ok) {
            throw new Error('Error al recuperar los datos de la API');
          }
          const data = await response.json();
          setUsers(data);
          localStorage.setItem('neonApp_users', JSON.stringify(data));
          setLoading(false);
        }
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchUsers();
  }, []);

  // Sync state changes to LocalStorage (AI Best Practice: separation of concerns)
  useEffect(() => {
    if (!loading && users.length > 0) {
      localStorage.setItem('neonApp_users', JSON.stringify(users));
    }
  }, [users, loading]);

  // Handlers
  const handleCreateOrUpdate = (userData) => {
    if (userToEdit) {
      // Update
      const updatedUsers = users.map(u => u.id === userData.id ? userData : u);
      setUsers(updatedUsers);
      // AI Best Practice: Immediate feedback or toast could be added here
    } else {
      // Create
      setUsers([...users, userData]);
    }
    closeForm();
  };

  const handleDelete = (id) => {
    // AI Best Practice: Confirm before deletion (Security/UX)
    if (window.confirm('¿Estás seguro de que deseas eliminar este usuario?')) {
      const filteredUsers = users.filter(u => u.id !== id);
      setUsers(filteredUsers);
      // If list becomes empty, we should still save it
      localStorage.setItem('neonApp_users', JSON.stringify(filteredUsers));
    }
  };

  const openForm = (user = null) => {
    setUserToEdit(user);
    setIsFormOpen(true);
  };

  const closeForm = () => {
    setUserToEdit(null);
    setIsFormOpen(false);
  };

  // Derived state: Filtered Users
  // AI Best Practice: Avoid mutating original state for filtering
  const filteredUsers = users.filter(user => {
    const city = user.address?.city?.toLowerCase() || '';
    return city.includes(filterCity.toLowerCase());
  });

  return (
    <div className="container">
      <h1 className="title">Neon <span>Directory</span></h1>
      
      <div className="header-actions">
        <Filter filterCity={filterCity} setFilterCity={setFilterCity} />
        <button className="btn btn-primary" onClick={() => openForm()}>
          + Nuevo Usuario
        </button>
      </div>

      {loading && <p className="loading">Cargando datos espaciales...</p>}
      {error && <p className="error">¡Error!: {error}</p>}

      {!loading && !error && (
        <div className="users-grid">
          {filteredUsers.length > 0 ? (
            filteredUsers.map(user => (
              <UserCard 
                key={user.id} 
                user={user} 
                onEdit={openForm} 
                onDelete={handleDelete} 
              />
            ))
          ) : (
            <p style={{ gridColumn: '1 / -1', textAlign: 'center', color: '#a0a0a0' }}>
              No se encontraron usuarios en esa ciudad.
            </p>
          )}
        </div>
      )}

      {isFormOpen && (
        <UserForm 
          userToEdit={userToEdit} 
          onSubmit={handleCreateOrUpdate} 
          onClose={closeForm} 
        />
      )}
    </div>
  );
}

export default App;
