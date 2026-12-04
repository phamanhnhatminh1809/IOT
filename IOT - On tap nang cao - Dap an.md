# Ngân hàng câu hỏi ôn tập nâng cao IoT

Tài liệu tổng hợp 120 câu hỏi trắc nghiệm nâng cao kèm giải thích chi tiết cho 5 chương kiến thức IoT: tổng quan và kiến trúc hệ thống, công nghệ truyền thông và giao thức, lập trình thiết bị và dịch vụ, an toàn và bảo mật, thiết kế và xây dựng ứng dụng.

---
### Câu 1
Trong chuỗi giá trị của một hệ thống IoT hoàn chỉnh, bốn thành phần cơ bản liên kết trực tiếp với nhau theo trình tự xử lý nào?

- [x] <span style="color: red;">**A. Thiết bị vật lý và cảm biến, kết nối mạng, phân tích dữ liệu, ứng dụng người dùng**</span>
- [ ] B. Cơ sở dữ liệu đám mây, trình duyệt web, hệ điều hành nhúng, giao diện lập trình API
- [ ] C. Bộ nguồn pin dự phòng, mô-đun vô tuyến, máy chủ lưu trữ cục bộ, thiết bị định tuyến
- [ ] D. Bộ khuếch đại tín hiệu, tường lửa mạng, bộ định tuyến biên, phần mềm thiết kế mạch

> **Giải thích:** Dòng chảy dữ liệu trong hệ thống IoT đi từ lớp thu thập vật lý qua hạ tầng mạng lên lớp xử lý phân tích để phục vụ ứng dụng.
> - **A (Đúng):** Đây là bốn thành phần cốt lõi tạo nên vòng đời dữ liệu IoT từ thu thập đến tạo giá trị.
> - **B (Sai):** Các thành phần này chỉ đại diện cho phần mềm máy chủ và giao diện, bỏ sót lớp vật lý và truyền thông.
> - **C (Sai):** Đây là các bộ phận hạ tầng phần cứng hỗ trợ cấp nguồn và truyền dẫn, chưa bao gồm tầng phân tích và ứng dụng.
> - **D (Sai):** Công cụ thiết kế mạch và tường lửa không phải bốn thành phần chức năng tạo nên dòng dữ liệu IoT.

---

### Câu 2
Mô hình Internet of Everything (IoE) mở rộng phạm vi của IoT truyền thống bằng cách kết hợp thêm yếu tố nào ngoài thiết bị và dữ liệu?

- [ ] A. Tích hợp chuẩn mã hóa phần cứng chuyên dụng cho toàn bộ nút mạng biên
- [x] <span style="color: red;">**B. Kết nối con người và quy trình nghiệp vụ vào cùng hệ sinh thái mạng**</span>
- [ ] C. Loại bỏ hoàn toàn các giao thức truyền thông không dây tầm ngắn
- [ ] D. Thay thế hạ tầng máy chủ tập trung bằng mạng ngang hàng phân tán

> **Giải thích:** IoE gồm bốn trụ cột là con người, quy trình, dữ liệu và vạn vật, mở rộng từ kết nối thiết bị thuần túy của IoT.
> - **A (Sai):** Mã hóa phần cứng là giải pháp bảo mật, không phải tiêu chí phân biệt giữa IoE và IoT.
> - **B (Đúng):** IoE bổ sung yếu tố con người và quy trình để chuyển dữ liệu thiết bị thành quyết định và hành động nghiệp vụ.
> - **C (Sai):** IoE vẫn tận dụng các kết nối tầm ngắn như BLE, Wi-Fi hoặc Zigbee để gắn thiết bị vào hệ sinh thái.
> - **D (Sai):** IoE không yêu cầu thay thế toàn bộ hạ tầng tập trung bằng mô hình ngang hàng.

---

### Câu 3
Khi số lượng nút cảm biến tăng từ vài chục lên hàng chục nghìn thiết bị nhưng kiến trúc máy chủ không theo kịp tải kết nối, yêu cầu cốt lõi nào bị vi phạm trực tiếp?

- [ ] A. Tính toàn vẹn của khung truyền dữ liệu
- [ ] B. Tính ẩn danh trong lưu trữ nhật ký
- [x] <span style="color: red;">**C. Khả năng mở rộng của hệ thống**</span>
- [ ] D. Tính xác thực của chứng chỉ thiết bị

> **Giải thích:** Khả năng mở rộng đánh giá năng lực duy trì hiệu năng ổn định của hệ thống khi quy mô thiết bị và lưu lượng tăng mạnh.
> - **A (Sai):** Tính toàn vẹn liên quan đến việc dữ liệu không bị sai lệch hoặc sửa đổi trên đường truyền.
> - **B (Sai):** Tính ẩn danh thuộc về bảo vệ quyền riêng tư, không phản ánh năng lực chịu tải số lượng thiết bị.
> - **C (Đúng):** Hệ thống thiếu khả năng mở rộng sẽ nghẽn cổ chai hoặc sập dịch vụ khi số nút tăng đột biến.
> - **D (Sai):** Tính xác thực kiểm tra danh tính thiết bị hợp lệ chứ không giải quyết bài toán quy mô tải.

---

### Câu 4
Trong hệ thống IoT đa nhà cung cấp, một thiết bị cảm biến sử dụng `Zigbee` cần trao đổi dữ liệu với hệ thống điều khiển dùng `HTTP`. Thách thức này gắn liền với yêu cầu nào?

- [ ] A. Tối ưu hóa chu kỳ ngủ sâu để kéo dài tuổi thọ pin
- [ ] B. Giảm thiểu nhiễu điện từ trên đường dây cấp nguồn
- [ ] C. Tăng công suất phát vô tuyến để mở rộng vùng phủ sóng
- [x] <span style="color: red;">**D. Bảo đảm khả năng tương tác liên thông qua chuẩn chung**</span>

> **Giải thích:** Khả năng tương tác giúp các thiết bị và dịch vụ khác giao thức, khác hãng có thể trao đổi và hiểu dữ liệu của nhau.
> - **A (Sai):** Chu kỳ ngủ sâu thuộc bài toán tiết kiệm năng lượng của từng nút mạng riêng lẻ.
> - **B (Sai):** Chống nhiễu nguồn điện là vấn đề thiết kế phần cứng tương thích điện từ.
> - **C (Sai):** Tăng công suất phát không giải quyết được sự khác biệt về định dạng bản tin giữa hai giao thức.
> - **D (Đúng):** Cần tầng chuyển đổi hoặc chuẩn tương tác chung để cầu nối dữ liệu giữa `Zigbee` và `HTTP`.

---

### Câu 5
Quá trình phát triển của hệ thống nhúng hướng tới IoT hiện đại trải qua bước chuyển biến mang tính quyết định nào về năng lực xử lý?

- [x] <span style="color: red;">**A. Từ xử lý cục bộ độc lập và truyền tin `M2M` sang kết nối `Cloud` và tích hợp `AI`**</span>
- [ ] B. Từ giao tiếp qua mạng quang học sang chỉ sử dụng đường truyền tương tự đơn kênh
- [ ] C. Từ hệ thống chạy đa nhiệm thời gian thực sang cơ chế nhập liệu thủ công theo lô
- [ ] D. Từ mô hình chia sẻ dữ liệu đa người dùng sang lưu trữ khép kín trên từng thiết bị

> **Giải thích:** Hệ thống nhúng tiến hóa từ hoạt động đơn lẻ sang kết nối `M2M`, hòa mạng Internet, tận dụng `Cloud` và khai thác phân tích bằng `AI`.
> - **A (Đúng):** Xu hướng chính là mở rộng từ nút cô lập thành hệ sinh thái kết nối liên mạng và phân tích thông minh.
> - **B (Sai):** Công nghệ IoT dịch chuyển theo hướng số hóa và đa kênh, không quay về truyền tương tự đơn kênh.
> - **C (Sai):** Hệ thống IoT tự động hóa việc thu thập liên tục thay vì phụ thuộc nhập liệu thủ công.
> - **D (Sai):** Dữ liệu IoT được chia sẻ liên thông lên nền tảng quản lý chứ không cô lập cục bộ trên từng nút.

---

### Câu 6
Một dây chuyền sản xuất yêu cầu phản ứng dừng khẩn cấp trong vòng dưới 10 ms khi phát hiện quá áp, ngay cả khi kết nối Internet ra bên ngoài bị gián đoạn. Kiến trúc xử lý nào đáp ứng tốt nhất yêu cầu này?

- [ ] A. Đưa toàn bộ dữ liệu thô lên `Cloud Computing` xử lý rồi chờ lệnh điều khiển trả về
- [ ] B. Lưu trữ tạm toàn bộ sự kiện vào đĩa cứng trung tâm để phân tích vào cuối ca làm việc
- [x] <span style="color: red;">**C. Triển khai xử lý tại `Edge Computing` hoặc `Fog Computing` ngay trong mạng nội bộ**</span>
- [ ] D. Gửi bản tin cảnh báo qua dịch vụ thư điện tử cho kỹ sư vận hành xác nhận thủ công

> **Giải thích:** `Edge Computing` và `Fog Computing` xử lý dữ liệu gần nguồn phát sinh, giữ độ trễ cực thấp và duy trì hoạt động khi mất Internet.
> - **A (Sai):** Độ trễ đường truyền ra `Cloud` dễ vượt quá 10 ms và mất khả năng phản ứng khi đứt mạng WAN.
> - **B (Sai):** Phân tích cuối ca mang tính hậu kiểm, không thể can thiệp dừng khẩn cấp tức thời.
> - **C (Đúng):** Xử lý tại biên hoặc lớp sương mù cục bộ loại bỏ phụ thuộc đường truyền xa và bảo đảm thời gian thực.
> - **D (Sai):** Can thiệp thủ công qua thư điện tử tạo độ trễ quá lớn cho bài toán bảo vệ thiết bị.

---

### Câu 7
So sánh với kiến trúc `Cloud Computing` tập trung, lợi ích nổi bật của `Fog Computing` khi triển khai hàng nghìn camera giao thông thông minh là gì?

- [ ] A. Loại bỏ hoàn toàn nhu cầu sử dụng thiết bị chuyển mạch và mạng nội bộ
- [x] <span style="color: red;">**B. Giảm băng thông đường truyền lên lõi mạng nhờ lọc và sơ chế luồng video tại biên**</span>
- [ ] C. Cho phép camera chạy không cần nguồn điện nhờ tính toán từ máy chủ trung tâm
- [ ] D. Thay thế toàn bộ giao thức `IP` bằng kết nối nối tiếp điểm-điểm ở khoảng cách xa

> **Giải thích:** Nút `Fog Computing` trung gian tiền xử lý và nén trích xuất sự kiện trước khi gửi lên `Cloud`, giúp giảm mạnh lưu lượng WAN.
> - **A (Sai):** Hạ tầng `Fog` vẫn cần mạng nội bộ và thiết bị chuyển mạch để nối camera tới nút sương mù.
> - **B (Đúng):** Thay vì đẩy toàn bộ luồng video thô lên `Cloud`, nút `Fog` chỉ truyền siêu dữ liệu hoặc đoạn cắt bất thường.
> - **C (Sai):** Kiến trúc điện toán không thể thay thế nguồn cấp năng lượng vật lý cho camera.
> - **D (Sai):** Giao tiếp nối tiếp không đáp ứng băng thông video và cự ly triển khai diện rộng.

---

### Câu 8
Trong kiến trúc IoT phân tầng gồm bốn lớp (`Sensing`, `Network`, `Middleware`, `Application`), lớp `Middleware` đảm nhận nhiệm vụ trọng tâm nào?

- [ ] A. Chuyển đổi đại lượng vật lý ngoài môi trường thành tín hiệu điện áp tương tự
- [ ] B. Điều chế sóng vô tuyến và cấp phát địa chỉ vật lý cho từng mô-đun thu phát
- [x] <span style="color: red;">**C. Chuẩn hóa giao tiếp phần cứng, quản lý thiết bị và cung cấp `API` dữ liệu**</span>
- [ ] D. Cung cấp nguồn một chiều ổn áp cho toàn bộ bo mạch cảm biến và rơ-le đóng cắt

> **Giải thích:** Lớp `Middleware` nằm giữa lớp mạng và lớp ứng dụng, giúp chuẩn hóa dữ liệu và che giấu phức tạp của phần cứng đa dạng.
> - **A (Sai):** Chức năng đo đại lượng vật lý thuộc về tầng cảm biến `Sensing`.
> - **B (Sai):** Điều chế tín hiệu và định tuyến truyền dẫn là nhiệm vụ của tầng mạng `Network`.
> - **C (Đúng):** `Middleware` tổng hợp luồng dữ liệu, xử lý định dạng và mở `API` nhất quán cho tầng `Application`.
> - **D (Sai):** Cấp nguồn và ổn áp là nhiệm vụ mạch điện phần cứng chứ không thuộc lớp phần mềm trung gian.

---

### Câu 9
Khi thiết kế một nút đo mực nước đặt ngoài đồng ruộng chạy bằng pin trong nhiều tháng, vì sao kỹ sư thường chọn `MCU` thay vì `SBC` như `Raspberry Pi`?

- [x] <span style="color: red;">**A. `MCU` có mức tiêu thụ năng lượng thấp hơn, khởi động nhanh và không cần hệ điều hành nặng**</span>
- [ ] B. `MCU` tích hợp sẵn bộ tăng áp 220V xoay chiều giúp điều khiển trực tiếp máy bơm công suất lớn
- [ ] C. `SBC` không hỗ trợ bất kỳ giao thức truyền thông nối tiếp nào như `I2C`, `SPI` hay `UART`
- [ ] D. `MCU` sở hữu dung lượng RAM hàng gigabyte để lưu trữ cơ sở dữ liệu quan hệ tại nút

> **Giải thích:** `MCU` tối ưu cho tác vụ nhúng chuyên biệt với chế độ ngủ sâu tiêu thụ dòng cỡ microampe, rất phù hợp nút dùng pin.
> - **A (Đúng):** `MCU` tiêu thụ điện năng rất thấp, đáp ứng chu kỳ ngủ sâu và thức dậy đo nhanh vượt trội so với `SBC`.
> - **B (Sai):** `MCU` hoạt động ở mức logic điện áp thấp 3.3V hoặc 5V, vẫn cần rơ-le trung gian để đóng cắt tải xoay chiều.
> - **C (Sai):** Các bo mạch `SBC` phổ biến đều trang bị chân hỗ trợ đầy đủ `I2C`, `SPI` và `UART`.
> - **D (Sai):** RAM kích thước gigabyte là đặc điểm của `SBC`, còn `MCU` thường chỉ có RAM cỡ kilobyte.

---

### Câu 10
Trong các kịch bản ứng dụng sau đây, tình huống nào phù hợp nhất để sử dụng `SBC` chạy hệ điều hành Linux thay vì một `MCU` 8-bit thông thường?

- [ ] A. Đọc công tắc từ gắn cửa và gửi một bit trạng thái khi có sự kiện mở cửa
- [x] <span style="color: red;">**B. Chạy mô hình thị giác máy tính cục bộ để phân tích luồng hình ảnh từ camera**</span>
- [ ] C. Đo nhiệt độ môi trường mỗi 15 phút và truyền gói tin vài byte qua mạng tầm xa
- [ ] D. Điều khiển đóng mở một rơ-le đèn chiếu sáng dựa trên ngưỡng cảm biến ánh sáng

> **Giải thích:** Các tác vụ nặng về RAM, đa tiến trình và xử lý đa phương tiện như thị giác máy tính cần năng lực của `SBC`.
> - **A (Sai):** Đọc công tắc từ chỉ cần `MCU` nhỏ gọn với ngắt ngoài và dòng ngủ cực thấp.
> - **B (Đúng):** Phân tích hình ảnh thời gian thực đòi hỏi CPU đa nhân, bộ nhớ lớn và thư viện cấp cao trên hệ điều hành Linux.
> - **C (Sai):** Đọc nhiệt độ chu kỳ dài và gửi gói tin nhỏ là bài toán điển hình của `MCU` tiết kiệm pin.
> - **D (Sai):** So sánh ngưỡng và kích rơ-le chỉ cần vài dòng mã đơn giản trên `MCU`.

---

### Câu 11
Một mô-đun cảm biến số hoàn chỉnh thường gồm ba khối chức năng chính từ đầu vào vật lý đến vi điều khiển. Khối trung gian nằm giữa bộ phận `Transducer` và bộ chuyển đổi `ADC` làm nhiệm vụ gì?

- [ ] A. Lưu trữ khóa mật mã RSA phục vụ bắt tay bảo mật tầng giao vận
- [ ] B. Đóng gói dữ liệu cảm biến thành chuỗi `JSON` để gửi lên `Broker`
- [ ] C. Cấp phát địa chỉ `IPv6` động cho cảm biến trong mạng lưới không dây
- [x] <span style="color: red;">**D. Khuếch đại, lọc nhiễu và chuẩn hóa mức điện áp cho tín hiệu đo**</span>

> **Giải thích:** Tín hiệu thô từ `Transducer` thường yếu và lẫn nhiễu nên cần khối điều hòa tín hiệu xử lý trước khi số hóa bằng `ADC`.
> - **A (Sai):** Lưu trữ khóa bảo mật thuộc về phần tử an toàn hoặc bộ nhớ của vi điều khiển.
> - **B (Sai):** Đóng gói `JSON` là tác vụ phần mềm ở vi điều khiển hoặc bộ xử lý truyền thông.
> - **C (Sai):** Cấp địa chỉ mạng thuộc chức năng ngăn xếp giao thức mạng, không nằm trong tầng mạch đo cảm biến.
> - **D (Đúng):** Khối điều hòa tín hiệu khuếch đại biên độ nhỏ, lọc nhiễu và đưa điện áp về dải làm việc an toàn cho `ADC`.

---

### Câu 12
Điểm khác biệt cơ bản giữa cảm biến chủ động và cảm biến thụ động trong hệ thống đo lường IoT là gì?

- [x] <span style="color: red;">**A. Cảm biến chủ động phát ra năng lượng thăm dò như sóng âm hoặc tia sáng để đo phản xạ**</span>
- [ ] B. Cảm biến thụ động luôn yêu cầu kết nối `Wi-Fi` liên tục để lấy mẫu từ đám mây
- [ ] C. Cảm biến chủ động chỉ xuất ra tín hiệu tương tự còn cảm biến thụ động luôn xuất chuỗi nhị phân
- [ ] D. Cảm biến thụ động không thể hoạt động bên ngoài nhà xưởng vì thiếu mạch ổn áp riêng

> **Giải thích:** Cảm biến chủ động (như siêu âm, radar) tự phát tín hiệu kích thích ra môi trường, trong khi cảm biến thụ động chỉ thu nhận năng lượng tự nhiên sẵn có.
> - **A (Đúng):** Cảm biến chủ động cần phát sóng hoặc nguồn kích thích tới đối tượng rồi đo phần tín hiệu phản hồi hoặc biến thiên.
> - **B (Sai):** Phân loại chủ động hay thụ động dựa trên nguyên lý vật lý đo lường, không phụ thuộc giao thức `Wi-Fi`.
> - **C (Sai):** Cả hai nhóm đều có thể cho đầu ra tương tự hoặc số tùy vào mạch xử lý tích hợp kèm theo.
> - **D (Sai):** Nhiều cảm biến thụ động như quang trở hoặc cặp nhiệt điện hoạt động bền bỉ ngoài trời.

---

### Câu 13
Để xác định góc nghiêng và vận tốc góc của thiết bị bay không người lái hoặc vòng đeo theo dõi vận động, cảm biến `IMU` thường kết hợp tối thiểu hai loại phần tử đo nào?

- [ ] A. Cảm biến tiệm cận điện dung và cảm biến áp suất khí quyển
- [ ] B. Cảm biến quang trở đo cường độ sáng và cảm biến siêu âm đo khoảng cách
- [x] <span style="color: red;">**C. Gia tốc kế đo gia tốc tuyến tính và con quay hồi chuyển đo tốc độ quay**</span>
- [ ] D. Cảm biến nồng độ khí `CO2` và nhiệt điện trở đo nhiệt độ bề mặt

> **Giải thích:** Đơn vị đo lường quán tính `IMU` 6 trục kết hợp gia tốc kế 3 trục và con quay hồi chuyển 3 trục để ước lượng tư thế chuyển động.
> - **A (Sai):** Áp suất khí quyển hỗ trợ ước lượng độ cao chứ không đo vận tốc góc ba chiều.
> - **B (Sai):** Quang trở và siêu âm dùng đo độ sáng và vật cản phía trước, không phục vụ đo quán tính.
> - **C (Đúng):** Gia tốc kế xác định hướng trọng lực và gia tốc, còn con quay hồi chuyển đo tốc độ quay ổn định theo thời gian ngắn.
> - **D (Sai):** Cảm biến khí và nhiệt điện trở đo thông số môi trường thay vì động học chuyển động.

---

### Câu 14
Khi thiết kế mạch giám sát vòng quay trục động cơ trong môi trường nhiều bụi dầu, vì sao cảm biến hiệu ứng `Hall` thường được ưu tiên hơn công tắc từ `Reed` cơ học?

- [x] <span style="color: red;">**A. Cảm biến `Hall` là linh kiện bán dẫn không tiếp điểm nên ít mài mòn**</span>
- [ ] B. Cảm biến `Hall` phát tia hồng ngoại xuyên trục nên không cần nam châm
- [ ] C. Công tắc `Reed` chỉ hoạt động trong chân không nên dễ hỏng ngoài không khí
- [ ] D. Cảm biến `Hall` tự tạo điện áp 220V xoay chiều nên không cần nguồn nuôi

> **Giải thích:** Công tắc `Reed` đóng ngắt bằng lá kim loại cơ khí dễ bị mỏi và dội tiếp điểm ở tốc độ cao, còn cảm biến `Hall` dựa trên hiệu ứng bán dẫn.
> - **A (Đúng):** Không có bộ phận chuyển động cơ học giúp cảm biến `Hall` chịu rung động tốt, tuổi thọ cao và bắt xung vòng quay nhanh chính xác.
> - **B (Sai):** Cả cảm biến `Hall` và công tắc `Reed` đều dựa vào biến thiên từ trường từ nam châm gắn trên trục quay.
> - **C (Sai):** Công tắc `Reed` được bọc kín trong ống thủy tinh nên chống bụi tốt, nhược điểm chính là giới hạn cơ khí và dội tiếp điểm.
> - **D (Sai):** Cảm biến `Hall` cần nguồn DC thấp để cấp cho mạch bán dẫn và xuất tín hiệu đo ở mức logic thấp.

---

### Câu 15
Một cảm biến siêu âm đo mức nước ghi nhận thời gian khứ hồi của xung từ lúc phát đến lúc thu là 4 ms (vận tốc âm thanh trong không khí khoảng 340 m/s). Khoảng cách từ cảm biến tới mặt nước xấp xỉ bao nhiêu?

- [ ] A. 1.36 m
- [x] <span style="color: red;">**B. 0.68 m**</span>
- [ ] C. 0.34 m
- [ ] D. 2.72 m

> **Giải thích:** Thời gian đo được là tổng lượt đi và lượt về, nên khoảng cách một chiều bằng `(t * v) / 2`.
> - **A (Sai):** 1.36 m là tổng quãng đường âm thanh đi và về trong 4 ms nếu quên chia đôi.
> - **B (Đúng):** Quãng đường hai chiều là `0.004 * 340 = 1.36 m`, chia đôi được khoảng cách thực `0.68 m`.
> - **C (Sai):** 0.34 m tương ứng với thời gian khứ hồi chỉ 2 ms.
> - **D (Sai):** 2.72 m là giá trị sai do nhân đôi quãng đường hai chiều thay vì chia đôi.

---

### Câu 16
Khi dùng vi điều khiển xuất tín hiệu 3.3V để đóng mở máy bơm nước xoay chiều 220V, mô-đun `Relay` có ghép quang đóng vai trò quan trọng nào?

- [ ] A. Biến đổi trực tiếp dòng một chiều 3.3V thành dòng xoay chiều ba pha nuôi động cơ
- [ ] B. Tăng tần số lấy mẫu của bộ chuyển đổi `ADC` bên trong vi điều khiển lên gấp đôi
- [ ] C. Nén dữ liệu trạng thái máy bơm thành gói tin `MQTT` trước khi truyền qua `Wi-Fi`
- [x] <span style="color: red;">**D. Cách ly điện áp giữa mạch điều khiển yếu và tải cao áp để bảo vệ vi điều khiển**</span>

> **Giải thích:** `Relay` cùng cách ly quang tách biệt hoàn toàn về mặt điện giữa tầng điều khiển logic thấp áp và tải công suất cao áp.
> - **A (Sai):** `Relay` chỉ đóng vai trò công tắc điều khiển đóng cắt, không có chức năng nghịch lưu biến đổi điện áp.
> - **B (Sai):** `Relay` thuộc nhóm cơ cấu chấp hành đầu ra, không tác động tới tốc độ `ADC`.
> - **C (Sai):** Truyền thông mạng do vi điều khiển xử lý ở tầng phần mềm chứ không phải chức năng của `Relay`.
> - **D (Đúng):** Cơ chế cách ly ngăn xung nhiễu ngược hoặc sự cố rò cao áp từ tải 220V làm hỏng chân `GPIO` và vi điều khiển.

---

### Câu 17
Thiết bị đeo `Wearables` theo dõi nhịp tim và vận động phải ưu tiên đánh đổi thiết kế theo hướng nào để bảo đảm tính thực tiễn cho người dùng?

