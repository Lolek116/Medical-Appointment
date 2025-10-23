import { useState } from 'react';


const NewAppointmentForm = () => {
  const [form, setForm] = useState({
    patientName: '',
    doctorName: '',
    date: '',
    reason: ''
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const res = await fetch('http://localhost:5000/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form)
      });
      const data = await res.json();
      console.log('Saved:', data);
      alert('Appointment created!');
    } catch (err) {
      console.error('Error:', err);
      alert('Failed to create appointment');
    }
  };
  return (
    <form onSubmit={handleSubmit} >
      <input name="patientName"  placeholder="Patient Name" value={form.patientName} onChange={handleChange} required />
      <input name="patientName" placeholder="Patient Name" value={form.patientName} onChange={handleChange} required />
      <input name="doctorName"  placeholder="Doctor Name" value={form.doctorName} onChange={handleChange} required />
      <label>
        Appointment Date
        <input name="date" type="date" value={form.date} onChange={handleChange} required aria-label="Appointment Date" />
      </label>
      <input name="reason" placeholder="Reason" value={form.reason} onChange={handleChange} required />
      <button type="submit">Create Appointment</button>
    </form>
  );
};

export default NewAppointmentForm;
