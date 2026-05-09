import React, { useState, useEffect } from 'react';

const UserForm = ({ userToEdit, onSubmit, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    email: '',
    city: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (userToEdit) {
      setFormData({
        name: userToEdit.name || '',
        username: userToEdit.username || '',
        email: userToEdit.email || '',
        city: userToEdit.address?.city || ''
      });
    }
  }, [userToEdit]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData({ ...formData, [name]: value });
    if (errors[name]) {
      setErrors({ ...errors, [name]: '' });
    }
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.name.trim()) newErrors.name = 'El nombre es obligatorio';
    if (!formData.username.trim()) newErrors.username = 'El usuario es obligatorio';
    
    // AI Best Practice: Email validation using standard regex
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'El email es obligatorio';
    } else if (!emailRegex.test(formData.email)) {
      newErrors.email = 'Formato de email inválido';
    }

    if (!formData.city.trim()) newErrors.city = 'La ciudad es obligatoria';

    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const newErrors = validate();
    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    // AI Best Practice: Format payload properly for parent component
    const userPayload = {
      id: userToEdit ? userToEdit.id : Date.now(), // Generate ID if new
      name: formData.name,
      username: formData.username,
      email: formData.email,
      address: {
        city: formData.city
      }
    };

    onSubmit(userPayload);
  };

  return (
    <div className="modal-overlay">
      <div className="modal-content">
        <div className="modal-header">
          <h2>{userToEdit ? 'Editar Usuario' : 'Nuevo Usuario'}</h2>
          <button className="close-btn" onClick={onClose}>&times;</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label className="form-label">Nombre</label>
            <input 
              type="text" 
              name="name"
              className="form-control" 
              value={formData.name}
              onChange={handleChange}
              placeholder="Ej: Jane Doe"
            />
            {errors.name && <p className="error-text">{errors.name}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Nombre de Usuario (Username)</label>
            <input 
              type="text" 
              name="username"
              className="form-control" 
              value={formData.username}
              onChange={handleChange}
              placeholder="Ej: janedoe123"
            />
            {errors.username && <p className="error-text">{errors.username}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Email</label>
            <input 
              type="email" 
              name="email"
              className="form-control" 
              value={formData.email}
              onChange={handleChange}
              placeholder="Ej: jane@example.com"
            />
            {errors.email && <p className="error-text">{errors.email}</p>}
          </div>

          <div className="form-group">
            <label className="form-label">Ciudad</label>
            <input 
              type="text" 
              name="city"
              className="form-control" 
              value={formData.city}
              onChange={handleChange}
              placeholder="Ej: Madrid"
            />
            {errors.city && <p className="error-text">{errors.city}</p>}
          </div>

          <div className="mt-2" style={{ display: 'flex', gap: '1rem', justifyContent: 'flex-end' }}>
            <button type="button" className="btn btn-secondary" onClick={onClose}>Cancelar</button>
            <button type="submit" className="btn btn-primary">
              {userToEdit ? 'Actualizar' : 'Crear'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default UserForm;