- [ ] A. Trang bị quạt tản nhiệt chủ động và màn hình lớn độ sáng cực cao
- [x] <span style="color: red;">**B. Tối giản kích thước, tiết kiệm năng lượng tối đa và ưu tiên kết nối tầm ngắn như `BLE`**</span>
- [ ] C. Dùng chuẩn truyền dẫn sợi quang cố định để bảo đảm độ ổn định kết nối liên tục
- [ ] D. Tích hợp lưu trữ dữ liệu thô hàng năm trực tiếp trên thiết bị mà không cần đồng bộ

> **Giải thích:** Thiết bị đeo bị giới hạn nghiêm ngặt về dung lượng pin nhỏ và trọng lượng, nên thường đẩy dữ liệu qua điện thoại trung gian bằng `BLE`.
> - **A (Sai):** Quạt tản nhiệt và màn hình lớn làm tăng trọng lượng và làm cạn pin nhanh chóng.
> - **B (Đúng):** Kiến trúc tối ưu dùng cảm biến tiêu thụ thấp, `BLE` truyền ngắn tới điện thoại rồi đồng bộ lên `Cloud`.
> - **C (Sai):** Kết nối có dây cản trở hoàn toàn khả năng di động của thiết bị đeo trên cơ thể.
> - **D (Sai):** Bộ nhớ thiết bị đeo có hạn nên dữ liệu thô cần đồng bộ định kỳ sang điện thoại hoặc máy chủ.

---

### Câu 18
Trong bộ chuẩn mạng không dây `IEEE`, nhóm tiêu chuẩn nào tương ứng lần lượt với mạng cá nhân `PAN` và mạng cục bộ `LAN`?

- [ ] A. `IEEE 802.16` cho mạng `PAN` và `IEEE 802.20` cho mạng `LAN`
- [ ] B. `IEEE 802.11` cho mạng `PAN` và `IEEE 802.16` cho mạng `LAN`
- [x] <span style="color: red;">**C. `IEEE 802.15` cho mạng `PAN` và `IEEE 802.11` cho mạng `LAN`**</span>
- [ ] D. `IEEE 802.20` cho mạng `PAN` và `IEEE 802.15` cho mạng `LAN`

> **Giải thích:** `IEEE 802.15` định nghĩa chuẩn cho WPAN (như Bluetooth, `802.15.4`), còn `IEEE 802.11` là nền tảng mạng WLAN (`Wi-Fi`).
> - **A (Sai):** `802.16` (WiMAX) thuộc phạm vi mạng đô thị `MAN` và `802.20` hướng tới mạng di động băng rộng `WAN`.
> - **B (Sai):** Nhầm lẫn giữa `802.11` (WLAN) và `802.16` (WMAN).
> - **C (Đúng):** Đây là ánh xạ chuẩn xác: `802.15` phủ cự ly cá nhân ngắn, `802.11` phủ mạng nội bộ tốc độ cao.
> - **D (Sai):** Đảo ngược vai trò chuẩn phạm vi rộng `802.20` thành phạm vi cá nhân.

---

### Câu 19
Khái niệm `Digital Twin` mang lại giá trị cốt lõi nào trong vận hành hệ thống IoT công nghiệp phức tạp?

- [ ] A. Thay thế toàn bộ cảm biến thực địa bằng số liệu ngẫu nhiên để tiết kiệm chi phí lắp đặt
- [ ] B. Ép mọi nút cảm biến truyền dữ liệu trực tiếp qua giao diện người dùng thay vì cơ sở dữ liệu
- [ ] C. Nhân đôi số lượng máy chủ vật lý tại chỗ nhằm loại bỏ hoàn toàn việc sao lưu dữ liệu
- [x] <span style="color: red;">**D. Tạo bản sao số đồng bộ thời gian thực với tài sản vật lý để mô phỏng và dự báo sự cố**</span>

> **Giải thích:** `Digital Twin` cập nhật liên tục dữ liệu từ cảm biến thật lên mô hình số để thử nghiệm kịch bản và dự đoán bảo trì trước khi hỏng hóc.
> - **A (Sai):** `Digital Twin` phụ thuộc vào dữ liệu đo thực từ cảm biến để phản ánh đúng trạng thái hiện tại, không thể bỏ cảm biến.
> - **B (Sai):** Dữ liệu vẫn đi qua nền tảng lưu trữ và xử lý luồng trước khi cập nhật mô hình số.
> - **C (Sai):** `Digital Twin` là mô hình biểu diễn số chứ không phải chiến lược nhân bản phần cứng máy chủ dự phòng.
> - **D (Đúng):** Bản sao số phản chiếu hành vi thiết bị thật theo thời gian thực, hỗ trợ tối ưu vận hành và bảo trì dự đoán.

---

### Câu 20
Khi mở rộng hệ thống IoT từ quy mô thử nghiệm phòng thí nghiệm sang triển khai thương mại hàng chục nghìn thiết bị ngoài thực địa, tổ hợp thách thức kỹ thuật nào phát sinh đồng thời?

- [ ] A. Thiếu số cổng `USB` trên máy tính lập trình và hạn chế độ phân giải màn hình thiết bị
- [ ] B. Bắt buộc viết lại toàn bộ firmware bằng hợp ngữ và loại bỏ các thư viện chuẩn sẵn có
- [ ] C. Phải thay thế toàn bộ kết nối không dây bằng cáp đồng trục và tắt hết cơ chế mã hóa
- [x] <span style="color: red;">**D. Phần cứng không đồng nhất, giới hạn pin, bề mặt bảo mật rộng và dữ liệu lớn**</span>

> **Giải thích:** Triển khai IoT quy mô lớn đối mặt đồng thời năm bài toán: tính không đồng nhất, năng lượng, bảo mật, khả năng mở rộng kết nối và phân tích dữ liệu lớn.
> - **A (Sai):** Số cổng `USB` nạp mã tại máy phát triển không phải yếu tố cản trở khi thiết bị đã chuyển sang vận hành thực địa.
> - **B (Sai):** Hệ thống thương mại vẫn sử dụng C/C++ hoặc Python cùng bộ SDK chuẩn chứ không bắt buộc chuyển sang hợp ngữ.
> - **C (Sai):** Kết nối không dây và mã hóa đầu cuối vẫn là nền tảng bắt buộc trong triển khai IoT diện rộng.
> - **D (Đúng):** Đây là những rào cản thực tế khiến nhiều dự án nguyên mẫu gặp khó khăn khi nhân rộng vận hành thương mại.

---

### Câu 21
Trong kiến trúc nền tảng IoT hỗ trợ đồng thời cơ chế `Data Push` và `Data Pull`, khối `Rules Engine` xử lý luồng `Data Push` chủ yếu phục vụ mục đích nào?

- [ ] A. Lưu trữ bản sao lưu dài hạn toàn bộ chuỗi thời gian ra băng từ ngoại tuyến
- [x] <span style="color: red;">**B. Đánh giá quy tắc theo luồng sự kiện thời gian thực để phát cảnh báo tức thời**</span>
- [ ] C. Thực hiện truy vấn tổng hợp dữ liệu lịch sử theo yêu cầu từ bảng điều khiển
- [ ] D. Cấp phát chứng chỉ số TLS cho từng cảm biến trước khi thiết bị khởi động

> **Giải thích:** Luồng `Data Push` đưa dữ liệu mới tới `Rules Engine` ngay khi phát sinh để kích hoạt hành động theo ngưỡng, thay vì chờ truy vấn sau.
> - **A (Sai):** Lưu trữ dài hạn thuộc về lớp kho dữ liệu phục vụ truy vết và phân tích hậu kiểm.
> - **B (Đúng):** `Rules Engine` tiếp nhận sự kiện đẩy tới theo thời gian thực để đối chiếu điều kiện và gửi cảnh báo hoặc lệnh phản hồi.
> - **C (Sai):** Truy vấn theo yêu cầu từ kho lưu trữ thuộc luồng `Data Pull`, không phải xử lý đẩy trực tiếp.
> - **D (Sai):** Cấp phát chứng chỉ bảo mật thuộc quy trình quản lý danh tính thiết bị lúc đăng ký.

---

### Câu 22
Khi triển khai hệ thống kiểm kê pallet hàng hóa tự động trong kho rộng mà cần đọc đồng thời nhiều thẻ ở cự ly vài mét không cần nguồn pin trên thẻ, công nghệ nào phù hợp nhất?

- [ ] A. Cáp truyền dữ liệu `UART` nối trực tiếp từ cổng đọc tới từng kiện hàng
- [ ] B. Thẻ `NFC` dải tần `13.56 MHz` đặt cách đầu đọc tối đa khoảng vài chục mét
- [x] <span style="color: red;">**C. Thẻ `RFID` thụ động dải tần `UHF` cho tầm đọc xa và tốc độ quét nhiều thẻ**</span>
- [ ] D. Thẻ từ tính đọc bằng đầu quét tiếp xúc trượt trực tiếp qua bề mặt khe từ

> **Giải thích:** `RFID` thụ động băng tần `UHF` không cần pin trên thẻ nhưng đạt tầm đọc nhiều mét và hỗ trợ chống xung đột để quét hàng loạt.
> - **A (Sai):** Kết nối dây `UART` không khả thi cho việc di chuyển và nhận diện tự động hàng trăm pallet.
> - **B (Sai):** `NFC` ở `13.56 MHz` chỉ hoạt động ở cự ly rất ngắn dưới `0.2 m`, không quét được pallet từ xa.
> - **C (Đúng):** `UHF RFID` thu năng lượng từ sóng cao tần của đầu đọc để phản hồi tầm xa và đọc nhiều thẻ cùng lúc.
> - **D (Sai):** Thẻ từ tiếp xúc đòi hỏi quẹt sát từng thẻ một, không thể đọc đồng loạt từ xa.

---

### Câu 23
Vì sao giao tiếp thanh toán không chạm và mở khóa cửa bằng `NFC` ở tần số `13.56 MHz` lại giới hạn cự ly hoạt động dưới `0.2 m`?

- [ ] A. Vì giao thức `NFC` bắt buộc đi qua máy chủ đám mây trước khi trao đổi bit đầu
- [ ] B. Vì `NFC` phải truyền luồng video xác thực độ phân giải cao ở mỗi lần chạm
- [ ] C. Vì băng tần `13.56 MHz` bị nhiễu hoàn toàn bởi ánh sáng mặt trời ngoài trời
- [x] <span style="color: red;">**D. Vì `NFC` sử dụng ghép nối từ trường cận vùng giúp giảm nguy cơ nghe lén từ xa**</span>

> **Giải thích:** Cự ly siêu ngắn dưới `0.2 m` xuất phát từ nguyên lý ghép nối cảm ứng từ trường cận vùng, đồng thời tạo lớp bảo vệ chủ động khi người dùng chủ ý đưa thẻ sát đầu đọc.
> - **A (Sai):** `NFC` trao đổi trực tiếp điểm-điểm giữa đầu đọc và thẻ mà không cần kết nối đám mây.
> - **B (Sai):** `NFC` chỉ trao đổi lượng dữ liệu định danh rất nhỏ ở tốc độ vài trăm kbps.
> - **C (Sai):** Sóng vô tuyến `13.56 MHz` không bị ánh sáng nhìn thấy gây nhiễu trực tiếp.
> - **D (Đúng):** Ghép nối cảm ứng từ suy giảm nhanh theo khoảng cách, vừa bảo đảm tính chủ ý của thao tác chạm vừa hạn chế thu trộm từ xa.

---

### Câu 24
Khi thiết kế vòng đeo tay đo nhịp tim truyền vài chục byte dữ liệu định kỳ sang điện thoại thông minh trong phạm vi phòng, lựa chọn `BLE` thay vì `Wi-Fi` mang lại lợi thế chính nào?

- [ ] A. Đạt tốc độ truyền tải hàng trăm megabit mỗi giây cho các luồng dữ liệu lớn
- [ ] B. Kết nối trực tiếp lên mạng diện rộng viễn thông mà không cần thiết bị trung gian
- [x] <span style="color: red;">**C. Giảm mạnh mức tiêu thụ năng lượng nhờ chu kỳ truyền ngắn và ngủ nhanh**</span>
- [ ] D. Cho phép cấp nguồn điện xoay chiều trực tiếp qua sóng mang không dây ở tầm xa

> **Giải thích:** `BLE` được tối ưu cho gói dữ liệu nhỏ, thời gian đánh thức phát ngắn và dòng ngủ thấp, lý tưởng cho thiết bị chạy pin cúc áo.
> - **A (Sai):** Băng thông cao hàng trăm Mbps là thế mạnh của `Wi-Fi`, không phải mục tiêu thiết kế của `BLE`.
> - **B (Sai):** `BLE` thuộc nhóm `PAN` tầm ngắn nên vẫn cần điện thoại hoặc `Gateway` chuyển tiếp lên Internet.
> - **C (Đúng):** `BLE` rút ngắn thời gian bật thu phát xuống mức mili-giây nên kéo dài tuổi thọ pin đáng kể so với `Wi-Fi`.
> - **D (Sai):** Sóng mang `BLE` truyền dữ liệu công suất miliwatt, không dùng cấp nguồn xoay chiều tầm xa.

---

### Câu 25
Trong ngôi nhà có mật độ router `Wi-Fi` dày đặc ở băng tần `2.4 GHz`, chuẩn nhà thông minh `Z-Wave` thường giảm được xung đột kênh tốt hơn `Zigbee` nhờ đặc điểm vật lý nào?

- [x] <span style="color: red;">**A. Sử dụng băng tần `Sub-GHz` tách biệt khỏi dải `2.4 GHz` và xuyên tường tốt**</span>
- [ ] B. Hoạt động ở dải tần `60 GHz` cho phép xuyên qua nhiều tầng bê tông cốt thép
- [ ] C. Truyền tín hiệu điều khiển qua đường dây cáp đồng trục truyền hình cáp sẵn có
- [ ] D. Chỉ dùng một kênh cố định dùng chung với mọi thiết bị Bluetooth xung quanh

> **Giải thích:** `Z-Wave` vận hành ở dải tần `Sub-GHz` nên tránh nhiễu chéo với `Wi-Fi` và `Bluetooth` tại `2.4 GHz`, đồng thời ít suy hao qua tường.
> - **A (Đúng):** Tần số `Sub-GHz` ít chồng lấn phổ với mạng `Wi-Fi` trong nhà và có khả năng đâm xuyên vật cản tốt hơn.
> - **B (Sai):** Tần số `60 GHz` suy hao rất mạnh qua vật cản, không phải băng tần của `Z-Wave`.
> - **C (Sai):** `Z-Wave` là giao thức vô tuyến không dây chứ không truyền qua cáp đồng trục.
> - **D (Sai):** `Bluetooth` chạy ở `2.4 GHz`; dùng chung kênh đó sẽ làm tăng nhiễu thay vì giảm.

---

### Câu 26
Tại sao cấu trúc mạng lưới `Mesh` của chuẩn `Zigbee` trên nền `IEEE 802.15.4` phù hợp để triển khai hệ thống chiếu sáng thông minh trong tòa nhà nhiều tầng?

- [ ] A. Các gói tin `Zigbee` được truyền trực tiếp bằng giao thức `HTTP/2` trên nền cáp quang
- [ ] B. Từng bóng đèn kết nối trực tiếp tới vệ tinh viễn thông mà không cần bộ điều phối
- [ ] C. Mạng `Zigbee` không giới hạn công suất phát tới hàng chục watt cho từng nút cảm biến
- [x] <span style="color: red;">**D. Mỗi đèn cấp nguồn trực tiếp có thể đóng vai trò nút định tuyến chuyển tiếp gói tin**</span>

> **Giải thích:** Trong topo `Mesh`, các nút bộ định tuyến (như bóng đèn có nguồn lưới) chuyển tiếp gói tin nhiều chặng và tự tìm đường thay thế khi một nút hỏng.
> - **A (Sai):** `Zigbee` chạy ngăn xếp riêng trên lớp `IEEE 802.15.4`, không dùng `HTTP/2` qua cáp quang.
> - **B (Sai):** `Zigbee` là mạng tầm ngắn cục bộ cần thiết bị điều phối `Coordinator`, không kết nối vệ tinh.
> - **C (Sai):** Thiết bị `Zigbee` phát công suất thấp cỡ miliwatt để tiết kiệm năng lượng và giảm nhiễu.
> - **D (Đúng):** Khả năng chuyển tiếp nhiều chặng mở rộng vùng phủ sóng toàn tòa nhà dù công suất phát mỗi nút nhỏ.

---

### Câu 27
Công nghệ truyền thông qua đường dây điện `PLC` thường được áp dụng trong hạ tầng đo đếm điện thông minh vì lý do gì, nhưng lại gặp hạn chế nào?

- [ ] A. Đạt tốc độ ổn định ngang cáp quang lõi đơn nhưng đòi hỏi kéo thêm dây mạng riêng
- [x] <span style="color: red;">**B. Tận dụng hạ tầng dây dẫn điện sẵn có nhưng dễ bị ảnh hưởng bởi nhiễu tải điện**</span>
- [ ] C. Hoạt động tốt qua sóng vô tuyến tự do nhưng không truyền được bên trong đường dây
- [ ] D. Truyền xuyên qua mọi máy biến áp trung thế mà không cần thiết bị lặp hay cầu nối

> **Giải thích:** `PLC` điều chế dữ liệu lên chính lưới điện nên không tốn chi phí kéo cáp tín hiệu mới, song kênh truyền chịu nhiễu đóng cắt tải và suy hao qua máy biến áp.
> - **A (Sai):** `PLC` tận dụng dây điện hiện hữu thay vì kéo cáp mạng riêng và tốc độ thực tế thấp hơn cáp quang.
> - **B (Đúng):** Lưới điện vốn thiết kế cho truyền tải năng lượng 50/60 Hz nên sinh nhiễu cao tần lớn khi động cơ hoặc bộ nguồn chuyển mạch hoạt động.
> - **C (Sai):** `PLC` truyền dẫn hữu tuyến trên dây dẫn điện chứ không phải giao tiếp vô tuyến.
> - **D (Sai):** Cuộn dây máy biến áp chặn mạnh tín hiệu cao tần của `PLC`, thường cần bộ ghép nối hoặc trạm tập trung cục bộ.

---

### Câu 28
Trong lộ trình mạng di động cho IoT, thông số `9.6 kbps` của công nghệ `GSM` gắn với chế độ truyền nào và vì sao các hệ thống hiện đại thường chuyển sang `NB-IoT` hoặc `4G LTE`?

- [ ] A. Tốc độ tối đa của `4G LTE` khi phát video nên chuyển sang `NB-IoT` để tăng băng thông
- [ ] B. Băng thông dành riêng cho mạng `Wi-Fi` gia đình khi kết hợp với định tuyến `IPv6`
- [x] <span style="color: red;">**C. Tốc độ truyền dữ liệu chuyển mạch kênh `CSD` của `GSM` 2G đã cũ và băng thông hẹp**</span>
- [ ] D. Tốc độ chuẩn của cổng nối tiếp `SPI` bên trong các mô-đun sim viễn thông hiện đại

> **Giải thích:** Con số `9.6 kbps` thuộc dịch vụ dữ liệu chuyển mạch kênh `CSD` trên mạng `GSM` 2G truyền thống (băng tần EU `900/1800 MHz` và US `850/1900 MHz`), nay được thay thế bằng `GPRS`, `4G LTE` hoặc mạng diện rộng công suất thấp `NB-IoT`/`LTE-M`.
> - **A (Sai):** `4G LTE` đạt tốc độ hàng chục đến hàng trăm Mbps, còn `NB-IoT` tối ưu cho gói tin nhỏ tiết kiệm pin chứ không tăng băng thông.
> - **B (Sai):** `9.6 kbps` và băng tần `850/900/1800/1900 MHz` là đặc trưng của mạng di động `GSM`, không phải `Wi-Fi`.
> - **C (Đúng):** `GSM` 2G `CSD` có tốc độ rất thấp và đang dần tắt sóng, nên thiết bị thực tế chuyển sang `NB-IoT` tiết kiệm pin hoặc `4G LTE` băng thông cao.
> - **D (Sai):** Giao tiếp `SPI` nội bộ chạy ở tốc độ cỡ MHz, hoàn toàn khác tốc độ kênh vô tuyến `CSD`.

---

### Câu 29
Lớp thích ứng `6LoWPAN` giải quyết rào cản kỹ thuật nào khi đưa giao thức `IPv6` xuống chạy trên các nút cảm biến dùng mạng `IEEE 802.15.4`?

- [ ] A. Biến đổi mọi kết nối `UDP` thành phiên truyền tải tệp lớn qua giao thức `FTP`
- [ ] B. Chuyển đổi địa chỉ vật lý MAC 48-bit thành tên miền văn bản dài không giới hạn
- [ ] C. Tăng kích thước pin vật lý của cảm biến thông qua thuật toán điều chế sóng mang
- [x] <span style="color: red;">**D. Nén phần tiêu đề và phân mảnh gói `IPv6` để vừa khung truyền tối đa 127 byte**</span>

> **Giải thích:** `IPv6` yêu cầu gói MTU tối thiểu 1280 byte trong khi khung `IEEE 802.15.4` chỉ dài tối đa 127 byte, nên `6LoWPAN` phải nén header và hỗ trợ phân mảnh.
> - **A (Sai):** `6LoWPAN` tối ưu cho truyền gói tin nhẹ trên `UDP`, không chuyển đổi sang `FTP`.
> - **B (Sai):** Không có cơ chế đổi địa chỉ MAC thành tên miền văn bản dài trong `6LoWPAN`.
> - **C (Sai):** Giao thức lớp mạng không thể thay đổi dung lượng phần cứng của viên pin.
> - **D (Đúng):** `6LoWPAN` rút gọn tiêu đề `IPv6`/`UDP` lặp lại và tách gói lớn thành các mảnh nhỏ vừa khung `802.15.4`.

---

### Câu 30
Khi thiết kế một nút cảm biến đo nhiệt độ đất gửi bản tin tuần tự mỗi giờ bằng pin cúc áo, vì sao giao thức tầng ứng dụng chạy trên `UDP` thường giúp tiết kiệm năng lượng hơn `TCP`?

- [ ] A. `UDP` tự động mã hóa đường truyền bằng phần cứng mà không cần trao đổi khóa
- [x] <span style="color: red;">**B. `UDP` không cần bắt tay ba bước thiết lập kết nối và truyền lại tiêu đề điều khiển**</span>
- [ ] C. `UDP` tăng công suất phát sóng vô tuyến để bảo đảm gói tin luôn tới đích một lần
- [ ] D. `UDP` lưu trữ bản sao dữ liệu trên bộ nhớ đệm của trạm phát sóng viễn thông

> **Giải thích:** `TCP` tiêu tốn thêm gói tin bắt tay 3 bước, xác nhận ACK và đóng phiên, khiến mô-đun vô tuyến phải thức lâu hơn so với gửi datagram `UDP`.
> - **A (Sai):** `UDP` không tích hợp sẵn mã hóa; muốn bảo mật cần lớp `DTLS` phía trên.
> - **B (Đúng):** Thiết bị chỉ cần thức dậy, gửi thẳng gói `UDP` rồi quay lại ngủ sâu, giảm đáng kể thời gian bật bộ thu phát.
> - **C (Sai):** Giao thức tầng giao vận không tự tăng công suất phát và `UDP` cũng không bảo đảm gói luôn tới đích.
> - **D (Sai):** Trạm phát sóng chuyển tiếp gói tin chứ không giữ bản sao lưu ứng dụng cho `UDP`.

---

### Câu 31
Trong nhóm bốn giao thức ứng dụng phổ biến gồm `CoAP`, `MQTT`, `RESTful HTTP` và `XMPP`, giao thức nào được thiết kế chạy trên `UDP` kết hợp mô hình yêu cầu và phản hồi nhẹ?

- [ ] A. `MQTT`
- [ ] B. `RESTful HTTP`
- [x] <span style="color: red;">**C. `CoAP`**</span>
- [ ] D. `XMPP`

> **Giải thích:** `CoAP` mang ngữ nghĩa REST tương đồng `HTTP` nhưng dùng định dạng nhị phân gọn nhẹ và truyền trên nền `UDP` cho thiết bị hạn chế tài nguyên.
> - **A (Sai):** `MQTT` tiêu chuẩn vận hành trên nền `TCP` theo mô hình `Publish/Subscribe`.
> - **B (Sai):** `RESTful HTTP` (HTTP/1.1) chạy trên `TCP` với tiêu đề văn bản nặng hơn `CoAP`.
> - **C (Đúng):** `CoAP` chạy trên `UDP`, hỗ trợ `GET`/`POST`/`PUT`/`DELETE` cùng cơ chế tin nhắn xác nhận CON/NON gọn nhẹ.
> - **D (Sai):** `XMPP` chạy trên `TCP` và trao đổi bản tin theo cấu trúc XML.

---

### Câu 32
Vì sao giao thức `XMPP` thường kém phù hợp hơn `MQTT` hoặc `CoAP` khi triển khai trực tiếp trên các vi điều khiển 8-bit bộ nhớ nhỏ chạy bằng pin?

- [x] <span style="color: red;">**A. Vì `XMPP` chạy trên `TCP` và sử dụng định dạng `XML` khá rườm rà để phân tích cú pháp**</span>
- [ ] B. Vì `XMPP` chỉ hỗ trợ truyền dữ liệu âm thanh thời gian thực chứ không gửi được số liệu
- [ ] C. Vì `XMPP` yêu cầu mạng lưới cục bộ phải dùng hệ thống địa chỉ `IPv6` thuần túy
- [ ] D. Vì `XMPP` cấm thiết bị biên gửi bản tin vượt quá tần suất một gói mỗi ngày

