import { useState } from "react";
import Input from "./Input";

function Signup({ onSubmit }) {
  const [formData, setFormData] = useState({
    name: "",
    nickname: "",
    email: "",
    gender: "",
    password: "",
    confirmPassword: ""
  });

  function handleChange(event) {
    const { name, value } = event.target;

    if (name === "nickname") {
      if (value === "") {
        setFormData(prev => ({
          ...prev,
          nickname: ""
        }));
        return;
      }

      const fixedValue = value.startsWith("@") ? value : "@" + value;

      setFormData(prev => ({
        ...prev,
        nickname: fixedValue
      }));
      return;
    }

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();

    if (formData.password !== formData.confirmPassword) {
      return;
    }

    onSubmit(formData);

    setFormData({
      name: "",
      nickname: "",
      email: "",
      gender: "",
      password: "",
      confirmPassword: ""
    });
  }

  const isFormValid =
    formData.name &&
    formData.nickname &&
    formData.email &&
    formData.gender &&
    formData.password &&
    formData.confirmPassword;

  const passwordError =
    formData.password &&
    formData.confirmPassword &&
    formData.password !== formData.confirmPassword
      ? "Пароли не совпадают"
      : "";

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Имя"
        name="name"
        value={formData.name}
        onChange={handleChange}
        placeholder="Введите имя"
      />

      <Input
        label="Ник"
        name="nickname"
        value={formData.nickname}
        onChange={handleChange}
        icon="@"
        placeholder="Введите ник"
      />

      <Input
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Введите email"
      />

      <div style={{ marginBottom: "16px", display: "flex", gap: "16px" }}>
        <label>
          <input
            type="radio"
            name="gender"
            value="male"
            checked={formData.gender === "male"}
            onChange={handleChange}
          />
          Мужской
        </label>

        <label>
          <input
            type="radio"
            name="gender"
            value="female"
            checked={formData.gender === "female"}
            onChange={handleChange}
          />
          Женский
        </label>
      </div>

      <Input
        label="Пароль"
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Введите пароль"
        error={passwordError}
      />

      <Input
        label="Повторить пароль"
        type="password"
        name="confirmPassword"
        value={formData.confirmPassword}
        onChange={handleChange}
        placeholder="Повторите пароль"
        error={passwordError}
      />

      <button type="submit" disabled={!isFormValid}>
        Зарегистрироваться
      </button>
    </form>
  );
}

export default Signup;