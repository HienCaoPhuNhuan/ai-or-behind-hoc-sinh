# AI or BEHIND 2026–2027
## TÀI LIỆU TỰ HỌC — TẬP 1: NỀN TẢNG VÀ MÔ HÌNH AI TẠO SINH

**Đối tượng:** Học sinh THPT Phú Nhuận (lớp 10–12)  
**Cập nhật:** 29/12/2026  
**Phạm vi:** Bài 01–02; mục tiêu 1.1, 1.2 và kiến thức mở đầu 1.6 của Generative AI Foundations.  
**Tính chất:** Học liệu tham khảo tự biên soạn, không phải tài liệu/đề thi chính thức của ban tổ chức. Các em tự nguyện học ngoài giờ chính khóa, không cần tài khoản AI trả phí. Đáp án và giải thích nằm trong tài liệu giáo viên riêng; các em hoàn thành bài luyện trước khi đối chiếu.

### Cách học

1. Đọc mục tiêu rồi học lý thuyết theo từng phần; tự giải thích bằng lời của mình thay vì ghi nhớ tên công cụ.
2. Thực hiện hoạt động mô phỏng trên giấy; không đưa thông tin cá nhân, điểm số, hình ảnh của bạn bè lên công cụ AI.
3. Làm câu hỏi luyện tập; đánh dấu câu chưa chắc chắn và ghi lý do chọn.
4. Kiểm tra đáp án cùng giáo viên sau khi làm xong. Nội dung và hình thức được thiết kế theo mục tiêu khảo thí; câu hỏi là câu hỏi mới, không lấy từ phần mềm thi.

**Sáu dạng luyện tập:** một đáp án, nhiều đáp án, đúng/sai, sắp xếp, ghép/kéo thả và chọn sơ đồ. Hai dạng sau dùng biểu diễn văn bản trong bản Markdown; có thể triển khai giao diện tương tác sau. Với bài nhiều đáp án, chọn tất cả phương án đúng. Không áp dụng thang điểm của GMetrix cho các bài tự soạn.

---

# BÀI 01. AI, MACHINE LEARNING, DEEP LEARNING VÀ GENERATIVE AI

Khi nào AI đang nhận dạng đồ vật, khi nào AI đang tạo nội dung mới?

## 1. Mục tiêu cần đạt

Sau bài học, em có thể:

- Phân biệt AI, Machine Learning (ML), Deep Learning (DL) và Generative AI (GenAI).
- Phân biệt tác vụ tạo nội dung, dự báo, phân loại, phân tích, thống kê và tìm kiếm.
- Giải thích tại sao AI tạo sinh có thể hữu ích nhưng cũng có thể đưa ra thông tin sai.
- Chọn cách tiếp cận phù hợp cho một tình huống quen thuộc ở trường học.

## 2. Trí tuệ nhân tạo (Artificial Intelligence — AI)

Trí tuệ nhân tạo (AI) là lĩnh vực nghiên cứu cách giúp máy tính làm những việc như nhận ra đồ vật, học từ ví dụ hoặc tìm cách giải quyết vấn đề. Máy có thể làm theo quy tắc do con người viết, học từ dữ liệu hoặc kết hợp cả hai cách.

Ví dụ:

- Hệ thống nhận diện vật thể trong ảnh.
- Công cụ gợi ý sách dựa trên sở thích.
- Hệ thống tìm đường đi phù hợp với tình trạng giao thông.
- Trợ lý tạo bản nháp bài thuyết trình từ yêu cầu.

Máy tính có thể tự động cộng điểm hoặc xếp tên theo bảng chữ cái bằng những quy tắc có sẵn. Chỉ riêng việc làm nhanh và tự động chưa đủ để gọi một chương trình là AI.

### 2.1. Học máy (Machine Learning — ML)

Với học máy, ta đưa cho máy nhiều ví dụ để máy tìm ra điểm chung. Sau khi học, máy dùng những gì đã học để xử lý trường hợp mới. Chẳng hạn, em có thể dạy máy phân loại rác bằng ảnh.

**Ví dụ phân loại rác:**

- Dữ liệu đầu vào: ảnh chai nhựa, giấy, lon, rác hữu cơ; trong bài tập phân loại có giám sát, mỗi ảnh có nhãn đúng.
- Mục tiêu: nhận biết nhóm vật liệu.
- Kết quả: mô hình đưa ra dự đoán về nhóm của một ảnh mới.
- Đánh giá: dùng dữ liệu kiểm tra chưa tham gia huấn luyện, xem các ảnh bị phân loại nhầm.

Không thể kết luận một mô hình tốt chỉ vì nó làm đúng các ví dụ đã gặp khi học. Khả năng áp dụng cho trường hợp mới được gọi là **khả năng khái quát hóa (generalization)**.

### 2.2. Học sâu (Deep Learning — DL)

Học sâu (DL) là một nhánh của học máy. Máy dùng mạng nơ-ron có nhiều tầng. Khi học từ ảnh, một số tầng có thể nhận ra nét và cạnh. Những tầng sau có thể kết hợp các nét đó thành hình dạng phức tạp hơn.

Mạng nơ-ron nhân tạo được lấy cảm hứng ở mức khái quát từ hệ thần kinh, nhưng không phải bản sao não người. Một mô hình có thể thực hiện tốt một nhiệm vụ mà không có hiểu biết giống con người.

### 2.3. AI tạo sinh (Generative AI — GenAI)

AI tạo sinh (GenAI) dùng những gì đã học từ dữ liệu để tạo nội dung theo yêu cầu. Em có thể nhờ AI viết một đoạn văn, vẽ tranh, tạo âm thanh, làm video hoặc viết mã máy tính.

Ví dụ, em đưa chủ đề “Phân loại rác ở trường” và nhờ AI viết lời giới thiệu cho một tấm áp phích. AI có thể viết một đoạn mới, nhưng đôi khi vẫn lặp lại câu chữ đã gặp khi học.

### 2.4. Mối quan hệ giữa các khái niệm

```
AI  — lĩnh vực rộng, gồm ML và các phương pháp khác
│
└── ML — phương pháp học từ dữ liệu
    │
    └── DL — học sâu với mạng nơ-ron nhiều tầng
          ├── Các ứng dụng phân loại/dự đoán
          └── Nhiều mô hình GenAI hiện đại (LLM, mô hình ảnh...)
```

**Lưu ý:** Đây là sơ đồ về các lĩnh vực và phương pháp, không phải khẳng định mọi mô hình tạo sinh đều là DL. GenAI mô tả chức năng/mục tiêu tạo nội dung, còn DL mô tả một họ phương pháp xây dựng mô hình. Các phương pháp sinh đơn giản cũng tồn tại ngoài học sâu.

| Thuật ngữ | Câu hỏi nhận diện | Ví dụ |
|---|---|---|
| AI | Hệ thống thực hiện nhiệm vụ thông minh nào? | Hệ thống hỗ trợ nhận diện vật thể |
| ML | Hệ thống học mẫu từ dữ liệu hay không? | Dự đoán nhóm rác từ ảnh đã gắn nhãn |
| DL | Sử dụng mạng nơ-ron nhiều tầng hay không? | Mạng học sâu nhận biết vật thể |
| GenAI | Hệ thống có sinh nội dung mới hay không? | Tạo một bản nháp poster mới |

Một công cụ có thể đồng thời kết hợp nhiều kỹ thuật: ứng dụng nhận diện ảnh bằng mô hình học sâu có thể dùng GenAI để giải thích kết quả bằng văn bản. Hãy xem xét **tác vụ đang được thực hiện** trước khi gọi tên loại AI.

## 3. Các chức năng AI khác nhau

