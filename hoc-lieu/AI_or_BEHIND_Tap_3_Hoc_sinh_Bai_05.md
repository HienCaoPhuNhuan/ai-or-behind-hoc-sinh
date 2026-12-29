# AI or BEHIND 2026–2027
## TÀI LIỆU TỰ HỌC — TẬP 3, BÀI 05: TINH CHỈNH PROMPT VÀ KỸ THUẬT NÂNG CAO

**Đối tượng:** Học sinh THPT Phú Nhuận, lớp 10–12; tự nguyện ôn tập ngoài thời lượng chính khóa.  
**Cập nhật:** 29/12/2026.  
**Phạm vi:** 3.1–3.4 trong Generative AI Foundations Exam Objectives (Pearson–Certiport). Tiếp nối Tập 1–2.  
**Tính chất:** Học liệu, ví dụ và câu hỏi tự biên soạn; không phải đề thi hay giáo trình chính thức của ban tổ chức. Đáp án và lời giải được lưu riêng cho giáo viên.

# BÀI 05. TINH CHỈNH PROMPT (PROMPT REFINEMENT)

Nếu câu trả lời còn chung chung, em nên sửa yêu cầu ở chỗ nào?

## 1. Mục tiêu cần đạt

Sau bài này, em có thể:

- Đọc câu trả lời, tìm chỗ chưa đạt và sửa lời yêu cầu cho rõ hơn (3.1).
- Chọn thêm dữ liệu phù hợp như ví dụ mẫu, bảng thuật ngữ, biểu mẫu, tài liệu nguồn hoặc nội dung hội thoại trước đó (3.2).
- Nhận diện và lựa chọn sáu kỹ thuật: zero-shot, few-shot, chain-of-thought, self-consistency, generated knowledge, prompt chaining (3.3).
- Biết cách đi từ một sản phẩm mẫu để viết yêu cầu mới, hoặc nhờ AI hỏi lại trước khi làm (reverse prompting, mục 3.4).
- So sánh prompt và kết quả dựa trên tiêu chí, không chỉ dựa vào độ dài hoặc cách trình bày đẹp. Không đưa dữ liệu cá nhân hoặc tài liệu chưa được phép vào công cụ AI.

**Chuẩn bị:** Ôn Bài 04 về nhiệm vụ, ngữ cảnh/nguồn, ràng buộc và định dạng; có thể làm toàn bộ bài này trên giấy với các đầu ra giả lập. Nếu sử dụng công cụ AI thật, kiểm tra độ tuổi, quyền của người dùng, chính sách dịch vụ và quy định nhà trường; không cần tài khoản trả phí.

## 2. Từ prompt đầu tiên đến đầu ra tốt hơn — mục 3.1

### 2.1. Tinh chỉnh prompt là gì?

Tinh chỉnh prompt (prompt refinement) nghĩa là sửa lời yêu cầu sau khi xem kết quả. Chẳng hạn, nếu AI viết thông báo quá dài, em có thể thêm “viết trong 80 từ”. Em đang sửa lời dặn. Còn fine-tuning là huấn luyện thêm để thay đổi mô hình.

Ví dụ em cần bản thông báo giả định về hoạt động đọc sách trong lớp. Dữ liệu giả lập: thời gian sáng thứ Sáu; địa điểm thư viện; mỗi bạn có thể mang một cuốn sách; người tham gia đăng ký với nhóm phụ trách.

- **Prompt ban đầu:** “Viết thông báo đọc sách.”
- **Đầu ra giả định:** Một đoạn gần 200 từ, tự thêm ngày cụ thể và lệ phí, thiếu địa điểm.
- **Chẩn đoán:** Không có dữ liệu nguồn, chưa nêu người đọc, độ dài, những thông tin được phép đưa vào.
- **Prompt sau khi cải tiến:** “Viết thông báo ngắn cho HS THPT từ dữ kiện sau: sáng thứ Sáu, tại thư viện, mỗi bạn có thể mang một cuốn sách, đăng ký với nhóm phụ trách. Giọng thân thiện; tối đa 80 từ; giữ nguyên dữ kiện; nếu không có ngày, giờ chính xác hoặc lệ phí thì không tự bổ sung.”
- **Cách kiểm tra:** Đối chiếu bốn dữ kiện, số từ, thông tin không có nguồn, mức phù hợp với người đọc. Nếu vẫn thiếu, chỉnh đúng chỗ và kiểm tra lại.

Một prompt tốt không nhất thiết dài. Nó cần đủ thông tin cho nhiệm vụ, không mâu thuẫn, không có yêu cầu thừa. Khi kết quả sai vì nguồn sai hoặc công cụ thiếu chức năng, chỉ sửa câu lệnh không đủ.

### 2.2. Bốn nhóm điều chỉnh

| Nhóm | Khi nào cần chỉnh? | Ví dụ điều chỉnh |
|---|---|---|
| Nội dung (content) | Câu hỏi mơ hồ, bỏ sót điều kiện, viết tắt không rõ | Nêu phạm vi, nguồn, số mục, dữ liệu cần giữ; giải thích chữ viết tắt |
| Phong cách (style/tone) | Văn phong quá khó, quá trang trọng hoặc không nhất quán | “Giải thích bằng tiếng Việt dễ hiểu cho HS lớp 10; dùng ví dụ gần gũi, không dùng tiếng lóng” |
| Vai trò (persona/role) | Đầu ra thiếu góc tiếp cận phù hợp | “Hãy đóng vai người hướng dẫn học tập, đưa gợi ý trước thay vì làm hộ” |
| Ngữ cảnh (context) | AI thiếu thông tin về đối tượng, mục đích, tình huống | “Đây là bài tự học, người đọc đã biết AI/ML nhưng chưa biết kỹ thuật prompt” |