> **Giải thích:** Luồng dữ liệu `XML` của `XMPP` làm tăng kích thước gói tin, tốn RAM phân tích cú pháp và kéo dài thời gian truyền trên `TCP`.
> - **A (Đúng):** Thẻ mở đóng của `XML` tạo overhead lớn và bộ phân tích `XML` tiêu tốn tài nguyên bộ nhớ trên `MCU` nhỏ.
> - **B (Sai):** `XMPP` là giao thức nhắn tin tức thời văn bản có khả năng mở rộng cho dữ liệu có cấu trúc.
> - **C (Sai):** `XMPP` hoạt động bình thường trên cả mạng `IPv4` và `IPv6`.
> - **D (Sai):** `XMPP` không có quy định giới hạn tần suất gửi một gói mỗi ngày.

---

### Câu 33
Khi thiết kế dịch vụ `RESTful HTTP` cho phép thiết bị IoT cập nhật cấu hình ngưỡng cảnh báo, phương thức nào mang tính `Idempotent` để khi gửi lặp lại cùng một yêu cầu do mất phản hồi vẫn cho trạng thái đích giống nhau?

- [ ] A. `POST` dùng để tạo mới bản ghi sự kiện nhật ký liên tục
- [ ] B. `POST` kèm giá trị cộng dồn bộ đếm mỗi lần nhận bản tin
- [ ] C. `CONNECT` dùng để mở đường hầm chuyển tiếp lưu lượng mã hóa
- [x] <span style="color: red;">**D. `PUT` dùng để ghi đè trạng thái cấu hình của tài nguyên xác định**</span>

> **Giải thích:** Theo chuẩn `REST`, `PUT` đặt trạng thái xác định cho tài nguyên cụ thể nên gọi lặp lại nhiều lần với cùng nội dung vẫn tạo kết quả cuối như gọi một lần.
> - **A (Sai):** `POST` tạo mới tài nguyên mỗi lần gọi nên gửi lại do mạng chập chờn dễ sinh bản ghi trùng.
> - **B (Sai):** Phép cộng dồn bộ đếm làm trạng thái thay đổi sau mỗi lần gọi nên không có tính `Idempotent`.
> - **C (Sai):** `CONNECT` thiết lập kết nối tunnel HTTP proxy chứ không cập nhật tài nguyên nghiệp vụ.
> - **D (Đúng):** `PUT` có tính `Idempotent`, phù hợp cho thiết bị thử gửi lại yêu cầu cập nhật trạng thái đích khi phản hồi bị mất.

---

### Câu 34
Ứng dụng di động điều khiển đèn thông minh dùng kỹ thuật `HTTP` polling gửi `GET` mỗi giây lên máy chủ ngay cả khi trạng thái không đổi. Nhược điểm kỹ thuật lớn nhất của cách làm này là gì?

- [ ] A. Khiến cơ sở dữ liệu phía máy chủ xóa toàn bộ bảng lịch sử trạng thái cũ
- [ ] B. Làm cho giao thức `HTTP` tự động chuyển đổi sang mô hình truyền đa hướng không dây
- [x] <span style="color: red;">**C. Gây lãng phí băng thông, tiêu tốn pin và tạo tải yêu cầu rỗng lớn cho máy chủ**</span>
- [ ] D. Vô hiệu hóa hoàn toàn khả năng mã hóa đường truyền của giao thức `TLS`

> **Giải thích:** Polling định kỳ liên tục tiêu tốn tài nguyên kết nối và pin ngay cả lúc hệ thống nhàn rỗi; nên thay bằng đẩy sự kiện qua `MQTT` hoặc WebSocket.
> - **A (Sai):** Yêu cầu `GET` chỉ đọc trạng thái chứ không xóa dữ liệu trong cơ sở dữ liệu.
> - **B (Sai):** Polling không làm thay đổi cơ chế giao vận đơn hướng của `HTTP`.
> - **C (Đúng):** Phần lớn các lượt hỏi thăm trả về không có thay đổi mới nhưng vẫn tiêu tốn `TCP`/`HTTP` header và tài nguyên xử lý.
> - **D (Sai):** Tần suất gọi `HTTP` không làm mất khả năng sử dụng `TLS`.

---

### Câu 35
Trong mô hình `Publish/Subscribe` của `MQTT`, sự tách rời giữa `Publisher` và `Subscriber` thông qua `Broker` thể hiện rõ nhất ở điểm nào?

- [ ] A. Bên gửi và bên nhận bắt buộc sử dụng cùng ngôn ngữ lập trình và hệ điều hành giống nhau
- [x] <span style="color: red;">**B. Bên gửi không cần biết địa chỉ `IP` hay số lượng bên nhận đang lắng nghe cùng `Topic`**</span>
- [ ] C. Mọi thiết bị cảm biến phải mở một cổng `TCP` công khai trên mạng Internet để chờ kết nối
- [ ] D. Dữ liệu chỉ được gửi duy nhất tới một bên nhận tại một thời điểm trước khi xóa bỏ

> **Giải thích:** `Broker` đứng giữa định tuyến bản tin theo tên `Topic`, giúp tách rời không gian, thời gian và đồng bộ giữa các thiết bị.
> - **A (Sai):** `MQTT` là chuẩn giao thức mạng độc lập nền tảng, cho phép C++ trên `ESP32` giao tiếp mượt với Java hoặc Python trên máy chủ.
> - **B (Đúng):** `Publisher` chỉ đẩy bản tin kèm `Topic` tới `Broker`; việc phân phối tới một hoặc hàng nghìn `Subscriber` do `Broker` đảm nhiệm.
> - **C (Sai):** Thiết bị chỉ cần tạo kết nối chủ động đi ra tới `Broker`, tránh phải mở cổng lắng nghe công khai.
> - **D (Sai):** `Broker` có thể nhân bản một bản tin phát tới đồng thời nhiều `Subscriber` đã đăng ký `Topic` đó.

---

### Câu 36
Một dịch vụ giám sát đăng ký nhận tin theo mẫu `Topic` là `factory/+/temp` trong `MQTT`. Bản tin gửi tới `Topic` nào dưới đây sẽ khớp với bộ lọc đăng ký này?

- [ ] A. `factory/line1/sensor2/temp`
- [ ] B. `factory/line1/temp/celsius`
- [ ] C. `factory/temp`
- [x] <span style="color: red;">**D. `factory/line1/temp`**</span>

> **Giải thích:** `Wildcard` dấu `+` khớp đúng một cấp phân tầng duy nhất trong `Topic`, còn `#` khớp nhiều cấp ở vị trí cuối.
> - **A (Sai):** Giữa `factory` và `temp` có hai cấp (`line1` và `sensor2`), vượt quá phạm vi một cấp của `+`.
> - **B (Sai):** Có thêm cấp `celsius` phía sau `temp` nên không khớp vì mẫu không kết thúc bằng `#`.
> - **C (Sai):** Thiếu cấp trung gian giữa `factory` và `temp` nên không khớp mẫu ba cấp.
> - **D (Đúng):** `line1` khớp đúng vào vị trí một cấp của `+` giữa `factory` và `temp`.

---

### Câu 37
Phát biểu nào phản ánh chính xác nhất hành vi truyền tin của mức chất lượng dịch vụ `QoS 0` trong giao thức `MQTT`?

- [x] <span style="color: red;">**A. Tầng `MQTT` không gửi gói xác nhận nhận tin; độ tin cậy phụ thuộc phiên `TCP` hiện tại và mất tin nếu rớt kết nối**</span>
- [ ] B. `Broker` luôn lưu bản tin trên ổ cứng và gửi lại liên tục tới khi `Subscriber` xác nhận `PUBCOMP`
- [ ] C. Giao thức bảo đảm bản tin tới đích đúng một lần duy nhất ngay cả khi thiết bị mất mạng nhiều giờ
- [ ] D. `MQTT` tự động chuyển kết nối sang giao thức `UDP` để phát quảng bá không cần bắt tay với `Broker`

> **Giải thích:** `QoS 0` tuân theo cơ chế gửi một lần không xác nhận ở tầng `MQTT`; `TCP` chỉ bảo đảm trong khung kết nối đang sống chứ không khôi phục tin đã rơi khi đứt phiên.
> - **A (Đúng):** Ở mức `QoS 0`, bên gửi phát gói `PUBLISH` một lần và xóa ngay mà không chờ `PUBACK` từ tầng `MQTT`.
> - **B (Sai):** Bắt tay 4 bước với gói `PUBCOMP` là đặc trưng của mức `QoS 2`, không phải `QoS 0`.
> - **C (Sai):** Đảm bảo giao đúng một lần kể cả qua gián đoạn mạng đòi hỏi cơ chế lưu trạng thái phiên và `QoS 2`.
> - **D (Sai):** `MQTT` chuẩn vẫn chạy trên phiên `TCP` dù ở mức `QoS 0`; bản chạy trên `UDP` là biến thể `MQTT-SN`.

---

### Câu 38
So sánh trực tiếp giữa mức `QoS 1` và `QoS 2` trong `MQTT`, vì sao hệ thống đếm tiền hoặc kích hoạt giao dịch nhạy cảm tránh dùng `QoS 1` nếu bên nhận chưa xử lý chống trùng lặp?

- [ ] A. Vì `QoS 1` chỉ cho phép bên nhận đọc dữ liệu theo chu kỳ mỗi giờ một lần theo mặc định
- [ ] B. Vì `QoS 1` tự động xóa toàn bộ nội dung `Topic` nếu kích thước tải tin lớn hơn 64 byte
- [x] <span style="color: red;">**C. Vì `QoS 1` bảo đảm giao ít nhất một lần nhưng có thể phát sinh bản tin trùng lặp khi mất gói `PUBACK`**</span>
- [ ] D. Vì `QoS 1` không hỗ trợ kết nối qua cổng bảo mật `TLS` ở mọi phiên bản `Broker`

> **Giải thích:** `QoS 1` sử dụng cặp `PUBLISH`/`PUBACK`; nếu `PUBACK` bị thất lạc trên đường về, bên gửi phát lại khiến bên nhận có thể nhận bản tin hai lần.
> - **A (Sai):** Bản tin `QoS 1` được chuyển tiếp ngay lập tức theo sự kiện chứ không chờ theo chu kỳ giờ.
> - **B (Sai):** Kích thước tải tin tối đa của `MQTT` tới hàng trăm megabyte theo chuẩn, không giới hạn ở 64 byte.
> - **C (Đúng):** `QoS 1` đánh đổi khả năng nhận trùng lặp để giữ chi phí thấp hơn 4 bước bắt tay `PUBREC`/`PUBREL`/`PUBCOMP` của `QoS 2`.
> - **D (Sai):** Mọi mức `QoS` đều chạy bình thường bên trong kết nối mã hóa `TLS`.

---

### Câu 39
Sự khác biệt về thời điểm gửi giữa cờ `Retained Message` và cơ chế `Last Will and Testament (LWT)` trên `MQTT Broker` là gì?

- [ ] A. `Retained Message` chỉ chạy ở mức `QoS 2`, còn `LWT` tự động nén toàn bộ nhật ký hệ thống trước khi tắt nguồn thiết bị
- [x] <span style="color: red;">**B. `Retained Message` gửi bản tin mới nhất cho `Subscriber` vừa kết nối, còn `LWT` phát cảnh báo khi `Publisher` mất kết nối đột ngột**</span>
- [ ] C. `LWT` lưu trữ cấu hình mặc định cho mọi `Subscriber` mới, còn `Retained Message` ép `Broker` khởi động lại theo chu kỳ
- [ ] D. Cả hai cơ chế đều chỉ gửi bản tin thông báo khi thiết bị chủ động gọi lệnh ngắt kết nối `DISCONNECT` hợp lệ

> **Giải thích:** `Retained Message` lưu lại trạng thái gần nhất của `Topic`, trong khi `LWT` được `Broker` phát thay mặt thiết bị khi thiết bị rớt mạng bất thường quá thời hạn `Keep-Alive`.
> - **A (Sai):** `Retained Message` dùng được với mọi mức `QoS` và `LWT` là một gói tin khai báo sẵn lúc `CONNECT` chứ không nén nhật ký.
> - **B (Đúng):** `Retained` giúp người dùng mới thấy ngay trạng thái hiện tại mà không chờ lần gửi kế tiếp, còn `LWT` báo sự cố mất kết nối ngoài ý muốn.
> - **C (Sai):** Mô tả này đảo ngược vai trò của `Retained Message` và `LWT`.
> - **D (Sai):** Khi thiết bị gửi gói `DISCONNECT` hợp lệ để ngắt kết nối chủ động, `Broker` sẽ hủy bản tin `LWT` thay vì phát đi.

---

### Câu 40
Trong kiến trúc định tuyến bản tin của `AMQP` (ví dụ trên `RabbitMQ`), `Producer` gửi bản tin tới thành phần nào trước khi bản tin được chuyển vào hàng đợi `Queue`?

- [x] <span style="color: red;">**A. Gửi tới một `Exchange` để đối chiếu quy tắc `Binding` và `Routing Key`**</span>
- [ ] B. Gửi trực tiếp vào tệp cấu hình của từng `Consumer` đang kết nối
- [ ] C. Gửi qua giao thức `CoAP` sang cổng `UDP` mặc định của cơ sở dữ liệu
- [ ] D. Gửi thẳng vào `Dead-letter` nhằm bỏ qua bước kiểm tra hàng đợi đích

> **Giải thích:** Luồng `AMQP` chuẩn đi qua `Producer` -> `Exchange` -> quy tắc `Binding`/`Routing Key` -> `Queue` -> `Consumer`.
> - **A (Đúng):** `Exchange` nhận bản tin từ `Producer` rồi định tuyến vào một hoặc nhiều `Queue` phù hợp dựa trên cấu hình `Binding`.
> - **B (Sai):** `Producer` không kết nối trực tiếp tới `Consumer`, giúp tách rời hai đầu hệ thống.
> - **C (Sai):** `AMQP` chạy luồng định tuyến nội bộ trên `Broker` của mình chứ không chuyển qua `CoAP`.
> - **D (Sai):** `Dead-letter` chỉ nhận bản tin hết hạn hoặc bị từ chối, không phải điểm tiếp nhận đầu vào thông thường.

---

### Câu 41
Khi một dịch vụ cảnh báo cần phát đồng thời cùng một thông điệp mất điện khẩn cấp tới ba hàng đợi riêng biệt (gửi email, lưu log, đẩy app) mà không cần kiểm tra `Routing Key`, nên chọn loại `Exchange` nào trong `AMQP`?

- [ ] A. `direct`
- [ ] B. `headers`
- [ ] C. `topic`
- [x] <span style="color: red;">**D. `fanout`**</span>

> **Giải thích:** `fanout` nhân bản và đẩy bản tin tới toàn bộ các `Queue` đã gắn `Binding` với `Exchange` đó bất chấp `Routing Key`.
> - **A (Sai):** `direct` định tuyến dựa trên sự trùng khớp chính xác giữa `Routing Key` của tin nhắn và khóa gắn kết.
> - **B (Sai):** `headers` dựa trên thuộc tính cặp khóa-giá trị trong phần tiêu đề bản tin thay vì bỏ qua lọc.
> - **C (Sai):** `topic` so khớp mẫu `Routing Key` theo ký tự đại diện phân cách bằng dấu chấm.
> - **D (Đúng):** `fanout` phát quảng bá bản tin tới mọi hàng đợi đang liên kết, phù hợp mô hình nhiều dịch vụ cùng xử lý một sự kiện.

---

### Câu 42
Sự khác biệt về ký tự đại diện giữa lọc `Topic` trong `MQTT` và so khớp `Routing Key` tại `topic Exchange` của `AMQP` là gì?

- [ ] A. `AMQP` sử dụng dấu `?` cho mọi cấp lồng nhau, còn `MQTT` dùng dấu `;` để phân tách tên nhánh
- [ ] B. `MQTT` chỉ cho phép định tuyến theo số nguyên 16-bit, còn `AMQP` chỉ dùng biểu thức chính quy đầy đủ
- [x] <span style="color: red;">**C. `MQTT` phân tách cấp bằng dấu `/` với `+` và `#`, còn `AMQP` phân tách từ bằng dấu `.` với `*` và `#`**</span>
- [ ] D. Cả hai giao thức đều bắt buộc đặt dấu `/` ở đầu mỗi khóa và cấm hoàn toàn ký tự đại diện nhiều cấp

> **Giải thích:** `MQTT` dùng dấu `/` chia cấp (`+` khớp một cấp, `#` khớp nhiều cấp cuối); `AMQP` `topic Exchange` dùng dấu `.` chia từ (`*` khớp đúng một từ, `#` khớp không hoặc nhiều từ).
> - **A (Sai):** Ký tự `?` và dấu `;` không phải chuẩn phân tách hoặc wildcard mặc định của `AMQP` hay `MQTT`.
> - **B (Sai):** Cả hai giao thức đều dùng chuỗi ký tự phân cấp và không bắt buộc viết biểu thức chính quy đầy đủ.
> - **C (Đúng):** Hiểu đúng cú pháp phân tách và ký tự đại diện giúp tránh cấu hình sai luật đăng ký khi cầu nối giữa `MQTT` và `AMQP`.
> - **D (Sai):** Cả `MQTT` và `AMQP` đều hỗ trợ ký tự đại diện `#` nhiều cấp và không bắt buộc mở đầu bằng dấu `/`.

---

### Câu 43
Trong `RabbitMQ` (`AMQP`), cơ chế `Default Exchange` (tên rỗng `""`) hoạt động theo quy tắc định tuyến ngầm định nào?

- [ ] A. Phát quảng bá bản tin tới toàn bộ mọi hàng đợi tồn tại trên máy chủ
- [x] <span style="color: red;">**B. Chuyển bản tin tới hàng đợi có tên trùng khớp với giá trị `Routing Key`**</span>
- [ ] C. Chặn toàn bộ bản tin chưa được gán tiêu đề tùy chỉnh trước khi lưu kho
- [ ] D. Chỉ chấp nhận các kết nối quản trị nội bộ thay vì nhận dữ liệu sản xuất

> **Giải thích:** `Default Exchange` là một `direct Exchange` dựng sẵn được gắn kết tự động với mọi `Queue` bằng tên của chính `Queue` đó làm khóa định tuyến.
> - **A (Sai):** Phát quảng bá tới tất cả hàng đợi là hành vi của `fanout Exchange`, không phải `Default Exchange`.
> - **B (Đúng):** Gửi tới `Default Exchange` với `Routing Key` bằng tên `Queue` là cách nhanh để đẩy tin vào một hàng đợi cụ thể.
> - **C (Sai):** `Default Exchange` thuộc loại `direct`, không kiểm tra thuộc tính `headers`.
> - **D (Sai):** Các ứng dụng sản xuất vẫn dùng `Default Exchange` cho mô hình hàng đợi công việc đơn giản.

---

### Câu 44
Một `Consumer` đọc dữ liệu từ `RabbitMQ` đang chạy chế độ `autoAck = true`. Nếu tiến trình `Consumer` bị tắt đột ngột trong lúc mới xử lý được một nửa tác vụ ghi vào cơ sở dữ liệu, điều gì xảy ra với bản tin đó?

- [x] <span style="color: red;">**A. Bản tin bị mất vì `Broker` đã xóa ngay khi đẩy xuống `Consumer`, cần chuyển sang `manualAck` để chống mất dữ liệu**</span>
- [ ] B. `Broker` tự động khôi phục giao dịch cơ sở dữ liệu và gửi bản tin sang máy chủ `DNS` dự phòng
- [ ] C. Bản tin luôn được giữ lại tự động trong bộ nhớ tạm của `Consumer` để chạy lại sau khi khởi động lại hệ điều hành
- [ ] D. `RabbitMQ` lập tức chuyển chế độ toàn bộ hàng đợi sang `fanout` để phát lại bản tin cho mọi dịch vụ khác

> **Giải thích:** Với `autoAck = true`, `RabbitMQ` coi như bản tin hoàn tất ngay khi rời mạng sang `Consumer`; bật `manualAck` giúp giữ tin trong `Queue` tới khi `Consumer` gửi `basicAck` sau khi xử lý xong.
> - **A (Đúng):** `manualAck` kết hợp cấu hình `durable` queue và `persistent` message giúp bảo toàn tác vụ chưa hoàn thành khi `Consumer` gặp sự cố.
> - **B (Sai):** `RabbitMQ` không quản lý giao dịch bên trong cơ sở dữ liệu ứng dụng và không định tuyến dữ liệu qua `DNS`.
> - **C (Sai):** Dữ liệu trong RAM của tiến trình `Consumer` bị mất ngay khi tiến trình tắt đột ngột.
> - **D (Sai):** Sự cố của một `Consumer` không tự thay đổi loại `Exchange` của hệ thống.

---

### Câu 45
Trong hệ thống IoT quy mô lớn, kiến trúc phổ biến thường đặt `MQTT` ở tầng giao tiếp với thiết bị biên còn `AMQP` ở tầng giao tiếp giữa các dịch vụ backend. Sự kết hợp này tận dụng ưu điểm nào của từng giao thức?

- [x] <span style="color: red;">**A. `MQTT` gọn nhẹ phù hợp vi điều khiển và mạng chập chờn, còn `AMQP` mạnh về định tuyến hàng đợi và độ tin cậy nghiệp vụ**</span>
- [ ] B. `MQTT` chuyên chạy truyền tệp đa phương tiện gigabyte, còn `AMQP` chuyên dùng bật tắt chân `GPIO` trực tiếp trên cảm biến
- [ ] C. `MQTT` không cần có máy chủ trung gian `Broker`, còn `AMQP` chạy trực tiếp trên dải tần vô tuyến `Sub-GHz` không cần `IP`
- [ ] D. Cả hai giao thức đều chỉ hỗ trợ truyền bản tin dạng `XML` đồng bộ theo cặp yêu cầu và phản hồi duy nhất

> **Giải thích:** Tiêu đề tối thiểu 2 byte và `LWT`/`Keep-Alive` giúp `MQTT` tối ưu cho thiết bị biên, còn các `Exchange`, `Dead-letter` và `manualAck` giúp `AMQP` xử lý tác vụ nghiệp vụ phức tạp ở backend.
> - **A (Đúng):** Phân vai đúng thế mạnh giúp tối ưu năng lượng và băng thông ở biên, đồng thời tăng khả năng chịu lỗi và điều phối ở lõi máy chủ.
> - **B (Sai):** `MQTT` hướng tới gói dữ liệu telemetry nhỏ nhẹ, còn `AMQP` không dùng điều khiển trực tiếp chân `GPIO` cảm biến.
> - **C (Sai):** Cả `MQTT` và `AMQP` đều sử dụng kiến trúc qua `Broker` trên nền ngăn xếp `TCP/IP`.
> - **D (Sai):** Cả hai đều là giao thức bất đồng bộ không ràng buộc định dạng `XML`.

---

### Câu 46
Trên bo mạch `Arduino Uno` sử dụng vi điều khiển `ATmega328`, nhóm chân `A0` đến `A5` thực hiện chức năng phần cứng mặc định nào khi đọc cảm biến?

- [x] <span style="color: red;">**A. Đo tín hiệu điện áp tương tự thông qua bộ chuyển đổi `ADC`**</span>
- [ ] B. Xuất trực tiếp điện áp tương tự thuần thông qua bộ chuyển đổi `DAC`
- [ ] C. Giao tiếp truyền nhận dữ liệu nối tiếp mặc định qua cổng `USB`
- [ ] D. Cung cấp xung đồng hồ nạp chương trình qua giao diện `ICSP`

> **Giải thích:** Sáu chân `A0`–`A5` trên `Arduino Uno` kết nối tới bộ ghép kênh của khối `ADC` 10-bit để đọc giá trị điện áp từ cảm biến tương tự.
> - **A (Đúng):** `analogRead()` số hóa điện áp đầu vào trên `A0`–`A5` thành giá trị nguyên từ 0 đến 1023.
> - **B (Sai):** Vi điều khiển `ATmega328` trên `Arduino Uno` không tích hợp bộ chuyển đổi `DAC` phần cứng.
> - **C (Sai):** Truyền thông `UART` nối với cầu `USB` dùng chân số `0` (`RX`) và `1` (`TX`), không phải `A0`–`A5`.
> - **D (Sai):** Cổng nạp `ICSP` nằm trên cụm header 6 chân riêng dùng giao thức `SPI`.

---

### Câu 47
Với điện áp tham chiếu mặc định 5V và độ phân giải `ADC` 10-bit trên `Arduino Uno`, nếu hàm `analogRead(A0)` trả về giá trị xấp xỉ `512` thì điện áp đo được tại chân `A0` gần giá trị nào nhất?

- [ ] A. 1.25 V
- [ ] B. 3.30 V
- [x] <span style="color: red;">**C. 2.50 V**</span>
- [ ] D. 5.00 V

> **Giải thích:** Bộ `ADC` 10-bit biểu diễn dải `0..5V` bằng `0..1023`, nên giá trị `512` tương ứng khoảng một nửa dải tham chiếu (`5 * 512 / 1023`).
> - **A (Sai):** Điện áp 1.25 V tương ứng khoảng một phần tư thang đo, tức giá trị `ADC` xấp xỉ `256`.
> - **B (Sai):** Điện áp 3.30 V trên thang tham chiếu 5V cho giá trị `ADC` khoảng `675`.
> - **C (Đúng):** Phép tính `(512 / 1023) * 5 V` cho kết quả xấp xỉ `2.50 V`.
> - **D (Sai):** Điện áp 5.00 V chạm ngưỡng cực đại của thang đo nên trả về `1023`.

