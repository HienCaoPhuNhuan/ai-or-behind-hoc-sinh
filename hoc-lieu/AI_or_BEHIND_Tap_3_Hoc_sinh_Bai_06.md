# AI or BEHIND 2026–2027
## TÀI LIỆU TỰ HỌC — TẬP 3, BÀI 06: KIỂM CHỨNG ĐẦU RA CỦA AI

**Đối tượng:** Học sinh THPT Phú Nhuận, lớp 10–12. **Cập nhật:** 29/12/2026.  
**Phạm vi:** Mục 3.5, liên hệ 1.6 và 3.1–3.4 của Generative AI Foundations Exam Objectives (Pearson–Certiport).  
**Tính chất:** Học liệu tự biên soạn để ôn tập tự nguyện ngoài giờ chính khóa, không phải đề thi chính thức. Có thể thực hành trên giấy hoặc với nguồn công khai, không cần tài khoản AI trả phí. Không nhập dữ liệu cá nhân vào công cụ chưa được phép.

# BÀI 06. KIỂM CHỨNG THÔNG TIN (VERIFYING AI OUTPUT)

AI đưa ra một con số rất thuyết phục. Em kiểm tra con số đó bằng cách nào?

## 1. Mục tiêu cần đạt

- Nhận biết thông tin có thể kiểm chứng, ý kiến, dự đoán và thông tin chưa đủ căn cứ.
- Giải thích tại sao câu trả lời AI có thể sai ngay cả khi rất tự tin, có trích dẫn hay được nhiều mô hình lặp lại.
- Kiểm chứng **sự kiện lịch sử, dữ kiện hiện hành, dữ liệu số** bằng nguồn phù hợp và phương pháp đối chiếu.
- Phát hiện sai ngày, nhầm sự kiện, nhầm phiên bản, đơn vị, mẫu số, tỷ lệ và lỗi suy luận từ dữ liệu.
- Ghi lại căn cứ, thời điểm kiểm tra, trạng thái xác nhận và chỉnh sửa kết quả trước khi sử dụng.

## 2. Tại sao phải kiểm chứng?

### 2.1. Đầu ra trôi chảy không phải bằng chứng

AI có thể viết rất trôi chảy ngay cả khi nhầm ngày, sai số liệu hoặc dẫn nhầm nguồn. Nếu câu trả lời có đường dẫn, hãy mở trang đó và tìm đúng đoạn nói về điều em cần kiểm tra.

**Ví dụ mô phỏng:** AI tạo thông báo “Ngày hội sách sẽ tổ chức lúc 7 giờ ngày 12/01/2027 tại sân trường”. Trong đoạn thông báo gốc chỉ có “sẽ tổ chức vào tháng 1/2027, địa điểm công bố sau”. Ngày cụ thể, giờ và địa điểm chưa có căn cứ. Không vì AI viết mạch lạc mà gửi thông tin đó cho lớp.

| Hiện tượng | Dấu hiệu | Việc cần làm |
|---|---|---|
| Hallucination (ảo giác) | Bịa hoặc tạo sai tên, số, sự kiện, nguồn trông như thật | Tìm chứng cứ gốc; loại bỏ phần không xác nhận |
| Outdated information (thông tin lỗi thời) | Đúng với thời điểm trước, sai với hiện tại | Kiểm tra ngày, phiên bản, mốc hiệu lực |
| Misinformation (thông tin sai) | Nội dung không đúng dù chưa chắc người chia sẻ biết sai | Không lan truyền; kiểm tra và sửa |
| Bias (thiên kiến) | Kết luận lệch do dữ liệu/ngữ cảnh/giả định, bỏ sót nhóm hoặc góc nhìn | Kiểm tra tính đại diện, dùng nguồn và tiêu chí phù hợp |
| Numerical error (lỗi số liệu) | Nhầm đơn vị, mẫu số, phép tính, quy tắc làm tròn | Tính độc lập và đối chiếu bảng gốc |

Khi một người cố ý đưa tin sai để đánh lừa người khác, ta gọi đó là disinformation. Chỉ biết một bài viết có lỗi thì chưa đủ để kết luận người đăng cố tình làm sai.

### 2.2. Phân biệt thông tin, ý kiến, dự đoán

