import { toast } from "react-toastify"

export const getAppointment = () => {
  const appointment = localStorage.getItem('appointment')
  return appointment ? JSON.parse(appointment) : []
}

export const addAppointment = card => {
  const appointment = getAppointment()
  const isExist = appointment.find(p => p.id === card.id)
  if (isExist) return toast.error(`You have already booked ${card.name}`);
  appointment.push(card)
  toast.success(`Appointment booked with ${card.name}`);
  localStorage.setItem('appointment', JSON.stringify(appointment))
}

export const removeAppointment = id => {
    const appointment = getAppointment()
    const remainingAppointment = appointment.filter(phone => phone.id !== id)
    localStorage.setItem('appointment', JSON.stringify(remainingAppointment))
    toast.success('Appointment cancelled!');
  }
  