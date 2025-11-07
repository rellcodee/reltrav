// core modul untk db
import mysql from 'mysql2';
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',
    password: '',
    database: 'reltravel'
})

// db setup

db.connect((e) => {
    try {
        if(e) throw e;
        console.log('Koneksi ke database berhasil');

        db.query("CREATE DATABASE IF NOT EXISTS reltravel", (e) =>{
            if(e) throw e;
            console.log(`Database reltravel siap digunakan`);
        })
    }
    catch(e){
        console.error('Koneksi ke database gagal:', e.message);
    }
})

// pake db reltravel
db.changeUser({database : 'reltravel'}, (e) => {
    if(e) console.error('Gagal ganti database:', e.message);
    else console.log('Berhasil ganti database ke reltravel');
})

// db export
export default db;