# AI or BEHIND 2026–2027 — Học sinh THPT Phú Nhuận

[Truy cập học liệu trên GitHub Pages](https://hiencaophunhuan.github.io/ai-or-behind-hoc-sinh/)

8 bài học, 190 câu luyện tập Generative AI Foundations. Học liệu tham khảo tự biên soạn, không phải tài liệu hoặc đề thi chính thức của ban tổ chức. Không có khóa đáp án giáo viên. Học sinh đối chiếu với giáo viên sau khi hoàn thành bài luyện.

- Trang chủ: `index.html`.
- Các bài: `bai-01.html` đến `bai-08.html`.
- Học liệu Markdown: `hoc-lieu/`.

GitHub Pages xuất bản từ nhánh `main`, thư mục gốc. Không đưa bất kỳ tệp đáp án, hồ sơ thẩm định hoặc học liệu riêng dành cho giáo viên vào repository công khai này.

- [Mã QR học sinh trên GitHub Pages](QR-hoc-sinh.svg).

## Cập nhật giao diện 29/12/2026
- CSS/JS thuần: sơ đồ luồng GenAI, màu theo chuyên đề, hiệu ứng hover / xuất hiện nhẹ, thanh tiến độ đọc, mục lục chủ động, đánh dấu hoàn thành trên thiết bị, highlight ví dụ và lưu ý.
- Hỗ trợ màn hình nhỏ, bàn phím, tùy chọn hệ thống giảm chuyển động, in PDF. Không dùng CDN, không gửi dữ liệu người học; trạng thái hoàn thành chỉ lưu cục bộ.
- Nội dung bài học và 190 câu luyện giữ nguyên. Không bổ sung khóa đáp án.

## Minh họa kiến thức tương tác — 29/12/2026
- 33 mô-đun minh họa bổ sung trực tiếp cạnh các mục lý thuyết của 8 bài: sơ đồ khái niệm, quy trình từng bước, mô phỏng tham số và token, giảm nhiễu, GAN/VAE, đa phương thức, prompt, biểu đồ định lượng, quyền riêng tư và bản đồ mục tiêu.
- Tệp `visuals.js` và `visuals.css` hoạt động cục bộ, không gọi AI/API, không tải CDN, không thu dữ liệu. Ví dụ giả lập được ghi rõ; học sinh tự điều khiển thao tác. Hỗ trợ màn hình nhỏ, bàn phím và giảm chuyển động.
- Nội dung nguyên văn, 190 câu luyện và các đường dẫn cũ không đổi; không thêm đáp án giáo viên. Bản ChatGPT Site dự phòng chưa đồng bộ thay đổi.

## Tự động chạy mô phỏng — 29/12/2026
- Chuỗi các bước, huấn luyện/suy luận, GAN, diffusion và nội suy khung hình tự chạy một lượt khi mô hình vào vùng quan sát; tạm hoãn khi cuộn khỏi mô hình hoặc chuyển tab, tiếp tục khi quay lại.
- Bỏ toàn bộ nút Phát/Tạm dừng; nhấn bước hoặc kéo thanh để học sinh tự điều khiển, các thao tác không bị tự động ghi đè. Tôn trọng tùy chọn giảm chuyển động. Không chạy lặp gây mất tập trung.

## Toàn bộ 33 minh họa tự động — 29/12/2026
- 33/33 minh họa dùng chuỗi trạng thái định sẵn; tự phát khi vào vùng quan sát, tạm hoãn ngoài vùng quan sát hoặc khi tab ẩn, tự trình diễn lại khi đã hoàn tất và cuộn ra rồi quay lại.
- Xóa toàn bộ nút, thanh trượt, checkbox và lựa chọn thao tác bên trong minh họa; thay bằng nhãn trạng thái, thanh đo không tương tác và chỉ số tự động. Tùy chọn giảm chuyển động giữ các trạng thái kiến thức, bỏ hiệu ứng chuyển tiếp.
- 20 mục tiêu luôn hiển thị, không cần thao tác để xem từng nhóm. Không thay đổi 190 câu hỏi, nội dung bài hay QR; không công khai đáp án giáo viên. Tăng phiên bản CSS/JS lên v3.
