
import http from 'http';
import db from './config/database.js';
import './models/model.js';


const server = http.createServer((req, res) => {

  console.log("URL diminta:", req.url);
  console.log("Method:", req.method);

  if (req.url === "/submit" && req.method === "POST") {
    let body = "";
res.setHeader('Access-Control-Allow-Origin', 'http://127.0.0.1:5500');
    // kumpulin data yang dikirim form
    req.on("data", chunk => {
      body += chunk.toString();
    });

    // setelah semua data diterima
  
    req.on("end", () => {
      // const data = querystring.parse(body); // ubah dari string ke object
      const params = new URLSearchParams(body);
      const username = params.get("username");
      const password = params.get("password");

      db.query(
        "INSERT INTO usersf (username, password) VALUES (?, ?)",
        [username, password],
        (err) => {
          if (err) {    
            console.error("Gagal insert data:", err.message);
            res.writeHead(500, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ message: "Gagal insert data" }));
          } else {
            console.log("Data berhasil disimpan!");
            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify({ username, password }));
          }
        }
      )
      // console.log("Data diterima dari form:", data);

      // res.writeHead(200, { "Content-Type": "application/json"});
      // res.end(JSON.stringify({ username: data.username, password: data.password }));

      // cek path db
    // if(!fs.existsSync('./mamat')){
    //   fs.mkdirSync('./mamat');
    // }
    // const filePath = './mamat/din.json';
    
    // if(!fs.existsSync(filePath)){
    //   fs.writeFileSync(filePath, "[]");
    // }
    // let user = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
   
    // // simpan data ke file
    // user.push(data);
    // fs.writeFileSync(filePath, JSON.stringify(user, null, 1));
    
    });

    
  } else {
    res.writeHead(404);
    res.end("<h1>404 Not Found</h1>");
  }
});

server.listen(3000, () => {
  console.log('Server berjalan di http://localhost:3000');
})

