document.getElementById('botonSaludo').addEventListener('click',function(){
    alert('¡Gracias por visitar nuestro sitio web!');
});

document.getElementById('formulario').addEventListener('submit',function(e){
    e.preventDefault();
    let nombre=document.getElementById('nombre').value;
    let correo=document.getElementById('correo').value;
    let mensaje=document.getElementById('mensaje').value;

    if(nombre===''||correo===''||mensaje===''){
        document.getElementById('resultado').textContent='Por favor completa todos los campos.';
        return;
    }

    document.getElementById('resultado').textContent='Mensaje enviado correctamente. Gracias '+nombre+'.';
    this.reset();
});