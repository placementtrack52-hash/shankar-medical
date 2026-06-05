import { useState, useEffect } from 'react';
import { timings, doctors } from '../data/shopData';

function timeToMinutes(timeStr) {
  if (!timeStr) return 0;
  const [h, m] = timeStr.split(':').map(Number);
  return h * 60 + m;
}

export function useShopStatus() {
  const [status, setStatus] = useState({ isOpen: false, todayTiming: null, currentDay: '' });

  useEffect(() => {
    function check() {
      const now = new Date();
      const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const currentDay = dayNames[now.getDay()];
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      const todayTiming = timings.find(t => t.day === currentDay);

      let isOpen = false;
      if (todayTiming && !todayTiming.isClosed) {
        const openMinutes = timeToMinutes(todayTiming.open);
        const closeMinutes = timeToMinutes(todayTiming.close);
        isOpen = currentMinutes >= openMinutes && currentMinutes < closeMinutes;
      }

      setStatus({ isOpen, todayTiming, currentDay });
    }

    check();
    const interval = setInterval(check, 60000);
    return () => clearInterval(interval);
  }, []);

  return status;
}

export function useDoctorAvailability(doctor) {
  const [available, setAvailable] = useState(false);

  useEffect(() => {
    function check() {
      const now = new Date();
      const dayNames = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday'];
      const currentDay = dayNames[now.getDay()];
      const currentMinutes = now.getHours() * 60 + now.getMinutes();

      const isConsultDay = doctor.consultationDays.includes(currentDay);
      if (!isConsultDay) { setAvailable(false); return; }

      const startMin = timeToMinutes(doctor.consultationTime.start);
      const endMin = timeToMinutes(doctor.consultationTime.end);
      setAvailable(currentMinutes >= startMin && currentMinutes < endMin);
    }

    check();
    const interval = setInterval(check, 60000);
    return () => clearInterval(interval);
  }, [doctor]);

  return available;
}

export function useCurrentTime() {
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const interval = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(interval);
  }, []);

  return time;
}
