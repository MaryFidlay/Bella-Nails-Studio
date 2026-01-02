import React, { useEffect, useState } from 'react';

function DashboardCompany() {
  const [reservations, setReservations] = useState([]);

  useEffect(() => {
    const token = localStorage.getItem('token');
    fetch('http://localhost:5000/api/reservations', {
      headers: { Authorization: `Bearer ${token}` }
    })
    .then(res => res.json())
    .then(data => setReservations(data));
  }, []);

  return (
    <div>
      <h2>Dashboard Company</h2>
      <ul>
        {reservations.map(r => <li key={r._id}>{r.companyId.name} - {new Date(r.date).toLocaleString()}</li>)}
      </ul>
    </div>
  );
}

export default DashboardCompany;