Certiport yêu cầu biết sự khác biệt giữa các nhóm chức năng, không chỉ biết ChatGPT hay các ứng dụng trò chuyện.

| Nhóm | Mục đích | Ví dụ gần gũi | Đầu ra thường gặp |
|---|---|---|---|
| AI tạo sinh (generative) | Tạo nội dung chưa được cung cấp như nguyên văn | Viết lời giới thiệu cho CLB khoa học | Văn bản, ảnh, âm thanh, video |
| AI dự báo (predictive) | Ước tính một kết quả từ dữ liệu hiện có | Dự báo số chai nhựa thu gom tuần tới | Số lượng, xác suất, xu hướng |
| AI phân biệt (discriminative) | Phân biệt hoặc dự đoán nhãn từ đặc trưng đầu vào | Chọn nhãn giấy/nhựa/kim loại cho ảnh rác | Nhãn, xác suất thuộc lớp |
| AI phân tích (analytical) | Hỗ trợ phát hiện mẫu, mối liên hệ hoặc giải thích dữ liệu | Tìm nhóm lớp có xu hướng giảm rác qua dữ liệu tổng hợp | Thông tin, mô hình, nhóm, kết luận |
| AI thống kê (statistical) | Dùng phương pháp xác suất và thống kê để mô hình hóa bất định | Ước tính khoảng biến động của lượng rác hằng tuần | Ước lượng, phân bố, độ bất định |

Một công cụ có thể làm nhiều việc. Khi phân loại rác, máy dự đoán nhãn của vật trong ảnh. Khi viết lời giới thiệu, mô hình ngôn ngữ dự đoán từng phần của câu để tạo ra cả đoạn văn. Hãy xem kết quả người dùng muốn nhận là gì.

### 3.1. Tình huống “Trường học xanh”

Tổ môi trường muốn theo dõi lượng giấy và nhựa thu được:

1. **Phân loại:** nhận diện giấy, nhựa, kim loại từ ảnh.
2. **Phân tích:** tìm nguyên nhân hoặc mối liên hệ từ bảng số liệu đã thu thập; mối liên hệ không tự chứng minh nguyên nhân.
3. **Dự báo:** ước lượng lượng rác tuần sau với mô hình được kiểm tra.
4. **Tạo sinh:** sinh nội dung tuyên truyền và gợi ý hoạt động phù hợp.
5. **Tìm kiếm:** truy cập nguồn chính thức để tìm thông tin về phân loại và xử lý rác.

Số liệu tự bịa trong bản nháp GenAI không được xem là số liệu khảo sát thật. Mỗi nhiệm vụ cần đúng công cụ và dữ liệu.

### 3.2. Tạo sinh không giống công cụ tìm kiếm

| Đặc điểm | Công cụ tìm kiếm | Mô hình tạo sinh |
|---|---|---|
| Nhiệm vụ cốt lõi | Tìm và xếp hạng tài liệu phù hợp | Sinh đầu ra phù hợp yêu cầu |
| Ví dụ hỏi | Tìm văn bản hướng dẫn phân loại rác | Tạo dàn ý bài trình bày về phân loại rác |
| Kết quả | Liên kết, trang nguồn và đoạn trích; có thể có tính năng tổng hợp | Văn bản mới, ảnh hoặc nội dung khác; có thể gắn nguồn nếu công cụ hỗ trợ |
| Cách xác minh | Mở tài liệu gốc, kiểm tra ngày và tác giả | Đối chiếu đầu ra với nguồn gốc; kiểm tra nguồn được AI đưa ra |

Nhiều sản phẩm ngày nay kết hợp cả tìm kiếm và AI tạo sinh. Một trợ lý có thể truy xuất nguồn trước, sau đó tóm tắt bằng GenAI. Điều quan trọng là phân biệt **truy xuất bằng chứng** và **sinh nội dung**.

Ví dụ: Nếu cần biết hạn nộp danh sách cuộc thi, hãy kiểm tra trực tiếp thông báo hoặc thể lệ mới nhất. Nếu cần một mẫu kế hoạch tự học, công cụ tạo sinh có thể hỗ trợ soạn. Một câu trả lời nghe tự tin không thay thế văn bản chính thức.

## 4. Vì sao AI tạo sinh có thể mắc lỗi?

AI có thể viết một câu rất tự nhiên dù thông tin trong câu đó sai. Em vẫn cần kiểm tra các dữ kiện quan trọng.

| Hạn chế | Biểu hiện | Cách xử lý |
|---|---|---|
| Ảo giác (hallucination) | Tạo thông tin, trích dẫn hoặc con số có vẻ hợp lý nhưng không có căn cứ | Mở nguồn gốc, đối chiếu với tài liệu độc lập |
| Thiên kiến (bias) | Lặp lại định kiến hoặc thiếu đại diện của dữ liệu | Kiểm tra góc nhìn, mức độ đại diện, ví dụ phản chứng |
| Thiếu cập nhật | Có thể không biết thay đổi gần đây, tùy dữ liệu và khả năng truy xuất | Tìm nguồn hiện hành, kiểm tra ngày |
| Bất nhất | Cùng yêu cầu nhưng kết quả có thể thay đổi | So sánh nhiều kết quả, dùng tiêu chí kiểm chứng |
| Sai bối cảnh | Hiểu nhầm yêu cầu, đối tượng hoặc dữ liệu | Làm rõ ngữ cảnh, đầu ra và giới hạn |
| Rủi ro dữ liệu | Có thể làm lộ thông tin nếu cung cấp dữ liệu nhạy cảm | Dùng dữ liệu giả lập hoặc đã được phép; xem điều khoản công cụ |

**Ví dụ minh họa giả định:** AI tạo một poster tuyên truyền và nói “THPT Phú Nhuận đã thu gom 350 kg rác tuần trước” dù em chưa cung cấp số liệu. Đó là một tuyên bố chưa được chứng minh, không được đưa vào sản phẩm. Hãy bỏ con số hoặc thay bằng dữ liệu thật sau xác minh.

### Cùng một bảng mượn sách, năm nhiệm vụ khác nhau

Tìm những tựa sách thường được mượn cùng nhau là phân tích. Gắn nhãn thể loại là phân loại. Ước lượng lượt mượn tuần tới là dự đoán. Tính tỉ lệ sách trả trễ là thống kê mô tả, có thể làm bằng công thức mà không cần AI. Mô hình thống kê còn có thể ước lượng xác suất trả trễ từ dữ liệu lịch sử. Viết lời giới thiệu sách mới là tạo sinh.

Khi một công cụ làm nhiều việc, hãy khoanh động từ và xác định sản phẩm cuối. Tìm đúng nội quy thư viện cần tra văn bản gốc. Viết bản dự thảo nội quy mới có thể dùng AI tạo sinh.

## 5. Hoạt động tự học không cần tài khoản

### Hoạt động 1 — Chọn công cụ đúng

Cho mỗi yêu cầu dưới đây, ghi loại tác vụ phù hợp nhất và giải thích một câu:

1. Nhận biết ảnh một vỏ lon thuộc nhóm nào.
2. Dự đoán lượng giấy thu được tháng tới.
3. Xác định văn bản chính thức mới nhất về cuộc thi.
4. Sinh ba ý tưởng cho chiến dịch tái chế.
5. So sánh lượng rác qua các tháng và tìm mẫu bất thường.

### Hoạt động 2 — Kiểm tra một câu trả lời AI

Câu trả lời giả lập: “Tất cả các loại túi ghi phân hủy sinh học đều có thể ủ tại nhà và không cần phân loại.” Hãy viết:
- Một dấu hiệu khiến em cần kiểm chứng phát biểu.
- Hai thông tin cần tìm để kiểm tra.
- Một phiên bản phát biểu thận trọng khi chưa có bằng chứng đầy đủ.

