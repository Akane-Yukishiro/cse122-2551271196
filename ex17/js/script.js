const form = document.querySelector('.thedk');
const hoTen = document.querySelector('#fullname');
const email = document.querySelector('#email');
const matKhau = document.querySelector('#password');
const xacNhan = document.querySelector('#confirm-password');
const thanhCong = document.querySelector('.thanh-cong');

// phần trước @, rồi tên miền có ít nhất một dấu chấm
const mauEmail = /^[^\s@]+@[^\s@.]+(\.[^\s@.]+)+$/;

// Mỗi hàm trả về lý do lỗi, chuỗi rỗng nghĩa là hợp lệ
function loiHoTen() {
  const giaTri = hoTen.value.trim();
  if (!giaTri) return 'Họ và tên không được để trống';
  if (giaTri.length < 2) return 'Họ và tên phải có ít nhất 2 ký tự';
  return '';
}

function loiEmail() {
  const giaTri = email.value.trim();
  if (!giaTri) return 'Email không được để trống';
  if (!giaTri.includes('@')) return 'Email không hợp lệ (thiếu @)';
  if (!mauEmail.test(giaTri)) return 'Email không hợp lệ (kiểm tra tên và tên miền)';
  return '';
}

function loiMatKhau() {
  return matKhau.value.length < 6 ? 'Mật khẩu phải có ít nhất 6 ký tự' : '';
}

function loiXacNhan() {
  if (!xacNhan.value) return 'Vui lòng nhập lại mật khẩu';
  return xacNhan.value !== matKhau.value ? 'Mật khẩu nhập lại không khớp' : '';
}

const cacTruong = [
  [hoTen, loiHoTen],
  [email, loiEmail],
  [matKhau, loiMatKhau],
  [xacNhan, loiXacNhan]
];

// Đổi màu viền và hiện thông báo dưới ô
function kiemTra(o, timLoi) {
  const loi = timLoi();
  const thongBao = o.nextElementSibling;

  o.className = loi ? 'loi' : 'ok';
  thongBao.className = loi ? 'tb loi' : 'tb ok';
  thongBao.textContent = loi ? '✗ ' + loi : '✓ Hợp lệ';
  return !loi;
}

cacTruong.forEach(([o, timLoi]) => {
  o.addEventListener('input', () => {
    thanhCong.textContent = '';
    kiemTra(o, timLoi);
    // sửa mật khẩu thì phải đối chiếu lại ô xác nhận
    if (o === matKhau && xacNhan.value) kiemTra(xacNhan, loiXacNhan);
  });
});

form.addEventListener('submit', (e) => {
  e.preventDefault();
  // map chạy hết cả 4 ô để mọi lỗi đều hiện ra
  const ketQua = cacTruong.map(([o, timLoi]) => kiemTra(o, timLoi));
  thanhCong.textContent = ketQua.every(Boolean) ? 'Đăng ký thành công!' : '';
});