Khi em viết “Hãy đóng vai giáo viên”, AI có thể đổi giọng điệu và cách giải thích. Em vẫn cần kiểm tra nội dung như với bất kỳ câu trả lời nào khác.

**Mức cụ thể phù hợp:** Với nhiệm vụ đơn giản “dịch 'frame interpolation' sang tiếng Việt”, prompt có thể ngắn. Với nhiệm vụ dịch cả tài liệu, cần có đối tượng đọc, bảng thuật ngữ, yêu cầu giữ số/đơn vị, định dạng. Chỉ nên thêm những ràng buộc giúp kết quả.

### 2.3. Quy trình tinh chỉnh có thể lặp

```
Xác định mục tiêu + tiêu chí
             ↓
Viết prompt và nhận đầu ra
             ↓
So sánh đầu ra với tiêu chí và nguồn
             ↓
Tìm lỗi: thiếu dữ kiện? mơ hồ? sai giọng? sai định dạng?
             ↓
Thay đổi chỉ dẫn hoặc thêm đầu vào cần thiết
             ↓
Tạo đầu ra mới → kiểm tra lại → chấp nhận hoặc lặp
```

Nếu em chỉ viết “làm tốt hơn”, mô hình không biết cụ thể tiêu chí nào chưa đạt. Hãy chỉ ra lỗi và yêu cầu sửa có mục tiêu.

Ví dụ: bảng dữ liệu giả lập tuần 1: 5 kg, tuần 2: 8 kg, tuần 3: 6 kg rác tái chế. Kết quả AI ghi tuần 2 là 9 kg và thêm tuần 4. Thay vì “làm biểu đồ đẹp hơn”, yêu cầu “giữ đúng 5, 8, 6 kg ứng với ba tuần, loại bỏ tuần 4 không có dữ liệu; ghi trục y đơn vị kg”. Sau đó em kiểm tra biểu đồ theo dữ liệu gốc. Việc yêu cầu AI tự kiểm chỉ là bước bổ trợ; người dùng vẫn phải kiểm.

### 2.4. Khung CO-STAR có thể dùng khi viết prompt

Đây là cách ghi nhớ bổ trợ, không phải tên kỹ thuật bắt buộc của Certiport.

| Chữ | Nghĩa | Câu hỏi cần tự trả lời |
|---|---|---|
| C – Context | Ngữ cảnh | Tình huống, dữ kiện nguồn và giới hạn là gì? |
| O – Objective | Mục tiêu | Muốn thực hiện nhiệm vụ nào? |
| S – Style | Phong cách | Trình bày khoa học, hướng dẫn hay kể chuyện? |
| T – Tone | Giọng điệu | Thân thiện, trung tính, trang trọng? |
| A – Audience | Đối tượng | Học sinh lớp nào, đã biết gì? |
| R – Response | Phản hồi | Cần bảng, danh sách, đoạn văn, số mục hay định dạng nào? |

Ví dụ kết hợp: “Từ đoạn văn nguồn về phân loại rác [đính kèm], viết bảng hai cột 'Loại rác – cách xử lý' cho HS lớp 10; văn phong rõ ràng, trung tính; không thêm nhóm không xuất hiện trong đoạn nguồn, ghi 'nguồn chưa nêu' nếu thiếu.” Không cần luôn ghi đủ sáu nhãn nếu yêu cầu đã sáng rõ.

## 3. Bổ sung đầu vào thích hợp — mục 3.2

### 3.1. Năm dạng bổ sung

| Đầu vào | Công dụng | Ví dụ tự tạo |
|---|---|---|
| Ví dụ (examples) | Giúp nhận ra dạng trả lời, nhãn hoặc quy tắc cần áp dụng | Hai mẫu câu thông báo đúng cấu trúc |
| Bảng thuật ngữ (glossary) | Giảm dịch thiếu nhất quán | frame interpolation → nội suy khung hình; hallucination → ảo giác AI |
| Mẫu định dạng (template) | Định hình các trường, thứ tự, cấu trúc | Tên hoạt động — mục tiêu — thời gian — dụng cụ |
| Tài liệu tham chiếu (reference documents) | Cung cấp dữ liệu để nghiên cứu/tóm tắt đúng phạm vi | Đoạn văn được phép sử dụng, bảng số liệu giả lập |
| Ngữ cảnh hội thoại trước (earlier conversation) | Giữ các yêu cầu đã thống nhất | “Dùng bảng thuật ngữ vừa thống nhất ở trên” |

Chỉ gửi tài liệu em được phép chia sẻ. Nếu cuộc trò chuyện quá dài, AI có thể bỏ sót lời dặn cũ. Khi mở cuộc trò chuyện mới, hãy nhắc lại yêu cầu và những dữ kiện quan trọng. Nếu em gửi một đường dẫn, hãy kiểm tra xem công cụ có đọc được nội dung không.

### 3.2. Chọn đúng đầu vào để sửa lỗi

- AI dịch “prompt chaining” thành “chuỗi lời nhắc” ở chỗ này và “xích gợi ý” ở chỗ khác: thêm bảng thuật ngữ thống nhất.
- AI xuất nội dung không theo phiếu: đưa mẫu trường cần điền.
- AI đọc nhầm cái tên viết tắt: giải thích thuật ngữ trong ngữ cảnh.
- AI không hiểu thế nào là nhãn A/B trong một phân loại tự đặt: cho ví dụ có nhãn, có cả trường hợp khác biệt.
- AI nói ngày tổ chức không có căn cứ: cung cấp văn bản nguồn nếu được phép, yêu cầu trích đúng ngày; nếu không có nguồn thì xác nhận chưa biết.
- AI quên yêu cầu hai đoạn văn ở lần trước: nhắc lại tiêu chí và nội dung đã thỏa thuận.

