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

## Đời xe
- Sheet nhập KHOẢNG đời; web tự xẻ từng năm. Đời trống chỉ cho SP không gắn xe.
- Qua năm mới: xe còn bán đổi Đời đến lên năm mới.

## Việc còn dở
- Link TikTok + hoa hồng (làm cuối); anh đọc lại mô tả cốp TPE; Lót sàn TPE, Lót cốp 8D, Rèm che nắng chưa lên web.
