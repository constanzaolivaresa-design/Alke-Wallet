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

  function showDepositAlert(message, type = "success") {
    const alertHTML = `
      <div class="alert alert-${type} fade show mt-2" role="alert">
        ${message}
      </div>`;
    $("#depositAlertPlaceholder").html(alertHTML);

    setTimeout(() => {
      $(".alert").fadeOut(400, function () {
        $(this).remove();
      });
    }, 2000);
  }

  $("#logoutBtn").on("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "login.html";
  });

  $("#depositForm").on("submit", function (e) {
    e.preventDefault();

    const amount = Number($("#depositAmount").val());

    if (!amount || amount <= 0) {
      showDepositAlert("Ingresa un monto válido", "danger");
      return;
    }

    saldo += amount;
    localStorage.setItem("saldo", saldo);
    $("#saldo").text(
      saldo.toLocaleString("es-CL", { style: "currency", currency: "CLP" })
    );

    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    transactions.push({
      type: "deposit",
      amount: amount,
      date: new Date().toLocaleString("es-CL",{
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }),
      description: "Depósito en cuenta"
    });
    localStorage.setItem("transactions", JSON.stringify(transactions));

    showDepositAlert(
      `Depósito de $${amount.toLocaleString("es-CL")} realizado con éxito`,
      "success"
    );

    $("#depositAmount").val("");

    setTimeout(() => {
      window.location.href = "menu.html";
    }, 2000);
  });

  $("#backMenuBtn").on("click", function () {
    window.location.href = "menu.html";
  });

});