### 3.3. Mẫu đầu ra khác ví dụ hoàn chỉnh

Mẫu định dạng là cấu trúc trống:

```
Tên hoạt động:
Mục tiêu:
Đối tượng:
Thời gian:
Dữ kiện chưa xác nhận:
```

Ví dụ đã điền minh họa cả cách viết:

```
Tên hoạt động: Góc đọc sách
Mục tiêu: Chia sẻ một cuốn sách
Đối tượng: Học sinh tự nguyện
Thời gian: Sáng thứ Sáu
Dữ kiện chưa xác nhận: Giờ cụ thể
```

Đưa ví dụ không có nghĩa yêu cầu sao chép nội dung riêng của ví dụ sang nhiệm vụ mới. Chỉ dẫn rõ điều cần học từ mẫu: cấu trúc, cách phân loại hoặc giọng văn; không chép số, tên, ngày sai bối cảnh.

## 4. Sáu kỹ thuật prompt nâng cao — mục 3.3

### 4.1. Zero-shot prompting — không cung cấp ví dụ mẫu

Em giao thẳng nhiệm vụ mà không đưa bài mẫu đã giải. Em vẫn có thể gửi tài liệu và đặt điều kiện, chẳng hạn “tóm tắt trong 50 từ”.

**Ví dụ:**
> Phân loại tên vật dụng sau theo nhãn GIẤY, NHỰA, KIM LOẠI hoặc KHÁC. Chỉ trả về tên vật dụng và nhãn. Đối tượng: chai nước nhựa, lon nhôm, cuốn vở.

Kết quả dự kiến: chai nước nhựa → NHỰA; lon nhôm → KIM LOẠI; cuốn vở → GIẤY (giả sử vật dụng không có thành phần phức hợp). Đề bài đã có tập nhãn và dữ kiện, nhưng không có mẫu phân loại trước.

**Dùng khi:** tác vụ quen thuộc, chỉ dẫn đủ rõ; cần thử nhanh.  
**Giới hạn:** quy tắc mới hoặc định dạng lạ có thể khó hiểu; kết quả vẫn cần kiểm tra.

### 4.2. Few-shot prompting — cung cấp một số ví dụ mẫu

Trước khi giao bài mới, em đưa vài ví dụ kèm kết quả để AI làm theo. Khi phân biệt ba mức, hãy đếm số ví dụ đã có lời giải. Không có mẫu là zero-shot, một mẫu là one-shot, vài mẫu là few-shot. Một số tài liệu dùng few-shot theo nghĩa rộng, kể cả khi chỉ có một mẫu.

**Ví dụ:** Trong một hoạt động giả định, nhóm đặt nhãn V cho đồ dùng được dùng lại trực tiếp, T cho đồ cần chuyển tới thu gom tái chế, K cho trường hợp chưa biết.
> Quy tắc: V = có thể dùng lại trực tiếp; T = đưa vào thu gom tái chế; K = chưa đủ dữ kiện.  
> Mẫu 1: Hộp đựng còn sạch và nguyên vẹn → V.  
> Mẫu 2: Giấy vụn sạch, không thể dùng trực tiếp → T.  
> Mẫu 3: Bao bì gồm nhiều lớp chưa xác định xử lý → K.  
> Phân loại theo quy tắc: túi vải sạch còn nguyên.

Mẫu đầu ra dự kiến: V. Đây là bài tập theo quy ước giả định, không phải hướng dẫn phân loại rác ngoài thực tế.

**Dùng khi:** có nhãn nội bộ, định dạng đặc thù, giọng văn cần nhất quán.  
**Giới hạn:** ví dụ sai, lệch hoặc không đại diện có thể làm đầu ra lệch. Quá nhiều ví dụ không luôn tốt hơn. Cần giữ cùng quy tắc và tránh mâu thuẫn.

### 4.3. Chain-of-thought prompting — định hướng suy luận theo bước

Với bài toán cần nhiều bước, em có thể yêu cầu AI nêu công thức, các phép tính và kết quả để em kiểm tra. Lời giải trình bày cho em đọc có thể khác với cách mô hình xử lý bên trong.

**Ví dụ:**
> Một nhóm có 5 kg giấy, 3 kg nhựa. Tính tổng lượng vật liệu và tỷ lệ giấy theo phần trăm. Trình bày công thức, phép tính có thể kiểm tra và kết quả (làm tròn nếu cần).

Lời giải kiểm tra được: tổng 5 + 3 = 8 kg; tỷ lệ giấy là 5/8 × 100% = 62,5%. Đây là minh họa cách yêu cầu giải thích công khai; em có thể tự đối chiếu phép tính bằng máy tính.

**Dùng khi:** bài toán toán học, so sánh phương án, phân tích theo quy tắc.  
**Giới hạn:** giải thích trôi chảy không bảo đảm đúng. Một số hệ thống có cơ chế suy luận tích hợp và không hiển thị quá trình nội bộ; không cần truy cập phần đó để ôn thi.

### 4.4. Self-consistency — đối chiếu các hướng giải/đáp án

Thử giải cùng một bài theo nhiều cách rồi so các đáp án. Kỹ thuật self-consistency thường chọn kết quả xuất hiện nhiều nhất trong các cách giải đã lấy mẫu. Kết quả được nhiều cách giải cùng đưa ra vẫn có thể sai. Hãy tính lại hoặc tra nguồn đáng tin.

