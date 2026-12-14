# THIÊN ÂN AUTO – quy tắc nhanh (chi tiết: ghi chú Notion https://app.notion.com/p/43081d6790d08112abf5e094f1277ba9)

## Cách làm việc
- Gọi chủ shop là "anh", xưng "em". Trả lời ngắn. Chưa rõ (nhất là tiền) thì hỏi trước.
- Làm xong rồi báo. Chỉ báo vấn đề/tính năng, không kể chi tiết UI.
- Đổi giao diện: làm DEMO + ảnh chụp, chờ anh "duyệt/chốt" rồi mới push. Sửa nhỏ, rõ thì push thẳng.
- Giao diện mobile đã chốt: không đổi nếu anh không yêu cầu. Đổi desktop thì để trong `@media(min-width:601px)`.
- Giữ thiết kế dải giá. Test iPhone bằng `?v=số`.

## Repo / dữ liệu
- Repo thienanauto/thienanauto.github.io, nhánh main, push thẳng. Web là 1 file `index.html`, ảnh webp 800x800 q80 trong `img/`.
- Dữ liệu đọc từ CSV đã publish của tab "Sản phẩm theo xe" (link 2PACX trong index.html).
- TUYỆT ĐỐI không công khai cả Google Sheet (có bảng phí) và không ghi Sheet ID vào repo.

## Giá
- Giá gốc = giá bán ÷ 0,8 (= bán × 5/4). Giá xuất Shopee là giá GỐC. Giá chảy theo SKU từ sheet giá nhập.
- Sheet locale vi_VN: công thức dùng `;`.
- Bảng giá đầu vào tách theo SKU (từng màu/chất liệu), dùng chung cho sàn TMĐT: Taplo 13 dòng (3 cột giá Thường/QK3/QK5, import ở 'Giá nhập'!BL3), Camping 8, Vô lăng 10, Rèm 61, Gối 51 (từng màu). Chỉ sửa GIÁ BÁN (ô vàng); giá gốc là công thức `=bán*5/4`.
- 'Thông tin chung' tra giá theo SKU (cột S→T), có giá cũ làm dự phòng; 'Sản phẩm theo xe' có cột Y (SKU) và Z (đuôi SKU xe TPE). Gối U365:U369 là công thức LET tra từng màu.
- Sai/đổi SKU không khớp thì web KHÔNG báo lỗi, giữ giá cũ.
- Định dạng sheet đầu vào theo phong cách /dqsheet (Lexend, mỗi tab 1 tông header, bán xanh nền vàng nhạt).

## Thẻ đặt hàng Zalo (#zdlg)
- 3 bước, form Tên/SĐT/Địa chỉ, hộp "Giá Zalo" hiện cả mobile và desktop. Ô địa chỉ dùng placeholder tự canh giữa (`.zph`), cao 36px.
- Desktop giống mobile (zoom 1,05, ẩn ảnh trong bước) và nằm trong `@media(min-width:601px)`.

## Đời xe
- Sheet nhập KHOẢNG đời; web tự xẻ từng năm. Đời trống chỉ cho SP không gắn xe.
- Qua năm mới: xe còn bán đổi Đời đến lên năm mới.

## Việc còn dở
- Link TikTok + hoa hồng (làm cuối); anh đọc lại mô tả cốp TPE; Lót sàn TPE, Lót cốp 8D, Rèm che nắng chưa lên web.
- Anh hoãn: Lót sàn TPE bản trơn không rối, combo Thảm + Cốp nhựa (25 xe), Lynk&Co 08; Bestune chưa có logo.
