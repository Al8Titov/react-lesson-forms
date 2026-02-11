import { useState } from "react";
import Input from "./Input";

function Signin({ onSubmit }) {
  const [formData, setFormData] = useState({
    email: "",
    password: ""
  });

  function handleChange(event) {
    const { name, value } = event.target;

    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  }

  function handleSubmit(event) {
    event.preventDefault();
    onSubmit(formData);

    setFormData({
      email: "",
      password: ""
    });
  }

  const isFormValid = formData.email && formData.password;

  return (
    <form onSubmit={handleSubmit}>
      <Input
        label="Email"
        type="email"
        name="email"
        value={formData.email}
        onChange={handleChange}
        placeholder="Введите email"
      />

      <Input
        label="Пароль"
        type="password"
        name="password"
        value={formData.password}
        onChange={handleChange}
        placeholder="Введите пароль"
      />

      <button type="submit" disabled={!isFormValid}>
        Войти
      </button>
    </form>
  );
}

export default Signin;