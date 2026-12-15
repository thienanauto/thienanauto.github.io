# THIÊN ÂN AUTO – quy tắc nhanh (chi tiết: ghi chú Notion https://app.notion.com/p/43081d6790d08112abf5e094f1277ba9)

## Cách làm việc
- Gọi chủ shop là "anh", xưng "em". Trả lời ngắn. Chưa rõ (nhất là tiền) thì hỏi trước.
- Làm xong rồi báo. Chỉ báo vấn đề/tính năng, không kể chi tiết UI.
- Đổi giao diện: KHÔNG làm demo, KHÔNG chụp màn hình; làm luôn rồi push thẳng.
- Giao diện mobile đã chốt: không đổi nếu anh không yêu cầu. Đổi desktop thì để trong `@media(min-width:601px)`.
- Giữ thiết kế dải giá. Test iPhone bằng `?v=số`.

## Repo / dữ liệu
- Repo thienanauto/thienanauto.github.io, nhánh main, push thẳng. Web = `index.html` + `data.js` (LOGO_SAN logo hãng + DEMO dự phòng, nạp đồng bộ trước script chính; đổi data.js thì tăng `?v=` ở thẻ script). Ảnh webp 800x800 q80 trong `img/`.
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

## Lót sàn TPE (đã lên web)
- Tab "Sản phẩm theo xe": dòng 601–682 (Menu "Thảm Lót Sàn", Menu con "Nhựa TPE"). Thêm xe mới = thêm dòng cuối, sao chép công thức dòng xe gần nhất (Lynk&Co 06 = dòng 675), đổi số dòng và SKU.
- Cột Z (đuôi SKU) → SKU rối = "6DXD"+Z. Giá tra từ 'Giá nhập' (tab LÓT SÀN TPE của file đầu vào): PHẢI điền cột F (SKU) ở file đầu vào, thiếu thì giá hiện "=/0" hoặc 0.
- 'Giá nhập'!BV = chuỗi gốc dự phòng, hàng BV = dòng sản phẩm − 597 (dòng 682 → BV85). Phân loại: Rối 3 sọc / Rối đen / Rối xám đen / Rối đen sọc, cùng giá.
- Bộ ảnh 15 tấm: 1=chinh, 2–9=p2–p9, 12–15=v12–v15 (bỏ ảnh 10 "PHÂN LOẠI" và 11 "TPE trơn"). Tên file `img/tp-<xe>-<chinh|pN|vN>.webp`.
- Link TikTok Lót sàn dùng chung cho mọi xe; Shopee mỗi xe 1 link thường + 1 link hoa hồng.
- Tên dòng xe có số 0 đầu (Lynk&Co 01/06/08) phải nhập dạng chữ: gõ dấu ' trước (VD '08), nếu không Sheet đổi thành 8.
- Đã có: Lynk&Co 08 (2025–2026, bán 2.670.000).

## Đo lường & icon
- GA4 `G-5327RH6Y4F` và Microsoft Clarity `zsudyrtpow` gắn trong `<head>` index.html.
- Icon màn hình chính iPhone: `apple-touch-icon.png` 180x180, logo thu ~80% vào vùng an toàn. Muốn đổi phải xóa icon cũ rồi thêm lại.
- Tên miền .com (chưa mua): giữ GitHub Pages, thêm file `CNAME` + DNS (4 bản ghi A + CNAME www), bật HTTPS ở Settings → Pages. Đổi miền thì tạo luồng GA4 và cập nhật Clarity cho URL mới.

## Việc còn dở
- Không còn việc dở (anh xác nhận 15/12/2026 đã xong hết: link TikTok + hoa hồng, mô tả cốp TPE, Lót cốp 8D, Rèm che nắng).
- Đã xong: combo Thảm + Cốp nhựa (25 xe), Bestune đã có logo.
- Anh hoãn: Lót sàn TPE bản trơn không rối.
