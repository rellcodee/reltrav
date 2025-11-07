import db from "../config/database.js";

db.query(
    `CREATE TABLE IF NOT EXISTS usersf (
    id INT AUTO_INCREMENT PRIMARY KEY,
    username VARCHAR(100) NOT NULL,
    password VARCHAR(100) NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
    )`, (e) => {    
        if(e) console.error('Gagal membuat tabel usersf:', e.message);
        else console.log('Tabel usersf siap digunakan');
    }
)

export default db;