Đừng dựa vào việc AI đồng ý với chính lời giải để thay thế việc đối chiếu nguồn.

## 6. Từ vựng song ngữ

| English | Tiếng Việt | Ý nghĩa ngắn |
|---|---|---|
| Artificial Intelligence (AI) | Trí tuệ nhân tạo | Lĩnh vực xây dựng hệ thống thực hiện tác vụ thông minh |
| Machine Learning (ML) | Học máy | Học mẫu từ dữ liệu phục vụ nhiệm vụ |
| Deep Learning (DL) | Học sâu | ML sử dụng mạng nơ-ron nhiều tầng |
| Generative AI (GenAI) | AI tạo sinh | Sinh nội dung mới từ mẫu đã học và đầu vào |
| Predictive AI | AI dự báo/dự đoán | Ước tính kết quả theo dữ liệu |
| Discriminative model | Mô hình phân biệt | Học mối quan hệ giữa đầu vào và nhãn/kết quả |
| Analytical AI | AI phân tích | Hỗ trợ phát hiện mẫu, mối liên hệ, thông tin từ dữ liệu |
| Statistical AI | AI thống kê | Dùng xác suất/thống kê để mô hình hóa |
| Search engine | Công cụ tìm kiếm | Truy xuất tài liệu liên quan |
| Generalization | Khái quát hóa | Áp dụng kiến thức đã học vào dữ liệu mới |
| Hallucination | Ảo giác AI | Nội dung không có căn cứ hoặc sai được tạo ra |
| Bias | Thiên kiến | Xu hướng sai lệch có thể xuất phát từ dữ liệu và nhiều yếu tố khác |

## 7. Luyện tập Bài 01 (20 câu — không kèm đáp án)

**Trắc nghiệm một đáp án đúng (01–10)**

**GAI-B01-01 [NB, 1.1].** Phát biểu nào giải thích đúng nhất về học máy?
- A. Mọi bộ tính toán công thức đều là học máy.
- B. Hệ thống học mẫu từ dữ liệu để thực hiện một nhiệm vụ.
- C. Hệ thống chỉ sao chép dữ liệu đầu vào.
- D. Hệ thống chỉ dùng phần cứng, không sử dụng mô hình.

**GAI-B01-02 [NB, 1.1].** Hoạt động nào nổi bật là tác vụ AI tạo sinh?
- A. Sắp danh sách tên theo thứ tự chữ cái.
- B. Đếm số lượt đăng ký.
- C. Gán nhãn “giấy” cho một ảnh.
- D. Tạo lời giới thiệu mới từ chủ đề được giao.

**GAI-B01-03 [TH, 1.1].** Một hệ thống được huấn luyện để nhận biết ảnh là chai nhựa hay lon kim loại. Tác vụ cốt lõi là gì?
- A. Phân loại.
- B. Tạo sinh hình ảnh.
- C. Tìm kiếm văn bản.
- D. Nén tệp không mất dữ liệu.

**GAI-B01-04 [TH, 1.1].** Để ước lượng khối lượng giấy tái chế thu được tháng sau dựa trên dữ liệu các tháng trước, loại tác vụ phù hợp nhất là:
- A. Tạo ảnh minh họa.
- B. Tìm kiếm từ khóa.
- C. Dự báo.
- D. Dịch văn bản.

**GAI-B01-05 [NB, 1.1].** Phát biểu nào mô tả đúng mối quan hệ ML và DL?
- A. DL bao gồm tất cả AI.
- B. DL là một nhánh của ML thường dùng mạng nơ-ron nhiều tầng.
- C. ML và DL không liên quan.
- D. Mọi hệ thống ML đều là DL.

**GAI-B01-06 [TH, 1.1].** Một học sinh cần tìm công văn mới nhất về sân chơi AI. Bước đầu nào phù hợp nhất?
- A. Mở nguồn chính thức và kiểm tra ngày/phiên bản văn bản.
- B. Yêu cầu chatbot bịa một ví dụ công văn cho dễ hiểu.
- C. Tạo hình ảnh công văn bằng AI.
- D. Tin vào câu trả lời bất kỳ không có nguồn.

**GAI-B01-07 [VD, 1.6].** AI soạn bài giới thiệu, trong đó dẫn một nghiên cứu có tên nghe có vẻ khoa học. Em nên làm gì?
- A. Giữ nguyên vì thông tin được viết trôi chảy.
- B. Hỏi lại AI xem có chắc không, rồi chấp nhận nếu nó nói có.
- C. Chỉ sửa chính tả của trích dẫn.
- D. Tìm nghiên cứu gốc và kiểm tra xem nó có tồn tại, hỗ trợ luận điểm hay không.

**GAI-B01-08 [TH, 1.1].** Nhận xét nào hợp lý về AI dự báo và mô hình phân biệt?
- A. Hai nhóm luôn loại trừ nhau về mặt kỹ thuật.
- B. Cả hai chỉ tạo video.
- C. Phân loại có thể được xem là dự đoán một nhãn; cách gọi phụ thuộc nhiệm vụ.
- D. Chúng chỉ hoạt động khi có công cụ tìm kiếm.

**GAI-B01-09 [TH, 1.6].** Cùng một yêu cầu, AI tạo hai bản tóm tắt khác nhau. Kết luận nào phù hợp?
- A. Đầu ra có thể khác nhau; cần kiểm tra theo mục tiêu và dữ liệu gốc.
- B. Chắc chắn cả hai đều đúng.
- C. Hai kết quả khác nhau chứng minh AI không sử dụng dữ liệu.
- D. Mọi AI đều có lỗi phần cứng khi kết quả khác nhau.

**GAI-B01-10 [VD, 1.1].** Một ứng dụng tìm các bài báo phù hợp, rồi viết đoạn tổng hợp mới dựa trên chúng. Nhận xét nào đúng nhất?
- A. Chỉ có tính năng tìm kiếm, không có quá trình tạo đầu ra mới.
- B. Chỉ có tạo sinh, không có truy xuất thông tin.
- C. Mọi đoạn tổng hợp chắc chắn trung thực vì có bài báo.
- D. Ứng dụng kết hợp truy xuất và tạo sinh; vẫn cần kiểm tra nội dung và trích dẫn.

**Chọn tất cả đáp án đúng (11–14)**

**GAI-B01-11 [NB, 1.1].** Những đầu ra nào có thể là sản phẩm GenAI?
- A. Bản thảo email mới từ một đề bài.
- B. Hình minh họa mới theo mô tả.
- C. Giá trị tổng hai số tính bằng công thức cộng cố định, không dùng mô hình.
- D. Bản xếp hạng điểm được sắp xếp bằng quy tắc cố định, không dùng mô hình.

**GAI-B01-12 [TH, 1.6].** Khi AI cung cấp một con số không có nguồn, hành động nào phù hợp?
- A. Đánh dấu chưa xác minh hoặc loại khỏi bản công bố nếu thiếu bằng chứng.
- B. Kiểm tra thời điểm và đơn vị.
- C. Đối chiếu nguồn gốc đáng tin.
- D. Giữ nguyên vì AI không thể sai số liệu.

**GAI-B01-13 [TH, 1.1].** Phát biểu nào đúng?
- A. DL là một họ phương pháp ML.
- B. Mọi mô hình dự đoán nhãn đều phải sinh nội dung mới.
- C. Một công cụ có thể phối hợp nhiều chức năng AI.
- D. Mọi phần mềm tự động đều là GenAI.

