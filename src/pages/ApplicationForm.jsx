import { useState } from "react";
import { useNavigate } from "react-router-dom";

function ApplicationForm() {
  const [name, setName] = useState("");
  const navigate = useNavigate();

  const handleSubmit = (e) => {
    e.preventDefault();
    if (name.trim()) {
      localStorage.setItem("userName", name);
      navigate("/thank-you"); // ✅ Redirect to another page
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        value={name}
        onChange={(e) => setName(e.target.value)}
        placeholder="Your name"
        required
      />
      <button type="submit">Submit</button>
    </form>
  );
}
export default ApplicationForm;