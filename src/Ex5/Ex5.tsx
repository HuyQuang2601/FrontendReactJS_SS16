import React, { useState } from "react";
import "./Ex5.css";

const UserForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    age: "",
  });

  const [error, setError] = useState("");
  const [submittedData, setSubmittedData] = useState<null | typeof formData>(null);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setFormData({
      ...formData,
      [name]: value,
    });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError("");

    if (!formData.email.includes("@")) {
      setSubmittedData(null);
      setError(" Email không hợp lệ");
      return;
    }

    if (Number(formData.age) < 0) {
      setSubmittedData(null);
      setError(" Tuổi không được âm");
      return;
    }

    setSubmittedData(formData);
  };

  const handleReset = () => {
    setFormData({ name: "", email: "", age: "" });
    setError("");
    setSubmittedData(null);
  };

  return (
    <div className="form-container">
      <h2 className="form-title"> Nhập thông tin người dùng</h2>
      <form onSubmit={handleSubmit}>
        <input
          type="text"
          name="name"
          placeholder="Họ tên"
          value={formData.name}
          onChange={handleChange}
          className="form-input"
        />
        <input
          type="text"
          name="email"
          placeholder="Email"
          value={formData.email}
          onChange={handleChange}
          className="form-input"
        />
        <input
          type="number"
          name="age"
          placeholder="Tuổi"
          value={formData.age}
          onChange={handleChange}
          className="form-input"
        />
        <div>
          <button type="submit" className="btn">
            Gửi
          </button>
          <button type="button" className="btn" onClick={handleReset}>
            Xóa tất cả
          </button>
        </div>
      </form>

      {error && <p className="error">{error}</p>}

      {submittedData && (
        <div className="result-box">
          <p className="result-title"> Thông tin đã nhập:</p>
          <p>Họ tên: {submittedData.name}</p>
          <p>Email: {submittedData.email}</p>
          <p>Tuổi: {submittedData.age}</p>
        </div>
      )}
    </div>
  );
};

export default UserForm;
