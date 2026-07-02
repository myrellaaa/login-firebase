import { useState } from "react";
import { createUserWithEmailAndPassword } from "firebase/auth";
import { doc, setDoc } from "firebase/firestore";
import { auth, db } from "../firebase";
import { useNavigate } from "react-router-dom";

function Cadastro() {
  const [email, setEmail] = useState("");
  const [senha, setSenha] = useState("");
  const [nome, setNome] = useState("");
  const [sobrenome, setSobrenome] = useState("");
  const [nascimento, setNascimento] = useState("");
  const [mensagem, setMensagem] = useState("");
  const navigate = useNavigate();

  async function cadastrar() {
    try {
      const resultado = await createUserWithEmailAndPassword(auth, email, senha);
      const uid = resultado.user.uid;

      await setDoc(doc(db, "usuarios", uid), {
        uid: uid,
        nome: nome,
        sobrenome: sobrenome,
        nascimento: nascimento,
        email: email
      });

      setMensagem("Cadastro realizado com sucesso!");
      navigate("/login");
    } catch (erro) {
      setMensagem("Erro ao cadastrar: " + erro.message);
    }
  }

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Cadastro</h1>
      <br />
      <input placeholder="Nome" onChange={(e) => setNome(e.target.value)} /><br /><br />
      <input placeholder="Sobrenome" onChange={(e) => setSobrenome(e.target.value)} /><br /><br />
      <input placeholder="E-mail" type="email" onChange={(e) => setEmail(e.target.value)} /><br /><br />
      <input placeholder="Senha" type="password" onChange={(e) => setSenha(e.target.value)} /><br /><br />
      <input placeholder="Data de nascimento" type="date" onChange={(e) => setNascimento(e.target.value)} /><br /><br />
      <button onClick={cadastrar}>Cadastrar</button>
      <br /><br />
      <label>{mensagem}</label>
    </div>
  );
}

export default Cadastro;