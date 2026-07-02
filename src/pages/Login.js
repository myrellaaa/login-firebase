import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";
import { useNavigate } from "react-router-dom";

function Login() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [mensagem, setMensagem] = useState("");
  const navigate = useNavigate();

  async function entrar() {
    try {
      await signInWithEmailAndPassword(auth, email, senha);
      navigate("/principal");
    } catch (erro) {
      setMensagem("Usuário ou senha incorretos!");
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Login</h1>
      <br />
      <input placeholder="E-mail" type="email" onChange={(e) => setEmail(e.target.value)} /><br /><br />
      <input placeholder="Senha" type="password" onChange={(e) => setSenha(e.target.value)} /><br /><br />
      <button onClick={entrar}>Acessar</button>
      <br /><br />
      <label>{mensagem}</label>
    </div>
  );
}

export default Login;