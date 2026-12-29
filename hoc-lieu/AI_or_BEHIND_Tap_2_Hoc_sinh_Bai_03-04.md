# AI or BEHIND 2026–2027
## TÀI LIỆU TỰ HỌC — TẬP 2: CÔNG CỤ AI VÀ PROMPT CƠ BẢN

**Đối tượng:** Học sinh THPT Phú Nhuận, lớp 10–12.  
**Cập nhật:** 29/12/2026.  
**Phạm vi:** Bài 03 (mục 1.3–1.6), Bài 04 (mục 2.1–2.4) theo Generative AI Foundations Exam Objectives của Pearson–Certiport.  
**Tính chất:** Tài liệu ôn tập tự biên soạn, không phải giáo trình hay đề thi chính thức của BTC. Tiếp nối Tập 1. HS tự nguyện ôn ngoài thời lượng chính khóa; không cần mua tài khoản AI. Tài liệu GV riêng có đáp án và giải thích 40 câu luyện tập.

## Cách học

- Học sinh đọc phần kiến thức, tự làm các tác vụ giả lập, giải thích quyết định của mình, sau đó làm 20 câu mỗi bài.
- Có thể hoàn thành toàn bộ trên giấy hoặc tài liệu số, không cần đăng nhập công cụ AI. Nếu thực hành với công cụ thực tế, phải đáp ứng quy định độ tuổi, quyền truy cập và chính sách nhà trường; chỉ dùng dữ liệu được phép chia sẻ.
- Sáu dạng câu hỏi luyện: một đáp án, nhiều đáp án, đúng/sai, sắp xếp, ghép cặp và lựa chọn sơ đồ. Ghép cặp/chọn sơ đồ là bản văn bản thay cho kéo thả/chọn hình. Với chọn nhiều đáp án, chọn tất cả phương án đúng.

---

# BÀI 03. ĐA PHƯƠNG THỨC, TÙY CHỈNH, LỰA CHỌN VÀ GIỚI HẠN CÔNG CỤ AI

Em có một đoạn ghi âm và cần phụ đề. Làm sao biết công cụ nào phù hợp?

## 1. Mục tiêu cần đạt

- Nhận diện phương thức đầu vào (input) và đầu ra (output) của công cụ GenAI.
- Phân biệt mô hình, ứng dụng, trợ lý AI tùy chỉnh và huấn luyện mô hình.
- Chọn công cụ phù hợp với nhiệm vụ, dữ liệu, chi phí, khả năng truy cập và chất lượng mong muốn.
- Nhận ra giới hạn, rủi ro thông tin sai, bất nhất, thiên kiến, quyền riêng tư và cách ứng xử phù hợp.

## 2. Đầu vào, đầu ra và đa phương thức (Multimodality)

### 2.1. Phương thức dữ liệu

Văn bản, ảnh, âm thanh và video là những dạng thông tin khác nhau. Mỗi dạng được gọi là một phương thức. Khi chọn công cụ, em cần kiểm tra hai điều. Công cụ đọc được dạng nào? Nó tạo được dạng nào?

| Phương thức | Ví dụ đầu vào | Ví dụ đầu ra |
|---|---|---|
| Văn bản (text) | Câu hỏi, đoạn văn, tài liệu đã trích xuất thành chữ | Dàn ý, tóm tắt, bản dịch, mã chương trình |
| Hình ảnh (image) | Ảnh một vật thể, bản phác thảo hoặc ảnh chụp biểu đồ | Mô tả bằng văn bản, ảnh mới hoặc ảnh đã chỉnh sửa tùy nhiệm vụ |
| Âm thanh (audio) | Bản ghi âm, lời nói | Bản chép lời, tổng hợp nội dung hoặc âm thanh được tạo mới |
| Video | Đoạn video, khung hình | Mô tả cảnh, phụ đề, video mới/chỉnh sửa nếu hệ thống hỗ trợ |

**Đầu vào/đầu ra là hai câu hỏi khác nhau.** Một công cụ đọc ảnh và trả văn bản không nhất thiết có khả năng tạo ảnh. Một công cụ soạn kịch bản video bằng văn bản không đồng nghĩa có khả năng xuất video.

### 2.2. Các chuyển đổi hay gặp

```
Văn bản ──────────> Văn bản       (tóm tắt, dịch, viết mới)
Văn bản ──────────> Hình ảnh      (mô tả thành ảnh)
Hình ảnh ─────────> Văn bản       (mô tả ảnh, đọc biểu đồ)
Hình ảnh + văn bản -> Hình ảnh    (chỉnh ảnh theo yêu cầu)
Âm thanh ─────────> Văn bản       (nhận dạng lời nói)
Văn bản ──────────> Âm thanh      (tổng hợp giọng nói)
Video + văn bản ──> Video         (chỉnh sửa video, nếu hỗ trợ)
```

Ví dụ, em chụp một trang sách. Công cụ nhận dạng chữ (OCR) có thể chép lại chữ trong ảnh. Nếu sau đó em nhờ AI viết một đoạn giải thích bằng lời mới, bước viết lời giải thích mới là phần tạo sinh.

**Ví dụ:** Em có ảnh một biểu đồ tổng hợp bằng dữ liệu giả định. Một ứng dụng đa phương thức có thể nhận ảnh và câu hỏi rồi giải thích xu hướng bằng văn bản. Nhưng việc đọc nhầm nhãn trục, đơn vị, số nhỏ vẫn có thể xảy ra. Cách kiểm tra là đối chiếu bảng dữ liệu và biểu đồ gốc trước khi đưa ra kết luận.

### 2.3. Ứng dụng và giới hạn thực tế

- Một công cụ có thể nhận tệp PDF nhưng chỉ đọc được văn bản có thể trích xuất; bản scan có thể đòi hỏi OCR, bảng biểu/hình ảnh có thể bị hiểu sai.
- Một công cụ đọc ảnh chưa chắc nhận video theo dòng thời gian hoặc âm thanh trong video.
- Em có thể gửi ảnh một bài thơ và nhận lại tệp đọc thơ nếu công cụ hỗ trợ. Trong ví dụ này, đầu vào là ảnh, đầu ra là âm thanh.
- Trước khi dùng, hãy kiểm tra công cụ có nhận tệp của em không, cho phép tạo sản phẩm dài bao nhiêu và có tính phí không. Các giới hạn có thể thay đổi theo phiên bản và loại tài khoản.

## 3. Mô hình, công cụ và trợ lý tùy chỉnh

### 3.1. Mô hình khác ứng dụng như thế nào?

Tập 1 đã giới thiệu kiến trúc và mô hình (Transformer, LLM, Diffusion...). Trong thực tế, người dùng thường làm việc với ứng dụng sử dụng mô hình.

| Khái niệm | Nghĩa | Ví dụ |
|---|---|---|
| Kiến trúc (architecture) | Cách tổ chức thành phần tính toán của mô hình | Transformer |
| Mô hình (model) | Hệ thống đã được xây dựng/huấn luyện cho nhiệm vụ | Mô hình ngôn ngữ hoặc mô hình tạo ảnh |
| Công cụ/ứng dụng (tool/application) | Giao diện hoặc dịch vụ tích hợp mô hình và tính năng | Chatbot, ứng dụng tạo/chỉnh ảnh, trợ lý văn phòng |
| Trợ lý tùy chỉnh (custom assistant) | Ứng dụng được thiết lập cho vai trò/quy trình riêng | Trợ lý hướng dẫn ôn một bài theo tài liệu được cung cấp |

Một ứng dụng có thể dùng nhiều mô hình hoặc chức năng như tìm kiếm, thực thi phép tính, truy xuất tài liệu. Tên sản phẩm đôi khi giống tên mô hình; cần nhìn vào nhiệm vụ và mô tả chức năng.

### 3.2. Tùy chỉnh trợ lý AI (customizing an AI assistant)

Tùy chỉnh có thể giúp công cụ phù hợp với một công việc cụ thể bằng cách:

- **Chỉ dẫn (instructions):** đặt vai trò, mục tiêu, giọng văn, tiêu chí.
- **Nguồn tham khảo (reference materials):** cung cấp học liệu hoặc từ điển thuật ngữ được phép sử dụng.
- **Cấu hình đầu ra:** yêu cầu bảng, dàn ý, văn bản ngắn, mức độ phù hợp người đọc.
- **Công cụ và quyền hạn:** nếu nền tảng hỗ trợ, bật tính năng cần thiết và giới hạn những gì trợ lý được phép truy cập.
- **Kiểm tra và cải tiến:** thử nhiều tình huống, nhận diện lỗi, điều chỉnh hướng dẫn.

