"use strict";

const form = document.getElementById("formlich");
const inputNgay = document.getElementById("nhap-ngay");
const inputThang = document.getElementById("nhap-thang");
const inputNam = document.getElementById("nhap-nam");
const thongBaoLoi = document.getElementById("thong-bao-loi");

const elNam = document.getElementById("nam");
const elThang = document.getElementById("thang");
const elNgay = document.getElementById("ngay");
const elThu = document.getElementById("thu");
const elChao = document.getElementById("loi-chao");

const dinhDangThu = new Intl.DateTimeFormat("vi-VN", { weekday: "long" });

// Tạo Date đúng cho cả năm < 100 và kiểm tra ngày có tồn tại không
function taoNgay(nam, thang, ngay) {
  const d = new Date(2000, 0, 1);
  d.setFullYear(nam, thang - 1, ngay); // tháng tính từ 0
  const hopLe =
    d.getFullYear() === nam &&
    d.getMonth() === thang - 1 &&
    d.getDate() === ngay;
  return hopLe ? d : null;
}

function vietHoaMoiTu(chuoi) {
  return chuoi.replace(/(^|\s)\S/g, (kiTu) => kiTu.toUpperCase());
}

function hienThiLoiChao() {
  const gio = new Date().getHours();
  let loiChao;
  if (gio < 12) {
    loiChao = "Chào buổi sáng!";
  } else if (gio < 18) {
    loiChao = "Chào buổi chiều!";
  } else {
    loiChao = "Chào buổi tối!";
  }
  elChao.textContent = loiChao;
}

function inLich(nam, thang, ngay) {
  const d = taoNgay(nam, thang, ngay);
  if (!d) {
    thongBaoLoi.textContent = "Ngày không hợp lệ, vui lòng kiểm tra lại.";
    return;
  }
  thongBaoLoi.textContent = "";
  elNam.textContent = nam;
  elThang.textContent = "Tháng " + thang;
  elNgay.textContent = ngay;
  elThu.textContent = vietHoaMoiTu(dinhDangThu.format(d));
}

form.addEventListener("submit", function (event) {
  event.preventDefault();
  const ngay = parseInt(inputNgay.value, 10);
  const thang = parseInt(inputThang.value, 10);
  const nam = parseInt(inputNam.value, 10);

  if (Number.isNaN(ngay) || Number.isNaN(thang) || Number.isNaN(nam)) {
    thongBaoLoi.textContent = "Vui lòng nhập đủ Ngày, Tháng, Năm.";
    return;
  }
  inLich(nam, thang, ngay);
  hienThiLoiChao();
});

// Khi mở trang: hiển thị ngày hôm nay
(function khoiTao() {
  const homNay = new Date();
  inputNgay.value = homNay.getDate();
  inputThang.value = homNay.getMonth() + 1;
  inputNam.value = homNay.getFullYear();
  inLich(homNay.getFullYear(), homNay.getMonth() + 1, homNay.getDate());
  hienThiLoiChao();
})();
