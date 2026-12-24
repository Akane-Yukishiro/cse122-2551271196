const congGat = document.querySelector('.cong-gat');
const trangThai = document.querySelector('.trang-thai');

congGat.addEventListener('click', () => {
  // toggle trả về true nếu vừa thêm class "toi"
  const dangToi = document.body.classList.toggle('toi');

  congGat.setAttribute('aria-checked', dangToi);
  trangThai.textContent = dangToi
    ? 'Đây là giao diện ở chế độ TỐI (đang bật).'
    : 'Đây là giao diện ở chế độ SÁNG (đang tắt).';
});
