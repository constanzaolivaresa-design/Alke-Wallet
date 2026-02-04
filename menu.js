$(document).ready(function () {

  const user = JSON.parse(localStorage.getItem("usuarioActivo"));
  if (!user) {
    window.location.href = "login.html";
    return;
  }
  $("#userName").text(user.nombre);

  let saldo = Number(localStorage.getItem("saldo")) || 0;
  $("#saldo").text(
    saldo.toLocaleString("es-CL", { style: "currency", currency: "CLP" })
  );

  function showMenuAlert(message, type = "info") {
    const alertHTML = `
      <div class="alert alert-${type} alert-dismissible fade show mt-2" role="alert">
        ${message}
      </div>`;
    $("#menuAlertPlaceholder").html(alertHTML);
  }

  $("#btnDepositar").on("click", function () {
    showMenuAlert("Redirigiendo a depositar...", "info");
    setTimeout(() => {
      window.location.href = "deposit.html";
    }, 1200);
  });

  $("#btnEnviar").on("click", function () {
    showMenuAlert("Redirigiendo a enviar dinero...", "info");
    setTimeout(() => {
      window.location.href = "sendmoney.html";
    }, 1200);
  });

  $("#btnMovimientos").on("click", function () {
    showMenuAlert("Redirigiendo a últimos movimientos...", "info");
    setTimeout(() => {
      window.location.href = "transactions.html";
    }, 1200);
  });

  $("#logoutBtn").on("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "login.html";
  });
});