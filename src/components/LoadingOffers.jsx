import React from 'react';

const LoadingOffers = () => {
  return (
    <div className="d-flex flex-column align-items-center justify-content-center" style={{ height: '100vh' }}>
      <div className="spinner-border text-primary" role="status" style={{ width: '3rem', height: '3rem' }}>
        <span className="visually-hidden">Cargando...</span>
      </div>
      <h2 className="mt-3">Ofertas próximamente...</h2>
    </div>
  );
};

export default LoadingOffers;