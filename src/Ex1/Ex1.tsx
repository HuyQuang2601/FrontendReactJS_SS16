import React from "react";
import "./Ex1.css";

const SubjectList = () => {
  const subjects = ["Toán", "Văn", "Anh", "Hóa", "Sinh"];

  return (
    <div className="container">
      <h1 className="title">Danh sách môn học</h1>
      <div className="list">
        {subjects.map((subject, index) => (
          <div key={index} className="item">
            {subject}
          </div>
        ))}
      </div>
    </div>
  );
};

export default SubjectList;