Một số nền tảng có tính năng trợ lý tùy chỉnh (ví dụ Custom GPT, Gems, Copilots). Tên được nêu để nhận diện khái niệm, không khẳng định tính năng miễn phí, có sẵn hoặc giống nhau cho mọi tài khoản.

**Ví dụ giả định: Trợ lý ôn AI cho THPT**

```
Vai trò: Giải thích khái niệm khoa học máy tính cho HS THPT.
Nguồn: Dùng hai đoạn học liệu mẫu được cấp trong bài tập.
Quy tắc: Diễn giải bằng tiếng Việt; giữ thuật ngữ Anh trong ngoặc.
Đầu ra: 3 ý cốt lõi + 1 ví dụ + 1 câu tự kiểm tra.
Giới hạn: Nếu tài liệu không đủ để trả lời, ghi rằng chưa đủ căn cứ.
```

Em có thể thay lời dặn và tài liệu tham khảo mà vẫn dùng mô hình cũ. Dù đã dặn “chỉ dùng tài liệu này”, em vẫn cần so câu trả lời với bản gốc. Nếu bắt buộc giới hạn nguồn, hãy chọn công cụ có chức năng kiểm soát nguồn phù hợp.

### 3.3. Không đánh đồng các cách tùy chỉnh

| Cách làm | Có nhất thiết đổi trọng số mô hình? | Đặc điểm |
|---|---|---|
| Viết prompt hoặc đặt chỉ dẫn cố định | Không | Hướng dẫn cách trả lời trong ngữ cảnh |
| Đưa tài liệu nguồn cho lần xử lý | Không | Thêm ngữ cảnh; cần kiểm tra mô hình đã sử dụng đúng |
| Thiết lập trợ lý với kho tài liệu/công cụ | Không nhất thiết | Tùy vào hệ thống; có thể kết hợp truy xuất tài liệu |
| Fine-tuning (tinh chỉnh mô hình) | Thường có điều chỉnh tham số của mô hình hoặc thành phần bổ sung được huấn luyện | Làm mô hình phù hợp hơn với dữ liệu và mục tiêu cụ thể |
| Huấn luyện mô hình từ đầu | Có | Xây dựng và học tham số từ dữ liệu; thường tốn nhiều tài nguyên, tùy quy mô |

HS không cần tinh chỉnh mô hình bằng mã hoặc huấn luyện LLM để dự thi vòng cơ sở. Điều quan trọng là nhận biết cách tùy chỉnh phù hợp với nhiệm vụ.

## 4. Lựa chọn công cụ đúng nhiệm vụ

### 4.1. Quy trình chọn công cụ

```
1. XÁC ĐỊNH VẤN ĐỀ
   Cần đầu ra gì? Dữ liệu gì? Ai sẽ dùng?
       ↓
2. XÁC ĐỊNH GIỚI HẠN
   Độ tuổi/quyền truy cập, dữ liệu nhạy cảm, chi phí,
   định dạng, khả năng kiểm chứng, thời gian
       ↓
3. SO SÁNH CÔNG CỤ
   Chức năng, phương thức, độ tin cậy, quyền riêng tư
       ↓
4. THỬ TRÊN MẪU AN TOÀN
   Dùng dữ liệu giả định hoặc được phép
       ↓
5. KIỂM TRA ĐẦU RA
   Sửa, đối chiếu nguồn, đổi công cụ nếu cần
```

Hãy nêu rõ việc cần làm trước khi chọn công cụ. Nếu cần phụ đề, em phải kiểm tra công cụ có thể ghi đúng lời nói và thời điểm từng câu xuất hiện hay không.

**Tên công cụ trong đề cương A04 (2024):** ChatGPT, Microsoft Copilot, Google Gemini và Claude là những ví dụ công cụ trợ lý; Adobe Express và Canva hỗ trợ quy trình sáng tạo; Stable Diffusion thuộc nhóm công nghệ tạo ảnh; Azure AI Studio và MetaGPT cũng được nêu trong danh sách nhận diện. Tên, khả năng, chi phí, độ tuổi, quyền sử dụng và phiên bản có thể thay đổi; không coi danh sách này là yêu cầu đăng ký hay khẳng định mọi công cụ hỗ trợ cùng chức năng. So sánh chức năng thực tế trước khi dùng.

### 4.2. Bảng tiêu chí

| Tiêu chí | Câu hỏi cần đặt ra |
|---|---|
| Mục đích & chức năng (purpose/functionality) | Công cụ hỗ trợ tác vụ nào? Có đọc ảnh/tạo video/xử lý văn bản không? |
| Dễ sử dụng (ease of use) | Người dùng có hiểu giao diện, ngôn ngữ và cách kiểm tra? |
| Chi phí (cost) | Có phí thuê bao, giới hạn miễn phí hoặc phí phát sinh không? |
| Cập nhật & hỗ trợ (updates/support) | Thông tin, hướng dẫn và hỗ trợ có còn hiện hành? |
| Quyền riêng tư & bảo mật (privacy/security) | Dữ liệu nào được gửi đi? Quyền truy cập, lưu trữ, xử lý thế nào? |
| Chất lượng (quality) | Có đáp ứng tiêu chí chính xác, rõ ràng, phù hợp người đọc? |
| Khả năng tùy chỉnh (customizability) | Có đặt nguồn, định dạng, giọng văn, vai trò không? |
| Điều khiển đầu ra | Có kiểm soát độ dài, bố cục, tham số tạo đầu ra được hỗ trợ không? |

Không phải công cụ nào cũng hiển thị các thông số như temperature. Một cấu hình có khả năng tùy chỉnh nhiều chưa chắc là lựa chọn tốt nếu làm người dùng khó sử dụng hoặc kết quả không được kiểm chứng.

### 4.3. Tình huống chọn công cụ

| Yêu cầu | Cách chọn |
|---|---|
| Tóm tắt bài viết công khai | Công cụ xử lý văn bản; cung cấp nguyên văn; kiểm tra ý chính |
| Tạo minh họa cho poster môi trường | Công cụ sinh hoặc chỉnh ảnh, có khả năng kiểm soát bố cục; kiểm tra quyền sử dụng |
| Đọc số liệu từ ảnh biểu đồ | Công cụ có đầu vào ảnh, đầu ra văn bản; đối chiếu số liệu gốc |
| Tra cứu hạn thi | Trang chính thức, công cụ tìm kiếm; nếu dùng GenAI, mở liên kết nguồn thực |
| Xử lý danh sách điểm có thông tin định danh | Không đưa dữ liệu lên công cụ công cộng tùy tiện. Chọn phương án nội bộ được phép hoặc dùng dữ liệu giả lập |
| Tạo phụ đề video | Công cụ hỗ trợ nhận dạng lời nói/video và xuất phụ đề nếu cần; kiểm tra thời điểm, chính tả và quyền riêng tư |

## 5. Hạn chế của GenAI và nguyên tắc kiểm tra

GenAI có thể tạo nội dung phù hợp với ngữ cảnh nhưng sai sự thật. Tập 1 đã giới thiệu ảo giác và thiên kiến; ở bài này cần vận dụng vào lựa chọn công cụ và xử lý thông tin.

### 5.1. Các giới hạn thường gặp

- **Độ chính xác:** mô hình có thể bịa sự kiện, nguồn, dữ kiện hoặc số liệu; mạch lạc không đồng nghĩa đúng.
- **Thiên kiến:** kết quả có thể phản ánh dữ liệu thiếu đại diện, định kiến có sẵn, cách hỏi hoặc các yếu tố thiết kế.
- **Tính nhất quán:** đầu ra có thể thay đổi theo cơ chế lấy mẫu hoặc ngữ cảnh. Hai cách diễn đạt khác nhau vẫn có thể cùng đúng. Dấu hiệu bất nhất là các chi tiết mâu thuẫn, ví dụ hai dòng trong cùng một lịch ghi hai giờ khai mạc khác nhau cho một sự kiện.
- **Dữ liệu/khả năng truy xuất:** có thể thiếu dữ kiện mới; tính năng tìm kiếm hoặc truy xuất có giới hạn.
- **Tài nguyên và truy cập:** một số nhiệm vụ cần hạ tầng, kết nối, phần mềm, thời gian; công cụ chạy cục bộ và trực tuyến có thể khác nhau.
- **Thay đổi nhanh:** khả năng, chính sách, giá và phiên bản có thể thay đổi. Không có một bộ quy tắc duy nhất áp dụng nguyên xi cho mọi công cụ.
- **Quyền riêng tư:** dữ liệu gửi vào dịch vụ có thể được xử lý, lưu, chia sẻ hoặc sử dụng theo chính sách cụ thể; không mặc định mọi dịch vụ học từ hội thoại hay mọi dịch vụ bảo đảm không lưu.