---

### Câu 48
Trong cấu trúc chương trình chuẩn của `Arduino`, điểm khác biệt cốt lõi về vòng đời thực thi giữa hàm `setup()` và hàm `loop()` là gì?

- [ ] A. `setup()` chạy lặp theo ngắt định thời mỗi giây, còn `loop()` chỉ chạy khi nhấn nút đặt lại
- [x] <span style="color: red;">**B. `setup()` chạy một lần khi cấp nguồn để khởi tạo, còn `loop()` lặp lại liên tục ngay sau đó**</span>
- [ ] C. `setup()` chạy song song trên hai nhân CPU, còn `loop()` chỉ chạy khi thiết bị kết nối `Wi-Fi`
- [ ] D. `setup()` biên dịch mã máy trước khi nạp, còn `loop()` chạy trình thông dịch Python trên chip

> **Giải thích:** `setup()` thiết lập chế độ chân `pinMode`, tốc độ `Serial` hoặc cảm biến một lần lúc khởi động; `loop()` duy trì chu trình điều khiển chính liên tục.
> - **A (Sai):** Hàm khởi tạo không chạy theo chu kỳ mỗi giây mà chỉ chạy duy nhất một lần sau mỗi lần bật nguồn hoặc reset.
> - **B (Đúng):** Đây là cấu trúc thực thi siêu vòng lặp chuẩn giúp firmware khởi tạo tài nguyên một lần rồi liên tục đọc và xử lý tín hiệu.
> - **C (Sai):** `ATmega328` là chip đơn nhân và `Arduino Uno` không tích hợp sẵn bộ thu phát `Wi-Fi`.
> - **D (Sai):** Cả hai hàm đều được biên dịch sang mã máy C/C++ trước khi nạp vào bộ nhớ flash của vi điều khiển.

---

### Câu 49
Khác biệt vật lý quan trọng giữa lệnh `analogWrite()` trên các chân ký hiệu `~` của `Arduino Uno` và khối `DAC` tích hợp trên chân `GPIO25`/`GPIO26` của `ESP32` là gì?

- [ ] A. `analogWrite()` luôn xuất điện áp âm hai cực, còn `DAC` chỉ tạo sóng hình sin chuẩn 50 Hz
- [ ] B. `analogWrite()` truyền gói tin số qua `I2C`, còn `DAC` chỉ hoạt động như chân đọc ngõ vào
- [ ] C. `analogWrite()` điều chỉnh dòng điện tới 2 A, còn `DAC` chỉ kích được một đèn LED đơn
- [x] <span style="color: red;">**D. `analogWrite()` tạo xung vuông `PWM` thay đổi `Duty Cycle`, còn `DAC` xuất mức điện áp tương tự thực**</span>

> **Giải thích:** `Arduino Uno` không có `DAC` thực nên `analogWrite()` mô phỏng công suất trung bình bằng xung `PWM` bật tắt 0V/5V; `ESP32` có hai kênh `DAC` 8-bit xuất áp phẳng liên tục.
> - **A (Sai):** Chân `GPIO` trên cả hai vi điều khiển chỉ hoạt động với mức điện áp dương so với mass, không tự tạo điện áp âm.
> - **B (Sai):** `analogWrite()` không dùng giao thức `I2C` và `DAC` là khối ngõ ra tương tự chứ không phải ngõ vào.
> - **C (Sai):** Chân xuất tín hiệu trực tiếp của vi điều khiển chỉ chịu dòng cỡ miliampe, không cấp nổi dòng 2 A.
> - **D (Đúng):** Hiểu rõ `PWM` khác điện áp phẳng giúp tránh lỗi khi điều khiển mạch âm thanh hoặc mạch tham chiếu áp chuẩn.

---

### Câu 50
Khi gắn nút nhấn giữa chân số `2` của `Arduino` và cực `GND`, lập trình viên khai báo `pinMode(2, INPUT_PULLUP)`. Cách cấu hình này mang lại hai kết quả kỹ thuật nào?

- [ ] A. Cấp trực tiếp dòng 500 mA qua nút nhấn và đảo thành mức `HIGH` khi nối xuống `GND`
- [x] <span style="color: red;">**B. Tránh trạng thái `Floating Pin` nhiễu ngẫu nhiên và đọc mức `LOW` khi nút được nhấn**</span>
- [ ] C. Kích hoạt bộ chuyển đổi `ADC` 12-bit trên chân số `2` và vô hiệu hóa mọi ngắt ngoài
- [ ] D. Tự động chống dội phím bằng tụ phần cứng và giữ mức `LOW` ngay cả khi nhả nút

> **Giải thích:** Điện trở kéo lên nội bộ giữ chân ở mức `HIGH` ổn định khi hở mạch (loại bỏ `Floating Pin`) và chuyển sang mức `LOW` khi nút đóng nối chân xuống `GND`.
> - **A (Sai):** Khi nối xuống `GND` thì điện áp tại chân là `0V` (`LOW`), không thể là `HIGH`, và trở nội chỉ cho dòng microampe.
> - **B (Đúng):** Trở kéo nội bộ khoảng vài chục kilo-ohm ngăn nhiễu điện từ làm nhảy giá trị đọc, còn thao tác nối `GND` kéo mức điện áp về `LOW`.
> - **C (Sai):** Chân số `2` trên `Arduino Uno` là chân số và hỗ trợ ngắt ngoài chứ không có `ADC` 12-bit.
> - **D (Sai):** `INPUT_PULLUP` chỉ giữ mức `HIGH` khi nhả nút và không tự thực hiện lọc dội phím thời gian.

---

### Câu 51
Khi đang dùng `Serial.print()` gửi dữ liệu gỡ lỗi lên máy tính qua cổng `USB` trên `Arduino Uno`, vì sao việc gắn thêm mô-đun giao tiếp khác trực tiếp vào chân `0` và `1` dễ gây lỗi nạp code hoặc nhiễu dữ liệu?

- [x] <span style="color: red;">**A. Vì chân `0` (`RX`) và `1` (`TX`) nối chung bus `UART` với cầu `USB`**</span>
- [ ] B. Vì hai chân này luôn cấp điện áp xoay chiều 12V cho màn hình LCD gắn ngoài
- [ ] C. Vì chân `0` và `1` bị khóa cứng chỉ đọc tín hiệu từ thẻ nhớ SD trong bộ nạp
- [ ] D. Vì đây là hai chân nguồn dương và nguồn âm dùng cấp điện cho toàn bộ bo mạch

> **Giải thích:** Trên `Arduino Uno`, chỉ có một bộ `UART` phần cứng dùng chung cho cả cổng nạp `USB-Serial` và cặp chân `0/1`, nên đấu thêm ngoại vi vào đó sẽ xung đột đường truyền.
> - **A (Đúng):** Hai thiết bị cùng kéo đường `RX`/`TX` gây sai lệch khung bit khi nạp chương trình hoặc in log.
> - **B (Sai):** Chân `0` và `1` xuất mức logic DC `0..5V`, không xuất điện áp xoay chiều 12V.
> - **C (Sai):** Bo mạch `Arduino Uno` không có khe cắm thẻ nhớ SD tích hợp sẵn gắn với chân `0/1`.
> - **D (Sai):** Chân nguồn cấp của bo mạch là nhóm `5V`, `3.3V`, `VIN` và `GND`, không phải chân `0` và `1`.

---

### Câu 52
So sánh phần cứng giữa `ESP32` và `Arduino Uno`, lợi thế nổi bật nhất giúp `ESP32` thường được chọn làm nút cảm biến kết nối mạng trực tiếp mà không cần mô-đun phụ trợ là gì?

- [ ] A. Sử dụng lõi vi điều khiển 8-bit tốc độ `16 MHz` để tương thích mã nguồn cũ
- [ ] B. Chạy trực tiếp hệ điều hành Windows để mở trình duyệt quản trị ngay trên màn hình HDMI
- [ ] C. Chịu được điện áp trực tiếp `12V` trên mọi chân `GPIO` mà không cần mạch giảm áp
- [x] <span style="color: red;">**D. Tích hợp sẵn bộ thu phát `Wi-Fi` và `BLE` cùng nhân xử lý mạnh và nhiều ngoại vi hơn**</span>

> **Giải thích:** `ESP32` tích hợp sẵn `Wi-Fi`, Bluetooth/`BLE`, `ADC` 12-bit, `DAC` và hỗ trợ hệ điều hành thời gian thực `FreeRTOS` trên cùng một chip.
> - **A (Sai):** `ESP32` là kiến trúc 32-bit xung nhịp cao tới `240 MHz`, không phải chip 8-bit `16 MHz`.
> - **B (Sai):** `ESP32` là `MCU` không có cổng HDMI và không chạy được hệ điều hành máy tính để bàn.
> - **C (Sai):** Chân `GPIO` của `ESP32` chỉ chịu mức logic `3.3V`; cấp `12V` sẽ gây hỏng chip ngay lập tức.
> - **D (Đúng):** Tích hợp sẵn kết nối không dây và bộ nhớ flash/RAM lớn giúp giảm linh kiện ngoại vi và chi phí mạch.

---

### Câu 53
Khi ghép nối nhiều cảm biến như `BME280`, cảm biến ánh sáng và màn hình OLED lên cùng cặp chân `GPIO21` (`SDA`) và `GPIO22` (`SCL`) của `ESP32` qua giao tiếp `I2C`, cơ chế nào cho phép vi điều khiển nói chuyện đúng từng linh kiện?

- [ ] A. Mỗi cảm biến tự phát mã `MQTT` qua sóng hồng ngoại tới màn hình OLED trung tâm
- [ ] B. Vi điều khiển thay đổi tần số điện áp nguồn từ 3.3V lên 9V để chọn từng cảm biến
- [x] <span style="color: red;">**C. Mỗi linh kiện trên bus `I2C` được phân biệt bằng một địa chỉ 7-bit riêng biệt**</span>
- [ ] D. Bus `I2C` tự động nối tắt dây `SDA` xuống đất để ngắt nguồn các cảm biến không dùng

> **Giải thích:** Giao thức `I2C` sử dụng chung hai đường `SDA` (dữ liệu) và `SCL` (xung nhịp) có trở kéo lên, định danh từng thiết bị slave thông qua khung địa chỉ ở đầu giao dịch.
> - **A (Sai):** `I2C` là giao tiếp có dây đồng bộ trên bo mạch, không dùng hồng ngoại hay giao thức `MQTT`.
> - **B (Sai):** Thay đổi điện áp nguồn lên 9V sẽ phá hỏng toàn bộ cảm biến `3.3V` trên bus.
> - **C (Đúng):** Thiết bị master phát địa chỉ 7-bit trước khi đọc ghi; chỉ slave có địa chỉ khớp mới phản hồi gói `ACK`.
> - **D (Sai):** Đường `SDA` là cực thu hở dùng truyền bit dữ liệu chứ không dùng để ngắt nguồn cảm biến.

---

### Câu 54
Khi cần đọc dữ liệu ảnh tốc độ cao từ mô-đun camera hoặc thẻ nhớ `SD` bằng vi điều khiển, kỹ sư thường chọn chuẩn `SPI` thay cho `I2C` vì đặc điểm nào?

- [ ] A. `SPI` tự động nén luồng dữ liệu bằng thuật toán `JSON` ngay trên tầng dây vật lý
- [ ] B. `SPI` chỉ cần duy nhất một dây dẫn chung giữa hai thiết bị nên tiết kiệm chân hơn `I2C`
- [x] <span style="color: red;">**C. `SPI` dùng cơ chế truyền song công tốc độ cao với chân chọn `CS` riêng thay cho khung địa chỉ**</span>
- [ ] D. `SPI` hỗ trợ truyền tín hiệu ổn định ở khoảng cách vài ki-lô-mét ngoài trời không cần khuếch đại

> **Giải thích:** `SPI` sử dụng 4 đường cơ bản (`MOSI`, `MISO`, `SCLK`, `CS`), truyền song công với xung nhịp hàng chục MHz nhanh hơn nhiều so với `I2C` bán song công.
> - **A (Sai):** `SPI` truyền dòng bit nhị phân thuần túy ở lớp vật lý, không xử lý `JSON`.
> - **B (Sai):** `SPI` cần tối thiểu 4 đường dây cho một slave (nhiều chân hơn 2 đường của `I2C`).
> - **C (Đúng):** Truyền song công không tốn chu kỳ gửi địa chỉ và `ACK` từng byte giúp `SPI` đạt thông lượng rất cao.
> - **D (Sai):** `SPI` là chuẩn truyền tốc độ cao cự ly ngắn trên mạch in, không truyền được vài ki-lô-mét.

---

### Câu 55
Trong đoạn mã kết nối `Wi-Fi` cho `ESP32`, lập trình viên viết vòng lặp `while (WiFi.status() != WL_CONNECTED)` ngay sau `WiFi.begin(ssid, password)`. Vai trò của vòng lặp kiểm tra này là gì?

- [ ] A. Ép `ESP32` chuyển sang chế độ phát điểm truy cập `AP` thay vì kết nối bộ định tuyến
- [ ] B. Tăng công suất phát ăng-ten mỗi mili-giây cho tới khi quá nhiệt bộ khuếch đại vô tuyến
- [ ] C. Xóa toàn bộ bộ nhớ flash để ghi đè tên mạng `SSID` mới vào vùng khởi động của chip
- [x] <span style="color: red;">**D. Chờ tới khi liên kết `Wi-Fi` và cấp phát `IP` hoàn tất trước khi gửi dữ liệu**</span>

> **Giải thích:** Lệnh `WiFi.begin()` khởi chạy quá trình kết nối bất đồng bộ; cần kiểm tra trạng thái `WL_CONNECTED` (kèm giới hạn timeout nếu cần) trước khi mở socket mạng.
> - **A (Sai):** `WiFi.begin()` dùng cho chế độ trạm `STA` kết nối router chứ không chuyển sang chế độ `AP`.
> - **B (Sai):** Vòng lặp chỉ thăm dò biến trạng thái ngăn xếp mạng chứ không thay đổi công suất phần cứng.
> - **C (Sai):** Kiểm tra trạng thái không xóa flash; thông tin cấu hình mạng chỉ lưu nếu hàm cấu hình tương ứng được gọi.
> - **D (Đúng):** Nếu tạo kết nối `TCP` hoặc `MQTT` trước khi trạng thái đạt `WL_CONNECTED`, yêu cầu mạng sẽ thất bại do chưa có `IP`.

---

### Câu 56
Khi khởi tạo `Serial.begin(115200)` trong firmware `ESP32` nhưng trên cửa sổ `Serial Monitor` lại chọn tốc độ `9600`, hiện tượng nào xảy ra?

- [ ] A. Vi điều khiển tự động giảm xung nhịp hệ thống xuống còn 1 MHz để đồng bộ lại
- [x] <span style="color: red;">**B. Màn hình hiển thị các ký tự rác không đọc được do lệch thời gian lấy mẫu bit `UART`**</span>
- [ ] C. Dữ liệu hiển thị bình thường nhưng các giá trị số nguyên bị nhân thêm mười lần
- [ ] D. Cổng `USB` tự ngắt kết nối nguồn điện và chuyển chip sang chế độ ngủ sâu tức thì

> **Giải thích:** `UART` là truyền thông không đồng bộ không có dây xung nhịp riêng, nên hai đầu phát và thu bắt buộc cấu hình trùng tốc độ baud.
> - **A (Sai):** `ESP32` không tự hạ xung nhịp hệ thống theo thiết lập hiển thị của `Serial Monitor` trên máy tính.
> - **B (Đúng):** Sai lệch tốc độ baud khiến bên thu cắt sai biên các khung bit `START`/`STOP`, tạo ra chuỗi byte sai nghĩa.
> - **C (Sai):** Sai lệch tốc độ baud làm hỏng toàn bộ giải mã ký tự chứ không nhân hệ số giá trị số.
> - **D (Sai):** Sai tốc độ baud chỉ làm sai dữ liệu khung truyền `UART`, không cắt nguồn cổng `USB`.

---

### Câu 57
Một trạm cảm biến thời tiết dùng `ESP32` chạy pin chỉ cần đo và gửi dữ liệu mỗi 30 phút một lần. Chế độ tiết kiệm điện `Deep-sleep` khác với `Light-sleep` ở điểm nào cần lưu ý khi lập trình?

- [x] <span style="color: red;">**A. Trong `Deep-sleep`, CPU và `RAM` chính ngừng cấp nguồn; khi tỉnh dậy chạy lại từ `setup()`**</span>
- [ ] B. Trong `Deep-sleep`, bộ thu phát `Wi-Fi` giữ kết nối liên tục còn CPU vẫn chạy toàn bộ tác vụ nền
- [ ] C. Trong `Light-sleep`, toàn bộ chương trình trong bộ nhớ flash bị xóa sạch sau mỗi lần thức dậy
- [ ] D. Cả hai chế độ đều giữ nguyên điện năng tiêu thụ như lúc chạy bình thường nên chỉ tắt đèn LED

> **Giải thích:** `Deep-sleep` đưa dòng tiêu thụ xuống mức vài chục microampe bằng cách tắt hầu hết khối mạch trừ bộ đếm `RTC`, đồng nghĩa biến thường trong SRAM bị mất khi thức dậy.
> - **A (Đúng):** Do mất trạng thái SRAM chính, giá trị cần lưu giữa các lần ngủ sâu phải đặt trong bộ nhớ `RTC` hoặc flash, còn chương trình bắt đầu lại từ đầu.
> - **B (Sai):** Giữ `Wi-Fi` kết nối ngắt quãng với DTIM khi CPU ngủ là đặc điểm của `Modem-sleep`, không phải `Deep-sleep`.
> - **C (Sai):** Bộ nhớ flash là bộ nhớ không bay hơi, không bị xóa trong các chế độ ngủ.
> - **D (Sai):** Hai chế độ ngủ cắt giảm tiêu thụ điện từ hàng chục miliampe xuống miliampe hoặc microampe.

---

### Câu 58
Trong `FreeRTOS` trên `ESP32`, `Preemptive Scheduler` xử lý như thế nào khi một `Task` có độ ưu tiên cao chuyển từ trạng thái chờ sang trạng thái sẵn sàng chạy?

- [ ] A. Gộp hai `Task` thành một hàm duy nhất và hạ tốc độ xung nhịp CPU xuống một nửa
- [ ] B. Chờ `Task` ưu tiên thấp chạy hết vòng lặp vô hạn rồi mới chạy `Task` ưu tiên cao
- [ ] C. Xóa bỏ `Task` ưu tiên thấp khỏi bộ nhớ flash để nhường dung lượng cho `Task` mới
- [x] <span style="color: red;">**D. Tạm dừng `Task` thấp hơn và chuyển ngay sang chạy `Task` ưu tiên cao**</span>

> **Giải thích:** Cơ chế `Preemptive` bảo đảm tác vụ khẩn cấp luôn được CPU ưu tiên phục vụ kịp thời khi xảy ra sự kiện an toàn hoặc nhận lệnh điều khiển.
> - **A (Sai):** `Scheduler` điều phối luân phiên CPU chứ không gộp mã nguồn hay giảm xung nhịp chip.
> - **B (Sai):** Chờ `Task` hiện tại tự nguyện nhường quyền là cơ chế hợp tác, không phải lập lịch chiếm quyền.
> - **C (Sai):** Tác vụ bị tạm dừng vẫn giữ ngữ cảnh trong stack trên RAM để tiếp tục chạy sau khi tác vụ cao hơn chờ.
> - **D (Đúng):** Khi sự kiện hoặc hết thời gian chờ đánh thức `Task` ưu tiên cao, `Scheduler` thực hiện chuyển ngữ cảnh ở nhịp tick hoặc từ hàm ngắt ngay lập tức.

---

### Câu 59
Trong một `Task` của `FreeRTOS`, vì sao lập trình viên phải dùng `vTaskDelay(pdMS_TO_TICKS(500))` thay vì vòng lặp bận kiểm tra biến đếm không nhường CPU?

- [x] <span style="color: red;">**A. `vTaskDelay()` chặn `Task` hiện tại để `Scheduler` nhường CPU cho các `Task` khác**</span>
- [ ] B. `vTaskDelay()` ép toàn bộ vi điều khiển dừng mọi ngắt phần cứng trong suốt 500 ms
- [ ] C. `vTaskDelay()` chỉ dùng để khởi động lại kết nối `Wi-Fi` chứ không có tác dụng trì hoãn thời gian
- [ ] D. `vTaskDelay()` tăng tần số xung nhịp CPU lên gấp đôi trong lúc chờ cảm biến hồi đáp

> **Giải thích:** Vòng lặp bận giữ trạng thái sẵn sàng liên tục khiến các `Task` ưu tiên thấp hơn bị đói CPU và dễ kích hoạt bộ đếm Watchdog.
> - **A (Đúng):** Khi gọi `vTaskDelay()`, `Task` nhường quyền thực thi cho đến khi đủ số nhịp tick, giúp đa nhiệm vận hành mượt và tiết kiệm năng lượng.
> - **B (Sai):** Các ngắt phần cứng vẫn hoạt động bình thường trong khi `Task` đang ở trạng thái trì hoãn.
> - **C (Sai):** `vTaskDelay()` đúng chức năng là tạm hoãn thực thi `Task` hiện tại theo số tick tính từ mili-giây.
> - **D (Sai):** Hàm trì hoãn không thay đổi tần số PLL xung nhịp của vi điều khiển.

---

### Câu 60
Khi truyền lệnh điều khiển từ tác vụ nhận bản tin `MQTT` sang tác vụ điều khiển rơ-le trong `FreeRTOS`, cơ chế nào được thiết kế sẵn để truyền dữ liệu giữa các `Task` theo thứ tự vào trước ra trước mà vẫn an toàn đa luồng?

- [ ] A. Biến toàn cục không đồng bộ
- [x] <span style="color: red;">**B. `Queue` của `FreeRTOS`**</span>
- [ ] C. Tệp văn bản trên trình duyệt
- [ ] D. Cờ ngắt tràn thanh ghi `ADC`

> **Giải thích:** `FreeRTOS` `Queue` sao chép giá trị thông điệp vào bộ đệm FIFO có khóa đồng bộ nội bộ, giúp chuyển lệnh giữa các `Task` an toàn mà không ghi đè dữ liệu.
> - **A (Sai):** Biến toàn cục không khóa dễ gây xung đột đọc ghi dở dang khi hai `Task` chuyển ngữ cảnh giữa chừng.
> - **B (Đúng):** `Queue` hỗ trợ gửi nhận dữ liệu an toàn giữa các `Task` và đánh thức `Task` nhận ngay khi có phần tử mới.
> - **C (Sai):** Vi điều khiển chạy `FreeRTOS` không lưu thông điệp giao tiếp nội bộ dưới dạng tệp trên trình duyệt.
> - **D (Sai):** Cờ ngắt `ADC` chỉ báo hiệu trạng thái chuyển đổi tương tự sang số, không dùng để xếp hàng lệnh.

---

### Câu 61
Hai `Task` trong `FreeRTOS` cùng truy cập để đọc và cập nhật một cấu trúc dữ liệu `Sensors data buffer` trên `RAM` (ví dụ một tác vụ ghi nhiệt độ, độ ẩm; tác vụ kia đóng gói gửi mạng). Vấn đề gì có thể xảy ra nếu thiếu `Mutex` bảo vệ?

- [ ] A. Trình biên dịch C++ từ chối tạo tệp nhị phân vì cấm khai báo biến cấu trúc dùng chung
- [ ] B. Chân cấp nguồn `3.3V` tự động tăng lên `5V` làm cháy toàn bộ cảm biến gắn ngoài
- [x] <span style="color: red;">**C. Tranh chấp dữ liệu làm gói tin gửi đi bị trộn lẫn giá trị cũ và mới**</span>
- [ ] D. Bộ định tuyến `Wi-Fi` bên ngoài tự động xóa toàn bộ bảng định tuyến mạng nội bộ

> **Giải thích:** Nếu bị chuyển ngữ cảnh ngay giữa quá trình cập nhật nhiều trường trong bộ đệm, `Task` đọc sẽ lấy phải dữ liệu lai ghép sai lệch (hiện tượng `Race Condition`).
> - **A (Sai):** Trình biên dịch không kiểm tra hay chặn lỗi tranh chấp đa luồng tại thời điểm biên dịch.
> - **B (Sai):** Lỗi đồng bộ phần mềm không làm thay đổi mức điện áp của mạch ổn áp nguồn.
> - **C (Đúng):** Dùng `Mutex` khóa vùng găng bảo đảm thao tác cập nhật hoặc sao chép trọn vẹn cấu trúc diễn ra nguyên tử.
> - **D (Sai):** Trạng thái bộ nhớ trên `MCU` không tác động vào bảng định tuyến của router ngoài.

---

### Câu 62
Trong thiết kế firmware điều khiển hệ thống thủy canh thông minh chạy `FreeRTOS`, việc tách riêng tác vụ đọc cảm biến, tác vụ gửi/nhận mạng và tác vụ điều khiển bơm van qua hàng đợi mang lại lợi ích kiến trúc gì?

- [ ] A. Cho phép phần cứng chạy trực tiếp mã PHP và cơ sở dữ liệu MySQL ngay trên RAM của cảm biến pH
- [x] <span style="color: red;">**B. Khi mạng chập chờn gây trễ `MQTT`, tác vụ đo và chống tràn vẫn chạy đúng hạn**</span>
- [ ] C. Loại bỏ hoàn toàn nhu cầu hiệu chuẩn đầu dò độ dẫn điện và làm sạch bể dung dịch
- [ ] D. Giúp cảm biến hoạt động chính xác mà không cần kết nối dây nguồn hay dây tín hiệu về bo mạch

