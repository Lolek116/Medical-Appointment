export const fetchAppointments = async () => {
  const res = await fetch('http://localhost:5000/api/appointments');
  return res.json();
};
