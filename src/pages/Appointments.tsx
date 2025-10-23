import { useEffect, useState } from 'react';
import NewAppointmentForm from '../components/NewAppointmentForm';

interface Appointment {
  patientName: string;
  doctorName: string;
  date: string;
}

const Appointments = () => {
  const [appointments, setAppointments] = useState<Appointment[]>([]);

  useEffect(() => {
    const fetchAppointments = async () => {
      try {
        const res = await fetch('http://localhost:5000/api/appointments');
        const data = await res.json();
        setAppointments(data);
      } catch (err) {
        console.error('Error fetching appointments:', err);
      }
    };

    fetchAppointments();
  }, []); // Add dependency array

  return (
    <div>
      <h2>Appointments</h2>
      <NewAppointmentForm />
      <ul>
        {appointments.map((appt: Appointment, index: number) => (
          <li key={index}>
            {appt.patientName} with {appt.doctorName} on {new Date(appt.date).toLocaleDateString()}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Appointments;
