const container = document.querySelector(".container");
const btn = document.getElementById("btn");
const form = document.querySelector('form');

const content = document.querySelector(".popup .content");
form.addEventListener("submit", (e) => {
    
    e.preventDefault()
    const username = document.querySelector(".username").value;
    const pass = document.querySelector(".pw").value;
    
   const data = `username=${username}&password=${pass}`;
   fetch('http://localhost:3000/submit', {
    method: 'POST',
    headers: {
      'Content-Type': 'application/x-www-form-urlencoded',
    },
    body: data
   }
   ).then(response => response.json())
    .then(result => {
      const username = result.username;
      const password = result.password;
      
      console.log(result);
      content.classList.add('active');
      container.classList.add('blur');
      content.innerHTML = `
      <i class="fa-regular fa-circle-xmark"></i>
      <h1 class="contenttext">Your Login is Successful</h1>
      <h2 class="contenttext">Welcome, ${username}, ${password}</h2>
      `;
      hapusPopup();
     
 })
 .catch(error => {
      console.error('Error:', error);
      content.classList.add('active');
      container.classList.add('blur');
      content.innerHTML = `
       <i class="fa-regular fa-circle-xmark"></i>
      <h1 class="contenttext">Your Login is Failed</h1>
      <h2 class="contenttext">Please Try Again</h2>
      `;
      hapusPopup();
    });
    })

    
hapusPopup = () => {
  const close = document.querySelector(".content i");
       close.addEventListener("click", ()=> {
       content.classList.remove('active');
       container.classList.remove("blur");
})
}

//  content.classList.add('active');
//       container.classList.add('blur');
//       content.innerHTML = `
//       <i class="fa-regular fa-circle-xmark"></i>
//       <h3 class="contenttext">your account has been recorded</h3>
// content.classList.add('active');
//       container.classList.add('blur');
//       content.innerHTML = `
//       <i class="fa-regular fa-circle-xmark"></i>
//       <h3 class="contenttext">your account has been recorded</h3>
//       `;


 //    e.preventDefault();               // cegah default submit
  //   if (!form.checkValidity()) {      // cek validitas
  //   form.reportValidity();          // tampilkan pesan validasi native
  //   return;
  // }
  // valid -> tampilkan popup / lanjut step

  