> **Giải thích:** Tách tác vụ theo chức năng giúp cô lập sự cố chậm mạng ở tầng truyền thông, giữ an toàn cho vòng điều khiển phần cứng thời gian thực.
> - **A (Sai):** Cảm biến pH chỉ xuất tín hiệu đo, không chạy hệ quản trị cơ sở dữ liệu.
> - **B (Đúng):** Nếu gộp mọi thứ vào một vòng lặp tuần tự, việc chờ kết nối mạng hoặc gửi gói tin sẽ làm treo khâu kiểm soát mực nước và rơ-le.
> - **C (Sai):** Thiết kế phần mềm không thay thế được bảo trì và hiệu chuẩn vật lý của đầu dò thủy canh.
> - **D (Sai):** Các cảm biến vẫn phải kết nối vật lý để cấp nguồn và đọc tín hiệu.

---

### Câu 63
Mức điện áp logic chuẩn của các chân `GPIO` trên `Raspberry Pi 3B` là bao nhiêu và điều gì xảy ra nếu đưa trực tiếp tín hiệu đầu ra `5V` vào một chân `GPIO` đầu vào?

- [ ] A. `Raspberry Pi` tự giảm áp xuống `3.3V` bên trong mọi chân `GPIO` nên hoàn toàn an toàn
- [ ] B. Chỉ cần đổi chế độ `GPIO.BOARD` sang `GPIO.BCM` trong Python là chân chịu được điện áp `5V`
- [ ] C. `GPIO` của `Raspberry Pi` mặc định chạy mức `12V` nên tín hiệu `5V` luôn bị đọc thành mức `LOW`
- [x] <span style="color: red;">**D. `GPIO` hoạt động ở mức `3.3V` không chịu được `5V`; nối trực tiếp dễ làm hỏng chip xử lý `BCM2837`**</span>

> **Giải thích:** Khác với `Arduino Uno` (logic `5V`), `Raspberry Pi` dùng logic `3.3V` không có mạch chịu áp `5V` trên chân `GPIO`, cần dùng cầu chia áp hoặc mạch chuyển mức logic.
> - **A (Sai):** `Raspberry Pi` không có mạch bảo vệ hạ áp cho tín hiệu `5V` trên chân `GPIO`; dòng rò qua diode bảo vệ dễ phá hủy chân SoC.
> - **B (Sai):** Chế độ đánh số chân trong thư viện phần mềm không thể thay đổi giới hạn điện áp phần cứng.
> - **C (Sai):** Không có chân `GPIO` logic nào trên `Raspberry Pi` chạy ở điện áp `12V`.
> - **D (Đúng):** Luôn cần cầu phân áp điện trở hoặc IC chuyển mức `5V` ↔ `3.3V` khi ghép với cảm biến xuất xung `5V`.

---

### Câu 64
Trong thư viện `RPi.GPIO` của Python trên `Raspberry Pi`, sự khác nhau giữa `GPIO.setmode(GPIO.BOARD)` và `GPIO.setmode(GPIO.BCM)` là gì?

- [x] <span style="color: red;">**A. `GPIO.BOARD` theo thứ tự chân 1–40 trên header, `GPIO.BCM` theo số hiệu Broadcom**</span>
- [ ] B. `GPIO.BOARD` chỉ bật nhóm chân cấp nguồn `5V`, còn `GPIO.BCM` chỉ bật nhóm chân nối đất `GND`
- [ ] C. `GPIO.BOARD` chạy mã bằng ngôn ngữ C biên dịch, còn `GPIO.BCM` bắt buộc kết nối Bluetooth tới màn hình
- [ ] D. `GPIO.BOARD` ép xung nhịp PWM lên 10 MHz, còn `GPIO.BCM` vô hiệu hóa toàn bộ ngắt sườn xung

> **Giải thích:** `BOARD` tham chiếu vị trí chân trên dãy đầu cắm 40 chân của bo mạch, còn `BCM` tham chiếu số hiệu chân bên trong bộ xử lý Broadcom.
> - **A (Đúng):** Chế độ `BOARD` thuận tiện khi đếm trực tiếp vị trí trên header, còn `BCM` là chuẩn phổ biến trong đa số tài liệu và thư viện cảm biến.
> - **B (Sai):** Cả hai chế độ đều dùng để định danh cùng tập chân tín hiệu GPIO lập trình được (không điều khiển chân nguồn cố định).
> - **C (Sai):** Cả hai đều là hằng số cấu hình trong cùng thư viện Python `RPi.GPIO`.
> - **D (Sai):** Chế độ đánh số chân không làm thay đổi tần số PWM hay chức năng ngắt.

---

### Câu 65
Trên header 40 chân chuẩn của `Raspberry Pi` (hàng chân trong đánh số chẵn 2, 4, 6, 8, 10, 12...), các chân số `11`, `12` và `16` theo chế độ `GPIO.BOARD` tương ứng với số hiệu chân nào theo chế độ `GPIO.BCM`?

- [ ] A. `GPIO27`, `GPIO22` và `GPIO24`
- [ ] B. `GPIO2`, `GPIO3` và `GPIO4`
- [x] <span style="color: red;">**C. `GPIO17`, `GPIO18` và `GPIO23`**</span>
- [ ] D. `GPIO14`, `GPIO15` và `GPIO18`

> **Giải thích:** Theo sơ đồ header 40 chân chuẩn của `Raspberry Pi`, chân vật lý `11` là `BCM 17`, chân vật lý `12` là `BCM 18` (`PWM0`), và chân vật lý `16` là `BCM 23`.
> - **A (Sai):** `BCM 27`, `BCM 22` và `BCM 24` tương ứng với các chân vật lý `13`, `15` và `18`.
> - **B (Sai):** `BCM 2` (`SDA`), `BCM 3` (`SCL`) và `BCM 4` nằm ở các chân vật lý `3`, `5` và `7`.
> - **C (Đúng):** Ánh xạ đúng giúp tránh cắm nhầm dây khi chuyển đổi mã mẫu viết theo chuẩn `BOARD` sang chuẩn `BCM`.
> - **D (Sai):** `BCM 14` (`TXD`) và `BCM 15` (`RXD`) nằm ở chân vật lý `8` và `10`.

---

### Câu 66
Khi dùng nút nhấn nối với chân `GPIO` trên `Raspberry Pi` ở chế độ `GPIO.IN` với điện trở kéo xuống nội bộ `pull_up_down=GPIO.PUD_DOWN`, nút nhấn đầu kia nên nối vào cực nào và trạng thái đọc khi nhấn là gì?

- [x] <span style="color: red;">**A. Nối đầu kia của nút vào chân nguồn `3.3V` để đọc được `GPIO.HIGH` khi nhấn**</span>
- [ ] B. Nối đầu kia của nút vào chân nguồn `5V` để đọc được `GPIO.HIGH` ổn định hơn
- [ ] C. Nối đầu kia của nút vào chân `GND` để kéo điện áp từ `3.3V` xuống `GPIO.LOW`
- [ ] D. Để hở đầu kia của nút không nối cực nào để cảm nhận tĩnh điện bàn tay

> **Giải thích:** Khi bật `PUD_DOWN`, chân mặc định giữ ở mức `LOW` (`0V`), nên nút nhấn cần nối tới nguồn `3.3V` để tạo chuyển mức lên `HIGH` khi đóng mạch.
> - **A (Đúng):** Trở kéo xuống giữ mức `LOW` lúc nhả nút và nguồn `3.3V` an toàn đưa chân lên mức `HIGH` lúc nhấn.
> - **B (Sai):** Nối nút tới chân `5V` sẽ đưa trực tiếp `5V` vào chân `GPIO` `3.3V`, có nguy cơ làm hỏng bo mạch.
> - **C (Sai):** Nếu bật `PUD_DOWN` mà đầu nút kia cũng nối `GND`, trạng thái chân luôn là `LOW` dù có nhấn nút hay không.
> - **D (Sai):** Đầu nút để hở không tạo được mạch kín làm thay đổi mức logic.

---

### Câu 67
Trong đoạn mã Python điều chỉnh độ sáng LED bằng `RPi.GPIO`: `pwm = GPIO.PWM(18, 1000)` sau đó gọi `pwm.start(25)`, hai tham số `1000` và `25` biểu thị điều gì?

- [ ] A. Số lượng đèn LED tối đa `1000` bóng và điện trở hạn dòng chuẩn `25` ohm
- [ ] B. Điện áp đầu ra `1000 mV` và thời gian sáng liên tục trong đúng `25` giây
- [x] <span style="color: red;">**C. Tần số xung `1000 Hz` và độ rộng xung mức cao `Duty Cycle` bằng `25%` chu kỳ**</span>
- [ ] D. Tốc độ cổng nối tiếp `1000` baud và bộ đếm chu kỳ chờ `25` mili-giây

> **Giải thích:** `GPIO.PWM(channel, frequency)` khởi tạo bộ phát xung ở tần số tính bằng Hz, còn `start(duty_cycle)` đặt tỷ lệ phần trăm thời gian mức `HIGH` (`0.0..100.0`).
> - **A (Sai):** Hai tham số này chỉ điều khiển tín hiệu xung trên một chân `GPIO`, không chỉ số lượng đèn hay trị số điện trở.
> - **B (Sai):** Chân số xuất mức logic `3.3V` và `25` là phần trăm chu kỳ chứ không phải `25` giây.
> - **C (Đúng):** Tại tần số `1000 Hz`, mắt người không thấy nhấp nháy và LED sáng tương ứng khoảng 25% công suất danh định.
> - **D (Sai):** Thư viện `GPIO.PWM` dùng phát xung điều biến độ rộng, không cấu hình baud rate `UART`.

---

### Câu 68
Khi theo dõi một nút nhấn hoặc xung cảm biến lưu lượng trên `Raspberry Pi`, giải pháp dùng `GPIO.add_event_detect()` (`Interrupt`) vượt trội hơn vòng lặp kiểm tra liên tục `Polling` ở điểm nào?

- [ ] A. Tăng điện áp xuất ra trên chân `GPIO` từ `3.3V` lên `12V` để kéo tải trực tiếp không cần mạch đệm
- [ ] B. Cho phép rút hẳn dây nguồn của `Raspberry Pi` nhưng vẫn ghi dữ liệu vào thẻ nhớ
- [ ] C. Chuyển đổi tự động toàn bộ ngôn ngữ lập trình Python sang hợp ngữ ARM chạy không cần nhân Linux
- [x] <span style="color: red;">**D. Giảm tải CPU trong lúc chờ sự kiện và ít bỏ lỡ xung ngắn so với `Polling` có `time.sleep()`**</span>

> **Giải thích:** `Polling` nếu không có `sleep` sẽ chiếm 100% một nhân CPU, còn nếu chèn `sleep` dài dễ trượt xung ngắn; `Interrupt` giúp nhân hệ điều hành chỉ gọi hàm xử lý đúng lúc sườn xung xuất hiện.
> - **A (Sai):** Cơ chế lập trình ngắt không làm thay đổi mức điện áp vật lý của chân.
> - **B (Sai):** Thiết bị luôn cần nguồn điện để duy trì bộ xử lý và mạch nhận ngắt.
> - **C (Sai):** `RPi.GPIO` chạy trên không gian người dùng Linux thông qua trình điều khiển nhân, không biên dịch sang hợp ngữ bỏ qua hệ điều hành.
> - **D (Đúng):** Cơ chế hướng sự kiện giải phóng CPU xử lý việc khác và phản ứng kịp thời với các biến đổi trạng thái tức thời.

---

### Câu 69
Một nút nhấn được đấu nối với chân `GPIO` trên `Raspberry Pi` đang cấu hình điện trở kéo lên `GPIO.PUD_UP` và đầu kia của nút nối xuống `GND`. Để kích hoạt hàm xử lý ngắt ngay khoảnh khắc người dùng vừa ấn nút xuống, cần chọn cạnh ngắt nào trong `add_event_detect()`?

- [ ] A. `GPIO.RISING`
- [x] <span style="color: red;">**B. `GPIO.FALLING`**</span>
- [ ] C. `GPIO.HIGH`
- [ ] D. `GPIO.OUT`

> **Giải thích:** Chân đang ở mức `HIGH` nhờ `PUD_UP`; khi ấn nút nối xuống `GND`, điện áp chuyển từ `HIGH` xuống `LOW`, tạo sườn xuống `GPIO.FALLING`.
> - **A (Sai):** Sườn lên `RISING` bắt chuyển đổi `0 -> 1`, tức xảy ra vào lúc người dùng nhả nút ra.
> - **B (Đúng):** Sườn xuống `FALLING` bắt đúng chuyển đổi `1 -> 0` lúc nút mới đóng mạch.
> - **C (Sai):** `GPIO.HIGH` biểu thị mức trạng thái tĩnh chứ không phải hằng số chọn sườn ngắt trong `add_event_detect()`.
> - **D (Sai):** `GPIO.OUT` là hằng số cấu hình hướng chân đầu ra trong `GPIO.setup()`.

---

### Câu 70
Khi bấm nút cơ học gắn với ngắt trên `Raspberry Pi`, chỉ một lần nhấn vật lý nhưng hàm callback bị gọi 3 đến 4 lần liên tiếp. Nguyên nhân nào gây ra lỗi này và tham số nào trong `add_event_detect()` khắc phục trực tiếp?

- [ ] A. Hiện tượng sai địa chỉ `I2C`; khắc phục bằng cách đổi tham số `GPIO.BCM` sang hằng số `GPIO.LOW`
- [ ] B. Hiện tượng tràn bộ đệm DNS; khắc phục bằng cách giảm tốc độ mạng `Wi-Fi` xuống còn 1 Mbps
- [ ] C. Hiện tượng rò bộ nhớ RAM; khắc phục bằng cách gọi hàm `GPIO.setwarnings(False)` ở đầu chương trình
- [x] <span style="color: red;">**D. Dội tiếp điểm `Switch Bounce`; khắc phục bằng tham số `bouncetime` mili-giây**</span>

> **Giải thích:** Lá đồng đàn hồi trong nút nhấn rung bật nhiều lần trong vài mili-giây gây hiện tượng `Switch Bounce`, tạo ra nhiều sườn xung giả; tham số `bouncetime` bỏ qua các sườn lặp trong khoảng thời gian chờ đó.
> - **A (Sai):** Nút nhấn đơn đọc mức số không dùng bus `I2C` và `GPIO.LOW` không phải chế độ đánh số chân.
> - **B (Sai):** Nút nhấn cơ học đấu vào chân `GPIO` cục bộ không liên quan tới DNS hay băng thông `Wi-Fi`.
> - **C (Sai):** `setwarnings(False)` chỉ tắt thông báo cảnh báo chân đã được dùng trước đó, không lọc nhiễu nút nhấn.
> - **D (Đúng):** Đặt `bouncetime=200` khiến thư viện bỏ qua các xung nhiễu cơ học phát sinh trong 200 ms sau lần kích hoạt đầu tiên.

---

### Câu 71
Trong kịch bản Python điều khiển phần cứng trên `Raspberry Pi`, vì sao cần đặt `GPIO.cleanup()` trong khối `finally` hoặc nhánh bắt ngoại lệ `KeyboardInterrupt`?

- [ ] A. Xóa toàn bộ tệp mã nguồn Python và lịch sử trình duyệt web trên thẻ nhớ để giải phóng dung lượng
- [x] <span style="color: red;">**B. Đưa các chân đã sử dụng về trạng thái ngõ vào mặc định an toàn và giải phóng tài nguyên cho lần chạy sau**</span>
- [ ] C. Giữ nguyên trạng thái mức cao `HIGH` trên mọi chân xuất để máy bơm và đèn tiếp tục chạy khi thoát chương trình
- [ ] D. Tắt nguồn đột ngột toàn bộ hệ điều hành Linux ngay lập tức mà không ghi đồng bộ hệ thống tệp

> **Giải thích:** `GPIO.cleanup()` đặt lại các chân mà tiến trình đã cấu hình về trạng thái an toàn (`INPUT`), tránh nguy cơ rơ-le tiếp tục đóng tải hoặc ngắn mạch khi đổi sơ đồ dây.
> - **A (Sai):** `GPIO.cleanup()` chỉ thao tác trạng thái cấu hình phần cứng `GPIO`, không xóa tệp trên thẻ nhớ.
> - **B (Đúng):** Nếu thoát đột ngột mà không dọn dẹp, chân `OUT` giữ nguyên trạng thái cuối cùng và gây cảnh báo kênh đang bận ở lần chạy kế tiếp.
> - **C (Sai):** Việc giữ tải chạy mất kiểm soát sau khi chương trình điều khiển đã tắt là điều nguy hiểm cần tránh.
> - **D (Sai):** Hàm giải phóng `GPIO` không tắt nguồn hệ điều hành Linux.

---

### Câu 72
Khi xây dựng máy chủ điều khiển thiết bị bằng thư viện Python `Flask` trên `Raspberry Pi`, tệp giao diện HTML dùng bộ máy mẫu `Jinja2` và tệp bảng định kiểu CSS cần đặt mặc định vào hai thư mục nào?

- [ ] A. Cả HTML lẫn ảnh nền bắt buộc nén chung vào một tệp nhị phân trong `/boot`
- [ ] B. HTML đặt trong `gpio_out/` và CSS/JS/ảnh đặt trong `kernel_logs/`
- [x] <span style="color: red;">**C. HTML đặt trong `templates/` và CSS/JS/ảnh đặt trong `static/`**</span>
- [ ] D. HTML đặt trong `drivers/` và CSS đặt trong `firmware_bin/`

> **Giải thích:** `Flask` quy ước mặc định tìm các tệp mẫu HTML khi gọi `render_template()` tại thư mục `templates/` và phục vụ tài nguyên tĩnh qua URL từ thư mục `static/`.
> - **A (Sai):** Thư mục `/boot` của hệ thống chứa nhân Linux và cấu hình khởi động bo mạch, không chứa giao diện web ứng dụng.
> - **B (Sai):** `gpio_out/` và `kernel_logs/` không phải tên thư mục quy ước của framework `Flask`.
> - **C (Đúng):** Tuân thủ cấu trúc `templates/` và `static/` giúp `render_template()` và `url_for('static', ...)` hoạt động ngay không cần cấu hình phức tạp.
> - **D (Sai):** `drivers/` và `firmware_bin/` không được `Flask` sử dụng cho template hay tài nguyên tĩnh.

---

### Câu 73
Trong ứng dụng `Flask` điều khiển đèn thông minh qua URL dạng `/<device>/<action>`, khi trình duyệt gửi yêu cầu tới `/led1/on`, hàm xử lý route nhận giá trị nào?

- [x] <span style="color: red;">**A. Tham số `device` mang chuỗi `'led1'` và `action` mang chuỗi `'on'`**</span>
- [ ] B. Tham số `device` mang toàn bộ mã HTML trang chủ và `action` luôn là số `0`
- [ ] C. Chỉ tham số `action` được truyền vào, còn tiền tố `/led1` tự động chuyển thành cổng TCP
- [ ] D. Hàm xử lý từ chối mọi yêu cầu vì `Flask` chỉ cho phép các đường dẫn tĩnh cố định

> **Giải thích:** Cơ chế định tuyến động của `Flask` bóc tách các phân đoạn đặt trong dấu ngoặc nhọn `<...>` của URL rồi truyền trực tiếp làm đối số cho hàm Python tương ứng.
> - **A (Đúng):** Nhờ dynamic routing, một hàm điều khiển duy nhất có thể xử lý linh hoạt nhiều tên thiết bị và hành động bật/tắt.
> - **B (Sai):** Giá trị đối số lấy trực tiếp từ các thành phần đường dẫn URL chứ không chứa nội dung HTML trả về.
> - **C (Sai):** Cả hai thành phần `<device>` và `<action>` đều được ánh xạ đầy đủ vào đối số của hàm.
> - **D (Sai):** Định tuyến động là tính năng cốt lõi giúp `Flask` xây dựng API và điều khiển đa thiết bị gọn nhẹ.

---

### Câu 74
Trong mã `Flask` kết hợp `RPi.GPIO`, vì sao lập trình viên có thể gọi `GPIO.input(led_pin)` ngay cả trên một chân đang được thiết lập ở chế độ `GPIO.OUT`?

- [ ] A. Để tăng công suất dòng điện cấp cho bóng đèn lên gấp đôi ngay khi người dùng tải lại trang web
- [ ] B. Để tự động chuyển đổi chân `GPIO.OUT` thành chân đầu vào tương tự `ADC` đo nhiệt độ phòng
- [x] <span style="color: red;">**C. Đọc lại mức điện áp đầu ra hiện thời trên chân đó để cập nhật giao diện web**</span>
- [ ] D. Để ép trình duyệt tự động lưu mật khẩu quản trị mạng vào cơ sở dữ liệu nội bộ của bo mạch

> **Giải thích:** `RPi.GPIO` cho phép đọc thanh ghi mức đầu ra hiện tại của chân `GPIO.OUT` thông qua `GPIO.input()`, giúp đồng bộ trạng thái nút bật/tắt hiển thị trên HTML qua `render_template()`.
> - **A (Sai):** Đọc trạng thái thanh ghi phần cứng không làm thay đổi khả năng cấp dòng điện của chân.
> - **B (Sai):** `Raspberry Pi` không có bộ `ADC` tích hợp trên chân `GPIO` và `GPIO.input()` chỉ trả về giá trị số `0` hoặc `1`.
> - **C (Đúng):** Nhờ đọc ngược được trạng thái đầu ra thực tế trên phần cứng, nhiều trình duyệt cùng truy cập máy chủ `Flask` sẽ thấy trạng thái đèn khớp nhau.
> - **D (Sai):** `GPIO.input()` chỉ làm việc với trạng thái điện áp chân phần cứng, không liên quan xác thực trình duyệt.

---

### Câu 75
Khi chạy máy chủ `Flask` trên `Raspberry Pi` bằng lệnh `app.run(host='0.0.0.0', port=5000)`, việc đặt `host='0.0.0.0'` khác gì so với giữ mặc định `host='127.0.0.1'`?

- [x] <span style="color: red;">**A. Cho phép thiết bị khác trong cùng mạng LAN truy cập giao diện qua IP**</span>
- [ ] B. Ẩn hoàn toàn cổng `5000` khỏi mạng cục bộ để chỉ trình duyệt cài ngay trên chính `Raspberry Pi` mới mở được
- [ ] C. Tự động mở cổng trên mọi router Internet công cộng và cấp tên miền HTTPS miễn phí cho thiết bị
- [ ] D. Chuyển đổi máy chủ web từ giao thức `HTTP` trên nền `TCP` sang giao thức truyền phát video qua `UDP`

> **Giải thích:** `127.0.0.1` chỉ lắng nghe trên giao diện loopback nội bộ máy; `0.0.0.0` ràng buộc dịch vụ lắng nghe trên mọi giao diện mạng của `Raspberry Pi` (gồm `Wi-Fi` và `Ethernet`).
> - **A (Đúng):** Nhờ gắn `0.0.0.0`, người dùng chỉ cần truy cập `http://<IP-Raspberry-Pi>:5000` từ điện thoại cùng mạng LAN để bật tắt thiết bị.
> - **B (Sai):** Hành vi chỉ cho phép máy cục bộ truy cập là của `127.0.0.1`, ngược lại với `0.0.0.0`.
> - **C (Sai):** Để truy cập từ mạng Internet ngoài LAN vẫn cần NAT/port forwarding, VPN hoặc dịch vụ trung gian, không tự động mở router.
> - **D (Sai):** Địa chỉ bind `host` không làm thay đổi giao thức tầng ứng dụng `HTTP` của `Flask`.

---

### Câu 76
Kiến trúc máy chủ web truyền thống `LAMP` dùng thu nhận và hiển thị dữ liệu cảm biến IoT gồm bốn thành phần nào?

- [ ] A. `Linux`, `AMQP`, `PostgreSQL` và `Protobuf`
- [ ] B. `LoRa`, `Arduino`, `MQTT` và `Python`
- [ ] C. `Lighttpd`, `Angular`, `MongoDB` và `Perl`
- [x] <span style="color: red;">**D. `Linux`, `Apache`, `MySQL` và `PHP`**</span>

> **Giải thích:** Ngăn xếp `LAMP` kết hợp hệ điều hành `Linux`, máy chủ web `Apache`, cơ sở dữ liệu quan hệ `MySQL` và ngôn ngữ xử lý phía máy chủ `PHP`.
> - **A (Sai):** `AMQP`, `PostgreSQL` và `Protobuf` thuộc nhóm công nghệ khác với bộ `LAMP` truyền thống.
> - **B (Sai):** Các thành phần `LoRa`, `Arduino`, `MQTT` không phải bốn chữ cái tạo nên ngăn xếp `LAMP`.
> - **C (Sai):** `Lighttpd`, `Angular`, `MongoDB` và `Perl` không khớp định nghĩa chuẩn của hệ sinh thái `LAMP`.
> - **D (Đúng):** Trong mô hình `LAMP`, `PHP` trên `Apache` tiếp nhận `HTTP POST` từ nút IoT để ghi vào bảng `MySQL` và dựng trang biểu đồ theo dõi.

---

### Câu 77
Cảm biến môi trường số `BME280` thường được chọn cho các trạm quan trắc nhỏ gọn vì tích hợp đo đồng thời ba thông số nào và hỗ trợ giao tiếp nào với vi điều khiển?

