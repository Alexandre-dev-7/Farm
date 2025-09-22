import React, { useState } from 'react';
import { useHistory } from 'react-router-dom'; // Mudança aqui
import styles from './Login.module.css';

const Login = () => {
  const [usuario, setUsuario] = useState('');
  const [senha, setSenha] = useState('');
  const history = useHistory(); // Mudança aqui

  const handleSubmit = (event) => {
    event.preventDefault();
    console.log('Tentativa de login com:', { usuario, senha });
    history.push('/dashboard'); // Mudança aqui
  };

  // O resto do código continua igual...
  return (
    <div className={styles.loginContainer}>
      <div className={styles.loginBox}>
        <div className={styles.logo}>
          Farm<span>Key</span>
        </div>
        <p className={styles.subtitle}>Gestão gerencial da propriedade rural</p>
        <form onSubmit={handleSubmit}>
          <div className={styles.inputGroup}><label htmlFor="usuario">Usuário</label><input type="text" id="usuario" value={usuario} onChange={(e) => setUsuario(e.target.value)} placeholder="Digite seu usuário"/></div>
          <div className={styles.inputGroup}><label htmlFor="senha">Senha</label><input type="password" id="senha" value={senha} onChange={(e) => setSenha(e.target.value)} placeholder="Digite sua senha"/></div>
          <div className={styles.inputGroup}><label htmlFor="empresa">Empresa de Login</label><select id="empresa" defaultValue="todas"><option value="todas">Todas</option></select></div>
          <button type="submit" className={styles.loginButton}>Entrar no Sistema</button>
        </form>
      </div>
    </div>
  );
};

export default Login;