**GAI-B01-14 [VD, 1.6].** Khi dùng AI để chuẩn bị bài học, lựa chọn nào giúp giảm rủi ro?
- A. Kiểm tra các tuyên bố trước khi nộp.
- B. Dùng dữ liệu giả lập nếu không cần dữ liệu thật.
- C. Cung cấp thông tin cá nhân của bạn bè cho tiện.
- D. Làm rõ yêu cầu và đối tượng đọc.

**Đúng/Sai (15–16)**

**GAI-B01-15 [TH, 1.1].** “Hệ thống AI phân loại ảnh không nhất thiết phải tạo ra ảnh mới.” Chọn Đúng hoặc Sai.

**GAI-B01-16 [TH, 1.6].** “Một trích dẫn do AI tạo ra luôn có thật nếu được trình bày đúng định dạng tài liệu tham khảo.” Chọn Đúng hoặc Sai.

**Sắp xếp (17)**

**GAI-B01-17 [VD, 1.6].** Sắp xếp các bước thành quy trình kiểm chứng hợp lý cho một số liệu do AI đưa ra:
- A. Chỉnh sửa hoặc loại bỏ số liệu nếu không xác minh được.
- B. Xác định chính xác số liệu, đơn vị, thời điểm được nêu.
- C. Đối chiếu số liệu với nguồn tìm được.
- D. Tìm tài liệu gốc hoặc nguồn đáng tin cho số liệu.

**Ghép cặp/kéo thả dạng văn bản (18–19)**

**GAI-B01-18 [TH, 1.1].** Ghép nhóm tác vụ (1–4) với ví dụ (A–D).

| Nhóm | Ví dụ |
|---|---|
| 1. Tạo sinh | A. Tìm văn bản quy định mới nhất |
| 2. Dự báo | B. Sáng tác lời giới thiệu cho câu lạc bộ |
| 3. Phân loại | C. Ước lượng khối lượng giấy tuần sau |
| 4. Tìm kiếm | D. Nhận diện một ảnh là chai nhựa hay lon |

**GAI-B01-19 [TH, 1.6].** Ghép hạn chế với dấu hiệu phù hợp.

| Hạn chế | Dấu hiệu |
|---|---|
| 1. Thiên kiến | A. AI đưa tên một tài liệu không tồn tại |
| 2. Ảo giác | B. Cùng dữ kiện và cùng thời điểm, AI khẳng định hai điều trái ngược nhau |
| 3. Bất nhất | C. Dữ liệu chỉ đại diện một nhóm nên kết quả có xu hướng bỏ qua nhóm khác |
| 4. Thiếu cập nhật | D. AI dùng lịch thi đã bị thay đổi |

**Chọn sơ đồ (20)**

**GAI-B01-20 [TH, 1.1].** Chọn sơ đồ mô tả đúng quan hệ bao hàm giữa ba lĩnh vực. Ký hiệu “⊃” nghĩa là chứa.

```
A. ML ⊃ AI ⊃ DL       B. AI ⊃ DL ⊃ ML
C. AI ⊃ ML ⊃ DL       D. DL ⊃ ML ⊃ AI
```

## 8. Tự đánh giá

- [ ] Em giải thích được AI, ML, DL, GenAI bằng một ví dụ riêng.
- [ ] Em phân biệt được bài toán phân loại, dự báo, tìm kiếm, tạo sinh.
- [ ] Em biết cách kiểm chứng đầu ra AI trước khi sử dụng.
- [ ] Em hiểu vì sao không nên nói mọi hệ thống AI đều là chatbot.

