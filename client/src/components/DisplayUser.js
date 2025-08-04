import React, { useEffect, useState } from 'react';
import { getUser } from '../api';
import { useNavigate } from 'react-router-dom';

const DisplayUser = () => {
  const [user, setUser] = useState(null);
  const [dogImage, setDogImage] = useState('');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const navigate = useNavigate();

  const calculateAge = (dob) => {
    const birthDate = new Date(dob);
    const today = new Date();
    let age = today.getFullYear() - birthDate.getFullYear();
    const m = today.getMonth() - birthDate.getMonth();
    if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
      age--;
    }
    return age;
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [userRes, dogRes] = await Promise.all([
          getUser(),
          fetch('https://dog.ceo/api/breeds/image/random').then(res => res.json()),
        ]);
        setUser(userRes.data);
        setDogImage(dogRes.message);
      } catch (err) {
        const backupUser = localStorage.getItem('userBackup');
        if (backupUser) {
          setUser(JSON.parse(backupUser));
          const dogRes = await fetch('https://dog.ceo/api/breeds/image/random').then(res => res.json());
          setDogImage(dogRes.message);
        } else {
          setError('No user data found.');
        }
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) return <div className="text-center mt-5">Loading...</div>;
  if (error) return <div className="text-danger text-center mt-5">{error}</div>;

  return (
    <div className="container mt-5">
      <div className="card shadow p-4">
        <div className="d-flex align-items-center">
          <img src={dogImage} alt="Dog" className="rounded-circle me-4" style={{ width: '100px', height: '100px' }} />
          <div>
            <h4>{user.firstName} {user.lastName}</h4>
            <p className="mb-1">DOB: {user.dob}</p>
            <p>Age: {calculateAge(user.dob)}</p>
          </div>
        </div>
        <button className="btn btn-secondary mt-3" onClick={() => navigate('/')}>Go Back</button>
      </div>
    </div>
  );
};

export default DisplayUser;














// import React, { useEffect, useState } from 'react';
// import { getUser } from '../api';
// import { useNavigate } from 'react-router-dom';

// const DisplayUser = () => {
//   const [user, setUser] = useState(null);
//   const [dogImage, setDogImage] = useState('');
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const navigate = useNavigate();

//   const calculateAge = (dob) => {
//     const birthDate = new Date(dob);
//     const today = new Date();
//     let age = today.getFullYear() - birthDate.getFullYear();
//     const m = today.getMonth() - birthDate.getMonth();
//     if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
//       age--;
//     }
//     return age;
//   };

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [userRes, dogRes] = await Promise.all([
//           getUser(),
//           fetch('https://dog.ceo/api/breeds/image/random').then(res => res.json()),
//         ]);
//         setUser(userRes.data);
//         setDogImage(dogRes.message);
//       } catch (err) {
//         setError('Failed to load data');
//       } finally {
//         setLoading(false);
//       }
//     };
//     fetchData();
//   }, []);

//   if (loading) return <div className="text-center mt-5">Loading...</div>;
//   if (error) return <div className="text-danger text-center mt-5">{error}</div>;

//   return (
//     <div className="container mt-5">
//       <div className="card shadow p-4">
//         <div className="d-flex align-items-center">
//           <img src={dogImage} alt="Dog" className="rounded-circle me-4" style={{ width: '100px', height: '100px' }} />
//           <div>
//             <h4>{user.firstName} {user.lastName}</h4>
//             <p className="mb-1">DOB: {user.dob}</p>
//             <p>Age: {calculateAge(user.dob)}</p>
//           </div>
//         </div>
//         <button className="btn btn-secondary mt-3" onClick={() => navigate('/')}>Go Back</button>
//       </div>
//     </div>
//   );
// };

// export default DisplayUser;
