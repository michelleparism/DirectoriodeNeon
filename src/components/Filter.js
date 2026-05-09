import React from 'react';

const Filter = ({ filterCity, setFilterCity }) => {
  return (
    <div className="form-group" style={{ marginBottom: 0, flex: 1, minWidth: '250px' }}>
      <input 
        type="text" 
        className="form-control" 
        placeholder="🔍 Filtrar por ciudad..." 
        value={filterCity}
        onChange={(e) => setFilterCity(e.target.value)}
      />
    </div>
  );
};

export default Filter;