**Đọc thêm:** [A04 – Exam Objectives, trang 1–2](https://www.pearson.com/content/dam/pearson-sites/shared/documents/pdf/certiport/certiport-ccs-gen-ai-foundations-exam-objectives.pdf); [IBM: AI model](https://www.ibm.com/think/topics/ai-model); [Microsoft: GenAI for Beginners tiếng Việt](https://github.com/microsoft/generative-ai-for-beginners/blob/main/translations/vi/README.md); [Code.org: How AI Works](https://code.org/en-US/curriculum/how-artificial-intelligence-works).

## Giải nghĩa nhanh

**Trí tuệ nhân tạo · AI**  
Tên chung cho các hệ thống có thể làm những việc như nhận dạng giọng nói, tìm đường hoặc trả lời câu hỏi.

**Học máy · ML**  
Máy học từ ví dụ. Sau khi xem nhiều ảnh lá cây có ghi tên, máy có thể đoán tên cây trong ảnh mới.

**Học sâu · DL**  
Một cách học máy dùng nhiều tầng xử lý. Khi xem ảnh, máy có thể kết hợp các nét nhỏ để nhận ra hình chiếc lá.

**AI tạo sinh · GenAI**  
AI tạo ra nội dung theo yêu cầu, chẳng hạn viết lời mời tham gia câu lạc bộ.

**Nhãn**  
Tên nhóm gắn với một ví dụ. Với ảnh rác tái chế, nhãn có thể là “giấy” hoặc “nhựa”.

**Mô hình**  
Phần của hệ thống đã học cách xử lý dữ liệu. Một ứng dụng có thể dùng một mô hình để đọc ảnh và một mô hình khác để viết lời giải thích.

**Khái quát hóa**  
Khả năng áp dụng điều đã học vào trường hợp mới. Máy vẫn nhận ra chiếc lá khi em chụp nó ở góc khác.

**Ảo giác AI**  
AI đưa ra chi tiết có vẻ đúng nhưng thiếu căn cứ, chẳng hạn bịa tên một cuốn sách.

---

# BÀI 02. AI TẠO SINH HOẠT ĐỘNG NHƯ THẾ NÀO?

Vì sao AI có thể viết tiếp một câu hoặc tạo ảnh từ vài dòng mô tả?

## 1. Mục tiêu cần đạt

- Phân biệt dữ liệu huấn luyện, tham số, siêu tham số và quá trình suy luận.
- Giải thích token, mô hình ngôn ngữ lớn, mạng nơ-ron và vai trò của ngữ cảnh.
- Nhận biết nguyên lý ở mức cơ bản của Transformer, Diffusion, GAN và VAE.
- Chọn mô tả đúng cho các mô hình, tránh hiểu nhầm GenAI là kho câu trả lời có sẵn.

## 2. Dữ liệu, mạng nơ-ron và quá trình học

### 2.1. Bộ dữ liệu (dataset)

Tập dữ liệu (dataset) là nhóm các ví dụ dùng để dạy hoặc kiểm tra máy. Ví dụ có thể là đoạn văn, ảnh, âm thanh, video hoặc các dòng trong một bảng.

Máy học từ những ví dụ ta cung cấp. Nếu nhiều ảnh bị ghi sai tên hoặc một nhóm có quá ít ảnh, máy có thể hay nhầm khi gặp nhóm đó.

Giả sử máy chỉ học từ ảnh chai nhựa trên nền trắng. Khi em chụp chai nhựa trên sân trường có bóng cây, máy có thể đoán sai. Muốn biết máy nhận ra chai nhựa tốt đến đâu, hãy để riêng một nhóm ảnh có đáp án để kiểm tra. Đừng cho máy học trước từ nhóm ảnh đó.

Mỗi loại mô hình có cách học riêng. Mô hình viết văn bản thường tập đoán phần tiếp theo của câu. Mô hình tạo ảnh có thể học từ nhiều cặp ảnh và lời mô tả. Người hoặc phần mềm đều có thể tham gia tạo các mô tả này.

**Nhận diện tên mô hình trong đề cương A04:** GPT, Gemini, Claude và Llama là các ví dụ về họ mô hình xử lý ngôn ngữ; DALL-E và Adobe Firefly là các ví dụ về mô hình tạo ảnh được nêu trong khung 2024. Một số họ có khả năng đa phương thức; phân nhóm trên dùng để nhận biết, không giới hạn mọi phiên bản. Dữ liệu LLM có thể chứa các ý kiến và góc nhìn khác nhau; đa dạng không tự động bảo đảm công bằng hay độ đúng. Ảnh và mô tả có thể được ghép/gắn nhãn thủ công hoặc bằng các quy trình khác; cách huấn luyện và dữ liệu cụ thể phụ thuộc mô hình.

### 2.2. Mạng nơ-ron nhân tạo (neural network)

Mạng nơ-ron gồm nhiều đơn vị tính toán nối với nhau. Mỗi đơn vị nhân từng số đầu vào với trọng số tương ứng, cộng các tích rồi cộng thêm độ lệch. Sau đó, một hàm gọi là hàm kích hoạt sẽ tính kết quả đầu ra.

```
ĐẦU VÀO             TẦNG XỬ LÝ              ĐẦU RA
đặc trưng x1 ──────┐
đặc trưng x2 ──────┼──> [kết hợp trọng số] ──> kết quả
đặc trưng x3 ──────┘    [hàm kích hoạt]
```

**Ví dụ số đơn giản:** Một đơn vị giả lập có hai đặc trưng đầu vào x1 = 2 và x2 = 3, trọng số lần lượt w1 = 0,5 và w2 = 1, độ lệch b = -1.

Giá trị trước hàm kích hoạt: z = 2 × 0,5 + 3 × 1 - 1 = 3. Nếu dùng hàm ReLU (trả về số lớn hơn giữa 0 và z), đầu ra là 3.

Ví dụ này chỉ mô tả một đơn vị trong mạng. Từ bias ở đây là số b được cộng thêm trong phép tính. Ở bài 7, bias lại có nghĩa là thiên kiến khi đánh giá con người.

### 2.3. Tham số và siêu tham số

| Khái niệm | Định nghĩa | Ví dụ |
|---|---|---|
| Parameter (tham số) | Giá trị của mô hình được học/điều chỉnh trong huấn luyện | Trọng số w, độ lệch b |
| Hyperparameter (siêu tham số) | Thiết lập điều khiển cấu trúc hoặc quá trình huấn luyện, thường được chọn bên ngoài quá trình học trọng số | Số tầng, learning rate (tốc độ học), batch size (kích thước lô), số vòng huấn luyện dự kiến |

**Learning rate:** quy định mức điều chỉnh tham số trong một bước cập nhật thông qua thuật toán tối ưu. Nếu quá lớn có thể học không ổn định, quá nhỏ có thể làm tiến độ chậm; giá trị phù hợp phụ thuộc tình huống.

Một số công cụ cho phép em chỉnh “nhiệt độ” (temperature). Khi tăng giá trị này, cách chọn từ thường đa dạng hơn. Thao tác đó chỉ đổi cách tạo câu trả lời, còn các trọng số đã học vẫn giữ nguyên.

### 2.4. Mạng tích chập (Convolutional Neural Network — CNN)

Mạng tích chập (CNN) thường dùng để xử lý ảnh. Hãy hình dung một bộ lọc nhỏ lần lượt xem từng vùng ảnh để tìm đường nét. Các tầng sau kết hợp những nét này để nhận ra hình dạng phức tạp hơn.

CNN thường được dùng để xử lý ảnh. Transformer cũng có thể xử lý ảnh. Một ứng dụng tạo ảnh có thể kết hợp nhiều loại mạng.

## 3. Huấn luyện và suy luận (training vs inference)

```
TRAINING (huấn luyện)
Dữ liệu + mục tiêu ──> mô hình đưa ra dự đoán
                         │
            đo độ sai khác, cập nhật tham số
                         │
               mô hình đã huấn luyện

INFERENCE (suy luận / chạy mô hình)
Đầu vào mới ──> mô hình đã huấn luyện ──> đầu ra
          (không nhất thiết cập nhật trọng số)
```

Huấn luyện mô hình có thể cần rất nhiều phép tính. Số phép tính tùy vào lượng dữ liệu, kích thước mô hình và cách học. Bộ xử lý đồ họa (GPU, Graphics Processing Unit) làm được nhiều phép tính cùng lúc nên hữu ích cả khi học lẫn khi trả lời. Một số mô hình nhỏ vẫn chạy được trên bộ xử lý trung tâm (CPU).

Để học và hoạt động, mô hình cần điện, bộ nhớ, thiết bị và thời gian. Khi em hỏi chatbot, mô hình thường dùng điều đã học để trả lời. Bước này gọi là suy luận. Công cụ có lưu hay dùng lại cuộc trò chuyện hay không còn tùy vào chính sách và cài đặt.

**Hoạt động:** Viết hai cột “Huấn luyện” và “Suy luận” cho bài toán phân loại rác. Đặt các thẻ: ảnh có nhãn; cập nhật trọng số; nhận ảnh mới; trả nhãn dự đoán. Một số thao tác (đưa dự đoán, sử dụng dữ liệu) có thể xuất hiện ở cả hai giai đoạn, vì thế giải thích vai trò của chúng thay vì chỉ ghi nhớ sơ đồ.

## 4. Mô hình ngôn ngữ lớn (Large Language Model — LLM)

### 4.1. Token và tokenization

Trước khi xử lý văn bản, hệ thống chia văn bản thành các phần nhỏ gọi là token. Công cụ chia văn bản là tokenizer. Một token có thể là cả từ, một phần của từ, dấu câu hoặc một đoạn dữ liệu nhỏ hơn.

Ví dụ giả lập (không phải kết quả từ tokenizer thật):

```
"Em học AI."  ──>  ["Em", " học", " AI", "."]
```

Hai công cụ có thể chia cùng một câu thành những nhóm token khác nhau. Vì vậy, đếm số từ chưa cho em biết chính xác số token. Máy sẽ chuyển các token thành số để tính toán.

### 4.2. Dự đoán token tiếp theo

Nhiều mô hình ngôn ngữ lớn (LLM) học cách đoán token tiếp theo. Mô hình tính xác suất cho từng lựa chọn, chọn một token rồi thêm vào câu. Sau đó, nó tiếp tục dựa vào câu vừa được nối dài.

```
Ngữ cảnh: "Hôm nay em đến ..."
Các token ứng viên: [trường: 0,60] [thư viện: 0,25] [sân: 0,15]
Ví dụ mô hình chọn: "trường"
Ngữ cảnh mới: "Hôm nay em đến trường ..."
```

Các con số trên chỉ dùng để minh họa. Một từ rất hợp với câu đang viết vẫn có thể làm câu đó sai sự thật. Ví dụ, tên một thành phố nghe có vẻ hợp lý vẫn có thể là đáp án sai cho câu hỏi về thủ đô.

### 4.3. Transformer và Attention

Transformer là cách tổ chức mạng nơ-ron. Trong mạng này, cơ chế chú ý (attention) giúp mô hình cân nhắc những phần nào của câu có liên quan nhiều hơn đến từ đang xét.

Đọc câu “Lan để chiếc ô ở lớp. Sau giờ học, bạn ấy quay lại lấy nó”. Từ “nó” chỉ chiếc ô. Cơ chế attention giúp mô hình liên hệ các từ trong câu. Điều đó chưa chứng tỏ máy có ý thức như con người.

```
Chuỗi token ──> biểu diễn số + vị trí
             ──> nhiều tầng Transformer (attention, xử lý tiếp)
             ──> phân bố xác suất token tiếp theo
             ──> chọn token và lặp
```

Sơ đồ trên minh họa cách viết tiếp từng token, còn gọi là sinh tự hồi quy. Em hãy phân biệt ba tên gọi. Transformer là cách tổ chức mạng. LLM là mô hình ngôn ngữ lớn. Chatbot là ứng dụng em trò chuyện cùng. Transformer còn có thể dùng cho nhiều việc khác.

### 4.4. Ngữ cảnh và giới hạn

Ngữ cảnh (context) gồm những thông tin AI có thể dùng khi trả lời em, như câu hỏi, lời dặn, đoạn trò chuyện và tài liệu được cung cấp. Mỗi hệ thống chỉ xử lý được một lượng thông tin nhất định trong một lần. Giới hạn đó gọi là cửa sổ ngữ cảnh. Nếu AI nêu tên một tài liệu, em vẫn cần kiểm tra xem nội dung trả lời có đúng với tài liệu đó không.

## 5. Bốn kiến trúc/mô hình tạo sinh cần phân biệt

### 5.1. Transformer — chú ý đến quan hệ trong chuỗi

- **Đặc trưng:** attention; học các liên hệ giữa phần tử trong chuỗi bằng biểu diễn số.
- **Ứng dụng:** nhiều mô hình ngôn ngữ, xử lý văn bản, ảnh hoặc đa phương thức.
- **Tình huống nhận diện:** một chatbot sinh từng token dựa vào ngữ cảnh, dùng mô hình Transformer tự hồi quy.
- **Lưu ý:** không phải mọi Transformer sinh nội dung, và không phải chỉ Transformer mới sinh văn bản.

### 5.2. Diffusion model — học cách đảo chiều quá trình thêm nhiễu

Khi học, mô hình khuếch tán (diffusion) tập khử nhiễu trên dữ liệu đã được thêm nhiễu ở nhiều mức. Khi tạo ảnh, mô hình có thể bắt đầu từ những đốm ngẫu nhiên. Qua nhiều bước khử nhiễu, hình ảnh dần hiện ra theo lời mô tả.

```
HUẤN LUYỆN (giản lược)
Ảnh sạch ──> thêm nhiễu theo các mức ──> học cách đảo quá trình

SINH ẢNH (giản lược)
Nhiễu ngẫu nhiên + điều kiện mô tả
        ──> bước giảm nhiễu 1 ──> ... ──> ảnh có cấu trúc
```

Ví dụ, để vẽ một ngọn núi, mô hình có thể bắt đầu từ nhiễu ngẫu nhiên (noise generation) rồi điều chỉnh dần hình đang tạo (refinement). Có mô hình làm việc trên một dạng biểu diễn gọn của ảnh gọi là biểu diễn tiềm ẩn. Việc sửa dần một ảnh khác với huấn luyện thêm để thay đổi mô hình (fine-tuning).

### 5.3. Generative Adversarial Network (GAN) — hai mạng đối kháng

GAN thường gồm hai mạng:

- **Generator (bộ sinh):** tạo mẫu tổng hợp từ đầu vào tiềm ẩn, ví dụ một ảnh giả lập.
- **Discriminator (bộ phân biệt):** học phân biệt mẫu thật trong dữ liệu với mẫu do generator tạo.

Bộ sinh cố tạo mẫu giống dữ liệu thật. Bộ phân biệt tập nhận ra mẫu nào là thật, mẫu nào do bộ sinh tạo. Trong lúc học, kết quả đánh giá của bộ phân biệt giúp bộ sinh điều chỉnh cách tạo mẫu.

```
Đầu vào tiềm ẩn ──> GENERATOR ──> Mẫu tổng hợp ──┐
                                                 ├──> DISCRIMINATOR
Dữ liệu thực ────────────────────────────────────┘     thật/tổng hợp
                          [tín hiệu dùng để học]
```

Khi đã huấn luyện, việc dùng generator để sinh mẫu mới không nhất thiết cần chạy discriminator. GAN không luôn cho ảnh đúng mục tiêu và không có nghĩa mọi ảnh tạo bởi AI là GAN.

### 5.4. Variational Autoencoder (VAE) — biểu diễn tiềm ẩn mang tính xác suất

VAE có hai phần chính. Bộ mã hóa (encoder) đọc ảnh và cho biết những giá trị nào có thể dùng để biểu diễn ảnh đó, dưới dạng một phân bố xác suất. Ta lấy mẫu từ phân bố này rồi đưa cho bộ giải mã (decoder) để dựng lại ảnh. Để tạo ảnh mới, ta có thể lấy mẫu từ một phân bố đã chọn trước, thường là phân bố chuẩn, rồi đưa vào bộ giải mã.

```
HUẤN LUYỆN
Ảnh ──> ENCODER ──> phân bố trong không gian tiềm ẩn
                               │
                           lấy mẫu z
                               │
                      DECODER ──> ảnh tái dựng

SINH MẪU
lấy mẫu z phù hợp ──> DECODER ──> ảnh/mẫu mới
```

Hãy hình dung em có nhiều ảnh lá cây. VAE có thể học cách ghi lại đặc điểm của mỗi chiếc lá bằng một nhóm số. Nếu thay đổi nhẹ các số rồi giải mã, em có thể thấy một chiếc lá có hình dáng hơi khác. Kết quả phụ thuộc vào mô hình và những ảnh dùng để học.

### 5.5. Bảng phân biệt nhanh

| Mô hình/kiến trúc | Từ khóa nhận biết | Minh họa chức năng tiêu biểu | Hiểu sai cần tránh |
|---|---|---|---|
| Transformer | Attention, chuỗi token, ngữ cảnh | LLM sinh văn bản | Mọi Transformer đều là chatbot |
| Diffusion | Thêm nhiễu khi học, đảo quá trình/khử nhiễu khi sinh | Sinh ảnh từ nhiễu có điều kiện | Chỉ sửa ảnh mờ, không sinh mới |
| GAN | Generator + Discriminator | Tạo mẫu và học qua đối kháng | Một mạng đọc kho ảnh để sao chép |
| VAE | Encoder, phân bố latent, lấy mẫu, Decoder | Sinh biến thể từ không gian tiềm ẩn | Chỉ nén tệp thông thường |

Một hệ thống thực tế có thể kết hợp nhiều kiến trúc; bảng phân biệt trên là để hiểu nguyên lý, không phải bảng nhận diện chính xác mô hình đứng sau mọi sản phẩm thương mại.

### Theo dấu dữ liệu từ lúc thu thập đến lúc sử dụng

Với mô hình viết chú thích ảnh, nhóm chuẩn bị các cặp ảnh và mô tả, loại bản trùng, kiểm tra nhãn rồi chia dữ liệu. Sau khi huấn luyện, nhóm tinh chỉnh nếu cần, đánh giá trên dữ liệu độc lập rồi mới triển khai.

Nếu tất cả ảnh dùng để học đều chụp ban ngày, hãy thử xem máy nhận ra đồ vật trong ảnh chụp buổi tối không. Nếu tên vật trong ảnh bị ghi sai, cần sửa nhãn. Nếu lỗi chỉ xuất hiện khi dùng ở nơi mới, hãy kiểm tra xem điều kiện ở đó khác gì.

Khi chạy mô hình ảnh trên máy, cần xét bộ nhớ GPU, năng lực tính toán và bộ nguồn phù hợp. Khi dùng dịch vụ trực tuyến, máy chủ xử lý mô hình, còn kết nối mạng ảnh hưởng thời gian truyền tệp.

## 6. Hoạt động mô phỏng

### Hoạt động 1 — Mô hình dự đoán token

Từ ngữ cảnh “Để học tập hiệu quả, em nên…”, viết 3 token hoặc cụm từ hợp lý. Chọn một phương án rồi tiếp tục viết thêm một bước. Thảo luận:
- Vì sao nhiều phương án có thể hợp lý?
- Nếu một câu diễn đạt tự nhiên, liệu chắc chắn về mặt sự thật hay không?
- Tại sao ta không thể dùng trò chơi này để kết luận rằng mô hình thực sự hiểu con người?

Hoạt động chỉ minh họa dự đoán nối tiếp; cụm từ trong trò chơi không nhất thiết là một token thật.

### Hoạt động 2 — Nhận diện mô hình theo thẻ

Tạo 4 thẻ: Attention; Denoising; Generator/Discriminator; Encoder/Latent/Decoder. Ghép với Transformer; Diffusion; GAN; VAE. Viết thêm một tình huống sử dụng và một hiểu nhầm cần tránh cho mỗi thẻ.

## 7. Từ vựng song ngữ

| English | Tiếng Việt | Ý nghĩa |
|---|---|---|
| Dataset | Bộ dữ liệu | Tập hợp ví dụ dùng trong nhiệm vụ học máy |
| Training | Huấn luyện | Học và điều chỉnh tham số/mô hình từ dữ liệu |
| Inference | Suy luận | Sử dụng mô hình để tạo dự đoán hoặc đầu ra |
| Neural Network | Mạng nơ-ron nhân tạo | Hệ thống các đơn vị tính toán liên kết |
| Weight / Bias | Trọng số / độ lệch | Tham số điều khiển phép tính trong mạng |
| Activation Function | Hàm kích hoạt | Biến đổi đầu ra của đơn vị mạng |
| Parameter | Tham số | Giá trị mô hình học được hoặc được điều chỉnh |
| Hyperparameter | Siêu tham số | Thiết lập quá trình học/cấu trúc mạng |
| CNN | Mạng nơ-ron tích chập | Mạng dùng phép tích chập khai thác mẫu cục bộ |
| GPU | Bộ xử lý đồ họa | Hỗ trợ tính toán song song |
| Token / Tokenization | Đơn vị token / tách token | Chuyển văn bản thành đơn vị mô hình xử lý |
| Context | Ngữ cảnh | Thông tin được cung cấp cho lần xử lý |
| LLM | Mô hình ngôn ngữ lớn | Mô hình xử lý ngôn ngữ ở quy mô lớn |
| Transformer / Attention | Kiến trúc Transformer / cơ chế chú ý | Xử lý quan hệ giữa các phần tử trong ngữ cảnh |
| Diffusion / Denoising | Khuếch tán / khử nhiễu | Học quá trình đảo chiều nhiễu để sinh dữ liệu |
| GAN | Mạng đối kháng tạo sinh | Huấn luyện bộ sinh và bộ phân biệt |
| VAE | Bộ tự mã hóa biến phân | Học biểu diễn xác suất tiềm ẩn, tạo mẫu bằng decoder |
| Encoder / Decoder | Bộ mã hóa / giải mã | Chuyển dữ liệu sang biểu diễn; tạo đầu ra từ biểu diễn |
| Latent space | Không gian tiềm ẩn | Không gian biểu diễn đặc trưng học được |

## 8. Luyện tập Bài 02 (20 câu — không kèm đáp án)

**Trắc nghiệm một đáp án đúng (01–10)**

**GAI-B02-01 [NB, 1.2].** Khái niệm nào chỉ tập hợp ví dụ dùng để huấn luyện hoặc đánh giá mô hình?
- A. GPU.
- B. Tokenizer.
- C. Dataset.
- D. Learning rate.

**GAI-B02-02 [TH, 1.2].** Trong huấn luyện mạng nơ-ron bằng tối ưu, đại lượng nào là tham số được học trực tiếp nhằm cải thiện mô hình?
- A. Trọng số của mạng.
- B. Learning rate được chọn làm siêu tham số cho lần chạy.
- C. Nhãn đúng của tập dữ liệu để phù hợp dự đoán.
- D. Số lượng token của một văn bản cố định.

**GAI-B02-03 [TH, 1.2].** Phát biểu nào đúng về token?
- A. Một token luôn bằng một từ tiếng Việt.
- B. Mọi tokenizer chia câu giống hệt nhau.
- C. Token luôn là một câu hoàn chỉnh.
- D. Token là đơn vị mô hình xử lý, có thể là từ, phần từ, dấu câu hoặc đơn vị khác.

**GAI-B02-04 [TH, 1.2].** Cơ chế attention đặc trưng nhất cho kiến trúc nào trong bài?
- A. Bộ lọc ảnh thông thường.
- B. Transformer.
- C. GAN chỉ vì có bộ phân biệt.
- D. Phép cộng số học cố định.

**GAI-B02-05 [TH, 1.2].** Khi sinh ảnh, một mô hình bắt đầu từ nhiễu và dần tạo cấu trúc phù hợp yêu cầu. Mô hình phù hợp nhất với mô tả là:
- A. Diffusion.
- B. Bảng tìm kiếm từ khóa.
- C. Bộ nén ZIP.
- D. Thuật toán sắp xếp.

**GAI-B02-06 [NB, 1.2].** Cặp thành phần nào đặc trưng cho GAN?
- A. Tokenizer và cơ sở dữ liệu văn bản.
- B. Encoder và decoder của VAE.
- C. Generator và discriminator.
- D. Màn hình và máy in.

**GAI-B02-07 [TH, 1.2].** VAE tạo mẫu mới thường thông qua cách nào?
- A. Tra trực tiếp một hình ảnh cố định trong danh bạ.
- B. Lấy mẫu từ biểu diễn tiềm ẩn và dùng decoder tạo đầu ra.
- C. Chỉ xếp hạng các trang tìm kiếm.
- D. Chỉ so sánh nhãn đúng/sai của dữ liệu.

**GAI-B02-08 [VD, 1.2].** Một học sinh gửi prompt cho LLM đã được huấn luyện và nhận câu trả lời. Giai đoạn nào trực tiếp tạo câu trả lời?
- A. Thu thập toàn bộ dữ liệu mới bắt buộc mỗi lần.
- B. Huấn luyện mô hình lớn từ đầu.
- C. Bắt buộc đổi trọng số trước khi trả lời.
- D. Suy luận từ mô hình đã huấn luyện.

**GAI-B02-09 [TH, 1.2].** Learning rate trong quá trình huấn luyện thường được xem là gì?
- A. Siêu tham số điều khiển mức cập nhật.
- B. Tên loại dữ liệu hình ảnh.
- C. Nhãn của mẫu huấn luyện.
- D. Đầu ra văn bản do AI sinh.

**GAI-B02-10 [VD, 1.2].** Mô hình phân loại rác hoạt động tốt trên ảnh đã dùng khi huấn luyện. Để kiểm tra khả năng xử lý ảnh mới, bước nào nên làm?
- A. Chỉ cho chạy tiếp ảnh cũ.
- B. Chọn lại các ảnh dễ nhất trong bộ huấn luyện rồi kết luận.
- C. Dùng bộ ảnh kiểm tra độc lập, có nhãn và đại diện cho tình huống thực.
- D. Đổi tên mô hình rồi coi kết quả là tốt hơn.

**Chọn tất cả đáp án đúng (11–14)**

**GAI-B02-11 [NB, 1.2].** Những cặp mô hình – dữ liệu huấn luyện nào phù hợp với loại mô hình được nêu?
- A. LLM xử lý văn bản – tập dữ liệu văn bản.
- B. Mọi mô hình GenAI đều cần một kiểu dữ liệu huấn luyện giống hệt nhau.
- C. Mô hình text-to-image – chỉ duy nhất bảng số không chứa thông tin về ảnh.
- D. Mô hình text-to-image – dữ liệu ảnh và mô tả tương ứng.

**GAI-B02-12 [TH, 1.2].** Phát biểu nào đúng về Transformer và LLM?
- A. Nhiều LLM dùng Transformer và sinh chuỗi token.
- B. Mọi Transformer đều là chatbot tạo sinh.
- C. Attention hỗ trợ xử lý mối quan hệ giữa các phần thông tin.
- D. Dự đoán token có xác suất cao không chứng minh câu đúng sự thật.

**GAI-B02-13 [TH, 1.2].** Trong quy trình học máy thông thường, yếu tố nào có thể ảnh hưởng chất lượng huấn luyện?
- A. Tên thư mục lưu bản sao dự phòng mà chương trình huấn luyện không đọc.
- B. Giá trị learning rate và các thiết lập huấn luyện.
- C. Chất lượng và mức độ đại diện của dữ liệu.
- D. Kiến trúc và mục tiêu huấn luyện không ảnh hưởng nếu cùng tập dữ liệu.

**GAI-B02-14 [TH, 1.2].** Những nhận định nào đúng về huấn luyện mô hình lớn?
- A. Mọi AI dù nhỏ đều bắt buộc dùng GPU mới chạy được.
- B. Có thể cần nhiều phép tính và điện năng.
- C. GPU hỗ trợ phép tính song song.
- D. Không cần huấn luyện lại từ đầu mỗi khi người dùng gửi một prompt.

**Đúng/Sai (15–16)**

**GAI-B02-15 [TH, 1.2].** “Trong GAN, bộ phân biệt hỗ trợ học trong quá trình huấn luyện và bộ sinh có thể được dùng để sinh mẫu mới sau khi huấn luyện.” Chọn Đúng hoặc Sai.

**GAI-B02-16 [TH, 1.2].** “Một mô hình hiểu được mọi dữ kiện trong tài liệu bất kỳ chỉ vì số token của tài liệu nhỏ hơn cửa sổ ngữ cảnh.” Chọn Đúng hoặc Sai.

**Sắp xếp (17)**

**GAI-B02-17 [TH, 1.2].** Sắp xếp các bước mô phỏng việc tạo văn bản bằng mô hình sinh token tự hồi quy:
- A. Chọn/lấy mẫu token tiếp theo.
- B. Cung cấp ngữ cảnh ban đầu.
- C. Thêm token mới vào ngữ cảnh và lặp lại nếu cần.
- D. Mô hình tính phân bố xác suất token tiếp theo.

**Ghép cặp/kéo thả dạng văn bản (18–19)**

**GAI-B02-18 [TH, 1.2].** Ghép mô hình với từ khóa.

| Mô hình | Từ khóa |
|---|---|
| 1. Transformer | A. Generator/Discriminator |
| 2. Diffusion | B. Encoder/phân bố latent/Decoder |
| 3. GAN | C. Attention/ngữ cảnh |
| 4. VAE | D. Nhiễu và khử nhiễu |

**GAI-B02-19 [TH, 1.2].** Ghép thuật ngữ với ví dụ phù hợp nhất.

| Thuật ngữ | Ví dụ |
|---|---|
| 1. Dataset | A. Trọng số được cập nhật |
| 2. Parameter | B. Thiết lập learning rate |
| 3. Hyperparameter | C. Mô hình nhận ảnh mới và dự đoán nhãn |
| 4. Inference | D. Tập ảnh đã chuẩn bị để học hoặc đánh giá |

**Chọn sơ đồ (20)**

**GAI-B02-20 [VD, 1.2].** Chọn sơ đồ mô tả đúng nhất quá trình sinh ảnh đơn giản của diffusion.

```
A. Nhiễu + điều kiện --> nhiều bước khử nhiễu --> ảnh
B. Ảnh --> sắp xếp theo tên file --> kết quả
C. Mô tả --> tìm kiếm file cố định --> ảnh sẵn có
D. Ảnh sạch --> thêm nhiễu không có bước đảo chiều --> nhiễu
```

## 9. Tự đánh giá

- [ ] Em phân biệt được huấn luyện và suy luận.
- [ ] Em giải thích token, trọng số, siêu tham số, GPU theo ngôn ngữ của mình.
- [ ] Em nhận diện mô hình qua đặc trưng cơ bản, không học thuộc tên sản phẩm.
- [ ] Em so sánh được 4 họ kiến trúc và nêu giới hạn của sơ đồ minh họa.
- [ ] Em biết dữ liệu AI và câu trả lời cần được kiểm tra.

**Đọc thêm:** [A04 – Pearson–Certiport, Exam Objectives, tr.1–2](https://www.pearson.com/content/dam/pearson-sites/shared/documents/pdf/certiport/certiport-ccs-gen-ai-foundations-exam-objectives.pdf); [IBM: AI Model](https://www.ibm.com/think/topics/ai-model); [IBM: Generative Model](https://www.ibm.com/think/topics/generative-model?lnk=thinkhpvidc1us); [IBM: Autoencoder/VAE](https://www.ibm.com/think/topics/autoencoder); [Google: Intro to LLMs](https://developers.google.com/machine-learning/crash-course/llm/index); [Google ML Crash Course](https://developers.google.com/machine-learning/crash-course).

---

## Phạm vi và sử dụng học liệu

Các ví dụ số, câu hỏi, tình huống và sơ đồ do nhóm biên soạn tự tạo cho học sinh phổ thông. Nguồn chính là khung khảo thí A04, còn nguồn bổ trợ dùng diễn giải; không tái tạo bài thi thật. Bài 03 sẽ bổ sung mục 1.3–1.6 chi tiết hơn. Bài 04–08 sẽ tiếp tục prompt, tinh chỉnh, kiểm chứng, AI có trách nhiệm và tổng ôn. Không suy ra tỷ trọng chính thức, số câu, thời lượng hay cách chấm GMetrix; sử dụng quy định BTC mới nhất khi tham gia thi.

## Giải nghĩa nhanh

**Mạng nơ-ron**  
Nhiều đơn vị tính toán nối với nhau. Kết quả của tầng trước được chuyển cho tầng sau xử lý.

**Trọng số và độ lệch**  
Trong phép tính 3 × x + 2, số 3 là trọng số nhân với x, còn số 2 là độ lệch cộng thêm.

**Hàm kích hoạt ReLU**  
Quy tắc giữ nguyên số dương và đưa số âm về 0. Nếu đầu vào là 0 thì kết quả cũng bằng 0.

**Siêu tham số**  
Một thiết lập cho quá trình học. Ví dụ, tốc độ học giúp điều chỉnh mức thay đổi trọng số sau mỗi lần cập nhật.

**Token**  
Một mảnh văn bản mà mô hình xử lý. Một từ có thể được chia thành nhiều token.

**Mô hình ngôn ngữ lớn · LLM**  
Mô hình học từ lượng lớn dữ liệu ngôn ngữ. Nhiều mô hình loại này viết câu bằng cách chọn lần lượt từng token.

**Transformer và attention**  
Transformer là một kiểu mạng. Attention giúp mạng cân nhắc phần nào của câu liên quan nhiều đến từ đang xét.

**Khuếch tán · Diffusion**  
Một cách tạo ảnh bằng nhiều bước khử nhiễu. Từ các đốm ngẫu nhiên, hình ảnh dần hiện ra.

**Mạng đối kháng · GAN**  
Một mạng tập tạo mẫu, mạng kia tập phân biệt mẫu thật và mẫu được tạo. Hai mạng cùng học qua quá trình đó.

**Bộ tự mã hóa biến phân · VAE**  
Hãy hình dung máy học từ ảnh những chiếc lá. Máy học cách chọn các nhóm số để mô tả lá và cách dựng lại ảnh từ các số ấy. Chọn một nhóm số phù hợp khác, máy có thể tạo một ảnh lá mới.

**Không gian tiềm ẩn**  
Nơi mỗi mẫu được biểu diễn bằng một nhóm số. Trong mô hình đã học tốt, các nhóm số gần nhau có thể tạo ra những hình tương tự.
