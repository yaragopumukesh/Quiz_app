import React from "react";

const Option = ({ option, selectedOption, onChange }) => {
  return (
    <div style={{ marginBottom: "8px" }}>
      <label style={{ display: "flex", alignItems: "center", cursor: "pointer" }}>
        <input
          type="radio"
          name="option"
          value={option}
          checked={selectedOption === option}
          onChange={() => onChange(option)}
          style={{ marginRight: "10px", verticalAlign: "middle" }}
        />
        {option}
      </label>
    </div>
  );
};

export default Option;
