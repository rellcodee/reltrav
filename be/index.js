import fs from 'fs';
import http from 'http';
import querystring from 'querystring';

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
      const data = querystring.parse(body); // ubah dari string ke object

      console.log("Data diterima dari form:", data);

      res.writeHead(200, { "Content-Type": "application/json"});
      res.end(JSON.stringify({ username: data.username }));

      // cek path db
    if(!fs.existsSync('./db')){
      fs.mkdirSync('./db');
    }
    const filePath = './db/data.json';
    
    if(!fs.existsSync(filePath)){
      fs.writeFileSync(filePath, "[]");
    }
    let user = JSON.parse(fs.readFileSync(filePath, 'utf-8'));
   
    // simpan data ke file
    user.push(data);
    fs.writeFileSync(filePath, JSON.stringify(user, null, 1));
    
    });

    
  } else {
    res.writeHead(404);
    res.end("<h1>404 Not Found</h1>");
  }
});

server.listen(3000, () => {
  console.log('Server berjalan di http://localhost:3000');
})

