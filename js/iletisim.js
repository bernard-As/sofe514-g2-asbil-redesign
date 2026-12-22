/* Contact form: checking the fields
   ---------------------------------------------------------------
   This prototype has no server (GitHub Pages only serves files), so the
   form checks what was typed but does not send anything. It says so.

   Accessible error handling:
   1. Each wrong field gets aria-invalid="true" and a message under it.
      The message is tied to the field with aria-describedby, so a screen
      reader reads it when the field is focused.
   2. A summary box at the top lists every error as a link to its field,
      and receives focus so the visitor hears it straight away.
   3. Success is written into a role="status" box, which is announced. */

(function () {
  var form = document.getElementById("iletisim-formu");
  if (!form) return;

  form.noValidate = true; // we show our own messages instead of the browser's

  var summary = document.getElementById("hata-ozeti");
  var summaryTitle = document.getElementById("hata-baslik");
  var summaryList = document.getElementById("hata-listesi");
  var status = document.getElementById("form-durumu");

  // Messages in the page's language (<html lang="tr"> or "en").
  var en = document.documentElement.lang === "en";
  var say = en ? {
    ad: "Enter your first name.",
    soyad: "Enter your last name.",
    telefon: "Use only digits, spaces, brackets and + in the phone number.",
    eposta: "Enter a valid email address, for example name@example.com.",
    mesaj: "Enter your message (at least 10 characters).",
    errors: function (n) { return n === 1 ? "There is 1 error in the form" : "There are " + n + " errors in the form"; },
    ask: function (p) { return "Hello, I would like information about " + p + "."; },
    done: "Thank you, the form is filled in correctly. This is a student prototype, so your message was not sent. Please call the shop."
  } : {
    ad: "Adınızı yazın.",
    soyad: "Soyadınızı yazın.",
    telefon: "Telefon numarasında yalnızca rakam, boşluk, parantez ve + kullanın.",
    eposta: "Geçerli bir e-posta adresi yazın, örneğin ad@ornek.com.",
    mesaj: "Mesajınızı yazın (en az 10 karakter).",
    errors: function (n) { return "Formda " + n + " hata var"; },
    ask: function (p) { return "Merhaba, " + p + " hakkında bilgi almak istiyorum."; },
    done: "Teşekkürler, form doğru dolduruldu. Bu bir öğrenci prototipi olduğu için mesajınız gönderilmedi. Lütfen mağazayı telefonla arayın."
  };

  var rules = [
    { id: "ad", test: function (v) { return v.trim() !== ""; } },
    { id: "soyad", test: function (v) { return v.trim() !== ""; } },
    { id: "telefon", test: function (v) { return v.trim() === "" || /^[+0-9 ()-]{7,}$/.test(v.trim()); } },
    { id: "eposta", test: function (v) { return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v.trim()); } },
    { id: "mesaj", test: function (v) { return v.trim().length >= 10; } }
  ];
  rules.forEach(function (rule) { rule.message = say[rule.id]; });

  // "Bu ürünü sor" on the product page links here with ?urun=<product name>.
  var product = new URLSearchParams(window.location.search).get("urun");
  if (product) {
    document.getElementById("mesaj").value = say.ask(product);
  }

  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var errors = [];

    rules.forEach(function (rule) {
      var field = document.getElementById(rule.id);
      var error = document.getElementById(rule.id + "-hata");
      var ok = rule.test(field.value);
      field.setAttribute("aria-invalid", ok ? "false" : "true");
      error.textContent = ok ? "" : rule.message;
      error.hidden = ok;
      if (!ok) errors.push(rule);
    });

    if (errors.length > 0) {
      status.textContent = "";
      summaryTitle.textContent = say.errors(errors.length);
      summaryList.innerHTML = "";
      errors.forEach(function (rule) {
        var item = document.createElement("li");
        var link = document.createElement("a");
        link.href = "#" + rule.id;
        link.textContent = rule.message;
        item.appendChild(link);
        summaryList.appendChild(item);
      });
      summary.hidden = false;
      summary.focus();
      return;
    }

    summary.hidden = true;
    form.reset();
    status.textContent = say.done;
  });
})();
