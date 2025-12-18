import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import axios from 'axios';

const DoctorDashboard = () => {
  const [appointments, setAppointments] = useState([]);
  const [stats, setStats] = useState({
    todayAppointments: 0,
    totalPatients: 0,
    completedToday: 0,
    pending: 0
  });

  useEffect(() => {
    fetchData();
  }, []);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('token');
      const user = JSON.parse(localStorage.getItem('user'));
      
      const res = await axios.get(`http://localhost:8000/api/appointments/doctor/${user.id}`, {
        headers: { Authorization: `Bearer ${token}` }
      });
      
      const today = new Date().toDateString();
      const todayAppts = res.data.filter(apt => 
        new Date(apt.appointment_date).toDateString() === today
      );
      
      setAppointments(todayAppts);
      setStats({
        todayAppointments: todayAppts.length,
        totalPatients: res.data.length,
        completedToday: todayAppts.filter(a => a.status === 'completed').length,
        pending: todayAppts.filter(a => a.status === 'scheduled').length
      });
    } catch (err) {
      console.error('Error:', err);
    }
  };

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-6">
        <h1 className="text-3xl font-bold text-gray-800">Doctor Dashboard</h1>
        <p className="text-gray-600">Your Schedule & Patients</p>
      </div>

      {/* Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-6">
        <div className="bg-blue-500 text-white rounded-lg shadow-lg p-6">
          <p className="text-blue-100 mb-1">Today's Appointments</p>
          <p className="text-3xl font-bold">{stats.todayAppointments}</p>
        </div>
        <div className="bg-green-500 text-white rounded-lg shadow-lg p-6">
          <p className="text-green-100 mb-1">Completed</p>
          <p className="text-3xl font-bold">{stats.completedToday}</p>
        </div>
        <div className="bg-orange-500 text-white rounded-lg shadow-lg p-6">
          <p className="text-orange-100 mb-1">Pending</p>
          <p className="text-3xl font-bold">{stats.pending}</p>
        </div>
        <div className="bg-purple-500 text-white rounded-lg shadow-lg p-6">
          <p className="text-purple-100 mb-1">Total Patients</p>
          <p className="text-3xl font-bold">{stats.totalPatients}</p>
        </div>
      </div>

      {/* Today's Schedule */}
      <div className="bg-white rounded-lg shadow-lg p-6">
        <h2 className="text-xl font-semibold mb-4">Today's Schedule</h2>
        {appointments.length === 0 ? (
          <p className="text-gray-500 text-center py-8">No appointments today</p>
        ) : (
          <div className="space-y-3">
            {appointments.map(apt => (
              <div key={apt.id} className="p-4 border rounded-lg hover:bg-gray-50">
                <div className="flex justify-between items-start">
                  <div>
                    <p className="font-semibold">{apt.patient?.full_name}</p>
                    <p className="text-sm text-gray-600">{apt.reason}</p>
                    <p className="text-sm text-blue-600">{apt.appointment_time}</p>
                  </div>
                  <span className={`px-3 py-1 rounded-full text-xs ${
                    apt.status === 'completed' ? 'bg-green-100 text-green-800' :
                    apt.status === 'scheduled' ? 'bg-blue-100 text-blue-800' :
                    'bg-gray-100 text-gray-800'
                  }`}>
                    {apt.status}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};

export default DoctorDashboard;
