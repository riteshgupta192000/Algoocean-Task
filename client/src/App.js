import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import UserForm from './components/UserForm';
import DisplayUser from './components/DisplayUser';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<UserForm />} />
        <Route path="/display" element={<DisplayUser />} />
      </Routes>
    </Router>
  );
};

export default App;
