$(document).ready(function () {

  const user = JSON.parse(localStorage.getItem("usuarioActivo"));
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  $("#userName").text(user.nombre);

  $("#logoutBtn").on("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "login.html";
  });

  let transactions = JSON.parse(localStorage.getItem("transactions")) || [];

  function showTransactions(filter) {
    const list = $("#transactionList");
    list.empty();

    let filtered = transactions;

    if (filter !== "all") {
      filtered = transactions.filter(t => t.type === filter);
    }

    if (filtered.length === 0) {
      list.append(`
        <li class="list-group-item text-muted text-center">
          No hay movimientos registrados
        </li>
      `);
      return;
    }

    filtered.forEach(t => {
      list.append(`
        <li class="list-group-item d-flex justify-content-between align-items-center">
          <div>
            <strong>${getTransactionType(t.type)}</strong><br>
            <small class="text-muted">${t.description} · ${t.date}</small>
          </div>
          <span>$${t.amount.toLocaleString("es-CL")}</span>
        </li>
      `);
    });
  }

  function getTransactionType(type) {
    switch (type) {
      case "deposit":
        return "Depósito";
      case "send":
        return "Transferencia enviada";
      case "received":
        return "Transferencia recibida";
      default:
        return "Movimiento";
    }
  }

  $("#filterType").on("change", function () {
    showTransactions($(this).val());
  });

  $("#backMenuBtn").on("click", function () {
    window.location.href = "menu.html";
  });

  showTransactions("all");

});






