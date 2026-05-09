import React from 'react';

const UserCard = ({ user, onEdit, onDelete }) => {
  return (
    <div className="card">
      <div className="avatar-container text-center" style={{ marginBottom: '1rem' }}>
        <img 
          src={`https://i.pravatar.cc/150?u=${user.id}`} 
          alt={`Foto carnet de ${user.name}`} 
          className="avatar" 
        />
      </div>
      <h3 className="card-title">{user.name}</h3>
      <p className="card-subtitle">@{user.username}</p>
      
      <div className="card-info">
        <p><strong>Email:</strong> {user.email}</p>
        <p><strong>Ciudad:</strong> {user.address?.city}</p>
        {user.phone && <p><strong>Tel:</strong> {user.phone}</p>}
      </div>

      <div className="card-actions">
        <button 
          className="btn btn-secondary btn-icon" 
          onClick={() => onEdit(user)}
        >
          Editar
        </button>
        <button 
          className="btn btn-danger btn-icon" 
          onClick={() => onDelete(user.id)}
        >
          Eliminar
        </button>
      </div>
    </div>
  );
};

export default UserCard;
