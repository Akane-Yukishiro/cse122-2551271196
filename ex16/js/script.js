const form = document.querySelector('.thanh-nhap');
const oNhap = form.querySelector('input');
const danhSach = document.querySelector('.danh-sach');
const chanTrang = document.querySelector('.chan-trang');

// Mảng trạng thái: nguồn dữ liệu duy nhất của ứng dụng
let congViec = [
  { ten: 'Đọc chương HTML5 cơ bản', done: true },
  { ten: 'Làm bài tập CSS Grid', done: false },
  { ten: 'Quay video OBS nộp bài', done: false }
];

// Vẽ lại danh sách theo mảng
function hienThi() {
  danhSach.innerHTML = '';

  congViec.forEach((viec, i) => {
    const li = document.createElement('li');
    li.dataset.viTri = i;
    if (viec.done) li.classList.add('done');

    const oKiem = document.createElement('button');
    oKiem.type = 'button';
    oKiem.className = 'o-kiem';
    oKiem.setAttribute('aria-label', 'Đánh dấu: ' + viec.ten);
    oKiem.setAttribute('aria-pressed', viec.done);

    const ten = document.createElement('span');
    ten.className = 'ten-viec';
    ten.textContent = viec.ten; // textContent để không bị chèn mã HTML (XSS)

    const nutXoa = document.createElement('button');
    nutXoa.type = 'button';
    nutXoa.className = 'nut-xoa';
    nutXoa.textContent = 'Xoá';

    li.append(oKiem, ten, nutXoa);
    danhSach.appendChild(li);
  });

  const conLai = congViec.filter((viec) => !viec.done).length;
  chanTrang.textContent = `Còn ${conLai} việc chưa hoàn thành`;
}

// Thêm việc mới (bấm nút hoặc nhấn Enter)
form.addEventListener('submit', (e) => {
  e.preventDefault(); // không tải lại trang
  const ten = oNhap.value.trim();
  if (!ten) return;
  congViec.push({ ten, done: false });
  oNhap.value = '';
  hienThi();
});

// Một sự kiện chung cho mọi dòng công việc
danhSach.addEventListener('click', (e) => {
  const li = e.target.closest('li');
  if (!li) return;
  const i = Number(li.dataset.viTri);

  if (e.target.classList.contains('nut-xoa')) {
    congViec.splice(i, 1);
  } else {
    congViec[i].done = !congViec[i].done;
  }
  hienThi();
});

hienThi();