- [ ] A. Nồng độ `CO2`, tốc độ gió và bức xạ tử ngoại; giao tiếp qua cổng `USB`
- [x] <span style="color: red;">**B. Nhiệt độ, độ ẩm và áp suất khí quyển; giao tiếp qua `I2C` hoặc `SPI`**</span>
- [ ] C. Độ pH dung dịch, độ đục nước và dòng điện xoay chiều; giao tiếp qua sóng `NFC`
- [ ] D. Tọa độ `GPS`, gia tốc ba trục và cường độ âm thanh; giao tiếp qua giao thức `SMTP`

> **Giải thích:** `BME280` là cảm biến tích hợp độ chính xác cao đo ba đại lượng khí tượng cơ bản qua bus `I2C` (thường ở địa chỉ `0x76` hoặc `0x77`) hoặc `SPI`.
> - **A (Sai):** `BME280` không đo `CO2`, tốc độ gió hay tia cực tím và không giao tiếp trực tiếp qua `USB`.
> - **B (Đúng):** Nhờ gom 3 phép đo vào một chip số tiêu thụ thấp và đã hiệu chuẩn xuất xưởng, `BME280` giảm dây nối và không cần kênh `ADC` riêng.
> - **C (Sai):** Cảm biến khí quyển không đo độ pH nước hay dòng điện xoay chiều và không truyền qua `NFC`.
> - **D (Sai):** Định vị vệ tinh và gia tốc thuộc các mô-đun `GPS` và `IMU`, không phải `BME280`.

---

### Câu 78
Trong hệ thống thu thập dữ liệu `BME280` gửi về máy chủ `LAMP` qua mạng Internet bằng `HTTP POST`, vì sao các thiết bị cần gửi kèm khóa xác thực (ví dụ `API` key) trong yêu cầu thay vì chỉ gửi thẳng giá trị nhiệt độ và độ ẩm?

- [ ] A. Để chuyển đổi đơn vị đo từ độ C sang độ F tự động ngay tại bộ chuyển đổi `ADC` của cảm biến
- [x] <span style="color: red;">**B. Tập lệnh `PHP` kiểm tra quyền ghi để ngăn dữ liệu giả mạo chèn vào `MySQL`**</span>
- [ ] C. Để buộc trình duyệt web phía người xem không cần tải tệp hình ảnh và bảng định kiểu CSS
- [ ] D. Để tự động biến kết nối `HTTP` thông thường thành kênh truyền hai chiều tốc độ cao của `AMQP`

> **Giải thích:** Điểm cuối `HTTP POST` công khai trên mạng rất dễ bị gửi dữ liệu rác nếu không xác thực nguồn gửi và làm sạch dữ liệu đầu vào trước khi lưu `MySQL`.
> - **A (Sai):** Khóa xác thực kiểm soát quyền truy cập `API`, không đổi đơn vị nhiệt độ trên cảm biến.
> - **B (Đúng):** Kiểm tra `API` key kết hợp truy vấn tham số hóa giúp ngăn giả mạo dữ liệu cảm biến và tránh lỗ hổng chèn mã `SQLi`.
> - **C (Sai):** Cơ chế xác thực giữa thiết bị và `API` không ảnh hưởng tài nguyên giao diện phía người dùng.
> - **D (Sai):** `API` key trong `HTTP POST` không thay đổi giao thức truyền tải sang `AMQP`.

---

### Câu 79
So sánh hai phương án gửi dữ liệu từ nút `ESP32 + BME280` lên hệ thống quản lý tập trung: đẩy trực tiếp qua `HTTP POST` tới `LAMP` so với gửi qua `MQTT Broker`, nhận định nào đúng?

- [ ] A. `HTTP POST` tự động duy trì kết nối liên tục đẩy lệnh ngược từ máy chủ xuống nút sau tường lửa NAT
- [ ] B. `HTTP POST` luôn tiêu tốn ít tiêu đề gói tin hơn `MQTT` khi gửi bản tin nhỏ vài giây một lần
- [ ] C. `MQTT` bắt buộc cài máy chủ `Apache` và chạy kịch bản `PHP` trên chính vi điều khiển `ESP32`
- [x] <span style="color: red;">**D. `MQTT` giữ kết nối nhẹ phù hợp vừa gửi dữ liệu vừa nhận lệnh điều khiển hai chiều theo thời gian thực**</span>

> **Giải thích:** `HTTP POST` đơn giản để ghi trực tiếp vào máy chủ web theo chu kỳ thưa, còn `MQTT` giảm chi phí bắt tay lặp lại và hỗ trợ đẩy lệnh xuống thiết bị tức thì.
> - **A (Sai):** `HTTP` thuần hoạt động theo hướng client chủ động gửi yêu cầu; máy chủ web không tự mở kết nối ngược qua tường lửa NAT vào thiết bị.
> - **B (Sai):** Mỗi yêu cầu `HTTP POST` riêng lẻ phải mang khối tiêu đề văn bản lớn và thường tốn chi phí thiết lập lại `TCP`/`TLS`.
> - **C (Sai):** `ESP32` đóng vai trò `MQTT Client`, không cài đặt hệ ngăn xếp `Apache`/`PHP`.
> - **D (Đúng):** Với `MQTT`, thiết bị chỉ giữ một phiên `TCP` gọn nhẹ hướng ra tới `Broker`, vừa xuất số liệu đo vừa lắng nghe `Topic` lệnh.

---

### Câu 80
Khi thiết bị đo môi trường ngoài thực địa kết nối tới máy chủ `LAMP` bị rớt mạng `Wi-Fi` trong 15 phút, thiết kế phần mềm nào trên thiết bị biên giúp bảo toàn toàn vẹn chuỗi thời gian dữ liệu?

- [x] <span style="color: red;">**A. Lưu tạm kèm dấu thời gian vào bộ nhớ đệm và gửi bù khi có mạng lại**</span>
- [ ] B. Tạm dừng mọi phép đo cảm biến mới và đặt lại toàn bộ bộ nhớ đệm thiết bị về số không
- [ ] C. Ghi đè toàn bộ các mẫu cũ bằng duy nhất giá trị mới nhất khi nhận lại được địa chỉ `IP`
- [ ] D. Tắt nguồn hoàn toàn cảm biến và chờ nhân viên kỹ thuật tới cắm thẻ nhớ lấy số liệu thủ công

> **Giải thích:** Cơ chế `Store-and-Forward` ghi nhận dữ liệu kèm mốc thời gian vào `RAM` hoặc flash rồi đẩy lên máy chủ ngay khi có mạng trở lại.
> - **A (Đúng):** Gắn dấu thời gian tại thời điểm đo thực giúp biểu đồ chuỗi thời gian trên máy chủ phản ánh đúng diễn biến thay vì bị dồn vào lúc có mạng.
> - **B (Sai):** Ngừng đo sẽ tạo khoảng trống mất mát dữ liệu quan trắc trong 15 phút sự cố.
> - **C (Sai):** Chỉ giữ mẫu mới nhất làm mất toàn bộ lịch sử biến động trong thời gian mất kết nối.
> - **D (Sai):** Yêu cầu thu thủ công làm mất tính tự động hóa của trạm quan trắc từ xa.

---

### Câu 81
Yếu tố cấu trúc nào khiến nhiều thiết bị IoT ngoài thực tế dễ tồn tại lỗ hổng bảo mật kéo dài hơn so với máy chủ hoặc máy tính cá nhân?

- [ ] A. Mọi thiết bị IoT đều sử dụng bàn phím cơ và màn hình độ phân giải cao gắn ngoài
- [ ] B. Hệ điều hành máy chủ Linux không hỗ trợ bất kỳ cơ chế kiểm soát truy cập tệp nào
- [x] <span style="color: red;">**C. Phần cứng yếu, vòng đời dài ít vá lỗi và đặt phân tán ngoài hiện trường**</span>
- [ ] D. Tất cả chuẩn truyền thông vô tuyến đều bắt buộc gửi toàn bộ mã nguồn C++ theo từng gói tin

> **Giải thích:** Bốn nguyên nhân gốc rễ làm IoT dễ tổn thương gồm giới hạn CPU/RAM để chạy mật mã nặng, thời gian sử dụng nhiều năm thiếu cập nhật, cấu hình mặc định và vị trí lắp đặt dễ bị tiếp cận vật lý.
> - **A (Sai):** Phần lớn thiết bị IoT là nút không có giao diện bàn phím hay màn hình gắn kèm.
> - **B (Sai):** Nhân Linux có đầy đủ phân quyền tệp tin, SELinux và các cơ chế kiểm soát truy cập chặt chẽ.
> - **C (Đúng):** Sự kết hợp giữa hạn chế năng lực tính toán, thiếu quy trình cập nhật lâu dài và mật khẩu mặc định tạo ra rủi ro lớn.
> - **D (Sai):** Giao thức vô tuyến chỉ truyền dữ liệu đo hoặc lệnh chứ không phát tán mã nguồn.

---

### Câu 82
Kẻ tấn công đặt thiết bị nghe lén trên mạng nội bộ để đánh cắp khóa `API` hoặc thông tin đăng nhập của bộ điều khiển nhà thông minh. Hành vi này thuộc nhóm mối đe dọa nào?

- [x] <span style="color: red;">**A. `Capture`**</span>
- [ ] B. `Disrupt`
- [ ] C. `Calibration`
- [ ] D. `Polling`

> **Giải thích:** Trong phân loại mối đe dọa IoT gồm `Capture`, `Disrupt` và `Manipulate`, hành vi thu thập trái phép thông tin bí mật hay khóa xác thực thuộc nhóm `Capture`.
> - **A (Đúng):** `Capture` tập trung vào việc đánh cắp dữ liệu nhạy cảm, khóa mật mã hoặc thông tin xác thực.
> - **B (Sai):** `Disrupt` nhằm làm gián đoạn hoặc đánh sập khả năng hoạt động bình thường của hệ thống.
> - **C (Sai):** `Calibration` là quy trình hiệu chuẩn độ chính xác cảm biến, không phải mối đe dọa bảo mật.
> - **D (Sai):** `Polling` là kỹ thuật lập trình thăm dò trạng thái định kỳ, không phải phân loại tấn công.

---

### Câu 83
Một chiến dịch tấn công làm quá tải `MQTT Broker` bằng hàng triệu yêu cầu kết nối giả khiến cảm biến thật không thể gửi dữ liệu cảnh báo cháy. Hành vi này tác động trực tiếp vào nhóm mối đe dọa và yêu cầu an toàn nào?

- [ ] A. Nhóm `Capture` và yêu cầu `Confidentiality`
- [x] <span style="color: red;">**B. Nhóm `Disrupt` và yêu cầu `Availability`**</span>
- [ ] C. Nhóm `Manipulate` và yêu cầu `Confidentiality`
- [ ] D. Nhóm `Capture` và yêu cầu `Integrity`

> **Giải thích:** Làm tê liệt dịch vụ khiến thiết bị hợp lệ mất khả năng truyền tin thuộc nhóm mối đe dọa `Disrupt` và vi phạm trực tiếp tính sẵn sàng `Availability`.
> - **A (Sai):** `Capture` và `Confidentiality` liên quan đến lộ lọt bí mật nội dung dữ liệu chứ không phải làm nghẽn dịch vụ.
> - **B (Đúng):** Tấn công từ chối dịch vụ thuộc nhóm `Disrupt` vì làm gián đoạn vận hành và phá vỡ `Availability`.
> - **C (Sai):** `Manipulate` liên quan tới sửa đổi trái phép dữ liệu hoặc hành vi hệ thống.
> - **D (Sai):** `Integrity` bảo vệ dữ liệu khỏi bị chỉnh sửa trái phép, khác với đảm bảo dịch vụ luôn sẵn sàng.

---

### Câu 84
Tin tặc chiếm quyền thay đổi thông số ngưỡng tắt quạt tản nhiệt trong hệ thống làm mát máy chủ nhằm làm hỏng phần cứng âm thầm mà hệ thống vẫn hoạt động bề ngoài. Hành vi này thuộc nhóm mối đe dọa nào?

- [ ] A. `Disrupt`
- [ ] B. `Capture`
- [ ] C. `Broadcast`
- [x] <span style="color: red;">**D. `Manipulate`**</span>

> **Giải thích:** Can thiệp sửa đổi cấu hình, lệnh điều khiển hoặc firmware làm sai lệch logic vận hành của hệ thống là đặc trưng của nhóm mối đe dọa `Manipulate`.
> - **A (Sai):** `Disrupt` tập trung làm ngừng hoạt động hoặc làm nghẽn đường truyền hệ thống.
> - **B (Sai):** `Capture` chỉ thu thập trộm dữ liệu hoặc khóa xác thực mà không làm biến đổi cấu hình.
> - **C (Sai):** `Broadcast` là khái niệm phát quảng bá gói tin trong mạng chứ không phải nhóm mối đe dọa.
> - **D (Đúng):** `Manipulate` làm biến dạng thông số, dữ liệu hoặc mã điều khiển để gây hậu quả vật lý hoặc sai lệch nghiệp vụ.

---

### Câu 85
Để bảo đảm đồng thời `Integrity` và `Authenticity` cho lệnh đóng mở cửa cuốn gửi từ máy chủ xuống khóa thông minh, cơ chế mật mã nào phù hợp nhất?

- [ ] A. Nén gói tin bằng thuật toán nén không mất dữ liệu trước khi gửi qua `UDP`
- [x] <span style="color: red;">**B. Gắn `HMAC` hoặc chữ ký số kèm dấu thời gian để chống giả mạo**</span>
- [ ] C. Ẩn địa chỉ IP máy chủ bằng cách đổi cổng dịch vụ `HTTP` sang một số ngẫu nhiên
- [ ] D. Lưu trữ bản sao lệnh điều khiển dạng văn bản thuần trong tệp nhật ký công khai

> **Giải thích:** Mã xác thực `HMAC` hoặc chữ ký số bảo đảm cả `Authenticity` và `Integrity` nhờ phát hiện sửa đổi trái phép và xác minh đúng nguồn gửi.
> - **A (Sai):** Thuật toán nén chỉ giảm kích thước dữ liệu, không chứng minh được nguồn gửi hay chống giả mạo.
> - **B (Đúng):** Bên nhận kiểm tra khóa bí mật hoặc khóa công khai để xác nhận lệnh không bị sửa và đúng máy chủ phát hành.
> - **C (Sai):** Đổi số cổng chỉ là che giấu đơn giản, không có giá trị xác thực mật mã hay kiểm tra toàn vẹn.
> - **D (Sai):** Lưu văn bản thuần trong tệp công khai làm tăng nguy cơ lộ thông tin chứ không bảo vệ lệnh.

---

### Câu 86
Trong kịch bản tấn công máy chủ điều khiển giả mạo (`MITM`), thiết bị IoT kết nối nhầm tới trạm trung gian do kẻ tấn công dựng lên để nhận lệnh độc hại. Biện pháp phòng ngừa kỹ thuật hiệu quả nhất là gì?

- [ ] A. Tắt hoàn toàn kiểm tra tên miền trên ứng dụng di động khi kết nối tới mạng công cộng
- [ ] B. Cho phép thiết bị tự động chấp nhận mọi chứng chỉ tự ký bất kỳ để giảm lỗi kết nối
- [ ] C. Truyền toàn bộ lệnh điều khiển qua giao thức `HTTP` không mã hóa cho dễ kiểm tra lỗi
- [x] <span style="color: red;">**D. Dùng `TLS` kèm xác thực chứng chỉ máy chủ hợp lệ và xác thực hai chiều cho thiết bị**</span>

> **Giải thích:** Thiết bị cần xác minh chuỗi tin cậy của chứng chỉ `TLS` máy chủ (như `CA` tin cậy hoặc certificate pinning) và dùng chứng chỉ client để ngăn giả mạo hai đầu.
> - **A (Sai):** Bỏ qua kiểm tra tên miền giúp kẻ tấn công dễ dàng dùng chứng chỉ của tên miền khác đánh lừa thiết bị.
> - **B (Sai):** Chấp nhận chứng chỉ bất kỳ vô hiệu hóa lớp bảo vệ chống mạo danh máy chủ của `TLS`.
> - **C (Sai):** `HTTP` thuần không có cơ chế xác thực danh tính máy chủ hay mã hóa đường truyền.
> - **D (Đúng):** Xác thực chứng chỉ máy chủ chặn máy chủ giả mạo, còn xác thực hai chiều (`mTLS`) chặn thiết bị lạ kết nối.

---

### Câu 87
Một camera giám sát thương mại vẫn mở sẵn dịch vụ `Telnet` ở cổng `23` với tài khoản mặc định của nhà sản xuất sau khi xuất xưởng. Nguy cơ trực tiếp nhất đối với thiết bị này là gì?

- [x] <span style="color: red;">**A. Bị quét tự động và chiếm quyền điều khiển từ xa để gia nhập mạng botnet IoT**</span>
- [ ] B. Cảm biến ảnh CMOS tự động chuyển dải nhạy quang sang hồng ngoại vào ban ngày
- [ ] C. Thẻ nhớ microSD tự chuyển sang định dạng chỉ đọc để chặn ghi đè khung hình cũ
- [ ] D. Tần số phát của bộ định tuyến `Wi-Fi` nội bộ tự chuyển từ `2.4 GHz` sang `5 GHz`

> **Giải thích:** Cổng quản trị mở công khai kèm mật khẩu mặc định là con đường phổ biến nhất khiến thiết bị IoT bị phần mềm độc hại quét tự động và biến thành botnet phát động `DDoS`.
> - **A (Đúng):** Kịch bản cổng mở kết hợp thông tin đăng nhập mặc định cho phép kẻ tấn công chiếm shell hệ thống hàng loạt.
> - **B (Sai):** Lỗ hổng dịch vụ mạng `Telnet` không tự thay đổi cấu hình phần cứng cảm biến quang học.
> - **C (Sai):** Mở cổng `Telnet` không tự kích hoạt lệnh khóa định dạng thẻ nhớ lưu trữ.
> - **D (Sai):** Dịch vụ phần mềm trên camera không điều chỉnh băng tần phần cứng của router ngoài.

---

### Câu 88
Trong mạng nội bộ dùng chung giữa điện thoại, máy tính và thiết bị IoT, việc thiết bị truyền dữ liệu và mật khẩu qua `HTTP` hoặc `MQTT` không mã hóa tạo điều kiện trực tiếp cho kiểu tấn công nào?

- [ ] A. Thay đổi điện áp nguồn cấp vào chân `ADC` từ xa thông qua gói tin `DNS`
- [ ] B. Xóa sạch mã máy trong bộ nhớ chỉ đọc `ROM` của vi điều khiển thông qua màn hình
- [x] <span style="color: red;">**C. Nghe lén mạng nội bộ để lấy thông tin xác thực và chèn lệnh**</span>
- [ ] D. Tự động chuyển đổi thiết bị từ kiến trúc `MCU` 8-bit sang `SBC` 64-bit

> **Giải thích:** Trên mạng LAN dùng chung, các thiết bị khác trong cùng phân đoạn có thể nghe lén gói tin văn bản thuần (như ARP spoofing hoặc bắt gói không mã hóa) để lộ bí mật.
> - **A (Sai):** Gói tin `DNS` không thể thay đổi mức điện áp vật lý của nguồn cấp mạch.
> - **B (Sai):** Bộ nhớ chỉ đọc `ROM` không thể bị xóa qua thao tác nghe lén lưu lượng mạng.
> - **C (Đúng):** Lưu lượng không mã hóa làm lộ token, mật khẩu và cấu trúc topic điều khiển cho kẻ nghe lén trong LAN.
> - **D (Sai):** Nghe lén mạng không thể làm thay đổi kiến trúc phần cứng vật lý của bộ xử lý.

---

### Câu 89
Trên giao diện quản trị web của một `IoT Gateway`, việc thiếu kiểm tra mã chống giả mạo yêu cầu (`CSRF` token) kết hợp không lọc dữ liệu hiển thị (`XSS`) dẫn tới rủi ro gì khi người quản trị truy cập trình duyệt?

- [ ] A. Mã nguồn firmware C++ trên cảm biến tự biên dịch lại sang ngôn ngữ PHP
- [x] <span style="color: red;">**B. Chèn mã thực thi trong trình duyệt để đổi cấu hình Gateway trái phép**</span>
- [ ] C. Trình duyệt tự động hạ chuẩn bảo mật của thẻ nhớ sang chế độ chỉ ghi nhị phân
- [ ] D. Cảm biến nhiệt độ gắn với Gateway tự ngắt điện trở kéo lên nội bộ trên phần cứng

> **Giải thích:** `XSS` cho phép chèn JavaScript độc hại đánh cắp phiên đăng nhập quản trị, còn `CSRF` lợi dụng phiên đang đăng nhập để âm thầm gửi lệnh đổi mật khẩu hoặc mở cổng thiết bị.
> - **A (Sai):** Lỗ hổng web không làm trình duyệt biên dịch lại firmware sang ngôn ngữ khác.
> - **B (Đúng):** Kết hợp `XSS`/`CSRF` trên giao diện điều khiển cục bộ là con đường chiếm quyền thiết bị qua trình duyệt người dùng.
> - **C (Sai):** Lỗ hổng tầng web không tác động chuẩn vật lý của thẻ nhớ thiết bị.
> - **D (Sai):** Chế độ điện trở kéo nội bộ do firmware thiết lập, không chịu chi phối từ lỗ hổng JavaScript.

---

### Câu 90
Trong máy chủ `LAMP` tiếp nhận dữ liệu từ hàng trăm nút `ESP32`, đoạn mã `PHP` nối trực tiếp chuỗi đầu vào từ thiết bị vào câu lệnh `SQL` sẽ mở ra lỗ hổng `SQLi`. Biện pháp khắc phục triệt để tại mã nguồn là gì?

- [x] <span style="color: red;">**A. Dùng `Prepared Statements` tách riêng khung `SQL` và tham số**</span>
- [ ] B. Chuyển toàn bộ tên bảng `MySQL` từ chữ thường sang chữ in hoa để giấu cấu trúc
- [ ] C. Yêu cầu cảm biến giảm tần suất gửi dữ liệu xuống còn một lần mỗi tuần
- [ ] D. Ẩn thông báo lỗi bằng cách đổi phần mở rộng tệp kịch bản từ `.php` sang `.txt`

> **Giải thích:** `Prepared Statements` gửi mẫu truy vấn và giá trị tham số tách riêng tới bộ máy cơ sở dữ liệu, khiến dữ liệu đầu vào không thể thay đổi cấu trúc cú pháp `SQL`.
> - **A (Đúng):** Truy vấn tham số hóa ngăn chặn chèn cú pháp độc hại bất kể nội dung chuỗi đầu vào từ thiết bị.
> - **B (Sai):** Đổi chữ hoa chữ thường tên bảng không ngăn được kỹ thuật khai thác `SQLi`.
> - **C (Sai):** Giảm tần suất gửi không sửa được lỗi thực thi chuỗi lệnh trái phép trên từng yêu cầu.
> - **D (Sai):** Đổi đuôi sang `.txt` làm máy chủ web hiển thị thẳng mã nguồn PHP ra cho kẻ tấn công đọc.

---

### Câu 91
Để chống lại các cuộc tấn công `Brute-force` và tình trạng dùng chung mật khẩu mặc định hàng loạt khi sản xuất thiết bị IoT, nhà phát triển nên kết hợp nhóm biện pháp nào?

- [ ] A. Đặt chung mật khẩu `admin123` nhưng ẩn tên tài khoản bằng màu chữ trùng màu nền
- [ ] B. Cho phép thử sai mật khẩu không giới hạn để tránh gây phiền phức cho người dùng thật
- [ ] C. Lưu mật khẩu người dùng dưới dạng văn bản thuần trong cookie trình duyệt không mã hóa
- [x] <span style="color: red;">**D. Đặt mật khẩu riêng từng máy, giới hạn đăng nhập sai và bật `2FA`**</span>

> **Giải thích:** Không dùng mật khẩu mặc định giống nhau giữa các máy, áp dụng khóa tạm thời hoặc làm chậm sau nhiều lần thử sai và bổ sung `2FA` giúp chặn hiệu quả tấn công dò mật khẩu.
> - **A (Sai):** Mật khẩu chung dễ bị phát tán trong danh sách tấn công tự động và giấu màu chữ không che được mã nguồn HTML.
> - **B (Sai):** Không giới hạn số lần thử giúp công cụ tự động dò hàng nghìn mật khẩu mỗi phút dễ dàng.
> - **C (Sai):** Lưu mật khẩu thuần trong cookie rất dễ bị đánh cắp qua `XSS` hoặc truy cập máy chung.
> - **D (Đúng):** Mật khẩu duy nhất theo máy ngăn lây lan hàng loạt, còn giới hạn thử sai kết hợp `2FA` bảo vệ mạnh tài khoản quản trị.

---

### Câu 92
Áp dụng nguyên tắc `Least Privilege` khi phân quyền cho một tài khoản dịch vụ `MQTT` của cảm biến đo nhiệt độ phòng cần thực hiện theo cách nào?

- [ ] A. Cấp quyền quản trị hệ thống `root` cho cảm biến để dễ cấu hình lại mọi thiết bị khác
- [ ] B. Mở quyền đăng ký đọc `Topic` `#` toàn hệ thống cho tất cả cảm biến kiểm tra lẫn nhau
- [x] <span style="color: red;">**C. Chỉ cấp quyền `Publish` lên đúng `Topic` của chính cảm biến đó**</span>
- [ ] D. Tắt hoàn toàn cơ chế xác thực tên người dùng và mật khẩu trên `Broker` trong mạng nội bộ

