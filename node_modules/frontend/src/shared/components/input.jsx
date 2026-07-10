import "./Input.css";

export default function Input({ label, id, type = "text", value, onChange, autoComplete }) {
  return (
    <div className="field-group">
      <label className="field-label" htmlFor={id}>
        {label}
      </label>
      <input
        id={id}
        type={type}
        className="field-input"
        value={value}
        onChange={onChange}
        autoComplete={autoComplete}
      />
    </div>
  );
}