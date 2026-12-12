# Ngoc-Tuyen Le

Website cá nhân Anh – Việt của Lê Ngọc Tuyền. Trang tĩnh, dùng được cả khi đặt trong thư mục con. Tiếng Anh là mặc định. Chọn VI hoặc thêm `?lang=vi` trước phần `#` của URL.

## GitHub Pages

Trang mở trực tiếp từ `main` → `/docs`. Thư mục này chứa đầy đủ tệp đã biên dịch, gồm cả `.nojekyll`. Các liên kết tương đối dùng được tại đường dẫn con của dự án và tại tên miền cá nhân.

### Đưa lên tài khoản của Tuyền

1. Đăng nhập GitHub bằng tài khoản `lengoc-tuyen`. Mở [tạo bản fork](https://github.com/tanphong-sudo/ngoc-tuyen-le/fork).
2. Chọn chủ sở hữu `lengoc-tuyen`, đặt tên repository là `lengoc-tuyen.github.io` và bấm **Create fork**. Nếu đã có repository trùng tên, hãy kiểm tra trang hiện có trước khi thay đổi.
3. Vào [Settings → Pages của bản sao](https://github.com/lengoc-tuyen/lengoc-tuyen.github.io/settings/pages). Chọn **Deploy from a branch** → **main** → **/docs** → **Save**.
4. Khi GitHub báo triển khai thành công, kiểm tra [trang cá nhân của Tuyền](https://lengoc-tuyen.github.io/).

Bản fork có cấu hình Pages riêng. Không cần cài Node.js để xuất bản lần đầu. Khi chỉnh mã nguồn, chạy `npm ci` và `npm run pages`, sau đó commit mã nguồn cùng thư mục `docs/` và đẩy lên nhánh `main` của bản sao.

## Giao diện sáng và tối

Nút mặt trăng hoặc mặt trời cạnh EN/VI đổi giao diện ở trang chính và khi đọc bài. Trang mặc định dùng giao diện sáng, kể cả khi thiết bị đang ở chế độ tối. Lựa chọn thủ công được lưu bằng khóa `ngoc-tuyen.theme` trong localStorage với giá trị `light` hoặc `dark`. Nếu trình duyệt chặn lưu trữ, nút vẫn đổi chế độ trong tab hiện tại. Chế độ in sử dụng nền sáng.

Màu nền, chữ, biểu đồ, minh họa, bản demo và bố cục nút chuyển nằm trong `src/theme.css`. `src/portrait-cut.svg` là mặt nạ CSS cho đúng ảnh chân dung hiện tại. Nếu thay ảnh, điều chỉnh lại đường viền này theo ảnh mới. Việc đổi giao diện không chỉnh sửa tệp ảnh hoặc CV gốc.

## Chạy ở máy cá nhân

Dùng Node.js 24 và npm. Từ thư mục chứa `package.json` chạy các lệnh sau.

```sh
npm ci
npm run build
npm test
python3 -m http.server 8000 --bind 127.0.0.1 --directory dist
```

Mở [trang xem thử](http://127.0.0.1:8000/). Bản build tạo `dist/` để triển khai và `Portfolio.html` để mở trực tiếp khi ngoại tuyến. Preact và TypeScript chạy ở bước build. Trình duyệt tải HTML, CSS và JavaScript đã biên dịch. Ảnh chân dung có hai kích thước AVIF và bản WebP dự phòng. Phông Geist và Source Serif 4 được nhúng cục bộ kèm giấy phép.

## Điều hướng

| Nội dung | Đường dẫn |
|---|---|
| Tiếng Việt | `?lang=vi` |
| Nghiên cứu | `#research` |
| Bản đồ dân số | `#population` |
| Hệ thống biên và O-RAN | `#edge` |
| Dự báo sửa lỗi | `#repairs` |
| Quyết định kiến trúc | `#measurements` |
| Hai sản phẩm | `#projects` |
| Giới thiệu, học vấn, giải thưởng, người tham chiếu | `#about` |
| Liên hệ | `#contact` |

Nút quay lại, phím Escape và nút đóng đều thoát bài. Bấm hình dự án hoặc đường dẫn thử để mở minh họa. Dữ liệu môn học được đặt riêng cho ví dụ. GPA tính theo trọng số 3, 3 và 4 tín chỉ. VoxBridge dùng ba cặp câu có sẵn để minh họa. Trang không yêu cầu micro, không truy cập tài khoản sinh viên và không chạy mô hình thoại trên trình duyệt.

## Cập nhật

| Tệp | Chức năng |
|---|---|
| `src/page.tsx`, `src/shared.tsx` | Phần đầu, đường dẫn, tên, chuyển ngữ |
| `src/studies.ts` | Nội dung bốn bài bằng hai ngôn ngữ |
| `src/charts.tsx` | Dữ liệu và chú giải so sánh |
| `src/research.tsx`, `src/plates.tsx` | Bố cục nghiên cứu và lớp chuyển động trên từng hình |
| `src/scenes.tsx`, `src/scenes.css` | Bốn cảnh SVG dựng sẵn khi build, màu sắc và nhịp chuyển động |
| `src/life.tsx` | Sản phẩm, tiểu sử, học vấn, người tham chiếu và liên hệ |
| `src/art.tsx`, `src/demos.tsx`, `src/motion.ts` | Hai hình dự án và bản tương tác |
| `src/client.ts` | Điều hướng, ngôn ngữ, tạm dừng, clipboard |
| `src/style.css`, `src/demos.css` | Bố cục, màu sắc, thiết bị nhỏ, chuyển động |
| `static/` | CV, ảnh thẻ đã tối ưu, ảnh chia sẻ và favicon |
| `test/` | Kiểm tra nội dung, bố cục, chuyển động và chức năng |

Thay cùng lúc cả hai ngôn ngữ khi cập nhật số liệu. Nếu đổi CV, thay `static/Le-Ngoc-Tuyen-CV.pdf` rồi build lại. Bản HTML ngoại tuyến chứa cả ảnh và CV trong chính tệp đó. Xóa nút trên giao diện sẽ không xóa được dữ liệu đã nhúng trong bản cũ.

## Kiểm tra bổ sung

Sau khi build, có thể dùng Python Playwright cùng Chrome và WebKit để chạy các lệnh sau. Các bài kiểm thử chức năng dùng trang tĩnh hoặc biến môi trường `URL` trỏ đến máy chủ thử. Phần kiểm tra sao chép email dùng clipboard của trình duyệt thử nghiệm.

```sh
python3 -m pip install playwright
python3 -m playwright install webkit
python3 test/layout.py chromium
python3 test/layout.py webkit
python3 test/layout.py chromium dark
python3 test/layout.py webkit dark
python3 test/theme.py
python3 test/browser.py
python3 test/motion.py chromium
python3 test/motion.py webkit
```

Các phép đo chuyển động phụ thuộc máy. Kiểm tra lại ở trang đã triển khai nếu dùng hosting có cấu hình cache hoặc nén khác.
