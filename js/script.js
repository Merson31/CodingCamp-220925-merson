document.addEventListener("DOMContentLoaded", () => {
  const nameSpan = document.getElementById("user-name");
  const commaSpan = document.getElementById("greeting-comma");

  if (nameSpan && commaSpan) {
    const inputName = window.prompt(
      "Halo! Masukkan nama Anda untuk ditampilkan:",
      ""
    );

    if (inputName !== null) {
      const trimmed = inputName.trim();
      if (trimmed.length > 0) {
        nameSpan.textContent = trimmed;
        commaSpan.style.display = "";
      } else {
        nameSpan.textContent = "";
        commaSpan.style.display = "none";
      }
    } else {
      nameSpan.textContent = "";
      commaSpan.style.display = "none";
    }
  }

  const navToggle = document.getElementById("nav-toggle");
  const mobileMenu = document.getElementById("mobile-menu");
  const iconOpen = document.getElementById("icon-open");
  const iconClose = document.getElementById("icon-close");

  if (navToggle && mobileMenu && iconOpen && iconClose) {
    navToggle.addEventListener("click", () => {
      const isHidden = mobileMenu.classList.contains("hidden");
      if (isHidden) {
        mobileMenu.classList.remove("hidden");
        navToggle.setAttribute("aria-expanded", "true");
        iconOpen.classList.add("hidden");
        iconClose.classList.remove("hidden");
      } else {
        mobileMenu.classList.add("hidden");
        navToggle.setAttribute("aria-expanded", "false");
        iconOpen.classList.remove("hidden");
        iconClose.classList.add("hidden");
      }
    });

    mobileMenu.querySelectorAll("a").forEach((a) =>
      a.addEventListener("click", () => {
        mobileMenu.classList.add("hidden");
        navToggle.setAttribute("aria-expanded", "false");
        iconOpen.classList.remove("hidden");
        iconClose.classList.add("hidden");
      })
    );
  }

  const footerYear = document.getElementById("footer-year");
  if (footerYear) footerYear.textContent = new Date().getFullYear();

  const form = document.getElementById("contact-form");
  const submissions = document.getElementById("submissions");

  const errName = document.getElementById("err-name");
  const errBirthdate = document.getElementById("err-birthdate");
  const errGender = document.getElementById("err-gender");
  const errMessage = document.getElementById("err-message");

  if (form && submissions) {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      [errName, errBirthdate, errGender, errMessage].forEach((el) => {
        if (el) {
          el.classList.add("hidden");
          el.textContent = "";
        }
      });

      const name = form.name.value.trim();
      const birthdate = form.birthdate.value;
      const gender = (form.gender.value || "").trim();
      const message = form.message.value.trim();

      let hasError = false;
      if (!name || name.length < 2) {
        if (errName) {
          errName.textContent = "Nama minimal 2 karakter.";
          errName.classList.remove("hidden");
        }
        hasError = true;
      }
      if (!birthdate) {
        if (errBirthdate) {
          errBirthdate.textContent = "Tanggal lahir harus diisi.";
          errBirthdate.classList.remove("hidden");
        }
        hasError = true;
      }
      if (!gender) {
        if (errGender) {
          errGender.textContent = "Pilih jenis kelamin.";
          errGender.classList.remove("hidden");
        }
        hasError = true;
      }
      if (!message || message.length < 3) {
        if (errMessage) {
          errMessage.textContent = "Pesan minimal 3 karakter.";
          errMessage.classList.remove("hidden");
        }
        hasError = true;
      }
      if (hasError) return;

      function calcAge(birth) {
        const b = new Date(birth);
        const today = new Date();
        let age = today.getFullYear() - b.getFullYear();
        const m = today.getMonth() - b.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < b.getDate())) age--;
        return age;
      }
      const age = calcAge(birthdate);

      const card = document.createElement("article");
      card.className = "bg-white border rounded-lg p-4 shadow-sm card-enter";
      const initials = getInitials(name);
      const avatarColor = pickGradient(initials);
      card.innerHTML = `
        <div class="flex items-start gap-4">
          <div class="sub-avatar" style="background: ${avatarColor}; color: white; font-size:20px;">
            ${initials}
          </div>
          <div class="flex-1">
            <div class="flex items-center justify-between gap-3">
              <div>
                <h4 class="font-semibold text-slate-800">${escapeHtml(
                  name
                )}</h4>
                <div class="text-xs text-slate-500">Umur: ${age} tahun · Jenis Kelamin: ${escapeHtml(
        gender
      )}</div>
              </div>
              <div class="text-xs text-slate-400">${new Date().toLocaleString()}</div>
            </div>
            <p class="mt-3 text-slate-700">${nl2br(escapeHtml(message))}</p>
            <div class="mt-4 flex gap-2">
              <button class="btn-copy px-3 py-1 border rounded text-sm">Copy</button>
              <button class="btn-remove px-3 py-1 border rounded text-sm">Remove</button>
            </div>
          </div>
        </div>
      `;

      submissions.prepend(card);

      requestAnimationFrame(() => card.classList.add("card-enter-active"));
      setTimeout(
        () => card.classList.remove("card-enter", "card-enter-active"),
        400
      );

      const btnCopy = card.querySelector(".btn-copy");
      const btnRemove = card.querySelector(".btn-remove");
      if (btnCopy) {
        btnCopy.addEventListener("click", () => {
          const payload = `Name: ${name}\nBirthdate: ${birthdate}\nGender: ${gender}\nMessage: ${message}`;
          navigator.clipboard
            ?.writeText(payload)
            .then(() => flashButton(btnCopy, "Copied!"))
            .catch(() => flashButton(btnCopy, "Failed"));
        });
      }
      if (btnRemove) btnRemove.addEventListener("click", () => card.remove());

      form.reset();
    });
  }

  function getInitials(fullName) {
    const parts = fullName.split(" ").filter(Boolean);
    if (parts.length === 0) return "U";
    if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
    return (parts[0][0] + parts[1][0]).toUpperCase();
  }

  function pickGradient(str) {
    const colors = [
      "linear-gradient(135deg,#06b6d4,#3b82f6)",
      "linear-gradient(135deg,#60a5fa,#06b6d4)",
      "linear-gradient(135deg,#7c3aed,#06b6d4)",
      "linear-gradient(135deg,#06b6d4,#0ea5e9)",
      "linear-gradient(135deg,#06b6d4,#06b6d4)",
    ];
    let sum = 0;
    for (let i = 0; i < str.length; i++) sum += str.charCodeAt(i);
    return colors[sum % colors.length];
  }

  function escapeHtml(unsafe) {
    return unsafe
      .replaceAll("&", "&amp;")
      .replaceAll("<", "&lt;")
      .replaceAll(">", "&gt;")
      .replaceAll('"', "&quot;")
      .replaceAll("'", "&#039;");
  }

  function nl2br(s) {
    return s.replace(/\n/g, "<br/>");
  }

  function flashButton(btn, text) {
    const original = btn.textContent;
    btn.textContent = text;
    btn.disabled = true;
    setTimeout(() => {
      btn.textContent = original;
      btn.disabled = false;
    }, 1200);
  }
});
