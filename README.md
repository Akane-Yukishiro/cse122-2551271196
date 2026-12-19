[README.md](https://github.com/user-attachments/files/36581632/README.md)
# CSE122 - Bài tập Lập trình Web

Repository chứa các bài tập môn CSE122 (HTML, CSS, JavaScript cơ bản).

- Mã sinh viên: 2551271196
- Mỗi bài tập nằm trong một thư mục riêng `exNN` (ex01, ex02, ..., ex12, ...).

## Cấu trúc thư mục

```
cse122-2551271196/
├── README.md
├── ex01/
├── ...
└── ex30/
    ├── index.html
    ├── css/
    │   └── style.css
    ├── images/
    │   └── (ảnh dùng trong bài)
    └── js/
        └── script.js
```

## Vai trò từng tệp

| Tệp / thư mục | Nội dung |
|---|---|
| `index.html` | Trang chính của bài, chỉ chứa cấu trúc HTML |
| `css/style.css` | Toàn bộ CSS, nạp trong `<head>` bằng `<link>` |
| `js/script.js` | Toàn bộ JavaScript, nạp trước `</body>` bằng `<script src>` |
| `images/` | Ảnh và tài nguyên của bài |

## Cách chạy bài

1. Tải hoặc clone repository về máy.
2. Mở thư mục của bài cần xem, ví dụ `ex12/`.
3. Mở tệp `index.html` bằng trình duyệt (Chrome, Edge, Firefox...). Có thể bấm đúp vào tệp, hoặc dùng tiện ích Live Server trong VS Code.
4. Không cần cài thêm thư viện hay công cụ nào.

## Danh sách bài tập

Môn học gồm 30 bài, chia thành 4 chương.

### Chương 1: HTML5 cơ bản và thẻ ngữ nghĩa

| Bài | Thư mục | Nội dung |
|---|---|---|
| Bài 01 | `ex01/` | Trang thơ "Bốn mùa" |
| Bài 02 | `ex02/` | Quảng cáo tour du lịch "Hành trình Trung Hoa" |
| Bài 03 | `ex03/` | Trang giới thiệu Di sản Vịnh Hạ Long |
| Bài 04 | `ex04/` | Trang giới thiệu thành phố Đà Nẵng |
| Bài 05 | `ex05/` | Trang giới thiệu Công ty Hoa tươi Nhân Ái |
| Bài 06 | `ex06/` | Bảng danh sách "Các món ngon Hà Nội" |
| Bài 07 | `ex07/` | Trang chương trình khuyến mãi dầu gội Double Rich |
| Bài 08 | `ex08/` | Cổng thông tin chuyên mục "Ai? Cái gì? Ở đâu?" |
| Bài 09 | `ex09/` | Trang Hồ sơ cá nhân trực tuyến (CV Online) |
| Bài 10 | `ex10/` | Trang Biểu mẫu liên hệ khách hàng (HTML5 Form) |
| Bài 11 | `ex11/` | Thư viện ảnh danh thắng Việt Nam (figure / figcaption) |

### Chương 2: Lập trình tương tác với JavaScript

| Bài | Thư mục | Nội dung |
|---|---|---|
| Bài 12 | `ex12/` | Ứng dụng In lịch tờ theo Ngày - Tháng - Năm |
| Bài 13 | `ex13/` | Đồng hồ số điện tử thời gian thực (setInterval) |
| Bài 14 | `ex14/` | Trang chuyên đề "6 Kỳ quan thiên nhiên Việt Nam" |
| Bài 15 | `ex15/` | Ứng dụng Máy tính bỏ túi đơn giản (Calculator) |
| Bài 16 | `ex16/` | Ứng dụng Quản lý danh sách việc cần làm (To-do List) |
| Bài 17 | `ex17/` | Kiểm tra dữ liệu biểu mẫu bằng JavaScript (Form Validation) |

### Chương 3: CSS3 hiện đại - Bố cục và hiệu ứng nâng cao

| Bài | Thư mục | Nội dung |
|---|---|---|
| Bài 18 | `ex18/` | Bài viết "Bông điên điển" và danh sách ẩm thực 2 cột |
| Bài 19 | `ex19/` | Trang địa danh "Mũi Né - Huyền bí và quyến rũ" |
| Bài 20 | `ex20/` | Phòng thí nghiệm hiệu ứng ảnh với CSS3 và SVG Filter |
| Bài 21 | `ex21/` | Bố cục cổng thông tin 4 vùng với CSS Grid Areas |
| Bài 22 | `ex22/` | Chuyển đổi giao diện Sáng / Tối với CSS Variables và JS |
| Bài 23 | `ex23/` | Thư viện ảnh nghệ thuật với hiệu ứng Hover Zoom |
| Bài 24 | `ex24/` | Bảng giá dịch vụ 3 gói chuyên nghiệp (Pricing Table) |

### Chương 4: Thiết kế giao diện responsive với Bootstrap

| Bài | Thư mục | Nội dung |
|---|---|---|
| Bài 25 | `ex25/` | Trang du lịch với Navbar và Grid |
| Bài 26 | `ex26/` | Form đăng ký CLB Lập trình Web với Bootstrap |
| Bài 27 | `ex27/` | Trang sản phẩm du lịch với Card, Modal và Accordion |
| Bài 28 | `ex28/` | Trình chiếu ảnh Carousel và Tabs |
| Bài 29 | `ex29/` | Bảng dữ liệu sinh viên và Phân trang |
| Bài 30 | `ex30/` | Bảng điều khiển quản trị Admin Dashboard |

## Quy tắc đặt tên

- Thư mục và tệp đặt bằng tiếng Anh, chữ thường, nối bằng dấu gạch ngang, không dùng dấu cách.
- Không dùng tiếng Việt, kể cả không dấu (không dùng `bai12`, `anh`, `hinh-anh`, `trang-chu`).
- Trong CSS, đường dẫn ảnh tính từ thư mục `css/`, ví dụ `url("../images/Nen.gif")`.
- Không viết CSS hoặc JavaScript trực tiếp trong HTML.

## Quy chuẩn nộp bài

1. Đúng cấu trúc `cse122-<mã sinh viên>/exNN/` với đủ `index.html`, `css/style.css`, `js/script.js`. Thiếu mục nào thì hệ thống không nhận bài.
2. Một repository cho cả môn, mỗi bài là một thư mục `exNN`.
3. Kiểm tra bài chạy được khi mở `index.html` trước khi nộp.

## Lưu ý khi làm bài

- Mở công cụ phát triển của trình duyệt (phím F12) để xem lỗi trong tab Console.
- Sau khi sửa CSS hoặc JS, tải lại trang (Ctrl + F5) để xóa bộ nhớ đệm.
- Nên kiểm tra các trường hợp biên, ví dụ ngày không tồn tại như 31/02.