### 5.2. Quy trình kiểm chứng

1. Tách phát biểu nào cần kiểm tra: tên, thời gian, số lượng, đơn vị, nguồn, quan hệ nhân quả.
2. Tìm bằng chứng thích hợp: văn bản chính thức, bảng số liệu, tài liệu gốc.
3. Đối chiếu nội dung chứ không chỉ nhìn tên nguồn; kiểm tra ngày và đơn vị.
4. Sửa hoặc bỏ dữ kiện không xác minh được.
5. Nếu dùng sản phẩm AI, minh bạch về phần AI hỗ trợ và trách nhiệm của người sử dụng.

**Đặc biệt với học sinh:** không nhập CCCD, số điện thoại, mật khẩu, dữ liệu điểm, danh sách lớp, hình ảnh nhận diện của bạn vào công cụ AI không được phép. Xử lý thông tin tổng hợp hoặc dữ liệu giả định để tự học.

### Chọn công cụ cho bản tin phát thanh

Nhận dạng chữ trên áp phích (OCR) cho ra văn bản. Tổng hợp giọng nói (text-to-speech, chẳng hạn ElevenLabs) biến kịch bản thành âm thanh. Ghép giọng với nhân vật có khẩu hình đồng bộ tạo ra video. Nếu cần sửa cảnh quay, hãy chọn công cụ biên tập video như Runway.

Thử cho các công cụ đọc cùng một đoạn tiếng Việt có tên riêng. Sau đó, so sánh cách phát âm, chi phí, độ dễ dùng, khả năng chỉnh giọng và quyền sử dụng bản thu.

Khi làm bản tin hằng tuần, em có thể lưu quy tắc biên tập và tài liệu đã duyệt trong một trợ lý tùy chỉnh. Một quy trình tự động có thể lấy ý tưởng từ biểu mẫu, gọi AI viết bản nháp qua API rồi chuyển cho người biên tập duyệt trước khi đăng. Nếu dùng nhiều trợ lý, hãy chia việc rõ ràng. Một trợ lý viết, một trợ lý so với nguồn và báo chỗ sai.

## 6. Hoạt động tự học không cần tài khoản

**Hoạt động 1 – Ma trận lựa chọn công cụ.** Chọn một nhiệm vụ: giải thích ảnh biểu đồ môi trường; viết nội dung truyền thông; tạo phụ đề bản ghi giả định. Điền bảng:

| Mục | Câu trả lời của em |
|---|---|
| Nhiệm vụ và người sử dụng | |
| Dạng đầu vào/đầu ra | |
| Đặc điểm công cụ cần có | |
| Dữ liệu không được chia sẻ | |
| Cách kiểm tra đầu ra | |

**Hoạt động 2 – Trợ lý tùy chỉnh.** Viết cấu hình gồm vai trò, 2 chỉ dẫn, nguồn được phép dùng, định dạng trả lời, cách báo “chưa đủ căn cứ”. Hãy tự đưa ra 3 tình huống thử trợ lý: câu hỏi đúng phạm vi, câu ngoài phạm vi và yêu cầu nhập thông tin nhạy cảm.

## 7. Từ vựng song ngữ

| English | Tiếng Việt | Nhận diện |
|---|---|---|
| Input / Output | Đầu vào / đầu ra | Dữ liệu gửi và kết quả nhận được |
| Modality / Multimodal | Phương thức / đa phương thức | Một hoặc nhiều dạng biểu diễn thông tin |
| Text-to-image | Văn bản thành ảnh | Tạo ảnh theo mô tả |
| Image-to-text | Ảnh thành văn bản | Mô tả hoặc nhận dạng thông tin từ ảnh |
| Speech-to-text | Lời nói thành văn bản | Chép lời |
| Custom assistant | Trợ lý tùy chỉnh | Công cụ được cấu hình theo nhiệm vụ |
| Instructions | Chỉ dẫn | Điều kiện, vai trò, mục tiêu cho trợ lý |
| Fine-tuning | Tinh chỉnh mô hình | Huấn luyện bổ sung có điều chỉnh tham số/thành phần |
| Privacy / Security | Quyền riêng tư / bảo mật | Bảo vệ dữ liệu và quyền truy cập |
| PII | Thông tin định danh cá nhân | Thông tin có khả năng nhận diện một người |
| Hallucination / Bias | Ảo giác / thiên kiến | Nội dung sai/không căn cứ; xu hướng sai lệch |
| Consistency | Tính nhất quán | Mức ổn định của kết quả theo tiêu chí |

## 8. Luyện tập Bài 03 (20 câu, đáp án tách riêng)

**Một đáp án đúng (01–10)**

**GAI-B03-01 [NB, 1.3].** Một công cụ nhận ảnh biểu đồ và tạo bản mô tả bằng chữ. Đầu vào chính và đầu ra chính lần lượt là:
- A. Văn bản → video.
- B. Hình ảnh → văn bản.
- C. Âm thanh → hình ảnh.
- D. Hình ảnh → âm thanh.

**GAI-B03-02 [TH, 1.3].** Một công cụ đọc ảnh được. Kết luận nào chính xác nhất?
- A. Công cụ chắc chắn tạo được video.
- B. Công cụ chắc chắn phát được âm thanh.
- C. Công cụ luôn hỗ trợ mọi định dạng tệp.
- D. Cần kiểm tra riêng khả năng tạo ảnh hoặc các đầu ra khác.

**GAI-B03-03 [NB, 1.4].** Thao tác nào là tùy chỉnh trợ lý bằng chỉ dẫn?
- A. Đặt vai trò “trợ lý giải thích cho HS lớp 10” và mẫu đầu ra.
- B. Tự huấn luyện mạng lớn từ đầu.
- C. Thay GPU của máy chủ.
- D. Đổi tên tệp ảnh mà không đổi chỉ dẫn.

**GAI-B03-04 [TH, 1.4].** Việc đưa một tài liệu tham khảo vào ngữ cảnh của trợ lý đã huấn luyện có nghĩa là:
- A. Mô hình chắc chắn được huấn luyện lại từ đầu.
- B. Mô hình chỉ có thể trả lời bằng âm thanh.
- C. Có thể bổ sung nguồn cho lần xử lý mà không nhất thiết đổi trọng số.
- D. Mọi phát biểu từ trợ lý chắc chắn đúng.

**GAI-B03-05 [TH, 1.5].** Học sinh muốn tạo phụ đề từ bản ghi giả định được phép sử dụng. Tiêu chí chức năng quan trọng nhất là:
- A. Nhận văn bản và tổng hợp giọng nói nhưng không chép lời từ bản ghi.
- B. Nhận ghi âm/video, chép lời và xuất phụ đề có thời gian.
- C. Chép lời thành văn bản thuần nhưng không hỗ trợ mốc thời gian phụ đề.
- D. Tạo video từ ảnh, không nhận bản ghi có lời thoại.

**GAI-B03-06 [VD, 1.5].** Để chọn công cụ phân tích một bảng dữ liệu nhạy cảm, nên ưu tiên:
- A. Phương án được cấp quyền, có bảo mật phù hợp; dùng dữ liệu giả lập nếu không cần dữ liệu thật.
- B. Công cụ miễn phí bất kỳ.
- C. Công cụ yêu cầu tải bảng lên công khai.
- D. Công cụ nổi tiếng nhất, không cần xem điều khoản.

**GAI-B03-07 [TH, 1.6].** AI trả lời rằng hạn đăng ký là ngày X, nhưng không dẫn nguồn. Cách làm đúng nhất:
- A. Tin nếu câu trả lời trình bày đẹp.
- B. Chuyển tiếp ngay cho lớp.
- C. Tìm văn bản/thông báo hiện hành để xác minh ngày.
- D. Chỉ yêu cầu AI nhắc lại câu tương tự.

**GAI-B03-08 [TH, 1.6].** Hai lần dùng cùng yêu cầu, công cụ tạo hai bản thiết kế khác nhau. Nhận xét phù hợp nhất:
- A. Chắc chắn cả hai đều đúng.
- B. Chắc chắn mô hình không được huấn luyện.
- C. Có thể do cơ chế sinh/ngữ cảnh; đánh giá từng đầu ra theo tiêu chí.
- D. Chỉ cần chọn bản nhiều chữ hơn.

