import { useState, useEffect } from "react";
import API from "../api/api";

export default function CaregiverProfile() {
  const [form, setForm] = useState({
    name: "",
    specialization: "",
    qualification: "",
    experience: "",
    serviceAreas: "",
  });

  const [existingProfile, setExistingProfile] = useState(null);
  const [loading, setLoading] = useState(true);

  // Check on component mount if user already has a caregiver profile
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await API.get("/caregiver/profile");
        if (response.data && response.data._id) {
          setExistingProfile(response.data);
        }
      } catch (error) {
        // Profile not found means user hasn't created one yet
        console.log("No existing profile found. User can register.");
      } finally {
        setLoading(false);
      }
    };

    fetchProfile();
  }, []);

  const submit = async (e) => {
    e.preventDefault();

    const user = JSON.parse(localStorage.getItem("user"));
    if (!user || !user._id) {
      alert("Please log in to submit your profile.");
      return;
    }

    try {
      const payload = {
        userId: user._id,
        name: form.name,
        specialization: form.specialization,
        qualification: form.qualification,
        experience: Number(form.experience),
        serviceAreas: form.serviceAreas
          .split(",")
          .map((area) => area.trim())
          .filter(Boolean),
      };

      const res = await API.post("/caregivers/register", payload);

      alert("Profile submitted. Wait for admin approval.");
      setExistingProfile(res.data?.caregiver || payload);
    } catch (error) {
      alert(error.response?.data?.message || "Failed to submit profile.");
    }
  };

  if (loading) {
    return <div className="container">Loading profile...</div>;
  }

  // Lock UI if profile already exists
  if (existingProfile) {
    return (
      <div className="container">
        <h2>Caregiver Profile</h2>
        <div className="card" style={{ padding: "20px" }}>
          <div className="badge" style={{ color: "green", fontWeight: "bold", marginBottom: "10px" }}>
            Status: {existingProfile.status || "Submitted / Pending Verification"}
          </div>
          <p><strong>Name:</strong> {existingProfile.name}</p>
          <p><strong>Specialization:</strong> {existingProfile.specialization}</p>
          <p><strong>Qualification:</strong> {existingProfile.qualification}</p>
          <p><strong>Experience:</strong> {existingProfile.experience} years</p>
          <p>
            <strong>Service Areas:</strong>{" "}
            {Array.isArray(existingProfile.serviceAreas)
              ? existingProfile.serviceAreas.join(", ")
              : existingProfile.serviceAreas}
          </p>
          <hr style={{ margin: "15px 0" }} />
          <p style={{ color: "#666", fontSize: "0.9rem" }}>
            🔒 You have already created a profile. Contact admin if you need to update registration details.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="container">
      <h2>Caregiver Profile</h2>

      <form className="card" onSubmit={submit}>
        <input
          placeholder="Name"
          required
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Specialization (e.g. ICU Care, Physiotherapy)"
          required
          value={form.specialization}
          onChange={(e) => setForm({ ...form, specialization: e.target.value })}
        />

        <input
          placeholder="Qualification (e.g. B.Sc Nursing)"
          required
          value={form.qualification}
          onChange={(e) => setForm({ ...form, qualification: e.target.value })}
        />

        <input
          type="number"
          placeholder="Experience (Years)"
          required
          min="0"
          value={form.experience}
          onChange={(e) => setForm({ ...form, experience: e.target.value })}
        />

        <input
          placeholder="Service Areas (comma separated e.g. Indiranagar, Koramangala)"
          required
          value={form.serviceAreas}
          onChange={(e) => setForm({ ...form, serviceAreas: e.target.value })}
        />

        <button type="submit" className="success">
          Submit Profile
        </button>
      </form>
    </div>
  );
}