**Ví dụ giả lập:** Bài toán: 12 bạn, mỗi bạn mang 2 quyển, thêm 5 quyển từ thư viện. Ba lời giải đề xuất:

| Lần | Phép tính được báo cáo | Đáp án |
|---|---|---|
| 1 | 12 × 2 + 5 | 29 |
| 2 | 2 + 2 + … (12 lần) + 5 | 29 |
| 3 | 12 + 2 + 5 | 19 |

[Nghiên cứu về self-consistency](https://arxiv.org/abs/2203.11171)

Hai hướng đầu đồng thuận. Tuy vậy, kết luận 29 phải dựa trên phép tính đúng 12 × 2 + 5, không chỉ vì số đông. Nếu cả ba đều sai, sự đồng thuận không sửa được lỗi.

**Dùng khi:** cần so sánh nhiều cách giải, đánh giá độ ổn định hoặc giảm phụ thuộc một lần sinh.  
**Giới hạn:** các lần sinh có thể mắc cùng thiên kiến, cùng nguồn sai; chi phí tăng; không bảo đảm các hướng thực sự độc lập.

### 4.5. Generated knowledge prompting (generate-knowledge prompting) — sinh tri thức/ý liên quan trước

Trước hết, nhờ AI liệt kê những điều cần biết để trả lời câu hỏi. Kiểm tra các ý đó bằng tài liệu đáng tin. Sau đó, dùng phần đã kiểm tra để viết câu trả lời.

**Ví dụ:**
> Trước tiên, liệt kê các khái niệm cần hiểu để giải thích “AI tạo sinh khác công cụ tìm kiếm”. Phân biệt điều chắc chắn, điều cần tra thêm. Sau khi kiểm tra các khái niệm theo tài liệu Bài 01, hãy xây dựng đoạn giải thích cho học sinh lớp 10 từ các ý đã xác minh.

Các ý ứng viên: truy xuất nguồn, mô hình tạo sinh, đầu ra mới, khả năng kết hợp tìm kiếm và sinh nội dung. Nếu sinh nhầm khái niệm “mọi chatbot dùng internet”, em loại bỏ trước khi viết đoạn cuối.

**Dùng khi:** cần chuẩn bị bối cảnh, tập hợp ý tưởng/khái niệm hoặc hướng nghiên cứu.  
**Giới hạn:** nguy cơ đưa thông tin bịa vào giai đoạn sau; không thay truy xuất văn bản thật. Việc tìm nguồn thật và đưa vào ngữ cảnh là một việc khác.

### 4.6. Prompt chaining — chuỗi prompt liên tiếp

Chia một việc lớn thành vài việc nhỏ. Mỗi lần, em kiểm tra kết quả rồi dùng nó cho yêu cầu tiếp theo. Ví dụ, từ bài đọc, em nhờ AI tìm ý chính. Sau khi kiểm tra các ý, em dùng chúng để lập dàn bài rồi mới viết bản nháp.

**Ví dụ:** Tạo phiếu đọc sách từ đoạn văn giả định được phép sử dụng.

```
Prompt 1: Trích ý chính và dữ kiện từ nguồn
          ↓ kiểm tra với văn bản gốc
Prompt 2: Từ ý đã duyệt, tạo dàn ý phiếu
          ↓ kiểm tra đủ trường, không thêm dữ kiện
Prompt 3: Viết phiếu dựa trên dàn ý và mẫu
          ↓
Prompt 4: Soát lại ngôn ngữ, số, điều kiện so với nguồn
          ↓ người dùng kiểm tra, hoàn thiện
```

**Dùng khi:** nhiệm vụ nhiều giai đoạn, cần kiểm tra từng bước, có thể sửa riêng phần lỗi.  
**Giới hạn:** nếu dữ liệu sai ở bước đầu, lỗi có thể lan tới mọi bước sau. Khi vượt qua giới hạn ngữ cảnh, cần cung cấp lại nguồn và tiêu chí. Không cần làm chuỗi dài cho nhiệm vụ đơn giản.

### 4.7. Bảng phân biệt nhanh

| Kỹ thuật | Dấu hiệu nhận biết | Mục đích thường gặp |
|---|---|---|
| Zero-shot | Không có mẫu giải sẵn | Tác vụ rõ, nhanh |
| Few-shot | Có vài cặp mẫu trước đối tượng mới | Dạy mẫu, quy tắc hoặc định dạng bằng ví dụ |
| Chain-of-thought | Hướng đến giải quyết qua các bước suy luận | Bài toán cần nhiều bước, yêu cầu lời giải có thể kiểm tra |
| Self-consistency | Nhiều hướng giải cho cùng bài, tổng hợp | Đánh giá tính nhất quán |
| Generated knowledge | Sinh thông tin/khái niệm sơ bộ rồi dùng khi trả lời | Bổ sung bối cảnh, ý tưởng cần kiểm tra |
| Prompt chaining | Chia công việc; chuyển đầu ra bước trước sang bước sau | Dự án, quy trình nhiều giai đoạn |

Em có thể dùng nhiều kỹ thuật trong cùng một bài. Chẳng hạn, đầu tiên em nhờ AI nêu kiến thức nền. Đến bước viết, em đưa vài bài mẫu. Khi đề hỏi về một bước cụ thể, hãy xem ở bước ấy em đã yêu cầu AI làm gì.

## 5. Reverse prompting — mục 3.4

### 5.1. Làm quen với thiết kế ngược

Trong các ví dụ ôn tập của IIG, em có thể gặp ba tình huống. Em đã có mẫu và muốn biết nên viết yêu cầu thế nào. Em biết kết quả cần đạt và muốn tìm các điều kiện cần có. Hoặc em chưa đủ thông tin nên muốn AI hỏi lại trước khi làm.

**Cách A — từ mẫu đầu ra đến một prompt ứng viên.** Em có đầu ra đủ tốt và muốn xây dựng chỉ dẫn để tạo đầu ra tương tự về cấu trúc hoặc đặc điểm.

```
Đầu ra mẫu tự tạo → nhận diện cấu trúc + tiêu chí
               → soạn prompt ứng viên → thử ở đề mới
               → so kết quả với tiêu chí → sửa
```

Ví dụ mẫu:
> Hoạt động: Đọc sách.  
> Mục tiêu: Chia sẻ một ý hay.  
> Chuẩn bị: Một cuốn sách.  
> Thông tin chưa xác nhận: Giờ cụ thể.

Yêu cầu: “Từ phiếu mẫu trên, rút ra một prompt tái sử dụng để tạo phiếu hoạt động mới gồm bốn trường. Không sao chép tên hoạt động hoặc dữ kiện từ mẫu; nếu thiếu thông tin, ghi chưa xác nhận.”

Prompt ứng viên: “Từ dữ kiện hoạt động được cung cấp, tạo phiếu có các trường Hoạt động, Mục tiêu, Chuẩn bị, Thông tin chưa xác nhận; viết ngắn, không thêm dữ kiện ngoài nguồn.”

Thử với hoạt động chăm sóc cây. Nếu vẫn tạo phiếu 'Đọc sách', prompt chưa chuyển giao tốt. Không thể suy ra chắc chắn câu lệnh gốc từng tạo ra mẫu; nhiều prompt khác nhau có thể cho kết quả tương tự.

**Cách B — cho AI hỏi lại để xác định yêu cầu, rồi đề xuất prompt.** Khi chưa biết cần mô tả ra sao, em nêu mục tiêu và yêu cầu công cụ hỏi những điều còn thiếu trước khi viết một prompt hoàn chỉnh.

Ví dụ: “Em muốn tạo biểu đồ phục vụ báo cáo hoạt động môi trường. Hãy hỏi tối đa năm câu cần thiết về đối tượng đọc, dữ kiện, đơn vị, loại biểu đồ, đầu ra; sau đó dựa vào câu trả lời để đề xuất một prompt. Không tự tạo số liệu.” Trả lời các câu hỏi bằng dữ liệu giả lập và kiểm tra prompt trước khi dùng.

### 5.2. Phân biệt reverse prompting với việc khác

- Few-shot: đưa ví dụ để AI giải một nhiệm vụ mới theo mẫu; thiết kế ngược từ mẫu có thể nhằm tạo **chính prompt ứng viên** để tái sử dụng.
- Tinh chỉnh thông thường: có prompt và đầu ra chưa đạt, sửa prompt; thiết kế ngược có thể bắt đầu từ đầu ra/mục tiêu mong muốn.
- Không phải việc suy ra dữ liệu huấn luyện, lấy chỉ dẫn bí mật, thông tin riêng tư hay vượt giới hạn bảo vệ của một hệ thống.
- Không có bảo đảm chỉ một prompt duy nhất đúng. Kiểm tra trên nhiệm vụ mới quan trọng hơn đoán được “prompt ban đầu”.

### Ba dấu hiệu để nhận diện reverse prompting

Có sản phẩm mẫu → suy ra một prompt có thể tạo kết quả tương tự, rồi thử với dữ liệu khác. Nhiều prompt có thể cho kết quả giống nhau.

Có đích đến → suy ngược các điều kiện cần. Ví dụ, muốn bảng so sánh hai địa điểm cho chuyến đi, cần xác định ngân sách, thời gian và tiêu chí trước khi nhờ AI lập bảng.

Còn thiếu dữ kiện → yêu cầu AI hỏi lại người dùng, chờ trả lời rồi mới đề xuất. Ví dụ, “Hãy hỏi từng câu về độc giả, thời lượng và nguồn tin. Chỉ lập kịch bản sau khi đủ cả ba”.

Đây là cách nhóm các ví dụ trong học liệu IIG để ôn theo tình huống. Đề cương Certiport chỉ nêu mục tiêu vận dụng kỹ thuật này. Hãy xét ai hỏi ai và sản phẩm cần tạo. Nếu đã có bản nháp và chỉ yêu cầu rút ngắn, đó là tinh chỉnh. Khi đếm ví dụ mẫu, một giới hạn như “tối đa 80 từ” chỉ là ràng buộc.

## 6. Thực hành không cần tài khoản AI

### Hoạt động A — sửa prompt từ đầu ra có lỗi

Nguồn giả lập: “Nhóm tổ chức đổi sách vào sáng thứ Bảy tại phòng sinh hoạt. Mỗi bạn có thể mang tối đa 3 quyển sách. Không bắt buộc tham gia.”

Prompt ban đầu: “Viết thông báo.”

Đầu ra giả định: “Tất cả học sinh phải dự sự kiện đổi sách vào 7 giờ sáng thứ Bảy tại sân trường. Mỗi em mang 5 quyển sách.”

Em hãy:
1. Gạch dưới các dữ kiện bị thay đổi hoặc tự thêm.
2. Viết prompt mới nêu rõ đối tượng, phạm vi, giới hạn.
3. Lập bảng kiểm tối thiểu bốn tiêu chí. Chỉ đánh dấu đạt nếu đúng nguồn.

### Hoạt động B — nhận diện kỹ thuật

Chọn kỹ thuật phù hợp nhất và giải thích bằng dấu hiệu:

- Với 5 nhãn phân loại nội bộ chưa quen, đưa ba mẫu có nhãn trước đối tượng mới.
- Muốn viết báo cáo từ bảng số liệu, trước hết rút các số được phép, sau đó lập dàn ý, cuối cùng viết và soát lại.
- Tìm lại các khái niệm cần biết trước khi thiết kế bảng giải thích, rồi xác minh chúng.
- Đề nghị hai hoặc ba cách giải cùng một phép tính, so sánh kết quả và tự kiểm.
- Viết prompt tái sử dụng từ mẫu phiếu đã ưng ý.

### Hoạt động C — thử thiết kế ngược

Tự viết một phiếu 4 dòng về hoạt động giả lập (tên, mục tiêu, vật dụng, thông tin chưa biết). Từ phiếu đó, viết prompt để một bạn khác có thể tạo phiếu cho hoạt động khác. Lập tiêu chí: đủ bốn trường, không sao chép dữ kiện cũ, không bịa thông tin. Đánh giá bằng một đầu vào mới.

## 7. Từ vựng song ngữ

| English | Tiếng Việt / giải thích ngắn |
|---|---|
| Prompt refinement | Tinh chỉnh chỉ dẫn dựa trên mục tiêu và kết quả |
| Specificity | Mức độ cụ thể |
| Content | Nội dung |
| Style / tone | Phong cách / giọng điệu |
| Persona / role | Vai trò được giao |
| Context | Ngữ cảnh |
| Glossary | Bảng thuật ngữ |
| Template | Biểu mẫu, khuôn định dạng |
| Reference document | Tài liệu tham chiếu |
| Zero-shot | Không có mẫu giải sẵn trong prompt |
| One-shot | Một ví dụ mẫu |
| Few-shot | Một vài ví dụ mẫu |
| Chain-of-thought | Kỹ thuật hướng suy luận theo các bước |
| Self-consistency | Tổng hợp, đối chiếu đáp án qua nhiều hướng |
| Generated knowledge | Tạo kiến thức/ý liên quan rồi dùng cho nhiệm vụ |
| Prompt chaining | Nối nhiều nhiệm vụ qua các prompt |
| Reverse prompting | Suy ngược từ mục tiêu hoặc mẫu, hoặc để AI hỏi lại trước khi đề xuất |
| Verification | Kiểm chứng |
| Iteration | Lặp và sửa theo kết quả |

## 8. Luyện tập Bài 05 — 20 câu

Em có thể làm 20 câu này trên giấy. Thay thao tác kéo thả bằng cách ghi cặp tương ứng. Thay thao tác chọn hình bằng cách chọn sơ đồ viết bằng chữ. Hãy tự làm trước khi cùng giáo viên chữa bài.

**Một đáp án đúng (01–10)**

**GAI-B05-01 [NB, 3.1].** Tinh chỉnh prompt là gì?
- A. Luôn đào tạo lại mô hình sau mỗi lần sử dụng.
- B. Đọc đầu ra, cải tiến chỉ dẫn để gần mục tiêu hơn.
- C. Chỉ đổi tên ứng dụng.
- D. Xóa toàn bộ dữ liệu nguồn.

**GAI-B05-02 [TH, 3.1].** Nhóm cần bài giới thiệu cho HS lớp 10, nhưng AI viết bằng ngôn ngữ quá học thuật. Cải tiến phù hợp nhất?
- A. Yêu cầu thêm số liệu không có nguồn.
- B. Tăng số từ mà không đổi đối tượng.
- C. Dùng nhiều chữ viết tắt hơn.
- D. Nêu người đọc là HS lớp 10, giọng dễ hiểu, giải thích thuật ngữ bằng ví dụ.

**GAI-B05-03 [TH, 3.1].** Prompt “Tạo báo cáo như đã nói” được nhập ở cuộc hội thoại mới; kết quả không theo yêu cầu trước đây. Nên làm gì?
- A. Cung cấp lại mục tiêu, dữ liệu và tiêu chí đã thống nhất.
- B. Giả định hệ thống nhớ mọi cuộc hội thoại.
- C. Bỏ nguồn, chỉ yêu cầu tự đoán.
- D. Yêu cầu đổi màu giao diện.

**GAI-B05-04 [TH, 3.2].** AI dịch “frame interpolation” theo nhiều nghĩa không nhất quán trong tài liệu. Đầu vào nên thêm là:
- A. Biểu mẫu bố cục bản dịch nhưng không quy định cách dịch từ.
- B. Chỉ dẫn dịch văn bản ngắn hơn.
- C. Bảng thuật ngữ Việt–Anh được duyệt.
- D. Một văn bản khác dùng các thuật ngữ chưa được thống nhất.

**GAI-B05-05 [TH, 3.2].** Một hệ thống phải xuất phiếu có các trường Tên – Mục tiêu – Dữ kiện thiếu. Cách trực tiếp giúp định hình cấu trúc?
- A. Chỉ yêu cầu viết hay.
- B. Đưa biểu mẫu ba trường và yêu cầu điền theo nguồn.
- C. Hỏi nhiều lần nhưng không nêu mẫu.
- D. Thêm một tài liệu không liên quan.

**GAI-B05-06 [NB, 3.3].** Em ra lệnh “Tóm tắt đoạn văn này thành ba ý” mà không đưa mẫu đầu vào–đầu ra. Kỹ thuật tương ứng:
- A. Zero-shot.
- B. Self-consistency.
- C. Prompt chaining.
- D. Few-shot.

**GAI-B05-07 [TH, 3.3].** Một prompt có ba cặp câu–nhãn, sau đó yêu cầu gán nhãn cho câu chưa phân loại. Kỹ thuật nổi bật?
- A. Reverse prompting.
- B. Interpolation.
- C. Generated knowledge.
- D. Few-shot.

**GAI-B05-08 [VD, 3.3].** Em giải bài toán 15 × 4 + 2. Ba đầu ra là 62, 62 và 60. Phản ứng tốt nhất khi áp dụng self-consistency?
- A. Chọn 60 vì ít người chọn.
- B. Tin 62 mà không kiểm tra.
- C. Nhận ra hai hướng đồng thuận và đối chiếu phép tính độc lập trước khi chốt.
- D. Khẳng định mọi câu trả lời đều đúng.

**GAI-B05-09 [TH, 3.3].** Trước khi viết lời giải thích, em yêu cầu AI đề xuất khái niệm có thể liên quan và kiểm chứng chúng để dùng ở câu trả lời cuối. Đặc trưng kỹ thuật nào nổi bật?
- A. Generated knowledge.
- B. Zero-shot vì không có câu hỏi.
- C. Nội suy khung hình.
- D. Tinh chỉnh tham số mô hình.

**GAI-B05-10 [VD, 3.4].** Em có một phiếu hoạt động mẫu tự soạn và muốn xây dựng prompt chung cho phiếu mới. Cách phù hợp nhất với thiết kế ngược từ đầu ra?
- A. Cho rằng chỉ có duy nhất một prompt đã tạo phiếu.
- B. Rút ra cấu trúc mẫu, viết prompt ứng viên và thử với dữ kiện mới.
- C. Yêu cầu tìm mật khẩu của người tạo mẫu.
- D. Sao chép y hệt dữ kiện cũ sang mọi phiếu.

**Nhiều đáp án (11–14)**

**GAI-B05-11 [TH, 3.1].** Khi đầu ra chưa đúng mục tiêu, những thay đổi nào có thể hữu ích?
- A. Làm rõ nhiệm vụ và dữ kiện.
- B. Gán vai trò chuyên gia cho AI là đủ thay cho kiểm tra dữ kiện.
- C. Ép thêm số liệu dù nguồn không có.
- D. Nêu đối tượng đọc, giọng điệu.

**GAI-B05-12 [TH, 3.2].** Đầu vào nào có thể giúp AI tạo đầu ra theo yêu cầu?
- A. Ví dụ mẫu có nhãn.
- B. Bảng thuật ngữ hoặc biểu mẫu được phép sử dụng.
- C. Tài liệu nguồn xác thực và phù hợp.
- D. Thông tin cá nhân không liên quan chỉ để tăng dữ liệu.

**GAI-B05-13 [VD, 3.3].** Khi làm prompt chaining cho một bản báo cáo, những việc nào phù hợp?
- A. Cứ chuyển tiếp mọi đầu ra dù sai để hoàn thành nhanh.
- B. Chia nhiệm vụ thành giai đoạn trích dữ kiện, dàn ý, soạn thảo.
- C. Kiểm tra đầu ra trước khi chuyển bước.
- D. Nếu bước sau thiếu ngữ cảnh thì chỉ cần truyền tiêu đề, không cần tiêu chí hay nguồn.

**GAI-B05-14 [TH, 3.4].** Khi dùng một mẫu đầu ra hợp lệ để suy ra prompt chung, những lựa chọn nào phù hợp?
- A. Nhận diện các trường, cấu trúc và phong cách cần giữ.
- B. Thử prompt ứng viên với đề mới.
- C. Cho rằng chắc chắn tìm được đúng câu lệnh gốc.
- D. Không tự sao chép dữ kiện cũ hay dữ liệu riêng tư vào đầu ra mới.

**Đúng/Sai (15–16)**

**GAI-B05-15 [TH, 3.3].** “Few-shot prompting bằng các ví dụ trong chỉ dẫn không nhất thiết làm thay đổi trọng số của mô hình.” Chọn Đúng hoặc Sai.

**GAI-B05-16 [TH, 3.3].** “Nếu nhiều đầu ra AI cùng đưa ra một thông tin về sự kiện, thông tin đó chắc chắn đúng và không cần kiểm tra nguồn.” Chọn Đúng hoặc Sai.

**Sắp xếp (17)**

**GAI-B05-17 [VD, 3.1].** Sắp xếp các bước tinh chỉnh prompt:
- A. Sửa hoặc bổ sung chỉ dẫn đúng lỗi đã phát hiện, nhận kết quả mới và kiểm tra.
- B. Xác định mục tiêu và tiêu chí.
- C. So sánh đầu ra với tiêu chí, tìm nguyên nhân chưa đạt.
- D. Viết prompt ban đầu và nhận đầu ra.

**Ghép cặp (18–19)**

**GAI-B05-18 [TH, 3.3].** Ghép kỹ thuật với mô tả chính.

| Kỹ thuật | Mô tả |
|---|---|
| 1. Zero-shot | A. Lấy nhiều hướng giải, đối chiếu/tổng hợp |
| 2. Few-shot | B. Chỉ dẫn không có mẫu giải sẵn |
| 3. Chain-of-thought | C. Thêm vài ví dụ có kết quả trước nhiệm vụ mới |
| 4. Self-consistency | D. Hướng đến giải quyết qua các bước suy luận, giải thích kiểm chứng được |

**GAI-B05-19 [TH, 3.2].** Ghép đầu vào bổ sung với vấn đề cần sửa.

| Đầu vào | Vấn đề |
|---|---|
| 1. Bảng thuật ngữ | A. Không có căn cứ cho một dữ kiện cần tra |
| 2. Biểu mẫu | B. Dịch thuật ngữ không nhất quán |
| 3. Tài liệu nguồn được phép | C. Đầu ra thiếu các trường bắt buộc |
| 4. Nhắc lại ngữ cảnh trước | D. AI không còn thông tin về yêu cầu đã thống nhất |

**Chọn sơ đồ (20)**

**GAI-B05-20 [VD, 3.3].** Chọn sơ đồ thể hiện rõ nhất quy trình prompt chaining có kiểm tra qua từng bước.

```
A. Một prompt → một đầu ra → mặc định đúng
B. Nguồn → tạo nhiều đáp án cùng một câu → biểu quyết
C. Một yêu cầu + vài ví dụ mẫu → nhãn cho đối tượng mới
D. Nguồn → trích dữ kiện → kiểm tra → dàn ý → kiểm tra → soạn → soát nguồn
```

## 9. Tự đánh giá

- Em phân biệt sửa prompt với fine-tuning.
- Em biết khi nào thêm ví dụ, biểu mẫu, bảng thuật ngữ, tài liệu hoặc ngữ cảnh.
- Em nhận ra sáu kỹ thuật qua tình huống, không chỉ học thuộc thuật ngữ.
- Em không nhầm self-consistency với xác minh bằng tài liệu thật.
- Em biết kiểm tra một prompt ứng viên thiết kế ngược trên dữ liệu mới.
- Em biết không tự đưa dữ liệu cá nhân vào hệ thống, không yêu cầu thông tin nội bộ bí mật.

Nếu còn nhầm, đọc lại mục tương ứng và giải thích vì sao phương án khác không phù hợp. Bài 06 sẽ tiếp tục kỹ thuật kiểm chứng sự kiện lịch sử, thông tin hiện hành và số liệu (3.5).

## 10. Nguồn tham khảo và giới hạn

- [A04 – Certiport Generative AI Foundations Exam Objectives](https://www.pearson.com/content/dam/pearson-sites/shared/documents/pdf/certiport/certiport-ccs-gen-ai-foundations-exam-objectives.pdf), trang 3–4, mục 3.1–3.4, đối chiếu ngày 28/12/2026.
- [B13 – Prompt Engineering Guide](https://www.promptingguide.ai/techniques); [zero-shot](https://www.promptingguide.ai/techniques/zeroshot), [few-shot](https://www.promptingguide.ai/techniques/fewshot), [chain-of-thought](https://www.promptingguide.ai/techniques/cot), [self-consistency](https://www.promptingguide.ai/techniques/consistency), [generated knowledge](https://www.promptingguide.ai/techniques/knowledge), [prompt chaining](https://www.promptingguide.ai/techniques/prompt_chaining). Nguồn bổ trợ, không phải đề thi.
- [B16 – Google web.dev: Prompt engineering](https://web.dev/learn/ai/prompt-engineering), bổ trợ thiết kế chỉ dẫn.
- [A03 – Trang chính thức AI or BEHIND](https://aiorbehind.vn/) và [IIG giới thiệu chứng chỉ Generative AI Foundations](https://iigvietnam.com/vi/tin-tuc/gioi-thieu-chung-chi-generative-ai-foundations-chia-khoa-dot-pha-trong-ky-nguyen-so). Đã đối chiếu mục 3.4 với giải thích vòng cơ sở và vòng loại Quốc gia trên IIG LMS.
- Toàn bộ câu hỏi, mẫu dữ liệu, lời nhắc và tình huống trên do người biên soạn tạo. Chưa thử nghiệm với HS, chưa xác minh giao diện hoặc cách quy điểm GMetrix. Không dùng đoạn text làm bằng chứng về quy tắc khảo thí ngoài phạm vi mục tiêu công bố.

## Giải nghĩa nhanh

**Ngữ cảnh · Context**  
Thông tin giúp AI hiểu tình huống. Cùng là lời mời, viết cho phụ huynh sẽ khác viết cho bạn cùng lớp.

**Vai trò · Persona**  
Cách em đề nghị AI hỗ trợ. “Hãy đóng vai người hướng dẫn đọc sách” giúp định hướng giọng văn.

**Zero-shot**  
Giao nhiệm vụ mà không đưa ví dụ đã làm. Quy định số từ hay độ dài vẫn chỉ là điều kiện.

**One-shot và few-shot**  
Cho AI xem một bài mẫu đã làm là one-shot. Khi đưa vài bài mẫu, người ta thường gọi là few-shot.

**Giải theo bước · Chain-of-thought**  
Với một bài toán, em có thể yêu cầu trình bày công thức và từng phép tính để dễ kiểm tra.

**So nhiều cách giải · Self-consistency**  
Giải cùng một bài nhiều lần, rồi chọn đáp án xuất hiện nhiều nhất. Em vẫn cần kiểm tra lại vì nhiều lần giải có thể cùng sai.

**Tạo kiến thức nền · Generated knowledge**  
Nhờ AI liệt kê những điều cần biết trước. Kiểm tra các ý đó rồi mới dùng chúng để trả lời câu hỏi chính.

**Nối tiếp yêu cầu · Prompt chaining**  
Dùng kết quả của bước trước cho bước sau. Chẳng hạn, từ ý chính lập dàn bài, rồi từ dàn bài viết đoạn văn.

**Thiết kế ngược · Reverse prompting**  
Bắt đầu từ mẫu hoặc kết quả mong muốn để tìm cách đặt yêu cầu. Có tình huống em nhờ AI hỏi lại cho đủ dữ kiện trước khi làm.
