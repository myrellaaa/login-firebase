import { useEffect, useState } from "react";
import { doc, getDoc } from "firebase/firestore";
import { auth, db } from "../firebase";

function Principal() {
  const [usuario, setUsuario] = useState(null);

  useEffect(() => {
    async function buscarDados() {
      const user = auth.currentUser;
      if (user) {
        const docRef = doc(db, "usuarios", user.uid);
        const docSnap = await getDoc(docRef);
        if (docSnap.exists()) {
          setUsuario(docSnap.data());
        }
      }
    }
    buscarDados();
  }, []);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Página Principal</h1>
      <br />
      {usuario ? (
        <>
          <p><strong>Nome:</strong> {usuario.nome}</p>
          <p><strong>Sobrenome:</strong> {usuario.sobrenome}</p>
          <p><strong>Data de nascimento:</strong> {usuario.nascimento}</p>
        </>
      ) : (
        <p>Carregando dados...</p>
      )}
    </div>
  );
}

export default Principal;