**GAI-B03-09 [VD, 1.5].** Em cần tra văn bản chính thức về cuộc thi, sau đó viết một bản tóm tắt cho bạn bè. Cách làm tốt nhất:
- A. Chỉ yêu cầu AI tạo một văn bản tương tự.
- B. Tìm văn bản gốc, cung cấp nội dung phù hợp cho công cụ tóm tắt và rà soát lại.
- C. Chỉ dùng công cụ tạo ảnh.
- D. Chọn một tin nhắn chuyển tiếp không rõ nguồn.

**GAI-B03-10 [TH, 1.6].** Quyền riêng tư khi dùng AI phụ thuộc vào:
- A. Màu giao diện.
- B. Độ dài tên ứng dụng.
- C. Số lượng ảnh đầu ra.
- D. Chính sách, quyền truy cập, cài đặt và cách xử lý dữ liệu của dịch vụ.

**Nhiều đáp án (11–14)**

**GAI-B03-11 [NB, 1.3].** Những nhận định nào đúng về phương thức đầu vào và đầu ra của GenAI?
- A. Mọi công cụ nhận ảnh đều có khả năng tạo video.
- B. Công cụ tổng hợp giọng nói có thể nhận văn bản và xuất âm thanh.
- C. Âm thanh chỉ có thể là đầu ra, không thể là đầu vào.
- D. Công cụ mô tả ảnh có thể nhận ảnh kèm câu hỏi văn bản.

**GAI-B03-12 [TH, 1.4].** Cách nào có thể tùy chỉnh hành vi trợ lý mà không nhất thiết huấn luyện lại mô hình từ đầu?
- A. Đặt hướng dẫn cho vai trò.
- B. Chỉ định định dạng đầu ra.
- C. Thêm tài liệu tham chiếu được phép.
- D. Bắt buộc thiết kế mạng nơ-ron mới.

**GAI-B03-13 [VD, 1.5].** Khi chọn công cụ tạo ảnh giáo dục, những tiêu chí nào phù hợp?
- A. Chi phí và quyền sử dụng.
- B. Khả năng tạo/chỉnh ảnh phù hợp nhiệm vụ.
- C. Chỉ dựa vào quảng cáo “tốt nhất” không có kiểm tra.
- D. Kiểm tra quyền riêng tư, chất lượng đầu ra.

**GAI-B03-14 [TH, 1.6].** Hạn chế nào có thể gặp khi sử dụng GenAI?
- A. Kết quả luôn đúng độc lập dữ liệu.
- B. Cùng một dữ kiện đầu vào, mọi cách triển khai đều cho đáp án giống hệt nhau.
- C. Thiên kiến.
- D. Thông tin sai hoặc cũ.

**Đúng/Sai (15–16)**

**GAI-B03-15 [TH, 1.4].** “Tùy chỉnh trợ lý bằng chỉ dẫn không nhất thiết làm thay đổi trọng số mô hình.” Chọn Đúng hoặc Sai.

**GAI-B03-16 [TH, 1.6].** “Mọi dịch vụ AI đều có chính sách dữ liệu và cách lưu hội thoại giống nhau.” Chọn Đúng hoặc Sai.

**Sắp xếp (17)**

**GAI-B03-17 [VD, 1.5].** Nhóm bắt đầu bằng việc xác định sản phẩm cần tạo và chỉ thử công cụ sau khi đã so sánh các phương án. Sắp xếp các bước theo quy trình này.
- A. Thử trên mẫu an toàn và kiểm tra kết quả.
- B. Xác định mục đích và đầu ra.
- C. So sánh chức năng, chi phí và bảo mật.
- D. Xác định dạng dữ liệu và các giới hạn của nhiệm vụ.

**Ghép cặp (18–19)**

**GAI-B03-18 [TH, 1.3].** Ghép nhiệm vụ (1–4) với chuyển đổi (A–D).

| Nhiệm vụ | Chuyển đổi |
|---|---|
| 1. Sinh ảnh từ đoạn mô tả | A. Ảnh → văn bản |
| 2. Chép lời bản ghi âm | B. Văn bản → ảnh |
| 3. Mô tả biểu đồ trong ảnh | C. Văn bản → văn bản |
| 4. Tóm tắt đoạn văn | D. Âm thanh → văn bản |

**GAI-B03-19 [TH, 1.5].** Ghép tiêu chí với câu hỏi.

| Tiêu chí | Câu hỏi |
|---|---|
| 1. Chức năng | A. Có nhập thông tin cá nhân vào dịch vụ được không? |
| 2. Chi phí | B. Có xuất đúng dạng ảnh/phụ đề cần thiết không? |
| 3. Bảo mật | C. Có phí thuê bao, giới hạn miễn phí hoặc phí phát sinh không? |
| 4. Chất lượng | D. Kết quả có đáp ứng tiêu chí chính xác và rõ ràng không? |

**Chọn sơ đồ (20)**

**GAI-B03-20 [VD, 1.4].** Chọn sơ đồ mô tả việc tạo trợ lý tùy chỉnh dựa trên mô hình đã huấn luyện, không nhất thiết học lại trọng số.

```
A. Dữ liệu -> huấn luyện bắt buộc từ đầu mỗi câu hỏi
B. Mô hình có sẵn + chỉ dẫn + nguồn được cấp -> trợ lý theo nhiệm vụ
C. Mã hóa ảnh -> bắt buộc xuất ảnh, không có chỉ dẫn
D. Tải mọi dữ liệu riêng tư -> trợ lý luôn đúng
```

## 9. Tự đánh giá

- [ ] Em phân biệt đầu vào và đầu ra, không giả định mọi công cụ có mọi tính năng.
- [ ] Em hiểu tùy chỉnh trợ lý khác với huấn luyện/tinh chỉnh mô hình.
- [ ] Em biết chọn công cụ theo nhiệm vụ, khả năng, chi phí, quyền riêng tư và chất lượng.
- [ ] Em kiểm chứng được dữ kiện AI quan trọng, biết tránh chia sẻ dữ liệu không được phép.

