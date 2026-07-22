// === Dark / Light Mode ===
const btn = document.getElementById("darkModeBtn");

btn.addEventListener("click", () => {
  document.body.classList.toggle("dark-mode");
});


const modeBtn = document.getElementById("mode-btn");

modeBtn.addEventListener("click", () => {
    document.body.classList.toggle("dark-mode");

    // تغيّر نص الزر
    if (document.body.classList.contains("dark-mode")) {
        modeBtn.textContent = "Light Mode";
    } else {
        modeBtn.textContent = "Dark Mode";
    }
});


// === Read More / Read Less ===
const readMoreBtn = document.getElementById("read-more-btn");
const hiddenText = document.getElementById("hidden-text");

readMoreBtn.addEventListener("click", () => {
    hiddenText.classList.toggle("show");

    if (hiddenText.classList.contains("show")) {
        readMoreBtn.textContent = "Read Less";
    } else {
        readMoreBtn.textContent = "Read More";
    }
});


// === تفاعل بسيط مع زر معيّن (مثال) ===
const alertBtn = document.getElementById("alert-btn");

alertBtn.addEventListener("click", () => {
    alert("تم الضغط على الزر بنجاح!");
});

const categoryFilter = document.getElementById("categoryFilter");
categoryFilter.addEventListener("change", function () {
  const selected = this.value;
  const articles = document.querySelectorAll(".article");

  articles.forEach(article => {
    const category = article.dataset.category;
    article.style.display = (selected === "all" || category === selected) ? "block" : "none";
  });

  console.log("تم فلترة المقالات حسب:", selected);
});



searchInput.addEventListener("input", function () {
  const query = this.value.toLowerCase();
  const articles = document.querySelectorAll(".article");

  articles.forEach(article => {
    const content = article.textContent.toLowerCase();
    article.style.display = content.includes(query) ? "block" : "none";
  });

  console.log("نتائج البحث عن:", query);
});

const form = document.getElementById("myForm");
form.addEventListener("submit", function (e) {
  e.preventDefault();

  const name = document.getElementById("nameInput").value.trim();
  const email = document.getElementById("emailInput").value.trim();
  const message = document.getElementById("messageInput").value.trim();

  let hasError = false;

  if (name === "") {
    alert("يرجى إدخال الاسم");
    hasError = true;
  }

  if (email === "") {
    alert("يرجى إدخال البريد الإلكتروني");
    hasError = true;
  }

  if (message === "") {
    alert("يرجى كتابة الرسالة");
    hasError = true;
  }

  if (!hasError) {
    console.log("تم إرسال النموذج بنجاح:", { name, email, message });
    form.submit(); 
  } else {
    console.warn("فشل التحقق من النموذج");
  }
});