| Câu giả định | Nhóm | Cách xử lý |
|---|---|---|
| “Bảng ghi nhóm A thu được 12 kg giấy” | Dữ kiện có thể kiểm chứng | Mở bảng, đối chiếu dòng nhóm A và đơn vị |
| “Hoạt động này rất thú vị” | Ý kiến | Không biến ý kiến cá nhân thành kết luận khách quan |
| “Tuần tới có thể thu được nhiều giấy hơn” | Dự đoán | Nêu giả định, mức không chắc chắn; chưa coi là sự kiện |
| “95% học sinh thích hoạt động” nhưng không có khảo sát | Dữ kiện được tuyên bố nhưng thiếu chứng cứ | Tìm phương pháp khảo sát; nếu không có, đánh dấu chưa xác nhận |
| “Hoạt động nhờ AI nên kết quả tăng gấp đôi” | Dữ kiện về quan hệ nhân quả | Kiểm tra số liệu và thiết kế đánh giá; kết quả tăng không tự chứng minh nguyên nhân |

Một ý kiến vẫn có thể dựa trên dữ kiện sai. Em cần tách các dữ kiện bên trong lập luận để kiểm chứng, không chỉ dán nhãn ý kiến rồi bỏ qua.

## 3. Quy trình kiểm chứng có thể áp dụng ngay

### 3.1. Sáu bước

```
Tách câu trả lời thành các nhận định cụ thể
                      ↓
Xác định loại và mức quan trọng của từng nhận định
                      ↓
Tìm nguồn gốc phù hợp (không chỉ hỏi lại AI)
                      ↓
Mở nguồn, so ngữ cảnh, ngày, đơn vị, phạm vi
                      ↓
Đối chiếu nguồn khác đáng tin khi cần; tính lại số
                      ↓
Giữ / sửa / ghi chưa xác nhận → ghi lại căn cứ
```

Ví dụ: “Cuộc thi tổ chức ở trường vào ngày X và tất cả học sinh bắt buộc thi” có hai nhận định cần kiểm chứng riêng: ngày, và điều kiện/tham gia. Một câu có phần đúng và phần sai, không nên chấp nhận hoặc bác bỏ toàn bộ một cách máy móc.

### 3.2. Bảng kiểm nguồn

| Tiêu chí | Câu hỏi cần đặt ra |
|---|---|
| Tác giả/cơ quan | Ai chịu trách nhiệm? Có thẩm quyền với loại thông tin này không? |
| Gốc và chứng cứ | Nguồn có đưa tài liệu, dữ liệu, phương pháp hoặc dẫn tới văn bản gốc? |
| Ngày/phiên bản | Phát hành khi nào, cập nhật khi nào, có hiệu lực hay đã thay đổi? |
| Phạm vi | Nói về nước nào, địa phương nào, cấp học nào, nhóm dân cư hoặc thời gian nào? |
| Mục đích | Thông báo chính thức, nghiên cứu, quảng cáo, bình luận hay nội dung giải trí? |
| Độc lập | Các trang có chỉ sao chép một thông tin từ cùng nguồn không? |
| Khớp nhận định | Nguồn thực sự chứng minh nhận định hay chỉ đề cập chủ đề liên quan? |

Một trang web trông chuyên nghiệp vẫn có thể đăng tin sai. Hãy tìm người viết, cơ quan chịu trách nhiệm, ngày đăng và tài liệu họ dựa vào. So với một nguồn độc lập nếu cần.

**Đọc ngang (lateral reading):** Khi gặp một trang chưa rõ uy tín, không chỉ đọc lời tự giới thiệu của nó. Mở nguồn khác để tìm hiểu ai đứng sau trang, xem các tổ chức đáng tin nói gì, truy lại dữ kiện gốc. Nhiều bài đăng cùng sao chép một thông cáo vẫn chỉ là một nguồn gốc.

### 3.3. Không nhầm trích dẫn với kiểm chứng

AI có thể tạo đường dẫn không tồn tại, bịa tên tài liệu, gắn nguồn đúng chủ đề nhưng sai nhận định, hoặc diễn giải sai đoạn gốc. Do đó:

1. Mở link thực tế, tìm đoạn liên quan trong tài liệu.
2. Nếu không mở được, tìm tên tài liệu tại website của cơ quan phát hành.
3. Xác định chính xác nội dung được hỗ trợ. Không ghi đã kiểm chứng nếu mới thấy snippet hay tiêu đề.
4. Ghi tác giả/cơ quan, tên tài liệu, địa chỉ, ngày đọc, trang/mục nếu có.
5. Nếu thiếu chứng cứ, ghi “chưa xác nhận”, không tự lấp chỗ trống.

Một prompt hỗ trợ: “Tách đoạn văn thành từng nhận định kiểm chứng được; với mỗi nhận định, đề xuất loại nguồn gốc cần tìm, từ khóa và điều kiện cần đối chiếu. Không bịa URL hay tuyên bố đã truy cập nguồn nếu không có khả năng.” Công việc quyết định vẫn là kiểm chứng tới nguồn.

