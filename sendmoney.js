$(document).ready(function () {

  const user = JSON.parse(localStorage.getItem("usuarioActivo"));
  if (!user) {
    window.location.href = "login.html";
    return;
  }

  $("#userName").text(user.nombre);

  let saldo = Number(localStorage.getItem("saldo")) || 0;
  $("#saldo").text(
    saldo.toLocaleString("es-CL", {
      style: "currency",
      currency: "CLP"
    })
  );

  $("#logoutBtn").on("click", function () {
    localStorage.removeItem("usuarioActivo");
    window.location.href = "login.html";
  });

  function showSendMoneyAlert(message, type = "success") {
    const alertHTML = `
      <div class="alert alert-${type} fade show mt-2" role="alert">
        ${message}
      </div>
    `;
    $("#sendMoneyAlertPlaceholder").html(alertHTML);

    setTimeout(() => {
      $(".alert").fadeOut(400, function () {
        $(this).remove();
      });
    }, 2000);
  }

  let contacts = JSON.parse(localStorage.getItem("contacts")) || [];

  function renderContacts(filter = "") {
    const list = $("#contactList");
    list.empty();

    contacts.forEach((c, index) => {
      if (
        filter &&
        !c.name.toLowerCase().includes(filter) &&
        !c.alias.toLowerCase().includes(filter)
      ) return;

      const li = $(`
        <li class="list-group-item list-group-item-action" data-index="${index}">
          ${c.name} (${c.alias}) - ${c.bank}
        </li>
      `);

      li.on("click", function () {
        $("#contactList li").removeClass("active");
        $(this).addClass("active");
        $("#sendMoneyBtn").show();
      });

      list.append(li);
    });

    if ($("#contactList li").length === 0) {
      list.append(
        '<li class="list-group-item text-muted">No hay contactos</li>'
      );
      $("#sendMoneyBtn").hide();
    }
  }

  renderContacts();

  $("#searchContact").on("input", function () {
    renderContacts($(this).val().toLowerCase());
    $("#sendMoneyBtn").hide();
  });

  $("#addContactBtn").on("click", function () {
    $("#addContactModal").css("display", "flex").hide().fadeIn();
  });

  $("#closeAddContact").on("click", function () {
    $("#addContactModal").fadeOut();
    $("#newContactForm")[0].reset();
  });

  $("#addContactModal").on("click", function (e) {
    if (e.target.id === "addContactModal") {
      $(this).fadeOut();
      $("#newContactForm")[0].reset();
    }
  });

  $("#newContactForm").on("submit", function (e) {
    e.preventDefault();

    const name = $("#contactName").val().trim();
    const cbu = $("#contactCBU").val().trim();
    const alias = $("#contactAlias").val().trim();
    const bank = $("#contactBank").val().trim();

    if (!name || !cbu || !alias || !bank) {
      showSendMoneyAlert("Todos los campos son obligatorios", "danger");
      return;
    }

    if (!/^\d{10}$/.test(cbu)) {
      showSendMoneyAlert("El CBU debe tener 10 dígitos numéricos", "danger");
      return;
    }

    contacts.push({ name, cbu, alias, bank });
    localStorage.setItem("contacts", JSON.stringify(contacts));

    renderContacts();
    $("#newContactForm")[0].reset();
    $("#addContactModal").fadeOut();

    showSendMoneyAlert("Contacto agregado con éxito", "success");
  });

  $("#sendMoneyBtn").on("click", function () {
    const selectedIndex = $("#contactList li.active").data("index");

    if (selectedIndex === undefined) {
      showSendMoneyAlert("Selecciona un contacto primero", "danger");
      return;
    }

    const contact = contacts[selectedIndex];
    const amountStr = prompt(
      `Monto a enviar a ${contact.name} (${contact.alias})`,
      "0"
    );

    const amount = Number(amountStr);

    if (!amount || amount <= 0) {
      showSendMoneyAlert("Monto inválido", "danger");
      return;
    }

    if (amount > saldo) {
      showSendMoneyAlert("Saldo insuficiente", "danger");
      return;
    }

    saldo -= amount;
    localStorage.setItem("saldo", saldo);

    $("#saldo").text(
      saldo.toLocaleString("es-CL", {
        style: "currency",
        currency: "CLP"
      })
    );

    let transactions = JSON.parse(localStorage.getItem("transactions")) || [];
    transactions.push({
      type: "send",
      amount: amount,
      date: new Date().toLocaleString("es-CL",{
        day: "2-digit",
        month: "2-digit",
        year: "numeric",
        hour: "2-digit",
        minute: "2-digit",
        hour12: false
      }),
      description: `Envío a ${contact.name}`
    });
    localStorage.setItem("transactions", JSON.stringify(transactions));

    showSendMoneyAlert(
      `Se enviaron ${amount.toLocaleString("es-CL", {
        style: "currency",
        currency: "CLP"
      })} a ${contact.name}`,
      "success"
    );

    $("#contactList li").removeClass("active");
    $("#sendMoneyBtn").hide();
  });

});

 $("#backMenuBtn").on("click", function (){
        window.location.href="menu.html";
  });

