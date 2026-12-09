const { Pool } = require("pg");
try {
  const u = new URL(process.env.DATABASE_URL);
  console.log("Host do banco:", u.hostname);
} catch (e) {
  console.log("DATABASE_URL inválida ou vazia");
}

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
  ssl:
    process.env.DATABASE_URL && !process.env.DATABASE_URL.includes("localhost")
      ? { rejectUnauthorized: false }
      : false,
});

// Cria a tabela de sugestões, se ainda não existir
async function iniciarBanco() {
  await pool.query(`
        CREATE TABLE IF NOT EXISTS sugestoes (
            id SERIAL PRIMARY KEY,
            nome VARCHAR(100) NOT NULL DEFAULT 'Anônimo',
            nome_local VARCHAR(150) NOT NULL,
            endereco VARCHAR(200) NOT NULL,
            tipos VARCHAR(200),
            criado_em TIMESTAMPTZ NOT NULL DEFAULT NOW()
        )
    `);
  // Protege a tabela contra acesso pela API pública do Supabase
  await pool.query("ALTER TABLE sugestoes ENABLE ROW LEVEL SECURITY");
  console.log("Banco de dados conectado, Bem vindo Belchior Neto");
}

module.exports = { pool, iniciarBanco };
