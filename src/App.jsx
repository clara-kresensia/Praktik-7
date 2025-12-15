// File: src/App.jsx
import React from 'react';
import './App.css'; // [cite: 18]
import BasicFetchingDemo from './components/BasicFetchingDemo';
import AdvancedFetchingDemo from './components/AdvancedFetchingDemo';
import CRUDOperationsDemo from './components/CRUDOperationsDemo';

function App() {
  return (
    <div className="App">
      <h1>Praktik Data Fetching - Pertemuan 7</h1>
      <p>Integrasi React dengan RESTFUL API</p>
      
      <BasicFetchingDemo /> 
      <AdvancedFetchingDemo /> 
      <CRUDOperationsDemo /> 
    </div>
  );
}

export default App;