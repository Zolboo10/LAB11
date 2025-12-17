function guestLogin() {
  document.getElementById("result").innerText =
    "Guest хэрэглэгчээр амжилттай нэвтэрлээ";
}

function showLogin() {
  document.getElementById("loginBox").classList.remove("hidden");
}

function login() {
  const user = document.getElementById("username").value;
  const pass = document.getElementById("password").value;

  if (user === "" || pass === "") {
    document.getElementById("result").innerText =
      "Нэр болон нууц үгээ оруулна уу";
    return;
  }

  document.getElementById("result").innerText =
    user + " хэрэглэгч амжилттай нэвтэрлээ";
}
