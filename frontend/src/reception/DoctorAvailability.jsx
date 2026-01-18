import { useEffect, useState } from "react";
import API from "../api";

function DoctorAvailability() {
  const [list, setList] = useState([]);

  useEffect(() => {
    fetch(`${API}/reception/doctors`)
      .then(res => res.json())
      .then(setList);
  }, []);

  return (
    <>
      <h3>Doctor Availability</h3>
      {list.map(d => (
        <p key={d.doctorId}>
          Dr. {d.name} - {d.department} ({d.status})
        </p>
      ))}
    </>
  );
}

export default DoctorAvailability;
