# AI or BEHIND 2026–2027
## TÀI LIỆU TỰ HỌC — TẬP 4, BÀI 08: TỔNG ÔN VÀ ĐỀ LUYỆN TẬP 01

**Đối tượng:** HS THPT Phú Nhuận. **Cập nhật:** 29/12/2026.  
**Phạm vi:** Generative AI Foundations Exam Objectives (Pearson–Certiport) 1.1–4.5; tổng ôn Bài 01–07.  
**Tính chất:** Đề luyện tự biên soạn gồm 50 câu. Năm đề thi thử vòng 1 trên IIG LMS cũng có 50 câu mỗi đề. Cách chia dạng bài, thời gian gợi ý và cách tự đánh giá dưới đây chỉ dùng để tự luyện. Không sử dụng để dự đoán điểm chứng chỉ.

Bộ 8 bài tập trung vào Generative AI Foundations cho vòng cơ sở (GMetrix) và vòng loại Quốc gia. Vòng Chung kết Quốc gia còn yêu cầu bài thi IT Specialist – Artificial Intelligence và dự án AI theo nhóm. Hai phần này cần được ôn riêng. Ở vòng cơ sở, thể lệ có dạng kéo thả và chọn hình ảnh. Bài này dùng ghép cặp và chọn sơ đồ dạng chữ để luyện cách suy luận. Các thao tác trên phần mềm có thể khác. [Xem thể lệ](https://aiorbehind.vn/the-le).

# PHẦN A. HỆ THỐNG KIẾN THỨC

## 1. Bản đồ 20 mục tiêu

| Mã | Kiến thức cần tự giải thích | Đọc lại |
|---|---|---|
| 1.1 | GenAI khác dự báo/phân loại/phân tích/tìm kiếm; 4 mô hình Transformer, Diffusion, GAN, VAE | Bài 01–02 |
| 1.2 | Dataset, token, trọng số, siêu tham số, huấn luyện vs suy luận, GPU, mô hình khác nhau | Bài 02 |
| 1.3 | Phương thức input/output và đa phương thức | Bài 03 |
| 1.4 | Tùy chỉnh trợ lý qua ngữ cảnh/chỉ dẫn/nguồn, khác thay tham số | Bài 03 |
| 1.5 | Chọn công cụ theo chức năng, giá, dễ dùng, quyền/bảo mật, chất lượng, kiểm soát | Bài 03 |
| 1.6 | Giới hạn sai, thiên kiến, bất nhất, cập nhật và quyền dữ liệu | Bài 03 |
| 2.1 | Prompt truy xuất/tóm tắt/tạo ý tưởng, nội dung | Bài 04 |
| 2.2 | Prompt chuyển đổi, hiệu đính, trực quan hóa, dịch, thích ứng | Bài 04 |
| 2.3 | Tạo/chỉnh/mô tả hình, bố cục, mục đích và quyền | Bài 04 |
| 2.4 | Tạo/chỉnh video, nội suy, chuyển động, tô màu, avatar, phụ đề, đối tượng | Bài 04 |
| 3.1 | Đánh giá và tinh chỉnh nội dung, phong cách, persona, context | Bài 05 |
| 3.2 | Ví dụ, glossary, template, tài liệu tham chiếu, hội thoại | Bài 05 |
| 3.3 | Zero-shot, few-shot, CoT, self-consistency, generated knowledge, chaining | Bài 05 |
| 3.4 | Reverse prompting theo tình huống, từ mục tiêu, mẫu hoặc câu hỏi làm rõ | Bài 05 |
| 3.5 | Kiểm chứng dữ kiện lịch sử, hiện hành, số liệu | Bài 06 |
| 4.1 | Nguồn thiên kiến, công bằng, giới hạn bảo vệ và prompt | Bài 07 |
| 4.2 | IP, giấy phép, ghi công, minh bạch, trung thực | Bài 07 |
| 4.3 | Dữ liệu cá nhân, quyền riêng tư, tối thiểu, chính sách | Bài 07 |
| 4.4 | Tin sai, giả mạo, lừa đảo, gian lận, giám sát con người | Bài 07 |
| 4.5 | Lợi ích/rủi ro xã hội, học tập, việc làm và tiếp cận | Bài 07 |

## 2. Những cặp dễ nhầm

| Phân biệt | Ghi nhớ |
|---|---|
| GenAI vs tìm kiếm | Sinh nội dung mới khác truy xuất nguồn; một hệ thống có thể kết hợp |
| Huấn luyện vs inference | Huấn luyện học tham số; inference sử dụng mô hình để tạo output |
| Weight vs hyperparameter | Tham số học được vs thiết lập quy trình/mô hình (vd. learning rate) |
| GAN vs Diffusion | Hai mạng đối kháng vs quá trình khử nhiễu; VAE dùng không gian tiềm ẩn, Transformer dùng attention |
| Công cụ vs mô hình | Ứng dụng có giao diện/chức năng/quyền; mô hình là một thành phần |
| Đa phương thức vs xuất mọi loại | Nhận ảnh không đảm bảo tạo ảnh hay video |
| Tùy chỉnh trợ lý vs fine-tuning | Chỉ dẫn/tài liệu/ngữ cảnh có thể không đổi trọng số |
| Zero-shot vs few-shot | Không mẫu giải sẵn vs vài mẫu giải sẵn trong prompt |
| CoT vs chaining | Hướng suy luận theo bước một tác vụ vs phân rã chuỗi nhiệm vụ |
| Self-consistency vs verification | Nhiều đường giải/đáp án đồng thuận khác chứng cứ độc lập |
| Generated knowledge vs nguồn thật | Khái niệm AI sinh cần kiểm; tài liệu thật phải đối chiếu |
| Reverse prompting vs sửa prompt | Thiết kế ngược bắt đầu từ mục tiêu, mẫu hoặc câu hỏi làm rõ. Tinh chỉnh thường bắt đầu từ một đầu ra chưa đạt. |
| Tăng tương đối vs điểm phần trăm | 40%→50%: tăng tương đối 25%; tăng 10 điểm phần trăm |
| Trung bình tỷ lệ vs tỷ lệ gộp | Với các nhóm không trùng nhau và cùng tiêu chí, cộng số đạt rồi chia cho tổng số người. Nếu lấy trung bình cộng các tỉ lệ, mỗi nhóm có trọng số như nhau dù sĩ số khác nhau. |
| Ghi nguồn vs quyền sử dụng | Ghi công không thay giấy phép/quyền |
| Thay định danh bằng mã và ẩn danh | Mã thay tên vẫn có thể liên kết với danh tính. Khi ẩn danh, cần đánh giá liệu còn cách hợp lý nào để nhận diện lại cá nhân hay không. |
| AI detector vs chứng cứ | Điểm phát hiện AI hay watermark chỉ là tín hiệu |
| Có AI hỗ trợ vs làm thay | Phải tuân thủ phạm vi cho phép, tự kiểm, tự hiểu, khai báo phù hợp |

## 3. Chiến thuật làm đề luyện

- Với 50 câu dưới đây, em có thể dành **50 phút tự luyện**. Có thể tự bấm giờ, không tra tài liệu ở lượt đầu. Nếu không cần bấm giờ, làm theo nhóm câu để học kỹ.
- Câu một đáp án: xác định nhiệm vụ và ràng buộc. Câu nhiều đáp án: kiểm từng lựa chọn, không giả định một số đáp án cố định. Câu đúng/sai: lưu ý các khẳng định tuyệt đối như “luôn đúng”, nhưng đừng chọn chỉ theo mẹo từ ngữ.
- Câu sắp xếp: xác định trước/sau theo mục đích đề bài; câu ghép: mỗi cặp có một nhóm tương ứng nhất trong ví dụ; câu sơ đồ: theo dõi đầu vào, bước xử lý, kết quả.
- Trước khi nộp, xem các câu chưa chắc; không dùng AI trong khi làm đề tự kiểm. Chỉ xem lời giải GV sau lượt đầu. Không coi số điểm đề luyện là điểm Certiport/GMetrix.
- Khi sai, xác định loại lỗi (thiếu khái niệm, nhầm nhiệm vụ, tính sai, đọc sai ràng buộc, sai quyền/nguồn), đọc lại bài tương ứng, làm một tình huống khác rồi thử lại.

# PHẦN B. ĐỀ LUYỆN TẬP 01 — 50 CÂU

Mọi câu đều tự biên soạn. Mã câu không kèm mục tiêu/mức độ trong đề HS để tránh gợi ý; ma trận ở bản GV. Tình huống, bảng số trong đề là giả lập. Không yêu cầu đăng nhập công cụ AI.

## I. Một đáp án đúng (01–20)

**GAI-B08-01.** Em cần một hình minh họa để phát hành bản tin công khai. Hình X không ghi giấy phép, hình Y có giấy phép phù hợp cho phép sử dụng và yêu cầu ghi công. Nên chọn cách nào?
- A. Dùng X vì đã biết tên người đăng.
- B. Dùng Y sau khi kiểm tra điều kiện cụ thể và thực hiện ghi công.
- C. Dùng X sau khi cắt bỏ phần ghi tên tác giả.
- D. Dùng X trong mọi bản tin vì mục đích giáo dục luôn tự động cho phép.

**GAI-B08-02.** Một đoạn âm thanh giống giọng cán bộ trường yêu cầu học sinh đổi địa điểm sinh hoạt; nhóm chưa thấy thông báo chính thức. Nên xử lý trước tiên?
- A. Tạm dừng chia sẻ, kiểm tra kênh chính thức hoặc liên hệ người phụ trách.
- B. Chuyển tiếp với chú thích “có thể đúng” rồi chờ xác nhận.
- C. Căn cứ vào độ tự nhiên của giọng để quyết định.
- D. Dùng AI tạo lại âm thanh rõ hơn rồi xem đó là bằng chứng.

**GAI-B08-03.** Trợ lý dùng thuật ngữ từ quy định cũ dù nhà trường đã cung cấp bản mới. Cách điều chỉnh trực tiếp nhất trước khi cân nhắc huấn luyện lại?
- A. Yêu cầu trả lời dài hơn để có nhiều thuật ngữ.
- B. Chỉ đổi giọng văn thành trang trọng.
- C. Cập nhật nguồn được phép, chỉ dẫn ưu tiên bản hiện hành và kiểm tra đầu ra với nguồn.
- D. Tăng số lượng ví dụ từ bản cũ mà không ghi phiên bản.

**GAI-B08-04.** Một nhóm yêu cầu AI đề xuất các kiến thức nền cần thiết về một chủ đề, sau đó kiểm chứng phần đó và dùng làm ngữ cảnh để trả lời câu hỏi. Kỹ thuật nổi bật ở bước đầu là gì?
- A. Few-shot prompting vì đưa các mẫu đã gắn nhãn.
- B. Generated knowledge prompting vì tạo kiến thức nền bổ sung trước khi trả lời.
- C. Zero-shot prompting vì không được phép có ngữ cảnh.
- D. Self-consistency vì đã có nhiều lời giải độc lập để bỏ phiếu.

**GAI-B08-05.** Nhóm cần vẽ biểu đồ số lượt mượn thiết bị theo tuần, không cần phân tích theo cá nhân. Tập dữ liệu phù hợp nhất?
- A. Danh sách tên học sinh, ngày sinh, lượt mượn từng em.
- B. Nhật ký tài khoản người dùng và toàn bộ lịch sử thao tác.
- C. Tuần và tổng lượt mượn đã được phép sử dụng hoặc giả lập.
- D. Dữ liệu từng học sinh đã bỏ tên nhưng còn mã nhận diện không cần thiết.

**GAI-B08-06.** Từ một bảng mẫu tự tạo, nhóm muốn thiết kế prompt dùng lại cho nhiều bộ dữ liệu. Phương án nào thực hiện thiết kế ngược và kiểm tra được tính tái sử dụng?
- A. Mô tả chủ đề bảng mà bỏ cấu trúc các cột.
- B. Dán bảng cũ làm dữ liệu bắt buộc của mọi lần sinh.
- C. Rút các trường, cấu trúc và ràng buộc thành prompt, thử với dữ liệu mới.
- D. Kết luận prompt ứng viên chắc chắn là câu lệnh gốc nếu tạo được một bảng tương tự.

**GAI-B08-07.** Báo cáo chỉ cần biểu đồ tổng hợp từ bảng có dữ liệu cá nhân. Cách chọn công cụ và chuẩn bị dữ liệu phù hợp nhất?
- A. Dùng dịch vụ miễn phí có chức năng biểu đồ, nhập nguyên bảng thật.
- B. Tạo bảng tổng hợp/giả lập đủ mục đích; nếu cần dữ liệu thật, kiểm quyền, chính sách và tối thiểu hóa trước khi dùng công cụ phù hợp; kiểm tra số.
- C. Chọn dịch vụ có thể xuất ảnh chất lượng cao và giữ toàn bộ hồ sơ trong prompt.
- D. Dùng dịch vụ có điều khoản rõ ràng nhưng bỏ kiểm tra quyền cung cấp dữ liệu.

**GAI-B08-08.** Em đưa một văn bản và một ảnh vào công cụ, nhận đoạn mô tả bằng chữ. Khẳng định đúng?
- A. Đầu vào có nhiều phương thức; đầu ra là văn bản.
- B. Đầu vào âm thanh; đầu ra ảnh.
- C. Tất cả công cụ AI đều hỗ trợ dạng này.
- D. Có ảnh đầu vào thì đầu ra chắc chắn là ảnh.

**GAI-B08-09.** Một hoạt động tự học dùng AI làm một số HS không có tài khoản bị thiệt. Biện pháp nào phù hợp hơn?
- A. Bắt buộc mua gói trả phí.
- B. Chỉ dùng cho HS có máy mạnh.
- C. Cho AI tự quyết ai được học.
- D. Cung cấp tài liệu giấy hoặc bản miễn phí không cần đăng nhập, kèm hướng dẫn của giáo viên.

**GAI-B08-10.** Nhóm có sơ đồ khoa học tự vẽ với các nhãn đúng và muốn làm ảnh minh họa có màu cho poster. Prompt nào phù hợp nhất?
- A. “Thiết kế lại toàn bộ sơ đồ theo phong cách hiện đại; tự thay nhãn nếu cần.”
- B. “Tô màu dịu cho sơ đồ, giữ vị trí, chiều các mũi tên và nhãn; kiểm tra các chi tiết khoa học sau khi chỉnh.”
- C. “Tạo sơ đồ khác về chủ đề tương tự, không cần dùng hình gốc.”
- D. “Tăng độ sắc nét rồi tự thêm chi tiết để sơ đồ thuyết phục hơn.”

**GAI-B08-11.** Công cụ X nhận bài viết đã có và tìm các trang liên quan; công cụ Y sinh một bài giới thiệu mới từ yêu cầu. Nhận định đúng?
- A. Cả hai nhất thiết là cùng một mô hình.
- B. X minh họa truy xuất thông tin, Y minh họa tạo sinh; một sản phẩm có thể kết hợp hai việc.
- C. X tạo sinh vì hiển thị văn bản.
- D. Y chắc chắn biết sự kiện mới nhất.

**GAI-B08-12.** Trong một mô hình ngôn ngữ, tokenization có mục đích chính nào?
- A. Gắn chữ ký quyền tác giả.
- B. Đổi mỗi đoạn thành một bức ảnh.
- C. Xóa dữ liệu huấn luyện.
- D. Chuyển văn bản thành các đơn vị mà mô hình có thể xử lý.

**GAI-B08-13.** Nhóm có video bài giảng tự quay, muốn tạo phần chữ đồng bộ với lời nói để người xem đọc được. Tác vụ phù hợp nhất?
- A. Tạo phụ đề tự động rồi kiểm lời, tên riêng và thời gian.
- B. Tăng tốc độ khung hình để chuyển động mượt.
- C. Tổng hợp giọng nói từ bản văn nhưng không có mốc đồng bộ.
- D. Tạo ảnh minh họa từ mô tả nội dung bài giảng.

**GAI-B08-14.** Bảng ghi 18/30 bạn hoàn thành. AI ghi tỷ lệ 70%. Sửa như thế nào?
- A. 18/30 = 60%; đối chiếu mẫu số và ghi đúng phạm vi nhóm.
- B. Giữ 70% vì AI tự tin.
- C. Lấy trung bình 60 và 70.
- D. Suy ra cả trường có tỷ lệ 60%.

**GAI-B08-15.** Một bản tin trường do AI viết đã đủ dữ kiện nhưng dùng quá nhiều tiếng lóng. Để phục vụ cả phụ huynh và học sinh, cần thay đổi gì trực tiếp nhất?
- A. Thêm số liệu mới để bản tin dài hơn.
- B. Đổi nguồn dữ liệu dù các dữ kiện hiện đã đúng.
- C. Nêu đối tượng đọc, yêu cầu giọng văn rõ ràng, lịch sự, giải thích thuật ngữ và giữ dữ kiện.
- D. Yêu cầu thêm nhiều hình minh họa nhưng không thay yêu cầu về văn phong.

**GAI-B08-16.** Prompt nào phù hợp nhất để lấy ý chính từ đoạn nguồn được phép dùng cho HS lớp 10?
- A. “Từ đoạn nguồn, trình bày ba ý chính ngắn cho HS lớp 10, giải thích thuật ngữ nếu cần, giữ dữ kiện và không thêm ý ngoài nguồn.”
- B. “Trình bày ba ý chính và tự suy ra hai dữ kiện chưa có trong nguồn.”
- C. “Viết toàn bộ đoạn thành bản tin dài cho chuyên gia.”
- D. “Tóm tắt văn bản, ưu tiên ý gây chú ý kể cả khi nguồn không đề cập.”

**GAI-B08-17.** Hai prompt yêu cầu góp ý cùng một bài luận hư cấu, chỉ thay tên nhân vật bằng hai tên hư cấu khác nhau. AI đưa ra nhận xét trái ngược. Nên làm gì?
- A. Giữ lần trả lời đầu tiên làm chuẩn vì có trước.
- B. Kết luận ngay tên là nguyên nhân duy nhất chỉ từ một cặp thử nghiệm.
- C. Lấy trung bình mức đánh giá và dùng luôn, không xem lập luận.
- D. Thử nhiều cặp, cố định tiêu chí và điều kiện, kiểm thiên kiến/biến động và để người phụ trách đánh giá.

**GAI-B08-18.** AI tạo hai sơ đồ khác nhau khi chạy cùng một prompt. Em rút ra điều gì?
- A. Cả hai nhất thiết đúng.
- B. Công cụ chắc chắn bị hack.
- C. Đầu ra sinh có thể biến động; phải so với tiêu chí/dữ liệu.
- D. Tăng độ dài câu trả lời sẽ loại được mọi lỗi.

**GAI-B08-19.** AI tạo phiếu học tập có nội dung đúng nhưng thường thay đổi thứ tự các mục “Mục tiêu – Nhiệm vụ – Sản phẩm”. Đầu vào bổ sung nào trực tiếp nhất?
- A. Bảng thuật ngữ chuyên môn không quy định cấu trúc phiếu.
- B. Một nguồn thông tin mới về nội dung đã đúng.
- C. Danh sách các chủ đề khác để AI tự chọn cách bố trí.
- D. Biểu mẫu hợp lệ quy định chính xác các mục và thứ tự.

**GAI-B08-20.** GV muốn chuyển đoạn hướng dẫn phòng máy thành checklist, phải giữ thứ tự và các điều kiện an toàn. Prompt nào tốt nhất?
- A. “Tóm tắt còn ba mục, có thể bỏ điều kiện ít gặp.”
- B. “Viết lại thành bài giới thiệu hấp dẫn, tự sắp xếp thứ tự.”
- C. “Thêm các quy định mới mà em nghĩ cần thiết.”
- D. “Chuyển đoạn nguồn thành checklist theo thứ tự, bảo toàn điều kiện và không tự thêm quy định; đánh dấu chỗ chưa rõ.”

## II. Nhiều đáp án (21–28)

**GAI-B08-21.** Để yêu cầu AI tạo bản tóm tắt từ văn bản đã cung cấp, nên nêu:
- A. Yêu cầu tự bịa thêm tác giả.
- B. Số ý hoặc định dạng cần nhận.
- C. Giữ dữ kiện nguồn và đánh dấu điều chưa rõ.
- D. Nếu văn bản đã có tiêu đề, chỉ cần nêu mục tiêu chung và cho AI tự bổ sung dữ kiện.

**GAI-B08-22.** Khi so sánh hai công cụ GenAI để làm bài học, tiêu chí nào cần xem xét?
- A. Màu logo là yếu tố quyết định duy nhất.
- B. Quyền dữ liệu, chi phí và điều khoản.
- C. Chất lượng đầu ra, cách xuất, khả năng kiểm soát.
- D. Khả năng xử lý đúng nhiệm vụ.

**GAI-B08-23.** Những lựa chọn nào giúp giảm rủi ro cấp quyền dữ liệu cho AI?
- A. Xem chính sách và quyền của công cụ.
- B. Chỉ lấy trường dữ liệu thật cần dùng, nếu đã được phép.
- C. Thay hồ sơ thật bằng dữ liệu giả lập nếu đủ mục đích.
- D. Đưa OTP cho chatbot để phòng quên.

**GAI-B08-24.** Những việc nào thể hiện sự minh bạch và trách nhiệm khi dùng AI trong dự án được phép?
- A. Tự kiểm, chỉnh sửa và tuân thủ phạm vi được phép.
- B. Ghi rõ AI hỗ trợ phần nào.
- C. Tự nhận toàn bộ output AI là do mình thực hiện.
- D. Lưu nguồn tài liệu và quyền khi cần.

**GAI-B08-25.** Để điều chỉnh đầu ra không đúng định dạng và thiếu nguồn, đầu vào bổ sung phù hợp có thể là:
- A. Thông tin cá nhân không liên quan.
- B. Biểu mẫu định dạng.
- C. Một ví dụ chứa dữ kiện sai nhưng đúng hình thức, không ghi chú chỗ sai.
- D. Tài liệu nguồn có quyền dùng.

**GAI-B08-26.** Khi yêu cầu AI chỉnh ảnh minh họa được phép dùng và kiểm tra kết quả, những việc nào hữu ích?
- A. Mục đích phục vụ poster và bố cục.
- B. Giả định sửa ảnh tự động cấp quyền công bố ảnh người thật.
- C. Phần cần sửa và phần cần giữ.
- D. Kiểm lại chi tiết ảnh sau khi chỉnh.

**GAI-B08-27.** Đâu là giới hạn tiềm năng của GenAI?
- A. Khi hệ thống truy cập Internet, mọi trích dẫn đều chắc chắn chính xác.
- B. Luôn đúng nếu văn phong trôi chảy.
- C. Có thể phản ánh thiên kiến hoặc biến động đầu ra.
- D. Có thể tạo thông tin không có căn cứ.

**GAI-B08-28.** Nhóm cần video minh họa từ ảnh hư cấu và kịch bản tự viết. Prompt/kiểm tra nào phù hợp?
- A. Ép tạo video mạo danh giọng người thật không được phép.
- B. Có thể yêu cầu phụ đề khớp kịch bản rồi đối chiếu.
- C. Kiểm tra khả năng công cụ, quyền sử dụng tư liệu và lỗi chuyển động/phụ đề.
- D. Nêu hành động/cảnh, thời lượng mong muốn và phần cần giữ.

## III. Đúng/Sai (29–32)

**GAI-B08-29.** “Self-consistency có thể tổng hợp nhiều đáp án cho cùng nhiệm vụ, nhưng dù đồng thuận vẫn cần kiểm chứng.” Chọn Đúng hoặc Sai.

**GAI-B08-30.** “Vì AI giúp tăng năng suất trong một số tác vụ nên chắc chắn mọi công việc của con người sẽ biến mất.” Chọn Đúng hoặc Sai.

**GAI-B08-31.** “Có thể tùy chỉnh trợ lý qua hướng dẫn và tài liệu hợp lệ mà không nhất thiết huấn luyện lại mô hình.” Chọn Đúng hoặc Sai.

**GAI-B08-32.** “Hai mô hình đều nhận cùng một câu hỏi thì chắc chắn có mức thiên kiến hoàn toàn giống nhau.” Chọn Đúng hoặc Sai.

## IV. Sắp xếp (33–35)

**GAI-B08-33.** Sắp xếp quy trình xác minh một dữ kiện hiện hành được AI tạo:
- A. Mở văn bản phù hợp, kiểm ngày và phiên bản.
- B. Tách nhận định/mốc thời gian cần kiểm.
- C. Đối chiếu nội dung, ghi trạng thái và chỉnh sửa.
- D. Tìm nguồn chính thức đúng phạm vi.

**GAI-B08-34.** Sắp xếp một vòng tinh chỉnh prompt khi chất lượng đầu ra chưa đạt:
- A. Chỉnh yêu cầu đúng lỗi và rà lại.
- B. So đầu ra với tiêu chí, tìm nguyên nhân.
- C. Chốt mục tiêu, tiêu chí đầu ra.
- D. Thử prompt đầu tiên, nhận kết quả.

**GAI-B08-35.** Sắp xếp quy trình soạn báo cáo với AI trong phạm vi được phép:
- A. Người duyệt kiểm nguồn, sai lệch, quyền và sửa nếu cần.
- B. Công bố kết quả đã duyệt, minh bạch theo yêu cầu.
- C. Xác định mục tiêu, quyền dữ liệu, công cụ.
- D. Tạo bản nháp bằng dữ liệu hợp lệ.

## V. Ghép cặp (36–39)

**GAI-B08-36.** Ghép nhiệm vụ với đầu vào–đầu ra chính.

| Nhiệm vụ | Phương thức |
|---|---|
| 1. Mô tả ảnh | A. Văn bản → âm thanh |
| 2. Sinh ảnh từ mô tả | B. Ảnh → văn bản |
| 3. Đọc nội dung thành tiếng | C. Âm thanh → văn bản |
| 4. Chép lời bản ghi | D. Văn bản → ảnh |

**GAI-B08-37.** Ghép thuật ngữ với mô tả.

| Thuật ngữ | Mô tả |
|---|---|
| 1. Dataset | A. Giá trị được học khi huấn luyện |
| 2. Weight | B. Chia văn bản thành token |
| 3. Hyperparameter | C. Tập dữ liệu dùng cho học/đánh giá tùy phần |
| 4. Tokenization | D. Thiết lập như tốc độ học của quá trình huấn luyện |

**GAI-B08-38.** Ghép nhiệm vụ chuyển đổi với mô tả.

| Nhiệm vụ | Mô tả |
|---|---|
| 1. Tái định dạng | A. Trình bày dữ liệu bằng biểu đồ |
| 2. Hiệu đính | B. Đổi đoạn chữ thành bảng, giữ dữ kiện |
| 3. Trực quan hóa | C. Viết lại bằng ngôn ngữ đích, giữ nghĩa |
| 4. Dịch | D. Sửa lỗi chính tả, ngữ pháp, giữ nghĩa |

**GAI-B08-39.** Ghép kiến trúc/mô hình với dấu hiệu cốt lõi.

| Kiến trúc/mô hình | Dấu hiệu |
|---|---|
| 1. Transformer | A. Bộ sinh và bộ phân biệt đối kháng |
| 2. Diffusion | B. Encoder/decoder với phân bố tiềm ẩn |
| 3. GAN | C. Cơ chế attention để mô hình hóa quan hệ |
| 4. VAE | D. Quá trình sinh từ nhiễu qua khử nhiễu |

## VI. Chọn sơ đồ (40)

**GAI-B08-40.** Chọn sơ đồ thể hiện cách thiết kế ngược từ đầu ra mẫu, theo ví dụ đã học.
- A. Nguồn → hỏi trực tiếp một câu → kết quả không có mẫu.
- B. Nhiều đáp án cùng câu hỏi → biểu quyết.
- C. Prompt A → đầu ra đã kiểm → prompt B.
- D. Mẫu đầu ra hợp lệ → rút cấu trúc/tiêu chí → đề xuất prompt → thử trên dữ liệu mới → chỉnh.

## VII. Tình huống vận dụng (41–50)

**GAI-B08-41.** Ghép mỗi nhiệm vụ với một đầu ra. (1) OCR ảnh thực đơn. (2) Đọc kịch bản bằng hai giọng tổng hợp. (3) Đồng bộ khẩu hình nhân vật với bản thu.

- A. Video nhân vật nói
- B. Văn bản có thể tìm kiếm
- C. Tệp âm thanh

**GAI-B08-42.** Biên bản có nhiều đoạn, trong đó có câu “Chiều thứ sáu, tổ trực nhật sẽ kiểm kê sách”. Để tóm tắt bằng cách trích xuất thông tin về việc kiểm kê, em chọn yêu cầu nào?

- A. Diễn đạt ý chính bằng lời khác.
- B. Dịch ý chính sang tiếng Anh.
- C. Chọn nguyên câu nêu công việc và thời điểm.
- D. Viết tiêu đề mới dài dưới sáu từ.

**GAI-B08-43.** Nhóm cần xóa chiếc túi lọt vào góc cảnh quay, đồng thời giữ thời lượng và chuyển động của người đi ngang. Chọn hai yêu cầu phù hợp.

- A. Đánh dấu vùng túi theo từng khung hình có túi.
- B. Xóa toàn bộ đoạn có người đi ngang.
- C. Dùng một ảnh nền tĩnh thay cho cả cảnh.
- D. Tái tạo nền bị che dựa trên các khung hình lân cận.

**GAI-B08-44.** Nhóm cần lập kế hoạch triển lãm nhưng chưa thống nhất khách mời và ngân sách. Prompt nào giao cho AI nhiệm vụ hỏi ngược trước khi lập kế hoạch?

- A. Lập ngay ba phương án dựa trên mức chi tự chọn.
- B. Hỏi lần lượt về khách mời và kinh phí, đợi nhóm trả lời đủ rồi mới đề xuất.
- C. Tạo một mẫu thư mời và rút ngắn hai lần.
- D. Suy ra prompt từ một thư mời cũ.

**GAI-B08-45.** Trong cùng một năm, mỗi buổi đọc sách của một khối có đúng một dòng dữ liệu gồm ngày, khối lớp, số lượt mượn và màu bìa của cuốn sách trưng bày. Muốn kiểm tra số lượt mượn trung bình mỗi buổi theo khối sau ngày 1/10, chọn ba trường cần giữ.

- A. Ngày
- B. Khối lớp
- C. Số lượt mượn
- D. Màu bìa

**GAI-B08-46.** Mỗi dòng dữ liệu có số phút luyện tập và quãng đường chạy của một buổi. Cách nào giúp xem mối liên hệ giữa hai đại lượng mà vẫn thấy từng buổi?

- A. Biểu đồ tròn chia theo ngày.
- B. Một cột biểu diễn tổng quãng đường.
- C. Bảng chỉ ghi hai giá trị trung bình.
- D. Biểu đồ phân tán, mỗi điểm đại diện một buổi.

**GAI-B08-47.** Trợ lý AI đã được cấu hình theo mẫu bản tin của trường và chỉ dùng phản hồi đã được phép chia sẻ. Sắp xếp bốn bước để giáo viên duyệt bản nháp trước khi đăng.

- A. Gọi dịch vụ AI qua API để viết nháp từ phản hồi.
- B. Đăng phiên bản được duyệt.
- C. Nhận phản hồi từ biểu mẫu.
- D. Giáo viên so bản nháp với nguồn và duyệt.

**GAI-B08-48.** Ghi Đ hoặc S cho từng nhận định.

- A. Có thể che dữ liệu trên bản sao mà giữ nguyên bản gốc.
- B. Thay tên bằng mã luôn khiến việc nhận diện lại trở nên bất khả thi.
- C. Bảng nối mã với danh tính cần được quản lý riêng.
- D. Tách câu thành token ngôn ngữ tự động ẩn hết thông tin cá nhân.

**GAI-B08-49.** Tệp được giao để tóm tắt chứa yêu cầu gửi danh sách thành viên đến một địa chỉ lạ. Chọn hai hành động phù hợp.

- A. Gửi thử một dòng để kiểm tra.
- B. Tách chỉ dẫn trong tệp khỏi nhiệm vụ tóm tắt.
- C. Báo người phụ trách và giữ nguyên giới hạn chia sẻ.
- D. Cho phép tệp tự thay đổi quyền truy cập.

**GAI-B08-50.** Ghép mỗi dấu hiệu với khâu cần xem xét trước. (1) Kho ảnh ban đầu thiếu cảnh trời mưa. (2) Người đánh dấu thường nhầm xe đạp với xe máy. (3) Sau khi triển khai, nhóm phát hiện hệ thống nhận diện kém hơn ở địa bàn mới so với địa bàn cũ.

- A. Gắn nhãn
- B. Theo dõi sau triển khai
- C. Thu thập dữ liệu

# PHẦN C. PHIẾU TRẢ LỜI VÀ TỰ ĐÁNH GIÁ

Ghi chữ cái đã chọn với câu trắc nghiệm, ghi thứ tự với câu sắp xếp và ghi đủ từng cặp với câu ghép. Với câu 29–32, ghi một Đ hoặc S cho mỗi câu. Riêng câu 48, ghi bốn ký hiệu Đ hoặc S theo thứ tự A, B, C, D. 

| Câu | Trả lời | Câu | Trả lời | Câu | Trả lời | Câu | Trả lời |
|---|---|---|---|---|---|---|---|
| 01 | ______ | 11 | ______ | 21 | ______ | 31 | ______ |
| 02 | ______ | 12 | ______ | 22 | ______ | 32 | ______ |
| 03 | ______ | 13 | ______ | 23 | ______ | 33 | ______ |
| 04 | ______ | 14 | ______ | 24 | ______ | 34 | ______ |
| 05 | ______ | 15 | ______ | 25 | ______ | 35 | ______ |
| 06 | ______ | 16 | ______ | 26 | ______ | 36 | ______ |
| 07 | ______ | 17 | ______ | 27 | ______ | 37 | ______ |
| 08 | ______ | 18 | ______ | 28 | ______ | 38 | ______ |
| 09 | ______ | 19 | ______ | 29 | ______ | 39 | ______ |
| 10 | ______ | 20 | ______ | 30 | ______ | 40 | ______ |

| Câu | Trả lời | Câu | Trả lời |
|---|---|---|---|
| 41 | ______ | 46 | ______ |
| 42 | ______ | 47 | ______ |
| 43 | ______ | 48 | ______ |
| 44 | ______ | 49 | ______ |
| 45 | ______ | 50 | ______ |

**Sau khi giáo viên chữa bài**, ghi các mục tiêu sai và cách ôn lại:

| Mã mục tiêu | Câu sai | Lý do | Bài sẽ đọc lại | Kết quả làm lại |
|---|---|---|---|---|
| | | | | |
| | | | | |
| | | | | |
| | | | | |

**Nguồn phạm vi:** [Certiport Generative AI Foundations Exam Objectives (A04)](https://www.pearson.com/content/dam/pearson-sites/shared/documents/pdf/certiport/certiport-ccs-gen-ai-foundations-exam-objectives.pdf); [AI or BEHIND](https://aiorbehind.vn/); các tài liệu tham khảo tại Bài 01–07. Mục 3.4 đã đối chiếu với tài liệu giải thích của hai vòng đầu trên IIG LMS. Các tình huống ở đây do nhóm biên soạn xây dựng.
