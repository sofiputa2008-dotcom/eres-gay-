const btn_no = document.querySelector(".btnno");

function  btnsi() {
    alert("sabias que eres homoxesual");
    
}
function btnno() {
    alert("sabia que no eres homoxesual");
}
const boton = document.getElementById('botonLoco');

btn_no.addEventListener('mouseover', () => {
    
    const y = Math.floor(Math.random() * (window.innerWidth - btn_no.offsetWidth));
    const x= Math.floor(Math.random() * (window.innerHeight - btn_no.offsetHeight));

    
    btn_no.style.left = y + 'px';
    btn_no.style.top = x + 'px';
});