## 4. Kiểm chứng sự kiện lịch sử (historical facts)

### 4.1. Quy trình

- Xác định khẳng định cụ thể: sự kiện, nhân vật, địa điểm, thời điểm, nguồn tài liệu.
- Phân biệt ngày phát động, bắt đầu, kết thúc, ký văn bản, công bố và ngày có hiệu lực. Phân biệt tiểu sử nhân vật và vai trò tại một sự kiện.
- Ưu tiên tư liệu gốc được xác định rõ, hồ sơ lưu trữ, cơ quan chuyên môn, bảo tàng hoặc công trình nghiên cứu có căn cứ. Với sự kiện tranh luận, đọc nhiều cách trình bày và chỉ nêu kết luận phù hợp bằng chứng.
- Không dùng ảnh minh họa tạo sinh làm tài liệu lịch sử thật. Nếu dùng ảnh, xác định xuất xứ, chú thích, thời điểm và hoàn cảnh.

### 4.2. Ví dụ thực tế: Apollo 11

**Nhận định mẫu do người biên soạn đặt ra:** “Apollo 11 hạ cánh lên Mặt Trăng vào ngày 16/07/1969.”

- [NASA – Apollo 11 Mission Overview](https://www.nasa.gov/missions/apollo/apollo-11-mission-overview/) ghi tàu được phóng ngày 16/07/1969.
- [NASA – Apollo 11, National Space Science Data Center](https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo11info.html) ghi mốc hạ cánh ngày 20/07/1969 theo thời gian UT.
- Kết luận: nhận định đã nhầm ngày phóng với ngày hạ cánh. Sửa thành “Apollo 11 hạ cánh lên Mặt Trăng ngày 20/07/1969 (theo UT).”

Hai tài liệu đều của NASA, có giá trị thẩm quyền cho nhiệm vụ này, nhưng **không phải hai cơ quan độc lập**. Nếu cần nghiên cứu lịch sử sâu hơn, tìm thêm tài liệu lưu trữ hoặc công trình có nguồn khác. Lưu ý thời gian địa phương/múi giờ có thể khác khi đọc mốc chi tiết.

| Nhận định | Nguồn | Kết quả đối chiếu |
|---|---|---|
| Phóng ngày 16/07/1969 | NASA Mission Overview | Phù hợp |
| Hạ cánh ngày 16/07/1969 | NASA NSSDC | Sai; ngày 20/07 |
| Hạ cánh ngày 20/07/1969 theo UT | NASA NSSDC | Phù hợp |

## 5. Kiểm chứng dữ kiện hiện hành (current facts)

### 5.1. Dữ kiện thay đổi theo thời gian

Những thông tin như lịch thi, người giữ chức vụ, giá sản phẩm, tính năng phần mềm, quy định pháp luật, thống kê dân số, tài khoản hoặc hạn mức dịch vụ có thể thay đổi. Một câu đúng năm trước chưa chắc đúng hôm nay.

Khi AI trả lời về hiện tại, em hỏi: **“Đúng vào ngày nào?”** Nên kiểm tra nguồn công bố mới nhất, lịch sử cập nhật, phạm vi và thông báo sửa đổi. Với quy định, kiểm tra văn bản gốc, ngày có hiệu lực, sửa đổi/thay thế và các điều khoản chuyển tiếp liên quan; đừng nhầm ngày ký với ngày có hiệu lực.

### 5.2. Ví dụ thực tế có mốc thời gian

[Portal văn bản Chính phủ – Luật 134/2025/QH15 về trí tuệ nhân tạo](https://vanban.chinhphu.vn/?classid=1&docid=216334&pageid=27160) ghi ngày ban hành 10/12/2025, ngày có hiệu lực 01/03/2026 (đối chiếu ngày 29/12/2026).

- Nhận định A giả lập: “Luật được ban hành ngày 10/12/2025.” → dữ kiện phù hợp thông tin văn bản.
- Nhận định B giả lập: “Luật có hiệu lực ngay ngày ban hành 10/12/2025.” → không phù hợp ngày hiệu lực ghi ở nguồn.
- Nếu cần tư vấn việc một hành vi cụ thể có hợp pháp không, chỉ kiểm tra ngày hiệu lực là chưa đủ; cần đọc điều khoản, văn bản hướng dẫn và hỏi người có trách nhiệm/chuyên môn. Bài này chỉ luyện kiểm chứng dữ kiện, không tư vấn pháp lý.

Nếu chatbot cho em biết hạn đăng ký thi, hãy mở thông báo mới nhất của trường và của ban tổ chức. Tìm đúng hạn dành cho học sinh. Ngày trường gửi danh sách và ngày kết thúc vòng thi có thể khác ngày em phải đăng ký. Chỉ báo tin cho lớp khi đã kiểm tra đúng mốc.

### 5.3. Ví dụ giả lập có phiên bản

Thông báo A (giả lập, bản ngày 02/01): Hoạt động K diễn ra sáng thứ Hai ở phòng 1.  
Thông báo B (giả lập, bản đính chính ngày 04/01, do cùng đơn vị phát hành): chuyển sang chiều thứ Ba tại phòng 2.

Trước hết, hãy xem A và B có cùng nói về một hoạt động của cùng đơn vị hay không. Nếu B là thông báo chính thức sửa lại A, hãy dùng giờ và địa điểm đã sửa trong B. Nếu hai thông báo nói về hai hoạt động khác nhau, hãy ghi riêng từng hoạt động.

## 6. Kiểm chứng dữ liệu số (numerical data)

### 6.1. Bảo toàn đơn vị và mẫu số

Xét bộ dữ liệu giả lập cho hoạt động thu gom giấy:

| Tuần | Khối lượng (kg) |
|---|---:|
| 1 | 5 |
| 2 | 8 |
| 3 | 7 |

Tổng = 5 + 8 + 7 = 20 kg. Trung bình mỗi tuần = 20/3 ≈ 6,67 kg. Tuần 2 chiếm 8/20 × 100% = 40% tổng. Tuần 2 tăng so với tuần 1 là (8 − 5)/5 × 100% = 60%. Đây là bốn đại lượng khác nhau: tổng, trung bình, tỷ trọng, phần trăm thay đổi.

| Lỗi giả lập | Cách phát hiện |
|---|---|
| Tổng 21 kg | Tính lại 5 + 8 + 7 |
| Trung bình 7 kg (không ghi làm tròn) | Trung bình chính xác 20/3; 7 là làm tròn đến kg nguyên |
| Tuần 2 chiếm 60% tổng | Nhầm 60% tăng so với tuần 1 với tỷ trọng 40% |
| Tuần 2 thu 800 kg | Nhầm dữ kiện hoặc đơn vị |
| Tuần 4 thu 9 kg | Tự thêm dữ liệu ngoài bảng |

### 6.2. Tỷ lệ phần trăm và điểm phần trăm

Nếu tỷ lệ tham gia tăng từ 40% lên 50%, mức tăng **10 điểm phần trăm** (percentage points) và mức tăng tương đối (50 − 40)/40 × 100% = 25%. Không nói tăng 10% nếu muốn mô tả mức tăng tương đối.

Hai nhóm làm cùng một nhiệm vụ và mỗi bạn chỉ thuộc một nhóm. Nhóm 1 có 10 trong 20 bạn hoàn thành (50%). Nhóm 2 có 30 trong 40 bạn hoàn thành (75%). Tính chung, có 10 + 30 = 40 bạn hoàn thành trong số 20 + 40 = 60 bạn. Tỉ lệ gộp là 40/60 ≈ 66,67%. Nếu lấy (50% + 75%)/2 = 62,5%, em đã tính hai nhóm ngang nhau dù nhóm 2 đông gấp đôi.

### 6.3. Dữ liệu thiếu, dữ liệu trùng và phạm vi

| Tình huống | Nguyên tắc xử lý |
|---|---|
| Ô trống | Không tự đổi thành 0; xác nhận ô trống là không đo được hay giá trị 0 thực sự |
| Dòng bị lặp | Xem mã, thời điểm và quy tắc xác định trùng trước khi loại; có thể là hai quan sát hợp lệ |
| Khác đơn vị | Quy đổi về cùng đơn vị nếu phù hợp (1 kg = 1.000 g) |
| Khác thời gian/quần thể | Không cộng hoặc so sánh trực tiếp nếu phạm vi khác mà chưa làm rõ |
| Biểu đồ thiếu trục hoặc bắt đầu ở giá trị cao | Kiểm tra giá trị và nhãn trục; tránh nhận xét chỉ dựa vào chiều cao thị giác |
| Số đã làm tròn | Không giả tạo độ chính xác; nêu cách làm tròn và sai khác nhỏ do làm tròn |

Nếu 16 trong 20 bạn tình nguyện trả lời rằng các bạn thích công cụ X, em có thể nói “80% số bạn tham gia khảo sát thích X”. Muốn nói về cả trường, em còn phải xem 20 bạn đó được chọn thế nào và có đại diện cho toàn trường không.

### 6.4. Tương quan không phải nhân quả

Sau khi trường dùng công cụ hỗ trợ đọc sách, số lượt mượn tăng. Có thể thư viện vừa nhập thêm sách hay sắp đến kỳ kiểm tra. Chỉ từ hai con số trước và sau, em chưa biết nguyên nhân. Cách viết thận trọng là “Số lượt mượn tăng trong thời gian theo dõi. Chưa rõ vì sao”.

## 7. Kiểm chứng hình ảnh, video, âm thanh (mở rộng liên hệ 4.4)

AI có thể tạo hoặc sửa hình ảnh, giọng nói, video khiến nội dung trông giống thật. Đối với hình ảnh sự kiện:

- Kiểm tra nơi đăng đầu tiên, ngày, chú thích, bối cảnh, người/cơ quan xác nhận; tìm các nguồn khác có bản gốc.
- Dùng tìm kiếm ảnh ngược nếu thích hợp và có quyền sử dụng hình ảnh; không tải ảnh nhận diện HS lên dịch vụ công cộng để thử.
- Một chi tiết lạ trong ảnh, dấu nhận diện trên ảnh (watermark), thông tin kèm tệp (metadata) hay kết quả từ công cụ phát hiện AI chỉ là manh mối. Em cần kiểm tra thêm trước khi kết luận ảnh thật hay giả.
- Khi là tin nghiêm trọng hoặc liên quan một người thật, không chia sẻ lại; chuyển tới người phụ trách/nguồn chính thức để xác minh. Không tạo thêm bản giả mạo để chứng minh.

## 8. Mẫu nhật ký xác minh

| ID | Nhận định | Loại | Nguồn/đoạn hỗ trợ | Ngày kiểm tra | Trạng thái | Sửa/ghi chú |
|---|---|---|---|---|---|---|
| K01 | Apollo 11 hạ cánh 16/07/1969 | Lịch sử | NASA NSSDC – mốc landing | 29/12/2026 | Sai | 20/07/1969 (UT) |
| K02 | Tổng 20 kg giấy | Số | Bảng tuần 1–3 giả lập | 29/12/2026 | Phù hợp | 5 + 8 + 7 |
| K03 | Nhóm A có 95% người tham gia thích hoạt động | Số | Chưa có khảo sát | 29/12/2026 | Chưa xác nhận | Không công bố |
| K04 | [nhận định cần tra] | [loại] | [nguồn] | [ngày] | [trạng thái] | [sửa] |

Trạng thái nên phân biệt: **phù hợp với chứng cứ**, **không phù hợp**, **chưa đủ căn cứ**, **đúng một phần hoặc cần nêu điều kiện**. Trạng thái “phù hợp” không phải chứng minh sự thật tuyệt đối cho mọi thời điểm và bối cảnh.

### Lọc đúng, nhóm đúng rồi mới tính

Giả sử em muốn biết sau ngày 1/10, mỗi khối mượn trung bình bao nhiêu lượt sách một buổi. Trong cùng một năm, ghi mỗi khối ở mỗi buổi trên một dòng, gồm ngày, khối và số lượt mượn. Giữ những dòng sau ngày 1/10. Với từng khối, cộng số lượt rồi chia cho số buổi có số liệu. Buổi ghi 0 lượt vẫn được tính. Nếu ô trống, hãy tìm lý do trước khi tính.

Muốn xem đọc lâu hơn có đi kèm với đọc được nhiều trang hơn không, em có thể vẽ biểu đồ phân tán. Mỗi buổi là một điểm. Trục ngang ghi số phút, trục dọc ghi số trang. Nhìn vào hình, em có thể thấy xu hướng nhưng chưa biết nguyên nhân.

## 9. Hoạt động tự học

### A. Kiểm chứng ba nhận định

Dựa vào hai nguồn NASA được dẫn trong mục 4, ghi lại đâu là ngày phóng, đâu là ngày hạ cánh. Nếu không truy cập internet, GV phát thẻ dữ kiện đã chuẩn bị có ghi nguồn. Nêu điểm khác biệt giữa hai tài liệu cùng cơ quan và hai nguồn độc lập. Sau đó sửa nhận định mẫu ở mục 4, ghi nguồn và ngày đối chiếu.

### B. Phiên bản ngày thông báo

Hai phiếu thông báo giả lập:
- Phiếu ngày 02/01: hạn đăng ký hoạt động H: 05/01.
- Phiếu đính chính ngày 04/01: cùng đơn vị phát hành, cùng hoạt động H, hạn mới: 07/01.

AI khẳng định “Hạn mới nhất 05/01”. Hãy xác định phiên bản cần ưu tiên (giả sử cả hai phiếu đã xác thực, không có văn bản mới hơn), sửa câu và nêu điều còn cần xác minh trong tình huống thật.

### C. Bảng tính có lỗi

Dữ liệu giả lập: 3 lớp nộp lần lượt 12/20, 10/10, 8/20 phiếu. AI nói “Có 30/50 phiếu, tỷ lệ 70%, và trung bình tỷ lệ từng lớp là 66,67%.”

- So sánh tổng số đã nộp và tổng số có thể nộp.
- Tính tỷ lệ chung theo mẫu số gộp.
- Tính trung bình không trọng số tỷ lệ các lớp.
- Phân biệt hai đại lượng, nêu khi nào dùng từng đại lượng.

## 10. Từ vựng song ngữ

| English | Tiếng Việt |
|---|---|
| Verification / fact-checking | Kiểm chứng / kiểm chứng sự kiện |
| Historical fact | Dữ kiện lịch sử |
| Current fact | Dữ kiện hiện hành |
| Numerical data | Dữ liệu số |
| Hallucination | Nội dung sinh sai hoặc không có căn cứ (ảo giác) |
| Misinformation / disinformation | Thông tin sai / thông tin sai có chủ ý đánh lừa |
| Primary source / secondary source | Nguồn sơ cấp / nguồn thứ cấp |
| Source credibility | Độ đáng tin của nguồn |
| Citation | Dẫn nguồn |
| Lateral reading | Đọc ngang, đối chiếu thông tin về nguồn |
| Timestamp / effective date | Mốc thời gian / ngày hiệu lực |
| Denominator | Mẫu số |
| Percentage point | Điểm phần trăm |
| Weighted average | Trung bình có trọng số |
| Correlation / causation | Tương quan / quan hệ nhân quả |
| Unverified | Chưa xác nhận |

## 11. Luyện tập Bài 06 — 20 câu

Sáu dạng luyện giống các bài trước. Mỗi câu có thể làm trên giấy; không phải mô phỏng chính xác thao tác/chấm điểm của GMetrix. Hai số hợp lý khác nhau có thể do phạm vi khác, nên đọc kỹ câu hỏi.

**Một đáp án đúng (01–10)**

**GAI-B06-01 [NB, 3.5].** Kiểm chứng đầu ra AI là việc nào?
- A. Chỉ hỏi AI có chắc không.
- B. Đối chiếu nhận định với chứng cứ, nguồn hoặc phép tính thích hợp.
- C. Đọc nhận định nhiều lần.
- D. Tin nếu câu trả lời viết trôi chảy.

**GAI-B06-02 [TH, 3.5].** AI dẫn tên tài liệu rất cụ thể nhưng không mở được đường dẫn. Cách tốt nhất?
- A. Ghi nhận tài liệu đúng vì tên có vẻ hợp lý.
- B. Tự tạo một URL tương tự.
- C. Tìm tên tại nguồn gốc; nếu chưa tìm được thì báo chưa xác nhận.
- D. Đổi giao diện câu trả lời.

**GAI-B06-03 [TH, 3.5].** Một nguồn NASA ghi Apollo 11 phóng ngày 16/07/1969; nguồn NASA khác ghi hạ cánh ngày 20/07/1969. Cách diễn giải đúng?
- A. Hai mốc chỉ hai sự kiện khác nhau.
- B. NASA chắc chắn có mâu thuẫn.
- C. Cả hai đều là ngày hạ cánh.
- D. Phải lấy trung bình hai ngày.

**GAI-B06-04 [TH, 3.5].** Để kiểm tra ngày có hiệu lực của luật, ưu tiên nguồn nào?
- A. Tin về ngày thông qua văn bản, không ghi mốc hiệu lực.
- B. Bản dự thảo có ngày đăng nhưng không phải văn bản ban hành.
- C. Bài bình luận dẫn ngày ký mà không dẫn điều quy định hiệu lực.
- D. Văn bản gốc và thông tin hiệu lực tại cơ quan công bố chính thức.

**GAI-B06-05 [VD, 3.5].** Hai thông báo cùng đơn vị, cùng hoạt động đã xác thực: bản 02/01 ghi hạn 05/01, bản đính chính 04/01 ghi hạn 07/01. Không có bản mới hơn. Hạn nào nên dùng?
- A. 05/01 vì công bố trước.
- B. 07/01 theo bản đính chính.
- C. 06/01 vì trung bình hai mốc.
- D. Cả hai là hạn cuối.

**GAI-B06-06 [VD, 3.5].** Bảng giả lập ba tuần: 5, 8, 7 kg. Tỷ trọng tuần 2 trong tổng là bao nhiêu?
- A. 60%.
- B. 8%.
- C. 40%.
- D. 53,3%.

**GAI-B06-07 [TH, 3.5].** Tỷ lệ tham gia tăng từ 40% lên 50%. Mức thay đổi theo điểm phần trăm là:
- A. 10 điểm phần trăm.
- B. 25 điểm phần trăm.
- C. 50 điểm phần trăm.
- D. 40 điểm phần trăm.

**GAI-B06-08 [VD, 3.5].** Hai nhóm không trùng thành viên có lần lượt 10/20 và 30/40 bạn hoàn thành cùng một nhiệm vụ. Tỷ lệ gộp đúng (làm tròn hai chữ số thập phân) là:
- A. 62,50%.
- B. 75,00%.
- C. 50,00%.
- D. 66,67%.

**GAI-B06-09 [TH, 3.5].** Một ô khối lượng chưa đo được bị để trống. Em nên làm gì?
- A. Luôn thay bằng 0.
- B. Giữ trạng thái thiếu dữ liệu và xác minh quy ước trước khi tính.
- C. Điền số trung bình như thể đã đo.
- D. Xóa mọi dòng trong bảng.

**GAI-B06-10 [VD, 3.5].** Khảo sát 20 bạn, 16 bạn thích một công cụ AI. Nhận định thận trọng nhất?
- A. 80% học sinh toàn quốc thích.
- B. AI khiến mọi học sinh thích học.
- C. Trong nhóm 20 người được khảo sát, 80% thích; chưa đủ cơ sở suy rộng.
- D. Cả trường chắc chắn thích.

**Nhiều đáp án (11–14)**

**GAI-B06-11 [TH, 3.5].** Để đánh giá độ đáng tin của một nguồn, nên kiểm tra những yếu tố nào?
- A. Nguồn mới đăng nhất luôn đáng tin hơn mọi nguồn cũ.
- B. Nguồn có thực sự hỗ trợ nhận định không.
- C. Màu nền đẹp là đủ.
- D. Cơ quan/tác giả và căn cứ.

**GAI-B06-12 [TH, 3.5].** Khi kiểm chứng một câu về sự kiện lịch sử, các cách phù hợp là:
- A. Đối chiếu với nguồn đáng tin khác và kiểm tra mốc thời gian.
- B. Tin mọi ảnh do AI tạo nếu nhìn giống thật.
- C. Xác định chính xác sự kiện và mốc thời gian cần hỏi.
- D. Tra tư liệu lưu trữ hoặc cơ quan chuyên môn.

**GAI-B06-13 [VD, 3.5].** Khi AI cung cấp kết luận số liệu từ bảng, cần kiểm tra:
- A. Chỉ chọn số lớn nhất để gây ấn tượng.
- B. Mọi ô bị thiếu trong bảng có thể tự mặc định bằng 0 mà không cần xác minh.
- C. Đơn vị và mẫu số.
- D. Phép tính và cách làm tròn.

**GAI-B06-14 [TH, 3.5].** Khi gặp video được cho là thông báo thật của trường nhưng chưa xác minh, việc nào phù hợp?
- A. Chia sẻ ngay vì giọng giống thật.
- B. Kiểm tra kênh chính thức hoặc hỏi người phụ trách.
- C. Kiểm tra xuất xứ, mốc thời gian.
- D. Tạm dừng lan truyền nếu chưa đủ căn cứ.

**Đúng/Sai (15–16)**

**GAI-B06-15 [TH, 3.5].** “Hai website cùng sao chép một thông cáo chưa chắc là hai nguồn chứng cứ độc lập.” Chọn Đúng hoặc Sai.

**GAI-B06-16 [TH, 3.5].** “Một thông tin được nhiều lần hỏi AI và luôn nhận cùng một câu trả lời thì không cần mở nguồn.” Chọn Đúng hoặc Sai.

**Sắp xếp (17)**

**GAI-B06-17 [VD, 3.5].** Sắp xếp các bước kiểm chứng:
- A. So dữ kiện với nguồn và ghi kết quả, sửa nếu cần.
- B. Tách các nhận định cụ thể trong đầu ra.
- C. Chọn nguồn đáng tin phù hợp với mỗi nhận định.
- D. Xác định loại nhận định, phạm vi và mốc cần kiểm.

**Ghép cặp (18–19)**

**GAI-B06-18 [TH, 3.5].** Ghép loại lỗi (1–4) với cách xử lý (A–D).

| Loại lỗi | Cách xử lý |
|---|---|
| 1. Nhầm ngày phóng và ngày hạ cánh | A. Tra thời điểm và bản cập nhật chính thức |
| 2. Dùng hạn đăng ký cũ | B. Tính độc lập theo dữ liệu và đơn vị |
| 3. Sai phần trăm | C. Đối chiếu tư liệu lịch sử theo đúng sự kiện |
| 4. Chưa tìm thấy nguồn được trích dẫn | D. Tìm tài liệu gốc hoặc ghi chưa xác nhận |

**GAI-B06-19 [TH, 3.5].** Ghép đại lượng với kết quả. Dữ liệu 5, 8, 7 kg.

| Đại lượng | Kết quả |
|---|---|
| 1. Tổng | A. 60% |
| 2. Trung bình, làm tròn đến 2 chữ số sau dấu phẩy | B. 20 kg |
| 3. Tỷ trọng tuần 2 trong tổng | C. 6,67 kg |
| 4. Tỷ lệ tăng từ tuần 1 đến tuần 2 (tính theo % so với tuần 1) | D. 40% |

**Chọn sơ đồ (20)**

**GAI-B06-20 [VD, 3.5].** Chọn sơ đồ thể hiện tốt nhất quy trình kiểm chứng bản tin AI chứa ngày, số liệu và nguồn.
- A. AI viết → thấy hợp lý → đăng.
- B. AI viết → nhiều chatbot lặp lại → đăng.
- C. AI viết → tách nhận định → mở nguồn gốc/kiểm số → sửa/ghi chưa xác nhận → công bố phần đã kiểm.
- D. AI viết → chọn thông tin hấp dẫn → bỏ ngày nguồn.

## 12. Tự đánh giá và nguồn

- Em biết tách nhận định, lựa chọn nguồn, mở nguồn gốc và lưu ngày xác minh.
- Em biết kiểm tra sự kiện lịch sử và dữ kiện thay đổi theo thời gian.
- Em tự tính tổng, trung bình, tỷ trọng, tỷ lệ gộp và mức tăng; phân biệt điểm phần trăm.
- Em biết giới hạn của mẫu khảo sát, nguồn dẫn AI, đồng thuận AI, hình ảnh và công cụ phát hiện AI.
- Em sẵn sàng ghi “chưa xác nhận” khi chưa đủ chứng cứ.

**Nguồn:** [A04 – Certiport Exam Objectives](https://www.pearson.com/content/dam/pearson-sites/shared/documents/pdf/certiport/certiport-ccs-gen-ai-foundations-exam-objectives.pdf), mục 3.5, trang 4. [NASA – Apollo 11 Mission Overview](https://www.nasa.gov/missions/apollo/apollo-11-mission-overview/) và [NASA NSSDC](https://nssdc.gsfc.nasa.gov/planetary/lunar/apollo11info.html), đối chiếu mốc lịch sử ngày 29/12/2026. [Cổng Văn bản Chính phủ – 134/2025/QH15](https://vanban.chinhphu.vn/?classid=1&docid=216334&pageid=27160), đối chiếu metadata ban hành/hiệu lực ngày 29/12/2026. [B17 – Microsoft Learn: AI có trách nhiệm](https://learn.microsoft.com/vi-vn/training/modules/responsible-ai/) và [C01 – UNESCO AI competency framework for students](https://www.unesco.org/en/articles/ai-competency-framework-students) làm nguồn bổ trợ từ hồ sơ trước. Các bảng số, thông báo khác và câu hỏi trên là tự tạo, không phải thông tin chính thức của trường. Chưa thử nghiệm với HS và chưa xác minh cách chấm GMetrix.

## Giải nghĩa nhanh

**Nguồn gốc**  
Nơi công bố thông tin ban đầu. Với lịch thi, hãy tìm thông báo của đơn vị tổ chức.

**Nguồn độc lập**  
Nguồn có căn cứ riêng. Hai trang cùng chép một thông báo vẫn chỉ dựa trên một nguồn.

**Ngày có hiệu lực**  
Ngày một quy định bắt đầu được áp dụng. Ngày này có thể khác ngày văn bản được ký.

**Mẫu số**  
Số ở dưới gạch phân số. Khi tính tỉ lệ học sinh tham gia, cần xác định đang xét cả lớp hay chỉ các bạn được hỏi.

**Điểm phần trăm**  
Mức chênh giữa hai tỉ lệ. Từ 20% lên 30% là tăng 10 điểm phần trăm.

**Mức tăng tương đối**  
So phần tăng với mức ban đầu. Từ 20% lên 30%, phần tăng là 10 chia cho 20, tức tăng 50% so với ban đầu.

**Tỉ lệ gộp**  
Nếu các nhóm không trùng người và dùng cùng tiêu chí, cộng số người đạt của các nhóm rồi chia cho tổng số người.

**Tương quan và nguyên nhân**  
Hai việc cùng thay đổi chưa đủ để kết luận việc này gây ra việc kia. Trời nóng có thể khiến cả lượng kem bán ra và số người đi bơi cùng tăng.
