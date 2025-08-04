import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { saveUser } from '../api';

const UserForm = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ firstName: '', lastName: '', dob: '' });
  const [error, setError] = useState(null);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      await saveUser(formData);
    } catch (err) {
      // If backend fails, store in localStorage
      localStorage.setItem('userBackup', JSON.stringify(formData));
    }

    navigate('/display');
  };

  return (
    <div className="container mt-5">
      <h2 className="mb-4">User Registration</h2>
      {error && <div className="alert alert-danger">{error}</div>}
      <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
        <div className="mb-3">
          <label className="form-label">First Name</label>
          <input className="form-control" name="firstName" onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Last Name</label>
          <input className="form-control" name="lastName" onChange={handleChange} required />
        </div>
        <div className="mb-3">
          <label className="form-label">Date of Birth</label>
          <input type="date" className="form-control" name="dob" onChange={handleChange} required />
        </div>
        <button className="btn btn-primary">Submit</button>
      </form>
    </div>
  );
};

export default UserForm;







// import React, { useState } from 'react';
// import { useNavigate } from 'react-router-dom';
// import { saveUser } from '../api';

// const UserForm = () => {
//   const navigate = useNavigate();
//   const [formData, setFormData] = useState({ firstName: '', lastName: '', dob: '' });
//   const [error, setError] = useState(null);

//   const handleChange = (e) => {
//     setFormData({ ...formData, [e.target.name]: e.target.value });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     try {
//       await saveUser(formData);
//       navigate('/display');
//     } catch (err) {
//       setError('Error saving user');
//     }
//   };

//   return (
//     <div className="container mt-5">
//       <h2 className="mb-4">User Registration</h2>
//       {error && <div className="alert alert-danger">{error}</div>}
//       <form onSubmit={handleSubmit} className="card p-4 shadow-sm">
//         <div className="mb-3">
//           <label className="form-label">First Name</label>
//           <input className="form-control" name="firstName" onChange={handleChange} required />
//         </div>
//         <div className="mb-3">
//           <label className="form-label">Last Name</label>
//           <input className="form-control" name="lastName" onChange={handleChange} required />
//         </div>
//         <div className="mb-3">
//           <label className="form-label">Date of Birth</label>
//           <input type="date" className="form-control" name="dob" onChange={handleChange} required />
//         </div>
//         <button className="btn btn-primary">Submit</button>
//       </form>
//     </div>
//   );
// };

// export default UserForm;
