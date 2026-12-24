const dongPhepTinh = document.querySelector('.phep-tinh');
const dongKetQua = document.querySelector('.ket-qua');

let bieuThuc = '';
let daTinh = false; // vừa bấm "=" xong

// Tính biểu thức mà không dùng eval()
function tinhBieuThuc(chuoi) {
  const tokens = chuoi.match(/\d+(\.\d*)?(e[+-]\d+)?|[+−×÷%()]/g) || [];
  let viTri = 0;

  // Phép cộng, trừ (ưu tiên thấp nhất)
  function tong() {
    let giaTri = tich();
    while (tokens[viTri] === '+' || tokens[viTri] === '−') {
      const dau = tokens[viTri++];
      const sau = tich();
      giaTri = dau === '+' ? giaTri + sau : giaTri - sau;
    }
    return giaTri;
  }

  // Phép nhân, chia
  function tich() {
    let giaTri = thuaSo();
    while (tokens[viTri] === '×' || tokens[viTri] === '÷') {
      const dau = tokens[viTri++];
      const sau = thuaSo();
      if (dau === '÷' && sau === 0) throw new Error('Không chia được cho 0');
      giaTri = dau === '×' ? giaTri * sau : giaTri / sau;
    }
    return giaTri;
  }

  // Số âm, số, ngoặc và %
  function thuaSo() {
    const token = tokens[viTri++];
    if (token === '−') return -thuaSo();

    let giaTri;
    if (token === '(') {
      giaTri = tong();
      if (tokens[viTri] === ')') viTri++; // thiếu ")" thì tự đóng
    } else {
      giaTri = Number(token);
    }
    if (Number.isNaN(giaTri)) throw new Error('Biểu thức chưa đúng');

    while (tokens[viTri] === '%') {
      viTri++;
      giaTri /= 100;
    }
    return giaTri;
  }

  const ketQua = tong();
  if (viTri < tokens.length || !Number.isFinite(ketQua)) {
    throw new Error('Biểu thức chưa đúng');
  }
  return Number(ketQua.toPrecision(12)); // để 0.1 + 0.2 ra 0.3
}

function capNhat(ketQua) {
  dongPhepTinh.textContent = bieuThuc.replace(/[+−×÷]/g, ' $& ');
  if (ketQua !== undefined) dongKetQua.textContent = ketQua;
  dongPhepTinh.scrollLeft = dongPhepTinh.scrollWidth;
}

function nhanPhim(phim) {
  if (phim === 'C') {
    bieuThuc = '';
    daTinh = false;
    capNhat('0');
    return;
  }

  if (phim === '=') {
    if (!bieuThuc) return;
    try {
      const ketQua = tinhBieuThuc(bieuThuc);
      capNhat(ketQua);
      bieuThuc = String(ketQua).replace(/^-/, '−');
      daTinh = true;
    } catch (loi) {
      dongKetQua.textContent = loi.message === 'Không chia được cho 0' ? 'Lỗi: chia 0' : 'Lỗi';
    }
    return;
  }

  // Sau khi có kết quả, bấm số mới thì bắt đầu phép tính mới
  if (daTinh && /[\d.(]/.test(phim)) bieuThuc = '';
  daTinh = false;

  const cuoi = bieuThuc.slice(-1);
  const sauGiaTri = /[\d.)%]/.test(cuoi); // ký tự cuối kết thúc một giá trị

  if (phim === '()') {
    const soMo = bieuThuc.split('(').length - bieuThuc.split(')').length;
    if (soMo > 0 && sauGiaTri) bieuThuc += ')';
    else bieuThuc += sauGiaTri ? '×(' : '(';
  } else if (/\d/.test(phim)) {
    bieuThuc += (cuoi === ')' || cuoi === '%' ? '×' : '') + phim;
  } else if (phim === '.') {
    const soDangNhap = bieuThuc.match(/[\d.]*$/)[0];
    if (soDangNhap.includes('.')) return;
    if (cuoi === ')' || cuoi === '%') bieuThuc += '×';
    bieuThuc += soDangNhap ? '.' : '0.';
  } else if (phim === '%') {
    if (sauGiaTri) bieuThuc += '%';
  } else if (sauGiaTri) {
    bieuThuc += phim;
  } else if (phim === '−' && (cuoi === '' || cuoi === '(')) {
    bieuThuc += phim; // số âm
  } else if (/[+−×÷]/.test(cuoi)) {
    const truoc = bieuThuc.slice(0, -1);
    // đổi dấu phép tính, không để "×" hay "÷" đứng đầu
    if (/[\d.)%]$/.test(truoc) || phim === '−') bieuThuc = truoc + phim;
  }
  capNhat();
}

document.querySelector('.luoiphim').addEventListener('click', (e) => {
  const nut = e.target.closest('button');
  if (nut) nhanPhim(nut.dataset.key);
});

// Hỗ trợ bàn phím máy tính
const phimTat = {
  '*': '×', '/': '÷', '-': '−', ',': '.',
  '(': '()', ')': '()',
  Enter: '=', Escape: 'C'
};

document.addEventListener('keydown', (e) => {
  if (e.ctrlKey || e.metaKey || e.altKey) return;

  if (e.key === 'Backspace') {
    bieuThuc = bieuThuc.slice(0, -1);
    daTinh = false;
    capNhat(bieuThuc ? undefined : '0');
    return;
  }

  const phim = phimTat[e.key] || e.key;
  if (/^([\d.+%=C÷×−]|\(\))$/.test(phim)) {
    e.preventDefault(); // tránh Enter bấm lại nút đang được chọn
    nhanPhim(phim);
  }
});
