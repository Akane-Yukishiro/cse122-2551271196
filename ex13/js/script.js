function hienThiSo(idChuc, idDonVi, n) {
  var chuc = Math.floor(n / 10); // chữ số hàng chục
  var donVi = n % 10;            // chữ số hàng đơn vị
  document.getElementById(idChuc).src = "images/0" + chuc + ".gif";
  document.getElementById(idDonVi).src = "images/0" + donVi + ".gif";
}

function loiChao(gio) {
  if (gio >= 5 && gio < 11) return "Chào buổi sáng";
  if (gio >= 11 && gio < 13) return "Chào buổi trưa";
  if (gio >= 13 && gio < 18) return "Chào buổi chiều";
  if (gio >= 18 && gio < 22) return "Chào buổi tối";
  return "Chúc ngủ ngon";
}

function capNhat() {
  var bayGio = new Date();
  var gio = bayGio.getHours();
  var phut = bayGio.getMinutes();
  var giay = bayGio.getSeconds();

  hienThiSo("gio-chuc", "gio-donvi", gio);
  hienThiSo("phut-chuc", "phut-donvi", phut);
  hienThiSo("giay-chuc", "giay-donvi", giay);

  document.getElementById("loi-chao").textContent = loiChao(gio);
}

capNhat();                  
setInterval(capNhat, 1000);