function Input({
  label,
  type = "text",
  name,
  value,
  onChange,
  placeholder,
  icon,
  error,
  ...rest
}) {
  return (
    <div style={{ marginBottom: "16px" }}>
      {label && <label style={{ display: "block", marginBottom: "4px" }}>{label}</label>}

      <div style={{ position: "relative" }}>
        {icon && (
          <span
            style={{
              position: "absolute",
              left: "8px",
              top: "50%",
              transform: "translateY(-50%)"
            }}
          >
            {icon}
          </span>
        )}

        <input
          type={type}
          name={name}
          value={value}
          onChange={onChange}
          placeholder={placeholder}
          style={{
            padding: icon ? "8px 8px 8px 30px" : "8px",
            width: "100%",
            border: error ? "1px solid red" : "1px solid #ccc",
            borderRadius: "4px"
          }}
          {...rest}
        />
      </div>

      {error && (
        <div style={{ color: "red", fontSize: "12px", marginTop: "4px" }}>
          {error}
        </div>
      )}
    </div>
  );
}

export default Input;