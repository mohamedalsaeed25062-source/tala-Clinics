document.addEventListener('DOMContentLoaded', () => {
  const toggleBtn = document.getElementById('theme-toggle');
  const toggleThumb = document.getElementById('toggle-thumb');
  const sunIcon = document.getElementById('sun-icon');
  const moonIcon = document.getElementById('moon-icon');
  const html = document.documentElement;
  const body = document.body;

  function applyTheme(isDark) {
    if (isDark) {
      html.classList.add('dark');
      
      body.style.backgroundColor = '#0f172a';
      body.style.color = '#f8fafc';

      toggleBtn.style.backgroundColor = '#1e293b';
      toggleBtn.style.borderColor = '#475569';
      toggleThumb.style.backgroundColor = '#0f172a';
      toggleThumb.style.borderColor = '#475569';
      toggleThumb.style.marginLeft = 'auto';

      sunIcon.style.display = 'none';
      moonIcon.style.display = 'block';
    } else {
      html.classList.remove('dark');
      
      body.style.backgroundColor = '#ffffff';
      body.style.color = '#0f172a';

      toggleBtn.style.backgroundColor = '#f0f9ff';
      toggleBtn.style.borderColor = '#cbd5e1';
      toggleThumb.style.backgroundColor = '#ffffff';
      toggleThumb.style.borderColor = '#e2e8f0';
      toggleThumb.style.marginLeft = '0px';

      moonIcon.style.display = 'none';
      sunIcon.style.display = 'block';
    }
  }

  let isDarkMode = localStorage.getItem('theme') === 'dark';
  applyTheme(isDarkMode);

  toggleBtn.addEventListener('click', () => {
    isDarkMode = !isDarkMode;
    localStorage.setItem('theme', isDarkMode ? 'dark' : 'light');
    applyTheme(isDarkMode);
  });
});





let form = document.getElementById("myForm");

form.addEventListener("submit", function (e) {
  e.preventDefault();

  let fname = document.getElementById("fname");
  let lname = document.getElementById("lname");
  let email = document.getElementById("email");
  let phone = document.getElementById("phone");
  let subject = document.getElementById("subject");
  let message = document.getElementById("message");

  let isValid = true;

  if (fname.value.trim() == "") {
    document.getElementById("fnameErr").innerText = "Please enter your first name";
    fname.style.borderColor = "red";
    isValid = false;
  } else {
    document.getElementById("fnameErr").innerText = "";
    fname.style.borderColor = "#d1d5db";
  }

  if (lname.value.trim() == "") {
    document.getElementById("lnameErr").innerText = "Please enter your last name";
    lname.style.borderColor = "red";
    isValid = false;
  } else {
    document.getElementById("lnameErr").innerText = "";
    lname.style.borderColor = "#d1d5db";
  }

  if (email.value.trim() == "" || !email.value.includes("@") || !email.value.includes(".")) {
    document.getElementById("emailErr").innerText = "Please enter a valid email";
    email.style.borderColor = "red";
    isValid = false;
  } else {
    document.getElementById("emailErr").innerText = "";
    email.style.borderColor = "#d1d5db";
  }

  if (phone.value.trim() == "" || isNaN(phone.value) || phone.value.length < 10) {
    document.getElementById("phoneErr").innerText = "Please enter a valid phone number";
    phone.style.borderColor = "red";
    isValid = false;
  } else {
    document.getElementById("phoneErr").innerText = "";
    phone.style.borderColor = "#d1d5db";
  }

  if (subject.value.trim() == "") {
    document.getElementById("subjectErr").innerText = "Subject is required";
    subject.style.borderColor = "red";
    isValid = false;
  } else {
    document.getElementById("subjectErr").innerText = "";
    subject.style.borderColor = "#d1d5db";
  }

  if (message.value.trim().length < 10) {
    document.getElementById("messageErr").innerText = "Message must be at least 10 characters";
    message.style.borderColor = "red";
    isValid = false;
  } else {
    document.getElementById("messageErr").innerText = "";
    message.style.borderColor = "#d1d5db";
  }

  if (isValid) {
    document.getElementById("doneMsg").classList.remove("hidden");
    form.reset();
  }
});
ذ



