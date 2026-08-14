import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import API from "../api/api";

export default function BookService() {
  const { caregiverId } = useParams();
  const navigate = useNavigate();

  const [caregivers, setCaregivers] = useState([]);
  const [services, setServices] = useState([]);
  const [patients, setPatients] = useState([]);
  const [loading, setLoading] = useState(true);

  const [form, setForm] = useState({
    caregiverId: caregiverId || "",
    patientId: "",
    serviceId: "",
    date: "",
    bookingType: "hourly"
  });

  // Keep form state synced if URL params change
  useEffect(() => {
    if (caregiverId) {
      setForm((prev) => ({ ...prev, caregiverId }));
    }
  }, [caregiverId]);

  useEffect(() => {
    loadData();
  }, []);

  const loadData = async () => {
    try {
      setLoading(true);

      const caregiversRes = await API.get("/caregivers");
      const servicesRes = await API.get("/services");
      const patientsRes = await API.get("/patients/my");

      console.log("Caregivers:", caregiversRes.data);
      console.log("Services:", servicesRes.data);
      console.log("Patients:", patientsRes.data);

      setCaregivers(
        Array.isArray(caregiversRes.data)
          ? caregiversRes.data
          : caregiversRes.data.caregivers || []
      );

      setServices(
        Array.isArray(servicesRes.data)
          ? servicesRes.data
          : servicesRes.data.services || []
      );

      setPatients(
        Array.isArray(patientsRes.data)
          ? patientsRes.data
          : patientsRes.data.patients || []
      );
    } catch (error) {
      console.log("LOAD BOOKING ERROR:", error.response?.data || error.message);
      alert(
        error.response?.data?.message || "Unable to load booking details"
      );
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const submitBooking = async (e) => {
    e.preventDefault();

    try {
      const service = services.find((s) => s._id === form.serviceId);

      const response = await API.post("/bookings", {
        caregiverId: form.caregiverId,
        patientId: form.patientId,
        serviceId: form.serviceId,
        date: form.date,
        bookingType: form.bookingType,
        amount: service?.price || 0
      });

      alert("Booking created. Continue payment.");
      navigate(`/payment/${response.data.paymentId}`);
    } catch (error) {
      console.log("BOOKING SUBMIT ERROR:", error.response?.data || error.message);
      alert(
        error.response?.data?.message || "Booking failed"
      );
    }
  };

  if (loading) {
    return (
      <div className="container">
        <h2>Loading booking form...</h2>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Book Caregiver Service</h2>

      <form className="card" onSubmit={submitBooking}>
        <label>Select Caregiver</label>
        <select
          name="caregiverId"
          value={form.caregiverId}
          onChange={handleChange}
          required
        >
          <option value="">-- Choose Caregiver --</option>
          {caregivers.map((c) => (
            <option key={c._id} value={c._id}>
              {c.name || c.userId?.name || "Caregiver"}
            </option>
          ))}
        </select>

        <br />

        <label>Select Patient</label>
        <select
          name="patientId"
          value={form.patientId}
          onChange={handleChange}
          required
        >
          <option value="">-- Choose Patient --</option>
          {patients.map((p) => (
            <option key={p._id} value={p._id}>
              {p.name}
            </option>
          ))}
        </select>

        <br />

        <label>Select Service</label>
        <select
          name="serviceId"
          value={form.serviceId}
          onChange={handleChange}
          required
        >
          <option value="">-- Choose Service --</option>
          {services.map((s) => (
            <option key={s._id} value={s._id}>
              {s.name} - ₹{s.price}
            </option>
          ))}
        </select>

        <br />

        <label>Booking Type</label>
        <select
          name="bookingType"
          value={form.bookingType}
          onChange={handleChange}
        >
          <option value="hourly">Hourly</option>
          <option value="daily">Daily</option>
          <option value="long-term">Long Term</option>
        </select>

        <br />

        <label>Service Date</label>
        <input
          type="date"
          name="date"
          value={form.date}
          onChange={handleChange}
          required
        />

        <br />

        <button type="submit" className="success">
          Confirm Booking
        </button>
      </form>
    </div>
  );
}