> **Giải thích:** `Least Privilege` giới hạn mỗi thiết bị và tài khoản chỉ có đúng quyền tối thiểu cần cho chức năng của nó, nhằm khoanh vùng thiệt hại nếu một nút bị chiếm quyền.
> - **A (Sai):** Cấp quyền `root` khiến kẻ tấn công chiếm được một cảm biến nhỏ sẽ khống chế được toàn mạng.
> - **B (Sai):** Cho phép mọi cảm biến đọc toàn bộ `Topic` `#` làm lộ dữ liệu nhạy cảm của các phân hệ khác.
> - **C (Đúng):** Nếu nút cảm biến bị xâm nhập, kẻ tấn công không thể phát lệnh giả tới cơ cấu chấp hành hay đọc lén phòng khác.
> - **D (Sai):** Bỏ xác thực trên `Broker` cho phép mọi thiết bị lạ trong mạng tự ý gửi và đọc dữ liệu.

---

### Câu 93
Vì sao khung an toàn IoT cảnh báo rủi ro khi bật giao thức `UPnP` trên bộ định tuyến và thiết bị IoT gia đình?

- [ ] A. `UPnP` làm giảm dung lượng bộ nhớ flash khả dụng của cảm biến xuống còn một nửa sau mỗi giờ
- [ ] B. `UPnP` ép buộc mọi thiết bị `Wi-Fi` phải chuyển sang giao tiếp bằng cáp đồng trục chậm chạp
- [ ] C. `UPnP` xóa toàn bộ chứng chỉ bảo mật `TLS` được cài sẵn trên hệ điều hành điện thoại người dùng
- [x] <span style="color: red;">**D. Thiết bị nhiễm mã độc có thể tự mở cổng NAT đưa dịch vụ nội bộ ra mạng ngoài**</span>

> **Giải thích:** `UPnP` cho phép thiết bị trong mạng LAN yêu cầu router tự động `Port Forwarding` ra Internet không cần xác thực mạnh, vô tình phơi bày thiết bị yếu ra toàn cầu.
> - **A (Sai):** `UPnP` không tiêu hao hay chia đôi bộ nhớ flash của cảm biến theo thời gian.
> - **B (Sai):** `UPnP` là giao thức phát hiện và cấu hình mạng ở lớp ứng dụng IP, không đổi phần cứng sang cáp đồng trục.
> - **C (Sai):** `UPnP` không truy cập hay xóa kho chứng chỉ của điện thoại người dùng.
> - **D (Đúng):** Lỗ hổng hoặc mã độc trong LAN có thể lạm dụng `UPnP` để mở lối truy cập từ ngoài Internet vào camera hay NAS nội bộ.

---

### Câu 94
Khi thiết kế cơ chế bảo vệ dữ liệu truyền từ bộ điều khiển công nghiệp lên đám mây, vì sao kỹ sư phải dùng các chuẩn đã được kiểm chứng như `SSL/TLS` hoặc `AES-GCM` thay vì tự viết thuật toán mã hóa riêng?

- [ ] A. Vì luật bản quyền phần mềm cấm lập trình viên viết các phép toán dịch bit trong ngôn ngữ C
- [x] <span style="color: red;">**B. Vì thuật toán tự chế chưa qua phản biện nên dễ lộ điểm yếu giải mã**</span>
- [ ] C. Vì chuẩn `TLS` làm cho gói tin dữ liệu không còn cần địa chỉ `IP` đích khi đi qua router
- [ ] D. Vì thuật toán tự chế luôn làm tăng tốc độ xung nhịp phần cứng của vi điều khiển lên gấp ba

> **Giải thích:** Việc che giấu thuật toán tự chế không chống được phân tích mật mã hiện đại; các chuẩn mở như `AES` và `TLS` được cộng đồng thẩm định chặt chẽ.
> - **A (Sai):** Ngôn ngữ C hoàn toàn cho phép viết phép toán bit tự do; vấn đề nằm ở độ an toàn mật mã học.
> - **B (Đúng):** Thuật toán tự thiết kế dễ sai sót ở khâu sinh khóa ngẫu nhiên, chế độ khối hoặc xác thực thông điệp, dễ bị phá vỡ nhanh chóng.
> - **C (Sai):** Gói tin mã hóa `TLS` vẫn chạy trên tầng `TCP/IP` nên bắt buộc có địa chỉ `IP` đích.
> - **D (Sai):** Thuật toán phần mềm không làm tăng tốc độ xung nhịp vật lý của chip.

---

### Câu 95
Một hệ thống dùng `HTTPS` (`TLS`) để truyền số liệu bệnh án từ cổng y tế tại nhà lên máy chủ, nhưng dữ liệu sau khi lưu vào cơ sở dữ liệu lại để dạng văn bản thuần trên ổ đĩa không mã hóa. Lỗ hổng bảo mật nào vẫn còn tồn tại?

- [ ] A. Dữ liệu trên đường truyền không dây không được mã hóa khi qua bộ định tuyến
- [ ] B. Trình duyệt người dùng không thể hiển thị được biểu đồ nhiệt độ nhịp tim
- [x] <span style="color: red;">**C. Dữ liệu lưu trữ chưa mã hóa nên dễ bị đọc nếu lộ bản sao lưu đĩa**</span>
- [ ] D. Giao thức `TLS` tự động giải mã ngược các gói tin cũ và phát công khai ra mạng nội bộ

> **Giải thích:** `TLS` chỉ bảo vệ dữ liệu `In transit`; bảo mật toàn diện cần kết hợp mã hóa dữ liệu `At rest` và kiểm soát truy cập kho lưu trữ.
> - **A (Sai):** `HTTPS` đã mã hóa dữ liệu trong quá trình truyền giữa cổng y tế và máy chủ.
> - **B (Sai):** Mã hóa lưu trữ hay đường truyền không cản trở việc dựng biểu đồ sau khi dịch vụ giải mã hợp lệ.
> - **C (Đúng):** Kẻ tấn công đánh cắp tệp sao lưu cơ sở dữ liệu hoặc truy cập trái phép ổ đĩa vẫn đọc nguyên vẹn dữ liệu nhạy cảm.
> - **D (Sai):** `TLS` không tự ý giải mã và phát công khai dữ liệu đã truyền.

---

### Câu 96
Ứng dụng di động gọi `REST API` tới Cloud IoT để lấy dữ liệu camera theo đường dẫn `/api/devices/1042/stream`, nhưng máy chủ chỉ kiểm tra người dùng đã đăng nhập mà không kiểm tra thiết bị `1042` có thuộc quyền sở hữu của người đó hay không. Lỗ hổng này cho phép điều gì?

- [ ] A. Tăng độ phân giải khung hình camera vượt giới hạn phần cứng cảm biến ảnh
- [ ] B. Khắc phục hoàn toàn hiện tượng mất kết nối `Wi-Fi` tại hộ gia đình khi mất điện
- [ ] C. Tự động cập nhật hệ điều hành Android trên điện thoại mà không cần xác nhận
- [x] <span style="color: red;">**D. Người dùng khác chỉ cần đổi ID trên URL để xem trộm camera người khác**</span>

> **Giải thích:** Lỗi thiếu kiểm tra phân quyền theo đối tượng tài nguyên (`IDOR`) khiến người dùng hợp lệ truy cập chéo thiết bị của tài khoản khác.
> - **A (Sai):** Lỗi kiểm soát truy cập ở tầng `API` không thay đổi đặc tính phần cứng ống kính và cảm biến.
> - **B (Sai):** Lỗ hổng bảo mật `API` không cải thiện độ ổn định kết nối mạng tại chỗ.
> - **C (Sai):** `API` dữ liệu camera không điều khiển được quy trình nâng cấp hệ điều hành điện thoại.
> - **D (Đúng):** Máy chủ `API` bắt buộc phải đối chiếu cả danh tính phiên đăng nhập lẫn quyền sở hữu thực tế với mã thiết bị được yêu cầu.

---

### Câu 97
Nhóm nguyên tắc bảo vệ quyền riêng tư khi thu thập dữ liệu từ thiết bị IoT gia đình khuyến nghị áp dụng thực hành nào ngay từ khâu thiết kế?

- [x] <span style="color: red;">**A. Chỉ thu thập dữ liệu tối thiểu phục vụ đúng tính năng, ẩn danh hóa định danh cá nhân và xin đồng thuận rõ ràng**</span>
- [ ] B. Ghi âm và gửi liên tục toàn bộ âm thanh phòng khách lên đám mây ở độ phân giải cao dù tắt tính năng giọng nói
- [ ] C. Chia sẻ tự động tọa độ định vị `GPS` chính xác của người dùng cho mọi bên quảng cáo thứ ba theo mặc định
- [ ] D. Lưu không giới hạn toàn bộ dữ liệu sinh trắc học thô và không cho người dùng xóa tài khoản

> **Giải thích:** Nguyên tắc giảm thiểu dữ liệu, ẩn danh hóa và minh bạch sự đồng thuận giúp giảm rủi ro pháp lý lẫn thiệt hại nếu hệ thống gặp sự cố rò rỉ dữ liệu.
> - **A (Đúng):** Thu thập vừa đủ nhu cầu nghiệp vụ và tách rời danh tính cá nhân là chuẩn mực thiết kế bảo vệ quyền riêng tư.
> - **B (Sai):** Thu thập dữ liệu ngoài phạm vi cần thiết và không báo trước vi phạm nghiêm trọng quyền riêng tư.
> - **C (Sai):** Chia sẻ vị trí chính xác mặc định cho bên thứ ba làm tăng nguy cơ theo dõi người dùng ngoài ý muốn.
> - **D (Sai):** Lưu giữ không giới hạn và không cho người dùng quyền xóa dữ liệu trái với nguyên tắc kiểm soát dữ liệu cá nhân.

---

### Câu 98
Một thiết bị tải bản cập nhật firmware qua kênh mã hóa `HTTPS` (`TLS`). Vì sao cơ chế an toàn cập nhật vẫn yêu cầu kiểm tra chữ ký số của gói firmware và bật `Secure Boot` thay vì chỉ tin tưởng vào `TLS`?

- [ ] A. Vì `TLS` chỉ làm chậm tốc độ tải tệp nhị phân chứ không mã hóa nội dung dữ liệu tải về
- [ ] B. Vì `Secure Boot` dùng để tăng dung lượng bộ nhớ flash trên vi điều khiển lên gấp đôi
- [x] <span style="color: red;">**C. Vì `TLS` không chặn được firmware giả nếu máy chủ tải về bị chiếm hoặc nạp ngoại tuyến**</span>
- [ ] D. Vì chữ ký số giúp bỏ qua bước biên dịch mã nguồn C++ và chạy thẳng tệp văn bản thô trên CPU

> **Giải thích:** Chữ ký số gắn với khóa bí mật của nhà sản xuất (tách khỏi hạ tầng web) và `Secure Boot` xác minh tính hợp lệ của chính ảnh firmware trước khi cho phép thực thi.
> - **A (Sai):** `TLS` mã hóa dữ liệu rất tốt trên đường truyền giữa máy chủ và thiết bị.
> - **B (Sai):** `Secure Boot` là cơ chế kiểm tra chữ ký khởi động, không mở rộng dung lượng vật lý bộ nhớ flash.
> - **C (Đúng):** Nếu kẻ tấn công chèn tệp giả lên máy chủ cập nhật hoặc nạp qua cổng `USB`/`SD` cục bộ, chỉ chữ ký số và `Anti-rollback` mới chặn được mã độc chạy.
> - **D (Sai):** Bộ xử lý vẫn chạy mã máy nhị phân đã biên dịch; chữ ký số chỉ chứng thực nguồn gốc và toàn vẹn.

---

### Câu 99
Khi chuyển sản phẩm IoT từ giai đoạn thử nghiệm sang bản thương mại bán ra thị trường, kỹ sư cần xử lý các cổng giao tiếp phần cứng như `UART`, `JTAG` và khe `USB` trên bo mạch theo hướng nào?

- [ ] A. Mở sẵn quyền `root` không mật khẩu trên cổng `UART` để người dùng dễ đọc mật mã hệ thống
- [x] <span style="color: red;">**B. Vô hiệu hóa hoặc khóa giao diện gỡ lỗi `JTAG`/`UART`, hạn chế thiết bị lưu trữ ngoài không tin cậy**</span>
- [ ] C. Cung cấp sẵn cổng nạp `ICSP` hở ra ngoài vỏ để người dùng tự cập nhật bản vá hằng ngày
- [ ] D. Lưu trữ khóa bí mật ký firmware dạng văn bản thuần trên thẻ nhớ `SD` gắn rời bên ngoài vỏ

> **Giải thích:** Triển khai thực địa cho phép kẻ tấn công tiếp cận vật lý bo mạch; cần tắt shell gỡ lỗi `UART`, khóa đọc flash qua `JTAG` và vô hiệu hóa tự động chạy từ `USB` rời.
> - **A (Sai):** Mở sẵn `root` qua `UART` giúp kẻ tấn công chỉ cần cắm cáp nối tiếp là trích xuất được toàn bộ hệ thống.
> - **B (Đúng):** Đóng bề mặt tấn công vật lý ngăn việc rút trích firmware, khóa bảo mật và chèn mã độc trực tiếp tại hiện trường.
> - **C (Sai):** Cổng `ICSP` lộ thiên ngoài vỏ cho phép kẻ tấn công đọc hoặc nạp lại firmware trực tiếp bằng mạch nạp rẻ tiền.
> - **D (Sai):** Khóa bí mật không được để lộ trên phương tiện lưu trữ tháo rời dễ đọc.

---

### Câu 100
Vai trò chính của cơ chế ghi nhật ký sự kiện bảo mật và gửi cảnh báo bất thường trong vận hành hệ thống IoT dài hạn là gì?

- [x] <span style="color: red;">**A. Phát hiện sớm thử đăng nhập trái phép, kết nối lạ hoặc sửa cấu hình bất thường**</span>
- [ ] B. Ngăn chặn hoàn toàn sóng điện từ bên ngoài tác động lên ăng-ten của các cảm biến `BLE`
- [ ] C. Thay thế toàn bộ nhu cầu sử dụng mật khẩu, chứng chỉ `TLS` và tường lửa trên máy chủ đám mây
- [ ] D. Tự động tăng thời lượng pin của nút cảm biến lên gấp ba lần thông qua việc ghi tệp nhật ký liên tục

> **Giải thích:** Giám sát nhật ký giúp phát hiện hành vi thăm dò, đột nhập hay thiết bị hoạt động sai quy luật để kịp thời cô lập nút bị xâm nhập và khắc phục.
> - **A (Đúng):** Thiếu nhật ký và cảnh báo khiến sự cố xâm nhập có thể kéo dài nhiều tháng mà quản trị viên không hay biết.
> - **B (Sai):** Ghi nhật ký phần mềm không có khả năng chắn nhiễu sóng điện từ vật lý.
> - **C (Sai):** Nhật ký thuộc lớp phát hiện và ứng phó, đóng vai trò bổ trợ chứ không thay thế cơ chế phòng ngừa mật mã và xác thực.
> - **D (Sai):** Ghi chép nhật ký tiêu tốn thêm tài nguyên lưu trữ và truyền dẫn, không tự kéo dài pin nếu không tối ưu.

---

### Câu 101
Trong quy trình kỹ thuật thiết kế một hệ thống IoT hoàn chỉnh, vì sao bước xác định yêu cầu bài toán (tần suất lấy mẫu, môi trường, nguồn điện, độ trễ) phải đi trước khâu chọn vi điều khiển và giao thức mạng?

- [ ] A. Vì ngôn ngữ lập trình Python chỉ biên dịch được sau khi vẽ xong giao diện trang quản trị web
- [x] <span style="color: red;">**B. Vì yêu cầu bài toán quyết định ngân sách pin, cảm biến và chuẩn mạng**</span>
- [ ] C. Vì mọi vi điều khiển trên thị trường đều chỉ chạy một giao thức duy nhất do người dùng vẽ sơ đồ chọn
- [ ] D. Vì khâu lắp đặt cảm biến ngoài trời không bị ảnh hưởng bởi điều kiện thời tiết hay khoảng cách truyền

> **Giải thích:** Chọn sai ràng buộc ngay từ đầu dẫn tới lãng phí phần cứng (chọn `Wi-Fi` cho nút pin chạy 1 năm) hoặc thiếu năng lực xử lý (chọn `MCU` 8-bit cho thị giác máy tính).
> - **A (Sai):** Python là ngôn ngữ thông dịch và không phụ thuộc thứ tự vẽ giao diện web trước khi lập trình.
> - **B (Đúng):** Ràng buộc thực tế về nguồn điện, cự ly và tần suất đo là căn cứ kỹ thuật để phối hợp đúng phần cứng và giao thức.
> - **C (Sai):** Phần lớn bo mạch hiện đại hỗ trợ nhiều chuẩn giao tiếp chứ không cố định một giao thức.
> - **D (Sai):** Môi trường khắc nghiệt và cự ly truyền tác động trực tiếp tới tiêu chuẩn bảo vệ vỏ bọc và công nghệ vô tuyến.

---

### Câu 102
Trong hệ thống nông nghiệp thủy canh thông minh, hai chỉ số `pH` và `EC` (hoặc `TDS`) của dung dịch dinh dưỡng phản ánh thông tin gì cho bộ điều khiển?

- [x] <span style="color: red;">**A. `pH` đo độ chua kiềm để cây hấp thụ, `EC` đo nồng độ muối dinh dưỡng**</span>
- [ ] B. `pH` đo tốc độ bay hơi nước bề mặt lá, còn `EC` đo cường độ bức xạ tia cực tím từ đèn trồng cây
- [ ] C. `pH` đo nồng độ khí `CO2` xung quanh nhà màng, còn `EC` đo lưu lượng dòng chảy qua máy bơm tổng
- [ ] D. `pH` đo độ ẩm không khí bên ngoài nhà kính, còn `EC` đo điện áp pin dự phòng của trạm quan trắc

> **Giải thích:** Nếu `pH` lệch khỏi vùng tối ưu (thường 5.5–6.5), cây không hấp thu được khoáng chất dù nồng độ dinh dưỡng `EC` trong bể vẫn đủ.
> - **A (Đúng):** Đo đồng thời `pH` và `EC` giúp bộ điều khiển châm chính xác dung dịch điều chỉnh axit/kiềm và phân bón bổ sung.
> - **B (Sai):** Đo bức xạ ánh sáng dùng cảm biến quang phổ hoặc `PAR`, không dùng đầu dò `EC`.
> - **C (Sai):** Khí `CO2` và lưu lượng bơm được đo bằng cảm biến khí và cảm biến lưu lượng riêng biệt.
> - **D (Sai):** Đo độ ẩm không khí và điện áp pin không phải chức năng của đầu dò `pH` và `EC` trong dung dịch.

---

### Câu 103
Khi tự động hóa châm dung dịch dinh dưỡng thủy canh theo cơ chế `Closed-loop`, vì sao kỹ sư cần thiết lập thời gian nghỉ chờ khuấy trộn giữa hai lần kích bơm nhỏ giọt?

- [ ] A. Để máy chủ đám mây kịp đổi sang giao thức `FTP` truyền ảnh chụp rễ cây về điện thoại
- [ ] B. Để đầu dò `pH` tự động chuyển chế độ nguồn nuôi từ dòng một chiều sang xoay chiều
- [ ] C. Để giảm tốc độ quay của quạt làm mát bên trong chip cảm biến nhiệt độ không khí
- [x] <span style="color: red;">**D. Để dung dịch hòa tan đều trước khi đo lại, tránh châm quá liều gây sốc**</span>

> **Giải thích:** Hệ thống thủy lực có độ trễ đáp ứng từ lúc bơm dung dịch vào bể tới khi cảm biến ở đầu ra ghi nhận đúng giá trị ổn định mới.
> - **A (Sai):** Chu trình bơm châm dinh dưỡng diễn ra cục bộ theo vòng điều khiển, không phụ thuộc giao thức `FTP`.
> - **B (Sai):** Đầu dò `pH` luôn hoạt động bằng mạch đo tương tự điện áp thấp ổn định.
> - **C (Sai):** Cảm biến nhiệt độ không khí thông thường không trang bị quạt làm mát bên trong chip.
> - **D (Đúng):** Nếu đọc và kích bơm liên tiếp khi dung dịch chưa hòa tan đều, mạch hồi tiếp dễ châm vượt ngưỡng an toàn.

---

### Câu 104
Đầu dò `pH` và `EC` ngâm liên tục trong bể dung dịch dinh dưỡng nông nghiệp thường sai lệch số đo sau vài tuần vận hành. Giải pháp bảo trì kỹ thuật nào giúp duy trì độ tin cậy đo lường?

- [ ] A. Đẩy tần suất lấy mẫu `ADC` lên 100 kHz để ép giá trị đo tự quay về mốc chuẩn ban đầu
- [ ] B. Tắt hoàn toàn cơ chế bù nhiệt độ trên phần mềm vì nhiệt độ nước không ảnh hưởng phép đo `EC`
- [x] <span style="color: red;">**C. Làm sạch cặn bám, bù nhiệt độ nước và `Calibration` bằng dung dịch chuẩn**</span>
- [ ] D. Bọc kín đầu thủy tinh cảm biến `pH` bằng màng nhựa cách ly hoàn toàn khỏi nước dung dịch

> **Giải thích:** Hiện tượng bám màng sinh học và trôi điện cực làm giảm độ nhạy đầu dò theo thời gian, đòi hỏi vệ sinh và hiệu chuẩn định kỳ theo dung dịch chuẩn pH 4.0/7.0.
> - **A (Sai):** Tăng tốc độ lấy mẫu điện tử không sửa được sai lệch điện hóa trên bề mặt đầu dò.
> - **B (Sai):** Độ dẫn điện `EC` phụ thuộc mạnh vào nhiệt độ dung dịch, nên cần cảm biến nhiệt độ nước đi kèm để bù trừ.
> - **C (Đúng):** Vệ sinh đầu dò, bù nhiệt độ và hiệu chuẩn định kỳ bảo đảm vòng điều khiển nhận số liệu tin cậy.
> - **D (Sai):** Đầu dò `pH` cần tiếp xúc trực tiếp với ion dung dịch qua bầu thủy tinh nhạy cảm mới đo được điện thế.

---

### Câu 105
Trong kiến trúc `Smart Home`, lợi ích thực tế nhất của việc đặt bộ `Gateway` xử lý luật tự động cục bộ thay vì phụ thuộc hoàn toàn vào `Cloud` là gì?

- [ ] A. Loại bỏ hoàn toàn nhu cầu cấp điện lưới xoay chiều cho các thiết bị gia dụng trong nhà
- [x] <span style="color: red;">**B. Kịch bản tại chỗ vẫn phản hồi nhanh ngay cả khi mất kết nối Internet**</span>
- [ ] C. Cho phép mọi cảm biến `Zigbee` kết nối trực tiếp tới vệ tinh viễn thông mà không cần bộ thu phát
- [ ] D. Biến mọi bóng đèn sợi đốt thông thường thành nút định tuyến cáp quang tốc độ cao

> **Giải thích:** Xử lý cục bộ qua `Gateway` trong nhà giảm độ trễ phản hồi xuống dưới vài chục mili-giây và duy trì tự động hóa thiết yếu khi mất kết nối WAN.
> - **A (Sai):** Thiết bị gia dụng và `Gateway` vẫn cần nguồn điện vận hành bình thường.
> - **B (Đúng):** Đưa kịch bản cốt lõi về xử lý tại biên trong nhà đảm bảo độ tin cậy và tính riêng tư cao hơn.
> - **C (Sai):** Cảm biến `Zigbee` hoạt động ở tầm ngắn qua `Coordinator` tại `Gateway` cục bộ.
> - **D (Sai):** `Gateway` cục bộ không biến đổi phần cứng bóng đèn truyền thống thành thiết bị quang học.

---

### Câu 106
So với lưới điện truyền thống vận hành một chiều, lưới điện thông minh `Smart Grid` kết hợp dòng điện năng và luồng thông tin hai chiều xuyên suốt năm khâu nào của chuỗi cung ứng điện?

- [x] <span style="color: red;">**A. `Generation`, `Storage`, `Transmission`, `Distribution` và `Consumption`**</span>
- [ ] B. `Sensor`, `Broker`, `Middleware`, `Dashboard` và `Browser`
- [ ] C. `Arduino`, `ESP32`, `Raspberry Pi`, `Flask` và `LAMP`
- [ ] D. `RFID`, `NFC`, `Bluetooth`, `Zigbee` và `Z-Wave`

> **Giải thích:** `Smart Grid` số hóa toàn bộ chuỗi giá trị điện năng từ khâu phát điện, lưu trữ, truyền tải cao thế, phân phối trung/hạ thế tới tiêu thụ tại hộ dùng điện.
> - **A (Đúng):** Năm khâu này phản ánh đầy đủ vòng tuần hoàn năng lượng kết hợp điều phối thông tin hai chiều trong `Smart Grid`.
> - **B (Sai):** Đây là các thành phần phần mềm và giao thức truyền tin trong nền tảng dữ liệu IoT tổng quát.
> - **C (Sai):** Đây là danh sách công cụ và bo mạch học thuật dùng trong thực hành lập trình nhúng và web.
> - **D (Sai):** Đây là tên các chuẩn truyền thông không dây tầm ngắn và trung bình.

---

