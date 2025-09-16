const container = document.querySelector(".container");
const btn = document.getElementById("btn");

const content = document.querySelector(".popup .content");
btn.addEventListener("click", () => {
    const username = document.querySelector(".username").value;
    const pass = document.querySelector(".pw").value;
    
    const form = document.querySelector('form');
    form.addEventListener('submit', (e) => {
     e.preventDefault();               // cegah default submit
    if (!form.checkValidity()) {      // cek validitas
    form.reportValidity();          // tampilkan pesan validasi native
    return;
  }
  // valid -> tampilkan popup / lanjut step
  else {

    content.classList.add('active');
    container.classList.add('blur');
    content.innerHTML = `
    <i class="fa-regular fa-circle-xmark"></i>
    <h1 class="contenttext">Hello ${username}, Welcome</h1>
    <h2 class="contenttext">your password is ${pass}</h2>
    <h3 class="contenttext">your account has been recorded</h3>
    `;

}const close = document.querySelector(".content i");
    close.addEventListener("click", ()=> {
    content.classList.remove('active');
    container.classList.remove("blur")
})
});


    
})




