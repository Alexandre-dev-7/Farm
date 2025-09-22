import React from 'react';
import styles from './Dashboard.module.css';

const Sidebar = () => {
  const menuItems = [
    'Arquivo', 'Entradas', 'Estoques', 'Compras', 'Frotas/Implemento',
    'Apontamento', 'Vendas', 'Agrícola', 'Imobilizado', 'Relatórios',
    'Utilitários', 'Ajuda', 'Finalizar'
  ];

  return (
    <nav className={styles.sidebar}>
      <div className={styles.logo}>
        Farm<span>Key</span>
      </div>
      <ul className={styles.menuList}>
        {menuItems.map((item) => (
          <li key={item}>
            <a href="#">{item}</a>
          </li>
        ))}
      </ul>
    </nav>
  );
};

const Dashboard = () => {
  return (
    <div className={styles.dashboardLayout}>
      <Sidebar />
      <div className={styles.mainContent}>
        <header className={styles.header}>
          <div className={styles.headerInfo}>
            <h1>Bem-vindo ao FarmKey</h1>
            <p>Sua fazenda na palma da sua mão</p>
          </div>
          <div className={styles.userInfo}>
            <span>Empresa: EMPRESA TESTE PARA PROJETO</span>
            <span>Usuário: PROJETO</span>
          </div>
        </header>
        <main className={styles.contentArea}>
          <div className={styles.welcomeCard}>
            <h2>Gestão Simplificada</h2>
            <p>Selecione uma opção no menu ao lado para começar.</p>
          </div>
        </main>
      </div>
    </div>
  );
};

export default Dashboard;