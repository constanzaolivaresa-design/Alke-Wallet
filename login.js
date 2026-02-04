$(document).ready(function () {

  $("#openRegister").on("click", function (e) {
    e.preventDefault();
    $("#registerModal").fadeIn();
  });

  $("#closeRegister").on("click", function () {
    $("#registerModal").fadeOut();
  });

  $("#registerModal").on("click", function (e) {
    if (e.target.id === "registerModal") {
      $(this).fadeOut();
    }
  });

  $("#registerForm").on("submit", function (e) {
    e.preventDefault();

    const nombre = $("#regNombre").val().trim();
    const email = $("#regEmail").val().trim();
    const password = $("#regPassword").val();
    const confirm = $("#regConfirm").val();

    $("#registerAlertPlaceholder").html("");

    if (!nombre || !email || !password || !confirm) {
      mostrarRegisterAlert("Todos los campos son obligatorios", "danger");
      return;
    }

    if (password !== confirm) {
      mostrarRegisterAlert("Las contraseñas no coinciden", "danger");
      return;
    }

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];
    const existe = usuarios.find(u => u.email === email);

    if (existe) {
      mostrarRegisterAlert("El correo ya está registrado", "danger");
      return;
    }

    usuarios.push({ nombre, email, password });
    localStorage.setItem("usuarios", JSON.stringify(usuarios));

    mostrarRegisterAlert("Cuenta creada con éxito", "success");

    $("#registerForm")[0].reset();

    setTimeout(() => {
      $("#registerModal").fadeOut();
      $("#registerAlertPlaceholder").html("");
    }, 1500);
  });


  $("#loginForm").on("submit", function (e) {
    e.preventDefault();

    const email = $("#loginEmail").val().trim();
    const password = $("#loginPassword").val();

    $("#loginAlertPlaceholder").html("");

    let usuarios = JSON.parse(localStorage.getItem("usuarios")) || [];

    const usuario = usuarios.find(
      u => u.email === email && u.password === password
    );

    if (!usuario) {
      mostrarLoginAlert("Correo o contraseña incorrectos", "danger");
      return;
    }

    mostrarLoginAlert("Ingreso exitoso ✔", "success");

    localStorage.setItem("usuarioActivo", JSON.stringify(usuario));

    setTimeout(() => {
      window.location.href = "menu.html";
    }, 1200);
  });

});

function mostrarRegisterAlert(mensaje, tipo = "danger") {
  const alertHTML = `
    <div class="alert alert-${tipo} small-alert text-center mt-2">
      ${mensaje}
      
    </div>`;
  $("#registerAlertPlaceholder").html(alertHTML);
  setTimeout(() => {
    $(".alert").fadeOut(400, function(){
      $(this).remove();
    });
  }, 2000);
}

function mostrarLoginAlert(mensaje, tipo = "danger") {
  const alertHTML = `
    <div class="alert alert-${tipo} alert-dismissible fade show mt-2" role="alert">
      ${mensaje}
    </div>`;
  $("#loginAlertPlaceholder").html(alertHTML);
  setTimeout(() => {
    $(".alert").fadeOut(400, function(){
      $(this).remove();
    });
  }, 2000);
}