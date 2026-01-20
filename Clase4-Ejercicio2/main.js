const formulario = document.getElementById('formulario');

formulario.addEventListener('submit', function(event) {
    event.preventDefault();

    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;

    const errorEmail = document.getElementById('errorEmail');
    const errorPassword = document.getElementById('errorPassword');

    let formularioValido = true;

        // validar email
    if (!email.includes('@')) {
        errorEmail.textContent = 'El email debe contener @';
        formularioValido = false;
    }else{
        errorEmail.textContent = '';
    }

    // validar contraseña
    if (password.length < 6) {
        errorPassword.textContent = 'La contraseña debe tener al menos 6 caracteres';
        formularioValido = false;
    }else{
        errorPassword.textContent = '';
    }

    // si todo está bien
    if (formularioValido) {
        alert('Formulario enviado correctamente');
        formulario.reset();
    }
});