**Nguồn:** [A04 – Exam Objectives, mục 1.3–1.6, tr.2](https://www.pearson.com/content/dam/pearson-sites/shared/documents/pdf/certiport/certiport-ccs-gen-ai-foundations-exam-objectives.pdf); [A03 – Website cuộc thi](https://aiorbehind.vn/); [B01 – Microsoft GenAI for Beginners bản Việt](https://github.com/microsoft/generative-ai-for-beginners/blob/main/translations/vi/README.md); [B03 – Code.org How AI Works](https://code.org/en-US/curriculum/how-artificial-intelligence-works); [B17 – Microsoft Learn: AI có trách nhiệm](https://learn.microsoft.com/vi-vn/training/modules/responsible-ai/).

## Giải nghĩa nhanh

**Đầu vào và đầu ra**  
Em gửi bản ghi âm và nhận bản chép lời. Bản ghi là đầu vào, phần chữ nhận lại là đầu ra.

**Đa phương thức**  
Công cụ xử lý được nhiều dạng thông tin. Ví dụ, em gửi cả ảnh và câu hỏi để nhờ giải thích một biểu đồ.

**Nhận dạng chữ · OCR**  
Chuyển chữ trong ảnh thành văn bản em có thể tìm kiếm hoặc sửa.

**Tổng hợp giọng nói**  
Tạo lời đọc từ chữ. Ví dụ, phần mềm đọc thành tiếng bản tin em đã viết.

**Trợ lý tùy chỉnh**  
Trợ lý được đặt sẵn lời dặn hoặc tài liệu để làm một việc quen thuộc, như soạn tin theo mẫu của trường.

**Huấn luyện thêm · Fine-tuning**  
Dùng thêm ví dụ để điều chỉnh các tham số của mô hình đã học. Chỉ đính kèm một tệp vào câu hỏi thường không làm điều này.

**Giao diện lập trình · API**  
Cách hai chương trình trao đổi yêu cầu và kết quả. Ví dụ, phần mềm làm phụ đề gửi âm thanh đến dịch vụ chép lời rồi nhận lại chữ.

**Thông tin nhận diện cá nhân · PII**  
Thông tin có thể giúp nhận ra một người, khi đứng riêng hoặc ghép với thông tin khác.

---

# BÀI 04. KỸ THUẬT PROMPT CƠ BẢN

Muốn AI viết một thông báo, vẽ tranh hay làm video, em cần nói rõ điều gì?

## 1. Mục tiêu

- Viết yêu cầu để AI tìm ý, tóm tắt hoặc soạn văn bản (2.1).
- Yêu cầu AI đổi cách trình bày, sửa lỗi, vẽ biểu đồ, dịch hoặc giải thích lại cho người đọc khác (2.2).
- Viết prompt để tạo/chỉnh hình ảnh, mô tả ảnh và khám phá ý tưởng (2.3).
- Nhận biết các yêu cầu khi tạo/chỉnh video: chuyển động, nội suy, tô màu, avatar, thêm/xóa đối tượng và phụ đề (2.4).
- Kiểm tra đầu ra và hiểu giới hạn công cụ, quyền riêng tư và quyền sử dụng nội dung.

## 2. Prompt là gì?

Prompt là điều em hỏi hoặc giao cho AI làm. Ví dụ, “Hãy tóm tắt đoạn văn này trong ba câu”. Nếu công cụ cho phép, em có thể gửi kèm ảnh, tệp hoặc bản ghi âm.

Thiết kế prompt (prompt engineering) gồm ba việc. Viết yêu cầu, đọc kết quả và sửa yêu cầu nếu kết quả chưa đạt. Dù đã viết rõ, em vẫn cần kiểm tra thông tin AI đưa ra.

### 2.1. Những thành phần thường hữu ích

| Thành phần | Câu hỏi giúp viết rõ |
|---|---|
| Nhiệm vụ (task) | Muốn công cụ làm gì? |
| Ngữ cảnh (context) | Dựa vào nội dung nào, dành cho ai? |
| Dữ liệu đầu vào (input) | Văn bản, ảnh, bảng hay mô tả nào được phép dùng? |
| Yêu cầu/ràng buộc (constraints) | Độ dài, ngôn ngữ, phạm vi, điều không được thêm? |
| Định dạng đầu ra (output format) | Danh sách, bảng, dàn ý, ảnh hay video nào? |
| Tiêu chí kiểm tra | Đầu ra nào được coi là đạt? Phần nào phải xác minh? |

Em có thể chọn những thành phần cần cho bài của mình. Một câu hỏi đơn giản có thể chỉ cần một dòng. Khi làm báo cáo, em nên nói rõ nguồn dữ liệu, cách trình bày và những điều cần kiểm tra.

### 2.2. So sánh prompt mơ hồ và cụ thể

**Prompt A:** “Viết về AI.”

**Prompt B:** “Hãy viết đoạn 120–150 từ bằng tiếng Việt giải thích AI tạo sinh cho học sinh lớp 10 chưa biết AI. Nêu một ví dụ trong học tập và một giới hạn cần kiểm chứng. Không đưa số liệu chưa được cung cấp.”

Prompt B xác định đối tượng, chủ đề, độ dài, nội dung và giới hạn; có khả năng cho kết quả gần yêu cầu hơn. Sau khi nhận đầu ra, vẫn phải kiểm tra tính chính xác của khái niệm, độ dài và việc tuân theo giới hạn.

### 2.3. Công thức thực hành

```
MỤC TIÊU + NGỮ CẢNH/DỮ LIỆU + YÊU CẦU + ĐỊNH DẠNG
             ↓
             PROMPT
             ↓
             ĐẦU RA
             ↓
   KIỂM TRA, CHỈNH SỬA HOẶC HỎI LẠI
```

Bài 05 sẽ rèn kỹ thuật tinh chỉnh nâng cao. Bài 04 tập trung xác định đúng loại tác vụ và đưa yêu cầu phù hợp.

## 3. Prompt để khai thác, tóm tắt và tạo văn bản — mục 2.1

### 3.1. Khai thác thông tin (information gathering)

**Tình huống:** Em cần tìm hiểu cách phân loại rác nhưng chưa biết nguồn nào phù hợp.

Prompt tham khảo:

> Hãy đề xuất 5 câu hỏi cần tìm hiểu về phân loại rác trong trường học, kèm loại nguồn cần tìm cho từng câu (ví dụ cơ quan quản lý, tài liệu khoa học). Nếu không có quyền truy cập nguồn, không bịa tên tài liệu hay đường dẫn.

Nếu hỏi sự kiện hiện thời, công cụ phải có khả năng truy xuất nguồn hoặc em cần tự tìm. **AI tạo danh sách nội dung cần tìm khác với việc thật sự truy xuất và đọc bằng chứng.**

**Kiểm tra:** câu hỏi có trọng tâm không? nguồn có phù hợp không? có URL/tài liệu thật hay chỉ là đề xuất? Dùng ngày truy cập và văn bản gốc để xác minh.

### 3.2. Tóm tắt (summarization)

Dữ liệu giả lập (không phải số liệu thật):

> Nhóm môi trường thử thu gom giấy ở hai khu vực giả định A và B. Trong ba ngày, A thu 8 kg còn B thu 5 kg. Nhóm chưa khảo sát số học sinh hoặc sự khác biệt thời gian sử dụng giữa hai khu vực.

Prompt:

> Tóm tắt đoạn trên thành 3 gạch đầu dòng. Giữ nguyên các số liệu, ghi rõ đây là ví dụ giả định, không kết luận khu vực A có ý thức tốt hơn B vì thiếu dữ kiện.

**Kiểm tra bắt buộc:** 8 kg và 5 kg không bị đổi, không thêm tỷ lệ hoặc nguyên nhân thiếu căn cứ. Tóm tắt không được lược bỏ điều kiện hoặc giới hạn làm thay đổi ý nghĩa.

### 3.3. Tạo nội dung và ý tưởng (content creation and ideation)

Prompt:

> Đề xuất 5 ý tưởng truyền thông giảm rác nhựa cho CLB học sinh THPT, mỗi ý gồm mục tiêu và hoạt động dễ thực hiện. Chỉ dùng các vật liệu an toàn, không giả định ngân sách hay số liệu thực tế. Trình bày bảng.

Đây là tạo sinh ý tưởng, không phải chứng minh các ý tưởng sẽ hiệu quả. Học sinh cần đánh giá tính khả thi, chi phí, người thực hiện, sự phù hợp với nội quy.

### 3.4. Chọn prompt thích hợp

| Tác vụ | Từ khóa yêu cầu | Tiêu chí kiểm tra |
|---|---|---|
| Tìm hiểu | Gợi ý câu hỏi, nguồn cần tìm, giải thích phạm vi | Nguồn và dữ kiện xác thực |
| Tóm tắt | Nêu ý chính, giữ số liệu, giới hạn độ dài | Không thêm/bớt sai ý |
| Tạo ý tưởng | Đề xuất phương án, tiêu chí, đối tượng | Đa dạng, phù hợp, khả thi |
| Soạn văn bản | Tạo bản nháp, giọng văn, định dạng | Đúng thông tin, không cam kết ngoài dữ liệu |

## 4. Prompt chuyển đổi nội dung — mục 2.2

### 4.1. Tái định dạng (reformatting)

Yêu cầu: “Chuyển đoạn văn trên thành bảng gồm Hoạt động – Người thực hiện – Thời hạn. Nếu thiếu người thực hiện hoặc ngày, ghi ‘Chưa xác định’; không tự bổ sung.”

Dùng khi tổ chức lại nội dung nhưng bảo toàn dữ kiện. Nếu bảng sai cột hoặc thiếu dữ liệu, sửa đầu ra hoặc chỉ dẫn.

### 4.2. Biên tập và hiệu đính (editing, proofreading)

Yêu cầu: “Sửa lỗi chính tả, dấu câu và câu rườm rà trong đoạn văn. Giữ nguyên thông tin, tên riêng và số liệu. Liệt kê thay đổi quan trọng.”

Biên tập không đồng nghĩa kiểm chứng sự thật. Công cụ có thể sửa sai tên riêng hoặc làm thay đổi sắc thái; đọc lại bản gốc và bản sửa.

### 4.3. Trực quan hóa (visualization)

Dữ liệu giả định:

| Ngày | Lượng giấy thu gom (kg) |
|---|---:|
| Thứ Hai | 2 |
| Thứ Ba | 5 |
| Thứ Tư | 3 |

Yêu cầu: “Đề xuất biểu đồ cột cho ba ngày, trục ngang là ngày, trục dọc là kg từ 0. Viết tiêu đề, nhãn trục và mô tả xu hướng. Không tự thêm ngày hoặc số liệu.”

Đọc từng cột và so với bảng gốc. Từ thứ Hai đến thứ Tư, các cột phải lần lượt là 2, 5 và 3 kg. Kiểm tra xem trục dọc có bắt đầu từ 0 và ghi đơn vị kg chưa. Nếu AI chỉ đưa lời hướng dẫn, em có thể dùng bảng tính để vẽ.

### 4.4. Chuyển phương tiện/trình bày (transformation)

- Đoạn bài báo → dàn ý slide: nêu số slide, ý chính, đối tượng, nguồn.
- Văn bản → kịch bản giọng đọc: chỉ định thời lượng dự kiến, nhịp, giọng điệu; kiểm tra liệu công cụ có tạo được tệp âm thanh.
- Biên bản → bản tóm tắt hành động: giữ các quyết định, người phụ trách nếu có, thời hạn; nếu thiếu ghi rõ.

Ví dụ: “Chuyển bài giới thiệu môi trường thành dàn ý 4 slide. Mỗi slide 1 thông điệp, tối đa 3 gạch đầu dòng, gợi ý hình minh họa gốc; không thêm dữ kiện.”

### 4.5. Dịch (translation)

Prompt: “Dịch đoạn tiếng Anh sau sang tiếng Việt cho học sinh THPT. Giữ thuật ngữ ‘token’, ‘dataset’, ‘Transformer’ trong ngoặc sau bản dịch. Nếu thuật ngữ có nhiều cách hiểu, ghi chú chứ không tự thay nghĩa.”

Kiểm tra: số liệu/đơn vị, tên riêng, từ viết tắt, bối cảnh và thuật ngữ; bản dịch tự nhiên có thể vẫn sai nghĩa.

### 4.6. Cá nhân hóa và điều chỉnh độ khó (personalization/adaptation)

Prompt: “Giải thích tokenization cho học sinh lớp 10 chưa học lập trình, dùng ví dụ một câu tiếng Việt giả lập, không khẳng định ví dụ là token hóa thật của một mô hình. Kết thúc bằng một câu tự kiểm tra.”

Cá nhân hóa là điều chỉnh cách trình bày cho người học, không cần thu thập danh tính hay dữ liệu nhạy cảm. Có thể cho cùng nội dung hai phiên bản: giải thích trực quan cho người mới, chú giải kỹ thuật cho giáo viên.

## 5. Prompt tạo và chỉnh sửa hình ảnh — mục 2.3

### 5.1. Tạo ảnh cho mục đích xác định

Một yêu cầu tạo ảnh có thể nêu chủ thể, bối cảnh, bố cục, ánh sáng, màu sắc, phong cách, tỷ lệ khung hình, chi tiết cần giữ hoặc tránh nếu công cụ hỗ trợ.

Ví dụ tự tạo:

> Tạo minh họa giáo dục về hai thùng phân loại giấy và nhựa trong sân trường giả định, góc nhìn ngang, ánh sáng ban ngày, nền gọn gàng, bố cục để có khoảng trống đặt tiêu đề, tỷ lệ 16:9, không có logo hay người nhận diện được.

**Kiểm tra:** minh họa đúng hai vật thể, cấu trúc hợp lý, không xuất hiện chữ sai, dấu hiệu nhận diện không mong muốn, hình ảnh gây hiểu lầm. Nếu cần chữ chính xác, có thể đặt chữ bằng công cụ thiết kế sau khi tạo ảnh, không dựa hoàn toàn vào chữ do AI sinh.

### 5.2. Khám phá ý tưởng nghệ thuật

Prompt: “Đề xuất ba cách bố cục cho một poster truyền thông giảm giấy dùng một lần, mỗi cách mô tả màu chủ đạo, biểu tượng, chỗ đặt tiêu đề và khác biệt về thông điệp; không sao chép poster có sẵn.”

Đầu ra có thể là văn bản đề xuất hoặc hình minh họa theo khả năng công cụ. Mục đích là khảo sát phương án, không khẳng định một bản thiết kế là đáp án duy nhất.

### 5.3. Chỉnh sửa hình ảnh hiện có

Ví dụ sử dụng ảnh giả lập về một vật thể:

> Giữ nguyên hình dáng và màu sắc của mô hình thùng rác; chỉ thay nền phức tạp bằng nền sáng trung tính. Không thêm chữ, không thêm vật thể, giữ chủ thể ở giữa khung.

Phân biệt **tạo ảnh mới** với **chỉnh vùng của ảnh đầu vào**. Prompt chỉnh sửa nên xác định giữ gì và thay gì. Khả năng xử lý từng vùng, giữ nguyên pixel, độ chính xác phụ thuộc công cụ; chỉ nói “giữ nguyên” không bảo đảm toàn bộ ảnh ngoài vùng chỉnh không đổi. So sánh ảnh trước/sau để kiểm tra chi tiết ngoài ý muốn. Chỉ dùng ảnh được phép.

### 5.4. Mô tả ảnh (image description)

Prompt: “Mô tả các vật thể có thể quan sát trong ảnh biểu đồ được cấp; ghi rõ phần nhỏ/khó đọc. Không suy ra danh tính, ý định hoặc đặc điểm không thể xác định từ ảnh.”

Công cụ có thể đọc nhầm chữ, số, vật thể. Chỉ nhận xét điều thấy được và ghi nhận bất định; đối chiếu nguồn gốc ảnh.

| Yêu cầu ảnh | Dạng tác vụ | Đầu ra |
|---|---|---|
| Sinh minh họa theo mô tả | Text-to-image | Ảnh |
| Thay nền, giữ chủ thể | Image editing | Ảnh chỉnh |
| Gợi ý 3 cách bố cục | Ideation | Ý tưởng văn bản/ảnh mẫu |
| Mô tả hình biểu đồ | Image-to-text | Văn bản |

## 6. Prompt tạo và chuyển đổi video — mục 2.4

Các ví dụ dưới đây là bài tập nhận diện yêu cầu, không cần công cụ video trả phí. Công cụ chỉ tạo video khi có tính năng phù hợp; prompt văn bản trên chatbot không tự sinh được tệp video. Khi làm video thật, cần kiểm tra quyền sử dụng ảnh, giọng nói, người xuất hiện; không giả mạo người thật hoặc sử dụng thông tin nhận diện không được phép.

### 6.1. Thêm chuyển động vào ảnh (image animation)

Yêu cầu: “Từ ảnh minh họa giả lập một chiếc lá trong sân trường, tạo đoạn chuyển động 4 giây với lá rung nhẹ, camera cố định, giữ nền và màu sắc nhất quán.”

Đầu vào ảnh; đầu ra video/chuỗi khung hình nếu hệ thống hỗ trợ. Kiểm tra chuyển động tự nhiên, biến dạng hình, nhảy cảnh.

### 6.2. Nội suy khung hình (frame interpolation)

Nội suy tạo khung hình trung gian giữa các khung đã có để chuyển động mượt hơn hoặc tăng số khung hình đầu ra tùy mục tiêu.

```
Khung có sẵn A  --> [khung trung gian] -->  Khung có sẵn B
```

Prompt: “Tạo thêm khung hình trung gian giữa các khung đã cung cấp để chuyển động mượt, giữ đối tượng và hướng di chuyển. Không tự thêm cảnh mới.” Công cụ nội suy có thể không nhận prompt văn bản mà dùng thiết lập kỹ thuật. Hình ảnh trung gian là ước lượng, không phải bằng chứng sự kiện thực.

### 6.3. Tô màu video đen trắng (colorization)

Yêu cầu: “Tô màu cho video minh họa đen trắng, ưu tiên màu tự nhiên, giữ chi tiết và độ nhất quán giữa khung hình. Nếu không có thông tin màu gốc, ghi rõ màu chỉ là ước đoán.”

Màu được sinh không nhất thiết là màu thật trong quá khứ. Đặc biệt với tư liệu lịch sử, ghi rõ đã phục chế/chỉnh màu bằng AI khi sử dụng.

### 6.4. Avatar đọc kịch bản (avatar video)

Yêu cầu: “Dùng nhân vật hư cấu được cấp quyền, đọc kịch bản 45 từ về môi trường bằng tiếng Việt, giọng trung tính, thêm phụ đề kiểm tra được.” Không dùng ảnh/giọng người thật mà chưa có quyền; không giả danh.

Kiểm tra phát âm, đồng bộ lời/hình, tên riêng, phụ đề và nội dung.

### 6.5. Thêm hoặc loại bỏ đối tượng (object addition/removal)

Yêu cầu: “Trong video hoạt hình gốc được phép chỉnh sửa, loại bỏ một hộp giấy giả lập xuất hiện ở góc phải, điền nền hợp lý; giữ những đối tượng còn lại.” Kiểm tra chuyển động, bóng đổ, nền giữa các khung. Không chỉnh để xuyên tạc chứng cứ hoặc đánh lừa người xem.

### 6.6. Phụ đề tự động (automated subtitling)

Yêu cầu: “Chép lời từ bản ghi thuyết minh được phép, chia phụ đề ngắn và đồng bộ thời gian; đánh dấu câu không nghe rõ. Không tự sửa số liệu hoặc thêm nội dung nghe không được.”

Bật video và đọc phụ đề cùng lúc. Kiểm tra tên riêng, chính tả và thời điểm hiện từng câu. Nghe lại chỗ có tiếng ồn. Nếu vẫn chưa nghe rõ, đánh dấu để kiểm tra sau.

### 6.7. Bảng nhận diện tác vụ video

| Thuật ngữ | Thao tác chính | Rủi ro/kiểm tra |
|---|---|---|
| Animation | Thêm chuyển động cho ảnh | Biến dạng, chuyển động |
| Interpolation | Sinh khung trung gian | Vật thể/hướng, vệt lỗi |
| Colorization | Ước lượng màu cho hình đen trắng | Không xem màu sinh là bằng chứng |
| Avatar | Nhân vật đọc kịch bản | Quyền dùng ảnh/giọng, nội dung, đồng bộ |
| Object removal/addition | Chỉnh thành phần trong video | Tính nhất quán, không xuyên tạc |
| Subtitling | Chép lời và đồng bộ phụ đề | Nghe nhầm, tên riêng, thời gian |

### Giữ điều gì khi chuyển đổi nội dung?

Khi tóm tắt biên bản, em có thể giữ nguyên những câu quan trọng (trích xuất, extractive) hoặc viết lại ý chính bằng lời của mình (diễn đạt lại, abstractive, còn gọi là tóm tắt trừu tượng). Dù chọn cách nào, hãy kiểm tra xem ai phụ trách, phải làm gì và hạn chót là ngày nào.

Với cảnh sân trường, em muốn máy quay lia từ trái sang phải trên một ảnh, thêm hình ở giữa hai khung của cùng một cảnh hay xóa một vật? Nếu xóa vật, hãy yêu cầu AI dựa vào các khung hình gần đó để vẽ lại phần nền bị che (inpainting). Kiểm tra xem người và các chuyển động khác có bị thay đổi không.

Muốn người xem theo dõi khi tắt tiếng, hãy đồng bộ phụ đề với lời thoại, ghi âm thanh quan trọng bằng chữ và kiểm tra độ dễ đọc. Nếu chỉ sửa bài viết, chỉ rõ phạm vi như “Sửa chính tả, giữ lập luận và số liệu”.

## 7. Hoạt động tự học

**Hoạt động 1.** Từ bảng 2–5–3 kg ở mục 4.3, viết:
- Một prompt tóm tắt số liệu.
- Một prompt yêu cầu biểu đồ.
- Một câu kiểm chứng để xem kết quả có giữ đơn vị và số liệu không.

**Hoạt động 2.** Một CLB muốn làm video giới thiệu dài 30 giây về phân loại rác. Viết hai prompt: (a) bản kịch bản; (b) yêu cầu hình/video cho cảnh mở đầu. Nêu đầu vào và đầu ra, phân biệt bản thảo văn bản với video hoàn chỉnh. Sử dụng nhân vật và số liệu giả định hoặc được phép.

**Hoạt động 3.** So sánh một prompt mơ hồ và một prompt cụ thể theo 6 thành phần ở mục 2.1. Đặt hai tiêu chí kiểm tra đầu ra, ghi nhận điều gì còn chưa xác minh.

## 8. Từ vựng song ngữ

| English | Tiếng Việt | Ý nghĩa |
|---|---|---|
| Prompt / Prompt engineering | Lời nhắc / kỹ thuật thiết kế prompt | Yêu cầu cho AI; xây dựng, đánh giá, cải tiến |
| Task / Constraints | Nhiệm vụ / ràng buộc | Công việc và giới hạn |
| Summarization | Tóm tắt | Giữ ý chính, giảm độ dài |
| Ideation | Phát triển ý tưởng | Đề xuất phương án |
| Reformatting | Tái định dạng | Đổi cấu trúc trình bày |
| Proofreading / Editing | Hiệu đính / biên tập | Sửa lỗi và cách diễn đạt |
| Visualization | Trực quan hóa | Biểu diễn thông tin bằng hình/bảng/biểu đồ |
| Translation / Adaptation | Dịch / điều chỉnh | Chuyển ngôn ngữ hoặc cách trình bày |
| Aspect ratio | Tỷ lệ khung hình | Quan hệ chiều rộng và chiều cao |
| Image editing | Chỉnh ảnh | Thay đổi ảnh được cung cấp |
| Image animation | Tạo chuyển động từ ảnh | Tạo chuỗi hình/video |
| Frame interpolation | Nội suy khung hình | Ước lượng khung giữa các khung có sẵn |
| Colorization | Tô màu | Tạo/ước lượng màu cho tư liệu đen trắng |
| Avatar | Nhân vật đại diện số | Có thể đọc kịch bản nếu công cụ hỗ trợ |
| Object removal | Xóa đối tượng | Chỉnh vùng/đối tượng trong ảnh hoặc video |
| Automated subtitling | Tạo phụ đề tự động | Chép lời và gắn thời điểm |

## 9. Luyện tập Bài 04 (20 câu, đáp án tách riêng)

**Một đáp án đúng (01–10)**

**GAI-B04-01 [NB, 2.1].** Prompt là gì trong tương tác GenAI?
- A. Bộ xử lý đồ họa.
- B. Một chứng chỉ quốc tế.
- C. Chỉ dẫn hoặc đầu vào thể hiện nhiệm vụ cần công cụ thực hiện.
- D. Tên tệp kết quả luôn cố định.

**GAI-B04-02 [TH, 2.1].** Prompt nào phù hợp nhất để tóm tắt bài viết môi trường có số liệu?
- A. “Tóm tắt thành 3 ý, giữ nguyên số và đơn vị, không thêm dữ kiện.”
- B. “Viết lại, thêm số liệu cho hấp dẫn bất kể nguồn.”
- C. “Làm gì đó hay hơn.”
- D. “Xóa hết số liệu rồi tự đoán.”

**GAI-B04-03 [VD, 2.1].** Em cần tìm hiểu quy định mới nhất nhưng công cụ chỉ có khả năng sinh văn bản, không truy xuất web. Cách làm đúng nhất?
- A. Yêu cầu bịa đường dẫn để tham khảo.
- B. Dùng bản nháp như văn bản chính thức.
- C. Tăng độ dài câu trả lời để đảm bảo đúng.
- D. Yêu cầu gợi ý câu hỏi/loại nguồn cần tra, sau đó tự tìm và kiểm chứng nguồn hiện hành.

**GAI-B04-04 [TH, 2.2].** Prompt nào có mục đích tái định dạng?
- A. “Sáng tác truyện mới.”
- B. “Chuyển danh sách này thành bảng hai cột, giữ nguyên nội dung.”
- C. “Tìm ảnh trang web.”
- D. “Tạo video từ ảnh.”

**GAI-B04-05 [TH, 2.2].** Khi yêu cầu AI dịch văn bản chuyên môn, chỉ dẫn nào thích hợp nhất?
- A. “Dịch sang tiếng Việt, giữ thuật ngữ gốc trong ngoặc, không đổi số liệu.”
- B. “Đổi thuật ngữ theo ý thích, không cần bám nghĩa.”
- C. “Bỏ mọi tên riêng.”
- D. “Tự thêm dẫn chứng.”

**GAI-B04-06 [VD, 2.2].** Khối lượng giấy thu được từ thứ Hai đến thứ Tư lần lượt là 2, 5, 3 kg. Prompt nào tạo biểu đồ cột giữ đúng thứ tự ngày, số liệu và đơn vị?
- A. “Vẽ biểu đồ cột ghi ngày và đơn vị kg, theo thứ tự giá trị 2, 3, 5.”
- B. “Vẽ biểu đồ đường ghi kg nhưng bỏ nhãn ngày.”
- C. “Vẽ biểu đồ cột theo ngày, nhãn đơn vị kg, giữ đúng 2, 5, 3.”
- D. “Vẽ biểu đồ cột theo ngày, dùng đơn vị phần trăm nhưng giữ nguyên các số 2, 5, 3.”

**GAI-B04-07 [TH, 2.3].** Em muốn tạo ảnh minh họa mới cho poster có chỗ đặt tiêu đề. Prompt thích hợp nhất:
- A. “Tìm một ảnh bất kỳ và ghi là ảnh của em.”
- B. “Tạo ảnh sân trường giả định với hai thùng phân loại rác, bố cục chừa khoảng trống tiêu đề.”
- C. “Đọc bản ghi âm.”
- D. “Tạo hình giống nguyên logo của người khác để tránh phải xin phép.”

**GAI-B04-08 [VD, 2.3].** Khi chỉnh nền ảnh được phép sử dụng và muốn giữ nguyên chủ thể, nên:
- A. Chỉ viết “làm đẹp”, không nêu phần giữ lại.
- B. Yêu cầu thay tất cả phần ảnh.
- C. Tin rằng công cụ không bao giờ thay đổi chủ thể.
- D. Chỉ rõ phần thay đổi và phần giữ, rồi đối chiếu trước/sau.

**GAI-B04-09 [TH, 2.4].** Tạo khung hình trung gian để chuyển động mượt hơn là:
- A. Frame interpolation.
- B. Text proofreading.
- C. Image description.
- D. Translation.

**GAI-B04-10 [TH, 2.4].** Khi tô màu tư liệu đen trắng bằng mô hình AI, nhận định nào đúng nhất?
- A. Màu mới chắc chắn là màu gốc lịch sử.
- B. Tô màu không làm thay đổi thông tin nhìn thấy.
- C. Màu có thể là ước lượng; cần ghi rõ việc chỉnh màu nếu sử dụng làm tư liệu.
- D. Không cần kiểm tra sự nhất quán qua khung hình.

**Nhiều đáp án (11–14)**

**GAI-B04-11 [NB, 2.1].** Prompt có thể dùng để:
- A. Đề xuất ý tưởng.
- B. Bảo đảm mọi thông tin AI đưa ra luôn đúng.
- C. Tóm tắt đoạn văn.
- D. Soạn bản nháp.

**GAI-B04-12 [TH, 2.2].** Những hành động nào phù hợp với tác vụ chuyển đổi nội dung?
- A. Đổi đoạn văn thành dàn ý slide.
- B. Dịch sang ngôn ngữ được yêu cầu.
- C. Thay số liệu nguồn bằng số khác không thông báo.
- D. Khi dịch văn bản, được tự đổi số và đơn vị để câu trôi chảy hơn.

**GAI-B04-13 [TH, 2.3].** Khi viết prompt chỉnh ảnh và chuẩn bị kiểm tra kết quả, những yếu tố nào phù hợp?
- A. Cho rằng ảnh có người thật được phép dùng trong mọi hoàn cảnh.
- B. Chỉ định bối cảnh hoặc bố cục phù hợp và kiểm tra ảnh kết quả.
- C. Nêu vùng hoặc chi tiết cần chỉnh.
- D. Nêu phần cần giữ.

**GAI-B04-14 [TH, 2.4].** Khi yêu cầu tạo phụ đề tự động, tiêu chí nào cần kiểm tra?
- A. Nội dung có khớp bản ghi được phép sử dụng không.
- B. Bắt buộc thêm lời thoại không nghe được.
- C. Chính tả, tên riêng.
- D. Có thể bỏ kiểm tra mốc bắt đầu và kết thúc nếu lời chép đúng.

**Đúng/Sai (15–16)**

**GAI-B04-15 [TH, 2.2].** “Một bản tóm tắt ngắn hơn nhưng làm sai ý nghĩa hoặc số liệu gốc không đạt yêu cầu.” Chọn Đúng hoặc Sai.

**GAI-B04-16 [TH, 2.4].** “Chatbot chỉ tạo văn bản vẫn chắc chắn xuất được tệp video hoàn chỉnh nếu prompt có yêu cầu tạo video.” Chọn Đúng hoặc Sai.

**Sắp xếp (17)**

**GAI-B04-17 [VD, 2.1].** Sắp xếp quy trình soạn bản tóm tắt bằng AI:
- A. Kiểm tra đối chiếu bản tóm tắt với văn bản gốc.
- B. Xác định mục đích, người đọc, độ dài và phạm vi.
- C. Cung cấp văn bản được phép và prompt cụ thể.
- D. Nhận bản tóm tắt đầu ra.

**Ghép cặp (18–19)**

**GAI-B04-18 [TH, 2.2].** Ghép loại chuyển đổi với yêu cầu.

| Loại | Yêu cầu |
|---|---|
| 1. Tái định dạng | A. Đổi sang tiếng Việt, giữ thuật ngữ |
| 2. Hiệu đính | B. Chuyển đoạn văn thành bảng |
| 3. Trực quan hóa | C. Sửa dấu câu mà không đổi nghĩa |
| 4. Dịch | D. Biểu diễn số liệu qua biểu đồ |

**GAI-B04-19 [TH, 2.4].** Ghép tác vụ video với mô tả.

| Tác vụ | Mô tả |
|---|---|
| 1. Animation | A. Chép và đồng bộ lời thoại |
| 2. Interpolation | B. Thêm chuyển động cho ảnh |
| 3. Colorization | C. Ước lượng màu cho đoạn đen trắng |
| 4. Subtitling | D. Sinh khung hình trung gian |

**Chọn sơ đồ (20)**

**GAI-B04-20 [VD, 2.4].** Chọn sơ đồ minh họa đúng nhất quá trình tạo video avatar đọc một kịch bản được phép.

```
A. Bảng điểm cá nhân -> tự đăng công khai -> phụ đề
B. Ảnh đen trắng -> tăng độ phân giải -> màu lịch sử luôn đúng
C. Kịch bản + avatar hư cấu được phép -> công cụ thích hợp -> video -> rà soát lời và hình
D. Văn bản -> đếm ký tự -> tệp video chắc chắn hoàn chỉnh
```

## 10. Tự đánh giá

- [ ] Em phân biệt prompt tìm hiểu, tóm tắt và sáng tạo.
- [ ] Em viết được prompt thay đổi định dạng, biên tập, dịch, tạo biểu đồ mà bảo toàn dữ kiện.
- [ ] Em viết được prompt tạo/chỉnh ảnh và kiểm tra điều cần giữ.
- [ ] Em nhận diện 6 tác vụ video cơ bản; không nhầm bản kịch bản với video.
- [ ] Em kiểm tra đầu ra, quyền sử dụng và không cung cấp dữ liệu cá nhân chưa được phép.

**Nguồn:** [A04 – Exam Objectives, mục 2.1–2.4, tr.2–3](https://www.pearson.com/content/dam/pearson-sites/shared/documents/pdf/certiport/certiport-ccs-gen-ai-foundations-exam-objectives.pdf); [A03 – nguồn hội thảo BTC](https://aiorbehind.vn/); [B01 – Microsoft: GenAI for Beginners, bản Việt](https://github.com/microsoft/generative-ai-for-beginners/blob/main/translations/vi/README.md); [B13 – Prompting Techniques](https://www.promptingguide.ai/techniques); [B16 – Google web.dev: Prompt engineering](https://web.dev/learn/ai/prompt-engineering); [B17 – Microsoft Learn: AI có trách nhiệm](https://learn.microsoft.com/vi-vn/training/modules/responsible-ai/).

---

## Ghi chú phạm vi

Tập 2 bao phủ các mục tiêu 1.3–1.6 và 2.1–2.4, bổ sung kiến thức giới hạn đã làm quen ở Tập 1. Ví dụ, sơ đồ và câu hỏi được tự biên soạn, không sao chép đề thi. Các yêu cầu hình/video chỉ minh họa cách giao nhiệm vụ, không khẳng định công cụ cụ thể luôn hỗ trợ chức năng. Bài 05 sẽ tiếp tục các nội dung 3.1–3.4 (cải tiến prompt, kỹ thuật nâng cao); Bài 06–08 bổ sung xác minh thông tin, đạo đức và tổng ôn. Đề luyện tập chưa được thử nghiệm với học sinh. Không suy ra số câu, thời lượng, điểm chấm của GMetrix từ học liệu này.

## Giải nghĩa nhanh

**Lời yêu cầu · Prompt**  
Điều em muốn AI làm. Ví dụ, “Hãy viết lời giới thiệu câu lạc bộ cho học sinh lớp 10”.

**Ràng buộc**  
Điều kết quả phải tuân theo, chẳng hạn dài tối đa 80 từ hoặc giữ nguyên các con số.

**Định dạng**  
Cách trình bày kết quả, như bảng hai cột, danh sách hoặc đoạn văn.

**Tóm tắt trích xuất**  
Chọn nguyên những câu quan trọng trong bài gốc.

**Tóm tắt bằng lời mới**  
Viết lại ý chính bằng cách diễn đạt khác, vẫn giữ đúng nội dung gốc.

**Khung hình**  
Một ảnh tĩnh trong video. Nhiều khung hình được chiếu liên tiếp tạo cảm giác chuyển động.

**Nội suy khung hình**  
Ước tính hình ở giữa hai khung đã có. Ví dụ, tạo thêm vị trí của quả bóng giữa lúc rời tay và lúc chạm đất.

**Tái tạo vùng ảnh · Inpainting**  
Điền lại phần hình bị che hoặc bị xóa dựa vào vùng xung quanh. Phần được điền là ước đoán của mô hình.
