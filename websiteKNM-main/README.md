# Website giới thiệu lớp 12A1

Giao diện tái dựng dựa trên video mẫu: tiêu đề “Chúng mình là 12A1!”, ảnh từng thành viên, nút trái/phải, chọn avatar ở chân trang, hiệu ứng chuyển, hỗ trợ điện thoại, vuốt và phím mũi tên. Trang có menu, lời nhắn và nút trái tim.

## Cách chạy

1. Giải nén cả thư mục.
2. Mở `index.html` trong trình duyệt (Chrome, Edge, Safari). Không cần cài phần mềm.
3. Hoặc trong VS Code, mở thư mục và dùng **Live Server → Open with Live Server**.

## Cách thay thông tin/ảnh

- **Tên lớp, phần giới thiệu:** sửa `index.html`.
- **Tên/ảnh/vai trò/mô tả/thẻ của 5 người:** mở `script.js`, chỉnh mảng `members` đầu file.
- **Ảnh của chính lớp:** chép ảnh vào thư mục `assets` và đặt `photo: 'assets/ten-anh.jpg'` trong `script.js`. Không cần dùng URL Internet.
- **Màu sắc, font, kích thước:** chỉnh `:root` và các phần tương ứng trong `style.css`.
- **Số lượng thành viên:** có thể thêm/bớt đối tượng trong `members`. Nếu đổi từ 5 sang số khác, cũng thay chữ 5 trong `index.html` (huy hiệu và bộ đếm).

**Lưu ý ảnh:** Video chỉ cung cấp hình ảnh quay màn hình, không có file ảnh gốc. Ảnh demo chính được sử dụng từ Unsplash (cần kết nối mạng). Bộ ảnh dự phòng trong thư mục `assets` được trích từ video nên có thể chứa chữ/nút của đoạn quay. Để có ảnh sắc nét và giống lớp thật, hãy thay bằng ảnh thành viên gốc. Thông tin 5 thành viên đang là dữ liệu minh họa, bạn có thể thay trong script.js.

## Tính năng có sẵn

- Click vào ảnh đại diện để xem hồ sơ.
- Click hai mũi tên hoặc nhấn phím **← / →**.
- Trên điện thoại, vuốt sang trái/phải qua ảnh chính để chuyển hồ sơ.
- Cuộn thanh avatar theo chiều ngang và qua hai nút `‹` và `›`.
- Menu ở góc trên; chọn "Lời nhắn cho lớp" để đọc nội dung dạng pop-up.
- Nhấn biểu tượng trái tim để bật/tắt yêu thích.

Không có backend, tài khoản hay cơ sở dữ liệu. Trang chạy hoàn toàn ở phía trình duyệt.


## Phiên bản 5 thành viên
Trang hiện có chính xác 5 thành viên (5 ảnh ở chân trang, bộ đếm 01/05 đến 05/05). Các nút trước/sau, chọn ảnh, phím mũi tên và thao tác vuốt vẫn hoạt động.
