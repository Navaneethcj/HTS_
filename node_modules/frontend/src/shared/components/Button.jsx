import "./Button.css";

export default function Button({ children, type = "button", onClick, disabled, variant = "primary" }) {
  return (
    <button
      type={type}
      onClick={onClick}
      disabled={disabled}
      className={`btn btn-${variant}`}
    >
      {children}
    </button>
  );
}