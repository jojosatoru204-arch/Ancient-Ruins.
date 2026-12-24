# Milestone 1 (phần 1)

## Chạy trên Android
ES Modules không chạy khi mở file trực tiếp (file://). Chọn một cách:
1. Spck Editor: nhập file ZIP làm dự án, mở index.html, bấm xem trước.
2. GitHub Pages: đẩy NỘI DUNG thư mục ancient-ruins lên repo, vào Settings > Pages, chọn Deploy from a branch > main > /(root), đợi vài phút rồi mở link.
Lần đầu cần mạng để tải Three.js.

## Asset
Chưa cần. Nếu muốn thử: đặt ảnh 512x512 vào assets/environments/tex_ground_forest.webp.

## Kiểm thử
- [ ] Không màn đen, không có chữ lỗi màu cam
- [ ] Joystick đi đúng 8 hướng theo màn hình; đẩy nhẹ đi, đẩy mạnh chạy
- [ ] Không xuyên tường/cột, trượt dọc tường mượt
- [ ] Nút Debug: FPS từ 55 trở lên
- [ ] Cầm dọc có nhắc xoay; rời app rồi quay lại không nhảy vị trí

## Lỗi thường gặp
- Màn đen, báo "Không tải được": mất mạng hoặc CDN bị chặn.
- Trang trống: đang mở bằng file://.
- Báo "404" cho data/...: sai cấu trúc thư mục khi giải nén/đẩy lên.
- "Thiếu tex_ground_forest" trong Debug: bình thường khi chưa có ảnh.