### Câu 107
Trong vận hành `Smart Grid`, nhà máy điện ảo `Virtual Power Plant (VPP)` kết hợp trung tâm điều khiển thời gian thực giải quyết bài toán cốt lõi nào?

- [ ] A. Thay thế toàn bộ đường dây tải điện cao thế bằng kết nối sóng ngắn `Bluetooth`
- [ ] B. Ngắt bỏ hoàn toàn các nguồn điện mặt trời áp mái khỏi lưới để tránh thu thập dữ liệu
- [ ] C. Cố định giá điện và phụ tải tiêu thụ ở mức không đổi suốt mọi giờ trong năm
- [x] <span style="color: red;">**D. Điều phối nguồn phát phân tán theo dự báo phụ tải, sản lượng phát và giá điện**</span>

> **Giải thích:** `VPP` gom nhiều nguồn phát phân tán nhỏ, hệ thống pin lưu trữ và phụ tải điều chỉnh được để vận hành như một nhà máy điện thống nhất dựa trên dữ liệu dự báo thời gian thực.
> - **A (Sai):** Truyền tải công suất điện vẫn bắt buộc dùng hệ thống đường dây điện vật lý.
> - **B (Sai):** `VPP` sinh ra để tích hợp và điều phối hiệu quả nguồn năng lượng tái tạo phân tán chứ không loại bỏ chúng.
> - **C (Sai):** Nhu cầu phụ tải và nguồn tái tạo biến thiên liên tục theo thời tiết và giờ cao điểm nên cần dự báo động.
> - **D (Đúng):** Nền tảng điều phối dựa trên dự báo phụ tải, sản lượng phát và giá điện giúp cân bằng cung cầu lưới.

---

### Câu 108
Hệ thống hạ tầng đo đếm tiên tiến `AMI` trong lưới điện thông minh cung cấp năng lực kỹ thuật nào vượt trội hơn công tơ cơ khí đọc thủ công truyền thống?

- [ ] A. Tự tích hợp bộ phát điện công suất lớn ngay bên trong hộp công tơ hộ gia đình
- [ ] B. Truyền tải công suất điện hàng megawatt qua kết nối mạng nội bộ `Wi-Fi`
- [x] <span style="color: red;">**C. Giao tiếp hai chiều gửi chỉ số thực, báo mất điện và cảnh báo bất thường**</span>
- [ ] D. Loại bỏ hoàn toàn máy biến áp phân phối khu vực khỏi hạ tầng lưới điện

> **Giải thích:** `AMI` kết nối công tơ thông minh tới hệ thống quản lý của điện lực theo hai chiều, hỗ trợ biểu giá theo khung giờ, khoanh vùng sự cố mất điện nhanh và giảm thất thoát.
> - **A (Sai):** Công tơ điện tử `AMI` là thiết bị đo lường và truyền thông, không có chức năng phát điện.
> - **B (Sai):** `Wi-Fi` chỉ truyền dữ liệu đo đếm và điều khiển, không truyền tải điện năng công suất lớn.
> - **C (Đúng):** Dữ liệu hai chiều từ `AMI` giúp đơn vị vận hành nắm trạng thái lưới hạ thế theo thời gian thực.
> - **D (Sai):** Trạm biến áp vẫn giữ vai trò hạ áp vật lý bắt buộc trong phân phối điện.

---

### Câu 109
Điểm nổi bật về khả năng chịu sự cố của kiến trúc `Microgrid` khi lưới điện quốc gia bên ngoài gặp mất điện diện rộng là gì?

- [ ] A. Tự động xả cạn toàn bộ ắc quy lưu trữ ra đường dây bên ngoài để không duy trì điện áp
- [x] <span style="color: red;">**B. Có thể tách lưới chủ động vận hành chế độ độc lập dựa trên nguồn phát và lưu trữ cục bộ**</span>
- [ ] C. Ép mọi thiết bị điện tử trong tòa nhà phải chuyển từ nguồn xoay chiều sang dùng sóng `NFC`
- [ ] D. Tự động tăng điện áp mạng gia đình lên mức trung thế để đẩy ngược điện sang khu vực khác

> **Giải thích:** Nhờ phối hợp với hệ thống quản lý phân phối `DMS`, `Microgrid` chuyển linh hoạt giữa chế độ hòa lưới và chế độ tách lưới độc lập để duy trì cấp điện cho tải quan trọng.
> - **A (Sai):** Xả cạn ắc quy ra lưới đang mất điện vừa gây mất dự phòng tại chỗ vừa nguy hiểm cho nhân viên sửa chữa lưới.
> - **B (Đúng):** Khả năng vận hành độc lập giữ cho bệnh viện, nhà máy hoặc khu dân cư có điện liên tục bằng nguồn tại chỗ.
> - **C (Sai):** Thiết bị điện gia dụng hoạt động bằng lưới AC/DC chứ không nhận công suất qua sóng `NFC`.
> - **D (Sai):** Khi tách lưới an toàn, khóa chuyển mạch bảo vệ ngăn việc phát ngược điện gây mất an toàn trên lưới ngoài.

---

### Câu 110
Khi tích hợp nguồn năng lượng phân tán `DER` từ giàn pin mặt trời vào bộ nghịch lưu và sạc lưu trữ, thuật toán `MPPT` đảm nhiệm chức năng nào?

- [x] <span style="color: red;">**A. Dò điểm làm việc tối ưu để thu công suất lớn nhất khi nắng và nhiệt độ đổi**</span>
- [ ] B. Mã hóa toàn bộ gói tin đo công suất bằng chuẩn `XMPP` trước khi gửi về đồng hồ điện gia đình
- [ ] C. Điều khiển động cơ xoay chiều quay cánh quạt làm mát mặt kính tấm pin theo góc cố định
- [ ] D. Cố định điện áp đầu ra của tấm pin mặt trời ở đúng mức `3.3V` bất kể cường độ ánh nắng

> **Giải thích:** Đường đặc tính dòng-áp của pin mặt trời thay đổi phi tuyến theo ánh nắng và nhiệt độ, nên `MPPT` điều chỉnh trở kháng tải để giữ tích `U * I` đạt cực đại.
> - **A (Đúng):** Thuật toán `MPPT` giúp tăng hiệu suất chuyển đổi năng lượng thực tế của hệ thống điện mặt trời phân tán `DER`.
> - **B (Sai):** `MPPT` là thuật toán điều khiển công suất điện tử, không phải giao thức truyền thông `XMPP`.
> - **C (Sai):** `MPPT` điều chỉnh điểm làm việc điện tử trong bộ chuyển đổi DC-DC chứ không điều khiển quạt làm mát.
> - **D (Sai):** Giữ cứng `3.3V` làm lãng phí phần lớn công suất của tấm pin; `MPPT` tìm đúng điện áp đỉnh công suất.

---

### Câu 111
Trong tự động hóa trạm biến áp theo tiêu chuẩn `IEC 61850`, vì sao tín hiệu cắt bảo vệ rơ-le khẩn cấp dùng giao thức `GOOSE` ánh xạ thẳng xuống Layer 2 Ethernet thay vì dùng `MMS` trên `TCP/IP`?

- [ ] A. Vì `GOOSE` yêu cầu mã hóa `XML` nhiều tầng giúp dễ đọc trực tiếp bằng trình duyệt web thông thường
- [ ] B. Vì `GOOSE` gửi dữ liệu qua mạng di động `2G CSD` để tránh phải kéo cáp mạng trong trạm biến áp
- [x] <span style="color: red;">**C. Vì bỏ qua ngăn xếp `TCP/IP` và phát multicast tốc độ cao giúp đạt độ trễ cực thấp vài mili-giây**</span>
- [ ] D. Vì giao thức `MMS` chỉ dùng để phát video giám sát camera an ninh bên ngoài cổng trạm điện

> **Giải thích:** `IEC 61850` phân chia rõ: `MMS` (`TCP/IP`) dùng cho giám sát, cấu hình và báo cáo tới SCADA, còn `GOOSE` gửi khung Ethernet Layer 2 ưu tiên cao phục vụ bảo vệ thời gian thực.
> - **A (Sai):** `GOOSE` tối giản cấu trúc đóng gói nhị phân ASN.1 BER và bỏ qua tiêu đề `TCP/IP` chứ không dùng `XML` nặng nề.
> - **B (Sai):** `GOOSE` vận hành trên mạng Ethernet nội bộ tốc độ cao bên trong trạm biến áp, không qua mạng di động 2G.
> - **C (Đúng):** Khi xảy ra ngắn mạch, rơ-le cần cắt máy cắt trong vòng vài mili-giây nên không thể chờ bắt tay hay truyền lại của `TCP`.
> - **D (Sai):** `MMS` là giao thức chuẩn truyền số liệu đo lường, trạng thái và báo cáo SCADA trong `IEC 61850`.

---

### Câu 112
Kiến trúc mở `OpenFMB` được thiết kế nhằm giải quyết bài toán liên thông nào tại biên lưới điện phân phối hiện đại?

- [ ] A. Ép mọi thiết bị bảo vệ lưới điện cũ phải thay phần cứng sang dùng vi điều khiển `Arduino Uno`
- [ ] B. Xóa bỏ hoàn toàn mô hình truyền tin hướng sự kiện để quay về đọc ghi sổ giấy tại từng trạm điện
- [ ] C. Thay thế toàn bộ cáp truyền tải điện lực trung thế bằng kết nối không dây tầm ngắn `NFC`
- [x] <span style="color: red;">**D. Chuẩn hóa mô hình dữ liệu trên `MQTT`, `AMQP` hoặc `DDS` cho thiết bị biên**</span>

> **Giải thích:** `OpenFMB` tạo lớp trừu tượng ngữ nghĩa cho thiết bị phân tán ở biên lưới (`DER`, pin lưu trữ, công tơ, rơ-le) thông qua mô hình `Publish/Subscribe` phân tán.
> - **A (Sai):** `OpenFMB` là khung kiến trúc phần mềm và giao thức chuẩn mở, không yêu cầu dùng phần cứng giáo dục `Arduino Uno`.
> - **B (Sai):** `OpenFMB` thúc đẩy tự động hóa phân tán hướng sự kiện chứ không quay lại thao tác thủ công.
> - **C (Sai):** Đây là chuẩn trao đổi thông tin điều phối lưới, không thay thế hạ tầng dẫn điện.
> - **D (Đúng):** Hỗ trợ `MQTT`, `AMQP` và `DDS` giúp các thiết bị ngoài hiện trường tương tác cục bộ nhanh mà không phải dồn hết lên trung tâm.

---

### Câu 113
Trong giải pháp IoT giám sát đội xe vận tải thông minh, việc kết nối thiết bị thu thập dữ liệu vào cổng `OBD-II` trên mạng `CAN bus` kết hợp `GPS` mang lại giá trị kỹ thuật nào?

- [ ] A. Tăng dung tích xi-lanh động cơ đốt trong bằng cách thay đổi khung gói tin `IP` gửi lên đám mây
- [x] <span style="color: red;">**B. Đọc thông số vận hành, mã lỗi động cơ kèm tọa độ phục vụ bảo trì dự đoán**</span>
- [ ] C. Biến xe tải chạy dầu thành xe tự lái cấp độ cao chỉ bằng mô-đun nối tiếp
- [ ] D. Điều khiển trực tiếp phanh thủy lực và hệ thống lái qua giao thức `HTTP`

> **Giải thích:** `OBD-II` mở cửa truy cập vào mạng nội bộ `CAN bus` của xe để lấy vòng tua, nhiệt độ nước làm mát, mức tiêu hao nhiên liệu và mã lỗi `DTC` đồng bộ cùng tọa độ `GPS`.
> - **A (Sai):** Giao thức thu thập dữ liệu không làm thay đổi kích thước cơ khí của động cơ.
> - **B (Đúng):** Phân tích sớm mã lỗi `DTC` và hành vi lái xe giúp giảm thời gian xe nằm đường, tiết kiệm nhiên liệu và nâng cao an toàn.
> - **C (Sai):** Đọc thông số chẩn đoán qua `OBD-II` không biến đổi một phương tiện thông thường thành xe tự hành.
> - **D (Sai):** Hệ thống phanh và lái an toàn yêu cầu bus thời gian thực nội bộ riêng chứ không nhận lệnh qua `HTTP` từ ngoài.

---

### Câu 114
Một trạm quan trắc chất lượng không khí đô thị cần phân tách rõ hai loại tác nhân ô nhiễm: bụi mịn `PM2.5` và nhóm khí độc hại (`CO`, `NO2`, `SO2`, `O3`, `NH3`, `CO2`). Khác biệt nguyên lý đo phổ biến giữa hai nhóm cảm biến này là gì?

- [x] <span style="color: red;">**A. `PM2.5` đo bằng tán xạ laser đếm hạt, khí dùng phản ứng điện hóa hoặc quang học**</span>
- [ ] B. Cảm biến `PM2.5` dùng con quay hồi chuyển đo tốc độ quay, còn cảm biến khí dùng nút nhấn cơ học `PUD_UP`
- [ ] C. Cả hai nhóm đều sử dụng đầu dò thủy tinh ngâm trong bể dung dịch dinh dưỡng thủy canh để đo độ dẫn điện
- [ ] D. Cảm biến khí hoạt động bằng sóng siêu âm 40 kHz phản xạ, còn cảm biến `PM2.5` đo bằng công tắc từ `Reed`

> **Giải thích:** Hiểu đúng nguyên lý giúp kỹ sư thiết kế đường hút khí hợp lý, chống ẩm cho buồng quang học laser của `PM2.5` và tính đến tuổi thọ chất điện phân của cảm biến khí.
> - **A (Đúng):** Bụi mịn là hạt rắn lơ lửng cần đo tán xạ quang học, trong khi từng loại khí cần phần tử nhạy điện hóa, bán dẫn oxit kim loại hoặc hồng ngoại NDIR.
> - **B (Sai):** Con quay hồi chuyển và nút nhấn không thể đo nồng độ bụi mịn hay khí hóa học.
> - **C (Sai):** Đầu dò ngâm dung dịch dùng cho môi trường nước thủy canh chứ không đo khí quyển.
> - **D (Sai):** Siêu âm dùng đo khoảng cách vật cản còn công tắc `Reed` dùng phát hiện từ trường.

---

### Câu 115
Khi lắp các bộ cảm biến quan trắc không khí giá rẻ lên xe buýt di động kết hợp `GPS` và `4G LTE`, thách thức kỹ thuật nào quyết định trực tiếp giá trị khoa học của bản đồ ô nhiễm tạo ra?

- [ ] A. Phải đặt trạm `Raspberry Pi` ở nhiệt độ âm suốt hành trình để đọc cảm biến
- [ ] B. Phải tắt bộ thu `GPS` khi xe di chuyển để tránh cảm biến bụi bị nhiễu từ trường
- [ ] C. Phải nén gói tin cảm biến thành ảnh Bitmap trước khi truyền qua mạng `4G LTE`
- [x] <span style="color: red;">**D. Kiểm soát `Sensor Drift`, hiệu chuẩn chéo và xử lý nhiễu động luồng gió**</span>

> **Giải thích:** Cảm biến điện hóa chịu ảnh hưởng bởi nhiệt độ, độ ẩm, hiện tượng `Sensor Drift` và nhiễu động khí động học khi gắn trên phương tiện di chuyển.
> - **A (Sai):** `Raspberry Pi` và cảm biến môi trường hoạt động ở dải nhiệt độ thường, không đòi hỏi làm lạnh âm độ.
> - **B (Sai):** Tắt `GPS` sẽ làm mất tọa độ gắn cho mẫu đo, khiến không thể dựng bản đồ ô nhiễm theo vị trí.
> - **C (Sai):** Số liệu quan trắc được đóng gói gọn nhẹ bằng `JSON` hoặc nhị phân chứ không lưu dạng ảnh Bitmap.
> - **D (Đúng):** Hiệu chuẩn định kỳ cạnh trạm quan trắc chuẩn và mô hình hóa bù sai số theo môi trường giúp dữ liệu cảm biến chi phí thấp đáng tin cậy.

---

### Câu 116
Trong bài toán đẩy dữ liệu định kỳ từ hàng nghìn nút quan trắc không khí qua mạng di động về máy chủ, so sánh giữa mở kết nối `TCP/IP` thuần tự định nghĩa khung tin và dùng `HTTP` hoặc `MQTT`, nhận định nào hợp lý nhất?

- [ ] A. `TCP/IP` thuần loại bỏ mọi yêu cầu bảo mật nên mặc định an toàn hơn `TLS` ở mọi kịch bản
- [ ] B. `HTTP` có dung lượng tiêu đề văn bản nhỏ gọn hơn nhiều so với gói `MQTT` 2 byte tối thiểu
- [x] <span style="color: red;">**C. `TCP/IP` thuần gọn nhẹ hơn nhưng phải tự viết đóng khung, phục hồi và bảo mật**</span>
- [ ] D. `MQTT` không hoạt động được trên mạng `4G LTE` vì chỉ hỗ trợ duy nhất cáp xoắn đôi nội bộ

> **Giải thích:** Tự định nghĩa giao thức trên socket `TCP` thô tiết kiệm vài byte nhưng buộc nhóm phát triển tự xử lý phân ranh giới gói, tái kết nối, xác thực và nâng cấp phiên bản.
> - **A (Sai):** `TCP/IP` thuần truyền dữ liệu rõ trừ khi tự bọc thêm `TLS`, không an toàn hơn mặc định.
> - **B (Sai):** Tiêu đề `HTTP` dạng văn bản nặng hơn đáng kể so với phần tiêu đề cố định tối thiểu 2 byte của `MQTT`.
> - **C (Đúng):** Dùng chuẩn như `MQTT` hoặc `HTTPS` giúp tái sử dụng hạ tầng `Broker`, xác thực chuẩn hóa và giảm lỗi bảo trì dài hạn.
> - **D (Sai):** `MQTT` chạy bình thường trên mọi hạ tầng hỗ trợ `TCP/IP` bao gồm `Wi-Fi` và mạng di động `4G LTE`.

---

### Câu 117
Khi lượng dữ liệu chuỗi thời gian từ các trạm quan trắc môi trường hoặc lưới điện tích lũy lớn qua nhiều tháng, tích hợp tầng phân tích `AI` vào nền tảng IoT hỗ trợ mục tiêu chính nào?

- [ ] A. Tự động tăng số chân vật lý `GPIO` trên vi điều khiển mà không cần thay đổi phần cứng bo mạch
- [x] <span style="color: red;">**B. Phát hiện mẫu bất thường, dự báo xu hướng ô nhiễm hoặc phụ tải tương lai và hỗ trợ cảnh báo sớm**</span>
- [ ] C. Thay thế toàn bộ phần tử cảm biến vật lý ngoài thực địa bằng số liệu giả định ngẫu nhiên
- [ ] D. Xóa sạch toàn bộ dữ liệu lịch sử sau mỗi phút để tiết kiệm dung lượng bộ nhớ trên trình duyệt

> **Giải thích:** `AI` và học máy biến dữ liệu lịch sử cộng với luồng thời gian thực thành năng lực dự báo sớm (trước khi ngưỡng nguy hiểm xảy ra) thay vì chỉ phản ứng thụ động.
> - **A (Sai):** Phần mềm `AI` phía máy chủ không thể thêm chân phần cứng vật lý lên vi điều khiển.
> - **B (Đúng):** Dự báo xu hướng vượt ngưỡng bụi mịn, nhu cầu điện giờ cao điểm hoặc bất thường rung động thiết bị giúp chủ động điều phối.
> - **C (Sai):** Mô hình dự báo vẫn cần luồng dữ liệu đo thực tế liên tục làm đầu vào suy luận và hiệu chỉnh.
> - **D (Sai):** Dữ liệu chuỗi thời gian lịch sử là tài nguyên huấn luyện quý giá của mô hình phân tích.

---

### Câu 118
Một thành phố triển khai 2.000 cảm biến phát hiện đầy thùng rác và chỗ đỗ xe ngoài trời chạy pin kỳ vọng hoạt động 3–5 năm, gửi vài gói tin trạng thái mỗi ngày. Tổ hợp thiết kế phần cứng và mạng nào phù hợp nhất?

- [ ] A. `Raspberry Pi` chạy Flask, kết nối liên tục `Wi-Fi` tốc độ cao để truyền video trực tiếp về trung tâm
- [ ] B. Cảm biến `NFC` cự ly dưới 0.2 m kết nối trực tiếp qua cáp nối tiếp `UART` tới máy chủ đám mây
- [x] <span style="color: red;">**C. `MCU` ngủ sâu với cảm biến siêu âm hoặc từ trường, truyền qua `NB-IoT`/`LoRaWAN`**</span>
- [ ] D. Cảm biến khí công nghiệp gắn quạt hút 220V liên tục và truyền dữ liệu bằng `GSM 2G CSD` qua giọng nói

> **Giải thích:** Bài toán thành phố thông minh mật độ rộng, gói tin cực nhỏ và yêu cầu tuổi thọ pin nhiều năm là ứng dụng điển hình của mạng diện rộng công suất thấp `LPWAN` (`NB-IoT`, `LoRaWAN`).
> - **A (Sai):** `Raspberry Pi` và `Wi-Fi` phát video tiêu tốn điện năng quá lớn, làm cạn pin chỉ sau vài giờ hoặc vài ngày.
> - **B (Sai):** `NFC` tầm đọc siêu ngắn và cáp `UART` không thể nối hàng nghìn thùng rác phân tán ngoài đường phố.
> - **C (Đúng):** Mạch `MCU` thức dậy đo nhanh bằng siêu âm/từ trường, gửi gói vài chục byte qua `NB-IoT`/`LoRaWAN` rồi ngủ sâu giúp đạt tuổi thọ pin nhiều năm.
> - **D (Sai):** Cấp tải quạt 220V không phù hợp thiết bị chạy pin ngoài trời và `GSM 2G` đang dần bị loại bỏ.

---

### Câu 119
Khi xây dựng hệ thống theo dõi bệnh nhân từ xa bằng thiết bị đeo đo nhịp tim và nồng độ oxy máu (`SpO2`), yêu cầu kiến trúc nào phải được đặt ở mức ưu tiên cao nhất?

- [x] <span style="color: red;">**A. Độ chính xác tín hiệu, truyền cảnh báo khẩn cấp kịp thời qua `BLE`/cổng mạng và mã hóa bảo vệ dữ liệu y tế**</span>
- [ ] B. Phát quảng bá công khai danh tính cùng chỉ số bệnh án của bệnh nhân lên các `Topic` không mật khẩu
- [ ] C. Ưu tiên kéo dài chu kỳ báo động nhịp tim nguy kịch lên 24 giờ một lần để tiết kiệm tối đa dung lượng máy chủ
- [ ] D. Cho phép mọi thiết bị lạ trong phạm vi `Wi-Fi` tự do gửi lệnh sửa ngưỡng báo động mà không cần xác thực

> **Giải thích:** Ứng dụng IoT y tế ảnh hưởng trực tiếp tới an toàn tính mạng và dữ liệu cá nhân đặc biệt nhạy cảm, đòi hỏi độ tin cậy cảnh báo thời gian thực đi đôi với bảo mật chặt chẽ.
> - **A (Đúng):** Kết hợp cảm biến tin cậy, độ trễ báo động thấp, xác thực hai đầu và mã hóa dữ liệu đáp ứng đúng yêu cầu y tế.
> - **B (Sai):** Phát công khai thông tin sức khỏe vi phạm nghiêm trọng đạo đức và pháp luật về quyền riêng tư y tế.
> - **C (Sai):** Trì hoãn cảnh báo khẩn cấp sang 24 giờ làm mất hoàn toàn ý nghĩa cấp cứu y khoa.
> - **D (Sai):** Thay đổi ngưỡng báo động trái phép có thể bỏ sót tình trạng nguy kịch của bệnh nhân.

---

### Câu 120
Trong thiết kế hệ thống robot tự hành vận chuyển hàng trong kho thông minh, vì sao điều khiển tránh va chạm và dừng khẩn cấp phải xử lý ngay trên bộ điều khiển tại biên của robot thay vì chờ quyết định từ máy chủ đám mây?

- [ ] A. Vì máy chủ đám mây không hỗ trợ lưu trữ số liệu tọa độ không gian hai chiều trên ổ cứng
- [ ] B. Vì robot không được phép trang bị cảm biến khoảng cách hay bộ thu phát vô tuyến nội bộ
- [ ] C. Vì giao thức `AMQP` luôn làm đảo ngược chiều quay động cơ mỗi khi nhận bản tin từ kho lưu trữ
- [x] <span style="color: red;">**D. Độ trễ ra `Cloud` hoặc mất `Wi-Fi` vài trăm mili-giây đủ gây va chạm vật lý**</span>

> **Giải thích:** Hệ thống robot cần phân tầng xử lý: vòng an toàn thời gian thực chạy tại biên trên robot, còn điều phối lộ trình tổng thể và quản lý tồn kho chạy trên máy chủ trung tâm.
> - **A (Sai):** Máy chủ đám mây lưu trữ tốt dữ liệu bản đồ và lịch sử lộ trình, điểm yếu nằm ở độ trễ và phụ thuộc mạng.
> - **B (Sai):** Robot tự hành luôn trang bị cảm biến lidar/siêu âm/IMU để nhận biết chướng ngại vật tại chỗ.
> - **C (Sai):** Giao thức truyền tin `AMQP` truyền dữ liệu ứng dụng bình thường, không tự đảo chiều phần cứng động cơ.
> - **D (Đúng):** Xử lý phản xạ tránh vật cản cục bộ giữ an toàn vật lý ngay cả khi mất kết nối mạng tới trung tâm điều phối.

---
