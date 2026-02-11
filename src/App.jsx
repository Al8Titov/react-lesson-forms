import Signin from "./components/Signin";
import Signup from "./components/Signup";

function App() {
  function handleSignin(data) {
    console.log("Данные входа:", data);
  }

  function handleSignup(data) {
    console.log("Регистрация:", data);
  }

  return (
    <div style={{ padding: "20px", maxWidth: "400px" }}>
      <h2>Вход</h2>
      <Signin onSubmit={handleSignin} />

      <hr style={{ margin: "32px 0" }} />

      <h2>Регистрация</h2>
      <Signup onSubmit={handleSignup} />
    </div>
  );
}

export default App;