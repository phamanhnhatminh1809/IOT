# Ngân hàng câu hỏi ôn tập IoT (Bộ đề mặc định nâng cao)

> **Lưu ý:** Giữ nguyên toàn bộ 115 câu hỏi của bộ đề mặc định, đã chuẩn hóa lại 4 lựa chọn A–D nhằm cân bằng độ dài, loại bỏ dấu hiệu lộ đáp án và nâng cao chất lượng phương án nhiễu.

---
### Câu 1
Trong tiêu chuẩn NIST SP 800-232, đặc tính kỹ thuật nào phân biệt rõ nhất biến thể Ascon-AEAD128 với các hàm băm thông thường như Ascon-Hash256 khi triển khai trên vi điều khiển IoT?

- [ ] A. Sinh cặp khóa bất đối xứng nội bộ theo chuẩn RSA với độ dài 128-bit để giảm dung lượng bộ nhớ RAM.
- [x] <span style="color: red;">**B. Mã hóa dữ liệu và xác minh tính toàn vẹn cùng nguồn gốc trong một vòng lặp tính toán duy nhất.**</span>
- [ ] C. Áp dụng cấu trúc sponge thuần túy để tạo mã băm dấu vân tay firmware thay vì mã hóa luồng dữ liệu.
- [ ] D. Thiết lập đường hầm VPN hạng nhẹ dựa trên hoán vị để bảo vệ kết nối giữa các nút mạng Zero Trust.

---

### Câu 2
Đâu là lý do cốt lõi về mặt vật lý vô tuyến và kiến trúc mạng giúp Z-Wave Long Range (LR) đạt được khoảng cách truyền tải lên tới hơn 1 dặm (1.6 km) so với Z-Wave Classic?

- [ ] A. Cải tiến điều chế FSK/GFSK kết hợp mở rộng số bước nhảy tối đa trong mạng lưới Mesh lên tới 4000 nút.
- [ ] B. Chuyển dải tần từ băng tần Sub-GHz lên băng tần 2.4 GHz nhằm tận dụng bộ khuếch đại ăng-ten đa hướng.
- [ ] C. Tích hợp ngăn xếp IPv6 trực tiếp vào lớp MAC để giảm suy hao gói tin khi truyền xuyên qua tường dày.
- [x] <span style="color: red;">**D. Dùng điều chế DSSS OQPSK, chuyển từ Mesh sang kiến trúc hình sao và nâng cao công suất phát vô tuyến.**</span>

---

### Câu 3
Trong giao thức quản trị thiết bị Lightweight M2M (LwM2M), sự kết hợp các công nghệ nào sau đây mang lại khả năng tiết kiệm năng lượng tối ưu nhất cho các cảm biến chạy pin hoạt động trên mạng băng thông hẹp (như NB-IoT/LTE-M)?

- [x] <span style="color: red;">**A. CoAP trên UDP, mã hóa nhị phân SenML CBOR/TLV và chế độ Queue Mode cho phép ngủ sâu định kỳ.**</span>
- [ ] B. MQTT trên TCP, định dạng nhị phân Protocol Buffers và cơ chế Last Will duy trì qua cổng 1883.
- [ ] C. CoAP trên UDP, định dạng văn bản JSON qua HTTP và cơ chế Retained Message lưu trên máy chủ Broker.
- [ ] D. HTTP trên TCP, kiến trúc xác thực Zero Trust và kỹ thuật vi phân đoạn cách ly các luồng dữ liệu.

---

### Câu 4
Trong quá trình thiết bị ủy quyền (Commissioner) xét duyệt một thiết bị mới tham gia vào mạng nội bộ của chuẩn Matter (Fabric), vai trò của Sổ cái Tuân thủ Phân tán (DCL) là gì?

- [ ] A. Lưu trữ tập trung khóa riêng của các chứng thư LDevID để phục vụ quá trình xác thực chéo mTLS.
- [x] <span style="color: red;">**B. Lưu trữ tham chiếu phi tập trung các tổ chức PAA hợp lệ để xác minh chuỗi chứng chỉ DAC.**</span>
- [ ] C. Đóng vai trò máy chủ Bootstrapping cấp phát động địa chỉ IPv6 cho các nút mạng Thread mới.
- [ ] D. Duy trì danh sách thu hồi chứng chỉ cục bộ giúp tự động khóa thiết bị khi bị tấn công nội bộ.

---

### Câu 5
Khi truyền tải một bản cập nhật cấu hình có kích thước 4 KB trên một mạng IoT có tỷ lệ tổn hao (lossy network) cao, tại sao tính năng Block-Wise Transfers của CoAP lại mang tính sống còn?

- [ ] A. MQTT sẽ tự động chia nhỏ bản tin 4 KB ở mức QoS 2, làm phát sinh nhiều vòng bắt tay TCP không cần thiết.
- [ ] B. Cơ chế này mã hóa từng khối bằng Ascon-Hash256, chống tấn công trung gian tốt hơn lớp TLS của MQTT.
- [x] <span style="color: red;">**C. CoAP chạy trên UDP nên cần chia nhỏ gói tin ở tầng ứng dụng để tránh phân mảnh IP khi vượt ngưỡng MTU.**</span>
- [ ] D. MQTT giới hạn kích thước phần dữ liệu ở mức 2 byte nên không truyền được tệp cấu hình lớn hơn 1500 byte.

---

### Câu 6
Một đặc điểm kiến trúc phần mềm cốt lõi nào của framework TensorFlow Lite for Microcontrollers (TFLM) giúp nó có thể hoạt động an toàn và không bị tràn bộ nhớ trên các vi điều khiển chỉ có 64 KB RAM?

- [ ] A. Tự động đẩy tác vụ tính toán lên cụm máy chủ cục bộ qua CoAP khi mức dùng RAM vượt quá 90%.
- [ ] B. Mở rộng RAM ảo lên bộ nhớ Flash SPI thông qua trình cấp phát động malloc chuyên cho vi điều khiển.
- [ ] C. Dùng bộ thu gom rác thời gian thực để giải phóng liên tục các mảng tensor dữ liệu cảm biến đã xử lý.
- [x] <span style="color: red;">**D. Dùng bộ cấp phát vùng nhớ tĩnh arena, tránh gọi malloc lúc chạy nhằm loại bỏ phân mảnh bộ nhớ.**</span>

---

### Câu 7
Theo hướng dẫn NIST SP 800-207, tại sao việc triển khai Kiến trúc Zero Trust (ZTA) bằng cách chỉ kiểm soát cổng truy cập trung tâm lại được coi là không đầy đủ nếu thiếu đi kỹ thuật Vi phân đoạn (micro-segmentation)?

- [ ] A. Cổng trung tâm không hỗ trợ giao thức EST hoặc BRSKI để tự động cấp phát chứng thư IDevID khi khởi động.
- [x] <span style="color: red;">**B. Cổng trung tâm chủ yếu kiểm soát lưu lượng Bắc-Nam, còn vi phân đoạn chặn di chuyển ngang nội bộ.**</span>
- [ ] C. Vi phân đoạn là cơ chế duy nhất cho phép chuyển đổi giữa MQTT và CoAP theo chất lượng đường truyền.
- [ ] D. Nếu thiếu vi phân đoạn, hệ thống không thể thiết lập gốc tin cậy trên thiết bị không gắn chip TPM 2.0.

---

### Câu 8
Điểm thay đổi mang tính nền tảng nhất trong hướng dẫn an ninh mạng mới của FDA (hiệu lực từ tháng 3/2023) làm thay đổi triết lý thiết kế của các nhà sản xuất thiết bị IoMT là gì?

- [ ] A. Chuyển toàn bộ dữ liệu sinh tồn từ mạng WBAN lên đám mây công cộng để chạy AI phát hiện bất thường liên tục.
- [x] <span style="color: red;">**B. Chuyển trọng tâm từ xác suất lỗi phần cứng sang khả năng bị khai thác và tích hợp bảo mật vào QMS.**</span>
- [ ] C. Đánh giá rủi ro theo xác suất lỗi của thuật toán mã hóa và cấm kết nối vô tuyến với thiết bị cấy ghép.
- [ ] D. Yêu cầu mọi thiết bị chuyển từ chuẩn WBAN sang băng tần 2.4 GHz thương mại để dễ xuất danh mục SBOM.

---

### Câu 9
Công nghệ Hàm không thể sao chép vật lý (PUF) vô hiệu hóa kỹ thuật tấn công trích xuất khóa bảo mật từ vi mạch bằng phương thức nào?

- [x] <span style="color: red;">**A. Không lưu khóa trong bộ nhớ Flash mà sinh khóa từ biến thiên vật lý vi mô silicon khi nhận thách thức.**</span>
- [ ] B. Lưu khóa công khai trên đám mây và luân chuyển khóa động từng mili-giây thông qua giao thức Diffie-Hellman.
- [ ] C. Dùng thuật toán ASCON-AEAD128 mã hóa liên tục toàn bộ EEPROM khiến tin tặc không thể đọc dữ liệu gốc.
- [ ] D. Tự động ngắt mạch phá hủy vi điều khiển ngay khi cảm biến phát hiện dấu hiệu rò rỉ điện từ bất thường.

---

### Câu 10
Trong kiến trúc bảo vệ FOTA, cơ chế "Chuyển đổi an toàn (A/B Partitioning / Fail-Safe)" khác biệt về mặt chức năng đối với cơ chế "Bảo vệ chống hạ cấp (Anti-rollback Protection)" ở điểm cốt lõi nào?

- [ ] A. A/B Partitioning mã hóa ảnh firmware bằng AES, còn Anti-rollback dùng chữ ký bất đối xứng để kiểm tra tệp.
- [ ] B. Hai cơ chế đều yêu cầu khởi động vào Queue Mode của LwM2M để xin lại chứng chỉ LDevID trước khi ghi đè Flash.
- [ ] C. A/B Partitioning chặn hạ cấp về bản cũ lỗi, còn Anti-rollback tránh hỏng máy khi mất điện đột ngột lúc cập nhật.
- [x] <span style="color: red;">**D. A/B Partitioning dự phòng phân vùng khôi phục khi lỗi, còn Anti-rollback chặn quay về phiên bản cũ chứa lỗ hổng.**</span>

---

### Câu 11
Thuật ngữ IoT là viết tắt của cụm từ nào?

- [ ] A. Internet of Technology
- [x] <span style="color: red;">**B. Internet of Things**</span>
- [ ] C. Intranet of Things
- [ ] D. Interconnection of Things

---

### Câu 12
IoT được giới chuyên môn coi là làn sóng thứ mấy của cuộc cách mạng công nghiệp thông tin?

- [ ] A. Thứ nhất
- [ ] B. Thứ hai
- [x] <span style="color: red;">**C. Thứ ba**</span>
- [ ] D. Thứ tư

---

### Câu 13
Trong hệ sinh thái IoT, bốn trụ cột chính bao gồm: đối tượng, dữ liệu, con người và yếu tố nào dưới đây?

- [ ] A. Phần mềm
- [ ] B. Đám mây
- [x] <span style="color: red;">**C. Quy trình**</span>
- [ ] D. Mạng lưới

---

### Câu 14
Đặc trưng cho phép bất kỳ đối tượng nào cũng có thể kết nối vào hạ tầng mạng toàn cầu được gọi là gì?

- [ ] A. Sự không đồng nhất
- [x] <span style="color: red;">**B. Tính liên kết mạng**</span>
- [ ] C. Khả năng mở rộng lớn
- [ ] D. Sự thay đổi trạng thái

---

### Câu 15
Dự kiến số lượng thiết bị IoT sẽ đạt đến quy mô nào trong thập kỷ tới?

- [ ] A. Vài trăm nghìn thiết bị
- [ ] B. Vài triệu đến chục triệu
- [x] <span style="color: red;">**C. Hàng tỷ đến chục tỷ**</span>
- [ ] D. Vài trăm triệu thiết bị

---

### Câu 16
Sự không đồng nhất (heterogeneity) trong IoT mang ý nghĩa gì?

- [ ] A. Mọi thiết bị trong mạng đều chạy chung một hệ điều hành thời gian thực
- [ ] B. Dữ liệu thu thập từ cảm biến không thể đưa về lưu trữ tập trung đám mây
- [x] <span style="color: red;">**C. Thiết bị từ nhiều hãng, sử dụng phần cứng và giao thức mạng khác biệt**</span>
- [ ] D. Tất cả cảm biến IoT bắt buộc trao đổi dữ liệu qua một giao thức duy nhất

---

### Câu 17
Thuật ngữ nào mô tả bản sao của một vật thể vật lý trên không gian mạng?

- [ ] A. Bản sao lưu đám mây
- [ ] B. Thực thể kết nối ảo
- [ ] C. Máy chủ ảo hóa biên
- [x] <span style="color: red;">**D. Bản sao kỹ thuật số**</span>

---

### Câu 18
Trong tiêu chuẩn ISO/IEC 30141:2018, đâu KHÔNG phải là một trong bốn góc nhìn kiến trúc cơ bản?

- [x] <span style="color: red;">**A. Góc nhìn kinh doanh (Business view)**</span>
- [ ] B. Góc nhìn mạng (Networking view)
- [ ] C. Góc nhìn chức năng (Functional view)
- [ ] D. Góc nhìn hệ thống (System view)

---

### Câu 19
Thiết bị IoT trải qua trạng thái động (dynamic changes) được thể hiện qua hành động nào?

- [x] <span style="color: red;">**A. Chuyển đổi qua lại giữa chế độ ngủ và hoạt động**</span>
- [ ] B. Thay đổi tần suất lấy mẫu theo cấu hình cố định
- [ ] C. Duy trì kết nối dây ở một mức điện áp ổn định
- [ ] D. Gán cố định địa chỉ IP tĩnh suốt vòng đời máy

---

### Câu 20
Tiêu chuẩn quốc tế nào cung cấp mô hình tham chiếu kiến trúc IoT tiêu chuẩn hóa bằng cách sử dụng từ vựng chung?

- [ ] A. ISO/IEC 27001:2022
- [ ] B. NIST SP 800-207
- [ ] C. IEEE 802.15.4
- [x] <span style="color: red;">**D. ISO/IEC 30141:2018**</span>

---

### Câu 21
Kiến trúc tham chiếu ISO/IEC 30141:2018 áp dụng phương pháp thiết kế nào?

- [ ] A. Đồng cấp (Peer-to-peer)
- [ ] B. Tuyến tính (Linear)
- [ ] C. Dưới lên (Bottom-up)
- [x] <span style="color: red;">**D. Từ trên xuống (Top-down)**</span>

---

### Câu 22
Các "dịch vụ gắn liền với vật thể" (object-related services) trong IoT phải tuân thủ điều kiện nghiêm ngặt nào?

- [ ] A. Sử dụng đường truyền cáp quang chuyên dụng cho từng nút
- [ ] B. Áp dụng giao thức HTTP cho toàn bộ kết nối nội bộ mạng
- [ ] C. Lưu trữ và xử lý tập trung dữ liệu trên nền tảng đám mây
- [x] <span style="color: red;">**D. Bảo vệ quyền riêng tư và bảo đảm mạch lạc về ngữ nghĩa**</span>

---

### Câu 23
Mục đích cốt lõi của việc chia hệ thống thành 4 góc nhìn trong ISO/IEC 30141 là gì?

- [ ] A. Giảm tối đa chi phí linh kiện và gia công bo mạch phần cứng
- [ ] B. Nâng cao băng thông đường truyền trên các kênh vô tuyến hẹp
- [ ] C. Chuẩn hóa mức điện áp cấp nguồn giữa các nhà sản xuất khác
- [x] <span style="color: red;">**D. Cô lập độ phức tạp từng thành phần để bảo đảm khả năng tương tác**</span>

---

### Câu 24
Cơ chế khởi động an toàn (secure boot) và quy trình phát hiện thiết bị thường được đặt nền móng tại lớp nào trong hệ thống IoT?

- [ ] A. Lớp Kinh doanh và quản trị
- [x] <span style="color: red;">**B. Lớp Cảm nhận và thiết bị**</span>
- [ ] C. Lớp Mạng và truyền dẫn
- [ ] D. Lớp Ứng dụng người dùng

---

### Câu 25
Yếu tố vật lý nào đặt ra giới hạn trên (upper limit) cho độ phức tạp của các giải pháp IoT tại lớp thiết bị?

- [ ] A. Khoảng cách địa lý tới trung tâm dữ liệu
- [ ] B. Chuẩn kết nối di động băng rộng hỗ trợ
- [ ] C. Số lượng cổng giao tiếp ngoại vi mở rộng
- [x] <span style="color: red;">**D. Năng lượng tiêu thụ và năng lực tính toán**</span>

---

### Câu 26
Kiến trúc phân lớp phổ biến nhất trong giai đoạn đầu của IoT gồm bao nhiêu lớp?

- [ ] A. 5 lớp
- [ ] B. 2 lớp
- [x] <span style="color: red;">**C. 3 lớp**</span>
- [ ] D. 7 lớp

---

### Câu 27
Lớp Cảm nhận (Perception Layer) có vai trò gì?

- [ ] A. Xây dựng mô hình nghiệp vụ và báo cáo
- [ ] B. Định tuyến và chuyển tiếp gói tin mạng
- [x] <span style="color: red;">**C. Thu thập dữ liệu qua cảm biến thực địa**</span>
- [ ] D. Hiển thị giao diện điều khiển cho người dùng

---

### Câu 28
Lớp mạng (Network Layer) chịu trách nhiệm chính cho việc gì?

- [ ] A. Thu nhận tín hiệu vật lý từ cảm biến
- [ ] B. Huấn luyện và chạy mô hình học máy
- [ ] C. Hiển thị bảng điều khiển giám sát
- [x] <span style="color: red;">**D. Truyền tải và định tuyến luồng dữ liệu**</span>

---

### Câu 29
Mô hình nào bổ sung thêm "Lớp Kinh doanh" (Business Layer)?

- [ ] A. Kiến trúc 4 lớp
- [ ] B. Kiến trúc 3 lớp
- [x] <span style="color: red;">**C. Kiến trúc 5 lớp**</span>
- [ ] D. Kiến trúc hình sao

---

### Câu 30
Điện toán đám mây (Cloud Computing) ưu việt trong việc gì đối với IoT?

- [ ] A. Đọc trực tiếp tín hiệu điện áp cảm biến
- [ ] B. Phản hồi điều khiển tức thời dưới 1 ms
- [ ] C. Giảm dòng điện ngủ của vi điều khiển biên
- [x] <span style="color: red;">**D. Phân tích dữ liệu lớn và lưu trữ lịch sử**</span>

---

### Câu 31
Sự khác biệt chính của kiến trúc 4 lớp so với 3 lớp là bổ sung thêm lớp nào?

- [ ] A. Lớp Giao vận dữ liệu
- [ ] B. Lớp Quản lý năng lượng
- [ ] C. Lớp Điều phối thiết bị
- [x] <span style="color: red;">**D. Lớp Xử lý dữ liệu**</span>

---

### Câu 32
Nhược điểm lớn nhất của việc đẩy toàn bộ dữ liệu thô từ cảm biến lên đám mây là gì?

- [x] <span style="color: red;">**A. Gây ra độ trễ cao và lãng phí băng thông**</span>
- [ ] B. Thiếu không gian lưu trữ dữ liệu dài hạn
- [ ] C. Không thể mã hóa kênh truyền đầu cuối
- [ ] D. Không hỗ trợ phân tích chuỗi thời gian

---

### Câu 33
Độ trễ (latency) điển hình khi xử lý IoT qua điện toán đám mây thường rơi vào khoảng nào?

- [ ] A. 1 - 2 giây cố định
- [ ] B. 1 - 10 mili-giây
- [x] <span style="color: red;">**C. 50 - 200 mili-giây**</span>
- [ ] D. Dưới 1 mili-giây

---

### Câu 34
Điện toán biên (Edge Computing) có khả năng giảm độ trễ xuống mức nào?

- [x] <span style="color: red;">**A. 1 - 10 ms**</span>
- [ ] B. 50 - 80 ms
- [ ] C. 100 - 200 ms
- [ ] D. 250 - 500 ms

---

### Câu 35
Xu hướng TinyML trong IoT cho phép điều gì?

- [ ] A. Tăng tốc độ truyền gói tin qua mạng không dây băng hẹp
- [ ] B. Chạy mô hình nén video 4K thời gian thực tại bộ định tuyến
- [ ] C. Loại bỏ hoàn toàn nhu cầu đồng bộ dữ liệu lên máy chủ biên
- [x] <span style="color: red;">**D. Chạy mô hình học máy trực tiếp trên vi điều khiển tài nguyên thấp**</span>

---

### Câu 36
Trong kiến trúc 7 lớp của Dina Gamal Darwish, lớp Truyền thông (Communication) xử lý vấn đề gì thay vì chỉ định tuyến IP?

- [ ] A. Chuẩn hóa cấu trúc dữ liệu dạng JSON và bản tin XML
- [x] <span style="color: red;">**B. Quyết định về lưu lượng, chất lượng và mức tiêu thụ năng lượng**</span>
- [ ] C. Quản lý mô hình nghiệp vụ và quy trình khai thác dịch vụ
- [ ] D. Cấp phát chứng chỉ số X.509 cho toàn bộ nút cảm biến

---

### Câu 37
Dung lượng RAM phổ biến để các framework TinyML (như TFLM) có thể vận hành mô hình AI nén là bao nhiêu?

- [ ] A. 1 GB - 2 GB
- [x] <span style="color: red;">**B. 64 KB - 256 KB**</span>
- [ ] C. 1 MB - 10 MB
- [ ] D. 4 KB - 8 KB

---

### Câu 38
Framework nào sau đây biên dịch mô hình AI thành mã C tĩnh, sử dụng cấp phát bộ nhớ tĩnh (không dùng malloc) cho vi điều khiển?

- [x] <span style="color: red;">**A. TensorFlow Lite Micro**</span>
- [ ] B. Apache Hadoop YARN
- [ ] C. AWS IoT Greengrass
- [ ] D. PyTorch Serve Cloud

---

### Câu 39
Việc ứng dụng điện toán biên mang lại lợi ích gì về mặt băng thông (backhaul bandwidth) cho mạng diện rộng?

- [x] <span style="color: red;">**A. Lọc và chỉ gửi dữ liệu tổng hợp hoặc cảnh báo lên mây**</span>
- [ ] B. Cho phép thiết bị truyền trực tiếp không cần địa chỉ IP
- [ ] C. Tự động nén toàn bộ luồng dữ liệu video sang chuẩn H.265
- [ ] D. Mở rộng băng thông cực đại của trạm phát sóng di động 5G

---

### Câu 40
Trong điện toán biên IoT, kỹ thuật nào thường dùng để nén các mô hình AI đồ sộ vừa với vi điều khiển?

- [ ] A. Load balancing và Auto-scaling
- [ ] B. Hypervisor và Containerization
- [x] <span style="color: red;">**C. Quantization và Pruning mô hình**</span>
- [ ] D. Symmetric và Asymmetric encryption

---

### Câu 41
Hai giao thức nhắn tin tiêu chuẩn và phổ biến nhất trong IoT là gì?

- [ ] A. HTTP và FTP
- [x] <span style="color: red;">**B. MQTT và CoAP**</span>
- [ ] C. SMTP và POP3
- [ ] D. SSH và Telnet

---

### Câu 42
MQTT được thiết kế dựa trên mô hình truyền thông nào?

- [x] <span style="color: red;">**A. Publish/Subscribe**</span>
- [ ] B. Token Ring nội bộ
- [ ] C. Polling theo chu kỳ
- [ ] D. Request/Response

---

### Câu 43
Kích thước header cơ bản (tối thiểu) của gói tin MQTT là bao nhiêu?

- [ ] A. 16 Bytes
- [ ] B. 4 Bytes
- [x] <span style="color: red;">**C. 2 Bytes**</span>
- [ ] D. 8 Bytes

---

### Câu 44
Giao thức CoAP được phát triển chạy trên nền tảng giao vận nào để tiết kiệm tài nguyên?

- [ ] A. SCTP
- [ ] B. TCP
- [x] <span style="color: red;">**C. UDP**</span>
- [ ] D. ICMP

---

### Câu 45
LwM2M là chữ viết tắt của giao thức quản trị thiết bị nào?

- [ ] A. Low-wattage Machine-to-Machine
- [ ] B. Linked Web Machine-to-Machine
- [ ] C. Local Wireless Machine-to-Machine
- [x] <span style="color: red;">**D. Lightweight Machine-to-Machine**</span>

---

### Câu 46
Mô hình kiến trúc của CoAP hoạt động theo nguyên lý nào?

- [ ] A. Mạng lưới Mesh nhiều chặng
- [x] <span style="color: red;">**B. Client/Server tương tự HTTP**</span>
- [ ] C. Peer-to-peer phi tập trung
- [ ] D. Publish/Subscribe qua Broker

---

### Câu 47
Tính năng đảm bảo tin nhắn không bị mất và chỉ đến đích 1 lần trong MQTT thuộc về cơ chế nào?

- [x] <span style="color: red;">**A. Quality of Service mức 2**</span>
- [ ] B. Last Will and Testament
- [ ] C. Retained Message trên Broker
- [ ] D. Keep-Alive với PINGREQ

---

### Câu 48
LwM2M cung cấp tính năng "Quá trình Bootstrapping" nhằm mục đích gì?

- [ ] A. Phân tích lưu lượng để chọn kênh sóng Wi-Fi ít nhiễu nhất
- [ ] B. Lên lịch khởi động lại thiết bị theo chu kỳ bảo trì định kỳ
- [x] <span style="color: red;">**C. Cấp thông tin xác thực và khóa bảo mật khi kích hoạt lần đầu**</span>
- [ ] D. Nén luồng dữ liệu cảm biến sang định dạng nhị phân CBOR

---

### Câu 49
Ngữ nghĩa hoạt động (Semantics) của CoAP mượn lại cấu trúc của giao thức nào?

- [ ] A. Truy vấn bảng SQL chuẩn
- [x] <span style="color: red;">**B. Mô hình RESTful của HTTP**</span>
- [ ] C. Bản tin quản trị SNMP
- [ ] D. Thủ tục gọi từ xa XML-RPC

---

### Câu 50
Giao thức nào ưu việt hơn nếu mạng IoT gặp hiện tượng mất kết nối liên tục, băng thông cực thấp nhưng đòi hỏi độ tin cậy của dữ liệu cao?

- [ ] A. FTP
- [ ] B. SMTP
- [ ] C. HTTP
- [x] <span style="color: red;">**D. MQTT**</span>

---

### Câu 51
LwM2M sử dụng cấu trúc Mô hình Tài nguyên phân cấp dựa trên những yếu tố nào?

- [ ] A. Cluster, Node, Attribute
- [x] <span style="color: red;">**B. Object, Instance, Resource**</span>
- [ ] C. Service, Method, Parameter
- [ ] D. Topic, Payload, Header

---

### Câu 52
Chế độ Queue Mode trong giao thức LwM2M có chức năng kỹ thuật gì?

- [x] <span style="color: red;">**A. Thiết bị thức dậy định kỳ nhận lệnh rồi quay lại ngủ sâu**</span>
- [ ] B. Broker tự động loại bỏ các bản tin MQTT quá hạn lưu trữ
- [ ] C. Mở rộng băng thông đường truyền mạng lên nhiều luồng song song
- [ ] D. Phân mảnh tệp cập nhật firmware kích thước lớn qua giao thức TCP

---

### Câu 53
Cơ chế Block-Wise Transfers của CoAP giúp tránh được hiện tượng gì trên mạng IP?

- [x] <span style="color: red;">**A. Phân mảnh gói tin IP khi tải vượt quá kích thước MTU**</span>
- [ ] B. Trùng lặp địa chỉ vật lý MAC giữa các nút lân cận
- [ ] C. Nghẽn bảng định tuyến do tấn công ngập gói đồng bộ
- [ ] D. Vòng lặp chuyển tiếp gói tin giữa hai bộ định tuyến biên

---

### Câu 54
Các định dạng mã hóa nhị phân nào được LwM2M kết hợp để giảm thiểu dung lượng tải trọng (payload) thay cho JSON?

- [ ] A. YAML và TOML chuẩn
- [ ] B. Base64 và JSON nén
- [x] <span style="color: red;">**C. SenML CBOR và TLV**</span>
- [ ] D. XML và XHTML rút gọn

---

### Câu 55
Trong MQTT, tính năng "Last Will and Testament" (LWT) hoạt động ra sao?

- [ ] A. Mã hóa bản tin cuối cùng trước khi thiết bị tắt nguồn đột ngột
- [ ] B. Tự động kích hoạt cập nhật firmware khi điện áp pin xuống thấp
- [x] <span style="color: red;">**C. Broker phát bản tin định trước nếu thiết bị rớt mạng bất thường**</span>
- [ ] D. Xóa toàn bộ nhật ký hoạt động lưu trên bộ nhớ đệm của thiết bị

---

### Câu 56
Tiêu chuẩn mật mã hạng nhẹ dành cho thiết bị hạn chế do NIST phát hành là gì?

- [ ] A. ISO/IEC 27001
- [x] <span style="color: red;">**B. NIST SP 800-232**</span>
- [ ] C. NIST SP 800-207
- [ ] D. IEEE 802.1AR

---

### Câu 57
Thuật toán mật mã nào đã được NIST chọn làm chuẩn mật mã hạng nhẹ toàn cầu năm 2025?

- [ ] A. SHA-256
- [x] <span style="color: red;">**B. ASCON**</span>
- [ ] C. AES-256
- [ ] D. RSA-2048

---

### Câu 58
Tấn công kênh kề (Side-Channel Attack - SCA) khai thác điểm yếu từ đâu?

- [ ] A. Các dịch vụ quản trị mở cổng không xác thực trên tường lửa
- [ ] B. Tài khoản mặc định dễ đoán chưa được đổi sau khi xuất xưởng
- [x] <span style="color: red;">**C. Rò rỉ vật lý như điện năng, thời gian và bức xạ của vi mạch**</span>
- [ ] D. Lỗi xác thực đầu vào trên giao diện điều khiển web quản trị

---

### Câu 59
Cơ chế Cập nhật FOTA có ý nghĩa gì trong bảo mật IoT?

- [ ] A. Khóa vô hiệu hóa phần cứng khi phát hiện trộm
- [ ] B. Quét mã độc định kỳ trên bộ nhớ đệm cục bộ
- [x] <span style="color: red;">**C. Cập nhật phần mềm và firmware từ xa qua mạng**</span>
- [ ] D. Cách ly điện áp bảo vệ bo mạch khỏi xung sét

---

### Câu 60
Nguyên tắc cơ bản của Kiến trúc Zero Trust là gì?

- [x] <span style="color: red;">**A. Không cấp tin cậy ngầm định dựa trên vị trí mạng**</span>
- [ ] B. Loại bỏ hoàn toàn lớp tường lửa và kiểm tra gói
- [ ] C. Dùng một cặp khóa chung cho toàn bộ nút trong LAN
- [ ] D. Mặc định tin cậy mọi thiết bị ở bên trong mạng nội bộ

---

### Câu 61
Công nghệ PUF (Physically Unclonable Function) tạo ra khóa bảo mật dựa trên yếu tố gì?

- [ ] A. Địa chỉ vật lý MAC được ghi cố định trên bộ điều khiển mạng
- [x] <span style="color: red;">**B. Biến thiên vật lý ngẫu nhiên phát sinh khi chế tạo silicon**</span>
- [ ] C. Thuật toán sinh số giả ngẫu nhiên chạy trong bộ nhớ Flash
- [ ] D. Chuỗi mật khẩu phức tạp do người vận hành thiết lập ban đầu

---

### Câu 62
Thuật toán Ascon-AEAD128 có đặc tính gì vượt trội cho thiết bị nhỏ?

- [ ] A. Thiết kế tối ưu cho máy chủ đám mây có dung lượng RAM lớn
- [x] <span style="color: red;">**B. Mã hóa và xác thực toàn vẹn trong cùng một vòng lặp nhẹ**</span>
- [ ] C. Sử dụng cặp khóa bất đối xứng ngắn tương tự hệ mật RSA
- [ ] D. Tự động phân mảnh bản tin lớn hơn 1500 byte ở lớp mạng

---

### Câu 63
Bảo vệ chống hạ cấp (Anti-rollback Protection) trong FOTA nhằm ngăn chặn điều gì?

- [ ] A. Sự cố mất nguồn điện đột ngột giữa quá trình nạp ảnh firmware mới
- [ ] B. Đứt kết nối mạng vô tuyến khi đang tải các khối dữ liệu qua CoAP
- [ ] C. Hành vi dịch ngược mã nhị phân để trích xuất khóa cứng trong Flash
- [x] <span style="color: red;">**D. Tấn công hạ cấp ép thiết bị cài lại bản firmware cũ chứa lỗ hổng**</span>

---

### Câu 64
Chứng thư số IDevID theo chuẩn IEEE 802.1AR đóng vai trò gì?

- [ ] A. Xác thực phiên đăng nhập người dùng cuối trên giao diện ứng dụng di động
- [ ] B. Làm khóa bí mật đối xứng để mã hóa dữ liệu trong cơ sở dữ liệu đám mây
- [x] <span style="color: red;">**C. Định danh mật mã bất biến do nhà sản xuất nạp sẵn vào chip bảo mật**</span>
- [ ] D. Cấp phát chứng chỉ tạm thời cho thiết bị khi gia nhập mạng Wi-Fi cục bộ

---

### Câu 65
Mục đích chính của việc chia bộ nhớ Flash thành hai phân vùng độc lập (A/B Partitioning) trong FOTA là gì?

- [ ] A. Nén ảnh firmware mới trước khi xác minh chữ ký số trên bộ nạp
- [ ] B. Tăng tốc độ đọc ghi Flash bằng cách truy cập xen kẽ hai vùng nhớ
- [x] <span style="color: red;">**C. Tự khôi phục về phân vùng cũ nếu bản cập nhật lỗi hoặc mất điện**</span>
- [ ] D. Thực thi song song hai hệ điều hành thời gian thực trên hai nhân CPU

---

### Câu 66
Trong cơ chế chống tấn công kênh kề (SCA) qua sóng Wi-Fi (như ESP8266), kỹ thuật Phòng thủ mục tiêu di động (MTD) thực hiện phương thức nào?

- [x] <span style="color: red;">**A. Đổi khóa mã hóa đối xứng liên tục sau mỗi chu kỳ bằng Diffie-Hellman**</span>
- [ ] B. Xoay vòng địa chỉ IP nội bộ và cổng UDP ngẫu nhiên sau từng khung tin
- [ ] C. Áp dụng mã hóa khóa công khai RSA 4096-bit trực tiếp cho mọi gói tin
- [ ] D. Chèn thêm khoảng thời gian trễ ngẫu nhiên vào trình điều khiển Wi-Fi

---

### Câu 67
Hàm băm Ascon-Hash256 của tiêu chuẩn NIST SP 800-232 giúp bảo mật IoT như thế nào?

- [ ] A. Thiết lập bắt tay xác thực thiết bị trên kết nối Bluetooth năng lượng thấp
- [ ] B. Tạo kênh mã hóa VPN đầu cuối giữa Gateway biên và máy chủ đám mây
- [x] <span style="color: red;">**C. Tạo vân tay số gọn nhẹ để phát hiện sửa đổi trong gói cập nhật firmware**</span>
- [ ] D. Ngăn chặn trực tiếp các cuộc tấn công ngập gói từ chối dịch vụ phân tán

---

### Câu 68
Việc áp dụng Vi phân đoạn (micro-segmentation) trong Kiến trúc Zero Trust chủ yếu để triệt tiêu hình thức tấn công nào?

- [ ] A. Tấn công từ chối dịch vụ phân tán nhắm vào máy chủ Broker trung tâm
- [x] <span style="color: red;">**B. Lây nhiễm mã độc qua di chuyển ngang trong lưu lượng mạng nội bộ**</span>
- [ ] C. Chèn mã truy vấn SQL trái phép qua giao diện cấu hình quản trị web
- [ ] D. Giả mạo thư điện tử lừa đảo đánh cắp mật khẩu quản trị viên hệ thống

---

### Câu 69
Khi ứng dụng PKI vào danh tính thiết bị quy mô lớn, chứng thư LDevID (Locally Significant Device Identifier) có đặc tính gì so với IDevID?

- [x] <span style="color: red;">**A. Do nhà vận hành cấp, vòng đời ngắn và có thể thu hồi linh hoạt**</span>
- [ ] B. Chỉ dùng riêng cho mục đích kiểm tra chữ ký số của ảnh firmware
- [ ] C. Được ghi cố định vào bộ nhớ ROM xuất xưởng và không thể thay đổi
- [ ] D. Sử dụng định dạng khóa riêng thay thế hoàn toàn chuẩn chứng thư X.509

---

### Câu 70
Quá trình Khởi động an toàn (Secure Boot) sử dụng công cụ gì để xác minh tính toàn vẹn của firmware trước khi thực thi?

- [x] <span style="color: red;">**A. Khóa công khai trong bootloader để kiểm tra chữ ký điện tử**</span>
- [ ] B. Hàm băm MD5 lưu sẵn trong phân vùng dữ liệu người dùng
- [ ] C. Khóa bí mật đối xứng AES chia sẻ chung cho mọi thiết bị
- [ ] D. Mật khẩu quản trị viên nhập qua cổng gỡ lỗi nối tiếp UART

---

### Câu 71
Chuẩn giao thức vô tuyến nào hoạt động ở dải tần số 2.4 GHz (chia sẻ chung với Wi-Fi và Bluetooth)?

- [ ] A. NB-IoT
- [ ] B. LoRaWAN
- [x] <span style="color: red;">**C. Zigbee**</span>
- [ ] D. Z-Wave

---

### Câu 72
Z-Wave Classic hoạt động chủ yếu ở dải tần số nào?

- [ ] A. Băng tần ISM 2.4 GHz (chia sẻ cùng Wi-Fi)
- [x] <span style="color: red;">**B. Băng tần Sub-GHz (ví dụ 908.42 MHz tại Mỹ)**</span>
- [ ] C. Băng tần vô tuyến FM (88 đến 108 MHz)
- [ ] D. Băng tần cao 5 GHz (chuyên cho Wi-Fi ac)

---

### Câu 73
Ưu điểm nổi bật nhất của giao thức vô tuyến dùng tần số Sub-GHz (như Z-Wave) so với 2.4 GHz trong nhà là gì?

- [ ] A. Độ trễ truyền dẫn luôn ở mức dưới một mili-giây
- [ ] B. Đạt tốc độ truyền video độ nét cao trên mọi kênh
- [ ] C. Tương thích trực tiếp với điện thoại không qua hub
- [x] <span style="color: red;">**D. Ít suy hao tín hiệu khi đâm xuyên qua tường vật lý**</span>

---

### Câu 74
Zigbee sử dụng cấu trúc liên kết mạng nào để mở rộng vùng phủ sóng?

- [ ] A. Mạng vòng (Ring)
- [x] <span style="color: red;">**B. Mạng lưới (Mesh)**</span>
- [ ] C. Mạng hình sao (Star)
- [ ] D. Điểm - Điểm (P2P)

---

### Câu 75
Tiêu chuẩn mới ra đời cuối năm 2022 nhằm hợp nhất các hệ sinh thái nhà thông minh (Apple, Google, Amazon) tên là gì?

- [ ] A. Thread
- [ ] B. Z-Wave
- [ ] C. Zigbee
- [x] <span style="color: red;">**D. Matter**</span>

---

### Câu 76
Mạng lưới Zigbee có khả năng hỗ trợ quy mô mở rộng tối đa lên đến bao nhiêu node (thiết bị)?

- [ ] A. Tối đa 232 nodes
- [ ] B. Tối đa 4,000 nodes
- [ ] C. Không giới hạn node
- [x] <span style="color: red;">**D. Tối đa 65,000 nodes**</span>

---

### Câu 77
Mạng lưới (Mesh) của Z-Wave Classic giới hạn số lượng bước nhảy (hop) tín hiệu tối đa là bao nhiêu?

- [x] <span style="color: red;">**A. 4 bước nhảy**</span>
- [ ] B. 2 bước nhảy
- [ ] C. 8 bước nhảy
- [ ] D. 15 bước nhảy

---

### Câu 78
Giao thức Matter chạy trên nền tảng địa chỉ mạng nào?

- [x] <span style="color: red;">**A. IPv6**</span>
- [ ] B. IPX/SPX
- [ ] C. IPv4
- [ ] D. ARP/MAC

---

### Câu 79
Z-Wave Long Range (LR) đã loại bỏ kiến trúc mạng lưới (Mesh) để chuyển sang dùng cấu trúc mạng gì nhằm đạt khoảng cách kết nối xa?

- [ ] A. Mạng vòng (Token Ring)
- [x] <span style="color: red;">**B. Mạng hình sao (Star)**</span>
- [ ] C. Mạng cây (Tree)
- [ ] D. Ngang hàng (P2P)

---

### Câu 80
Tại sao mạng Zigbee dễ bị mất tính ổn định tại các môi trường căn hộ chung cư đông đúc?

- [x] <span style="color: red;">**A. Nhiễu đồng kênh 2.4 GHz do dùng chung với nhiều router Wi-Fi**</span>
- [ ] B. Nút định tuyến dùng pin luôn có công suất phát yếu hơn cảm biến
- [ ] C. Bước sóng quá dài nên bị suy hao mạnh khi đi qua cửa gỗ mỏng
- [ ] D. Chồng lấn băng tần trực tiếp với thiết bị nhà thông minh Z-Wave

---

### Câu 81
Z-Wave Long Range (LR) mở rộng tầm phủ sóng lên tới hơn 1 dặm (1.6km) bằng cách gia tăng công suất phát và thay đổi phương thức điều chế sóng sang kỹ thuật nào?

- [ ] A. QAM-64
- [ ] B. OFDM-16
- [ ] C. FSK/GFSK
- [x] <span style="color: red;">**D. DSSS OQPSK**</span>

---

### Câu 82
Giao thức Thread được thiết kế chuyên biệt để hoạt động dựa trên tiêu chuẩn vô tuyến vật lý nào?

- [ ] A. IEEE 802.11
- [ ] B. IEEE 802.3
- [x] <span style="color: red;">**C. IEEE 802.15.4**</span>
- [ ] D. IEEE 802.1AR

---

### Câu 83
Để tham gia vào mạng nội bộ của Matter (Fabric), một thiết bị bắt buộc phải xuất trình loại chứng chỉ bảo mật nào?

- [x] <span style="color: red;">**A. Chứng chỉ xác thực thiết bị DAC**</span>
- [ ] B. Mã thông báo phiên truy cập JWT
- [ ] C. Chứng thư định danh cục bộ LDevID
- [ ] D. Khóa trao đổi thư điện tử PGP

---

### Câu 84
Trong kiến trúc bảo mật của Matter, Sổ cái Tuân thủ Phân tán (DCL) đóng vai trò gì?

- [x] <span style="color: red;">**A. Ghi nhận chuỗi chứng chỉ của các tổ chức PAA hợp lệ toàn cầu**</span>
- [ ] B. Lưu trữ tập trung dữ liệu đo nhiệt độ từ các cảm biến gia đình
- [ ] C. Theo dõi nhật ký các đợt tấn công từ chối dịch vụ trên mạng LAN
- [ ] D. Đồng bộ mật khẩu mạng Wi-Fi giữa các thiết bị trong cùng Fabric

---

### Câu 85
Z-Wave Classic giới hạn số lượng thiết bị tối đa trên một mạng là bao nhiêu so với con số 4000 của Z-Wave LR?

- [ ] A. 512 nodes
- [ ] B. 1024 nodes
- [ ] C. 128 nodes
- [x] <span style="color: red;">**D. 232 nodes**</span>

---

### Câu 86
Viết tắt IoMT có nghĩa là gì trong lĩnh vực chăm sóc sức khỏe?

- [ ] A. Intranet of Medicine Technology
- [x] <span style="color: red;">**B. Internet of Medical Things**</span>
- [ ] C. Internet of Mobile Telemetry
- [ ] D. Interconnection of Medical Tools

---

### Câu 87
Đặc điểm rủi ro lớn nhất phân biệt IoMT với các hệ thống nhà thông minh thông thường là gì?

- [ ] A. Thiết bị luôn tiêu thụ điện năng cao hơn khi hoạt động nền
- [ ] B. Kết nối vô tuyến thường xuyên chịu suy hao lớn trong nhà
- [x] <span style="color: red;">**C. Gián đoạn hoạt động có thể đe dọa trực tiếp tính mạng bệnh nhân**</span>
- [ ] D. Chi phí bảo trì phần cứng định kỳ thường cao hơn nhiều lần

---

### Câu 88
Thiết bị nào sau đây là ví dụ điển hình của hệ thống IoMT?

- [ ] A. Camera nhận diện biển số
- [ ] B. Khóa cửa thông minh vân tay
- [x] <span style="color: red;">**C. Máy tạo nhịp tim cấy ghép**</span>
- [ ] D. Rơ-le điều khiển chiếu sáng

---

### Câu 89
Tổ chức FDA ban hành quy định an ninh mạng nghiêm ngặt cho thiết bị y tế trực thuộc quốc gia nào?

- [ ] A. Nước Anh
- [x] <span style="color: red;">**B. Hoa Kỳ**</span>
- [ ] C. Khối EU
- [ ] D. Nhật Bản

---

### Câu 90
WBAN trong kiến trúc truyền thông IoMT mang nghĩa là gì?

- [ ] A. Wired Base Area Network
- [ ] B. Web-Based Application Network
- [x] <span style="color: red;">**C. Wireless Body Area Network**</span>
- [ ] D. Wide Broadband Area Network

---

### Câu 91
Tiêu chuẩn quốc tế nào được thiết kế đặc thù cho việc liên lạc mạng WBAN trên cơ thể người?

- [ ] A. IEEE 802.11
- [ ] B. IEEE 802.3
- [x] <span style="color: red;">**C. IEEE 802.15.6**</span>
- [ ] D. IEEE 802.15.4

---

### Câu 92
Theo hướng dẫn an ninh mạng mới của FDA, tiêu chí đánh giá rủi ro hiện nay tập trung vào yếu tố nào thay vì xác suất xảy ra lỗi (probability)?

- [ ] A. Chi phí sản xuất và vận hành phần cứng
- [ ] B. Tần suất phát hành bản cập nhật firmware
- [ ] C. Mức tiêu thụ bộ nhớ của hệ điều hành nhúng
- [x] <span style="color: red;">**D. Khả năng bị khai thác của lỗ hổng bảo mật**</span>

---

### Câu 93
Mạng WBAN được thiết kế với ưu tiên đặc thù nào nhằm bảo vệ sức khỏe bệnh nhân?

- [x] <span style="color: red;">**A. Công suất phát cực thấp, giảm bức xạ vào mô cơ thể**</span>
- [ ] B. Truyền băng siêu rộng ưu tiên dữ liệu đa phương tiện
- [ ] C. Tốc độ truyền dữ liệu gigabit trên nhiều kênh song song
- [ ] D. Phủ sóng diện rộng bán kính trên một ki-lô-mét ngoài trời

---

### Câu 94
Quy định của FDA yêu cầu các nhà sản xuất IoMT nộp kèm tài liệu gì định dạng máy-đọc-được (machine-readable) cho từng hồ sơ cấp phép?

- [ ] A. Sơ đồ nguyên lý mạch in phần cứng
- [ ] B. Báo cáo thử nghiệm tương thích điện từ
- [ ] C. Danh sách nhà cung cấp linh kiện điện tử
- [x] <span style="color: red;">**D. Bảng kê thành phần phần mềm SBOM**</span>

---

### Câu 95
Việc không tuân thủ hướng dẫn an ninh mạng cho thiết bị y tế của FDA bị xem là gì dưới Đạo luật FD&C (Section 301)?

- [x] <span style="color: red;">**A. Hành vi bị cấm theo luật**</span>
- [ ] B. Lỗi kỹ thuật cần bảo hành
- [ ] C. Vi phạm khuyến cáo nhẹ
- [ ] D. Thiếu sót thủ tục nội bộ

---

### Câu 96
Hướng dẫn an ninh mạng của FDA (hiệu lực từ 29/3/2023) bắt buộc các nhà phát triển thiết bị y tế phải nhúng bảo mật vào quy trình nào của doanh nghiệp?

- [ ] A. Hệ thống quản trị nhân sự HRMS
- [ ] B. Quy trình tiếp thị sản phẩm số
- [ ] C. Hệ thống kho vận linh kiện rời
- [x] <span style="color: red;">**D. Hệ thống quản lý chất lượng QMS**</span>

---

### Câu 97
Công nghệ nào có thể được tích hợp với WBAN để cho phép quản trị tài nguyên mạng linh hoạt và cấu hình linh động các cảm biến y tế?

- [ ] A. Sổ cái phân tán Blockchain
- [ ] B. Điện toán lượng tử phân tầng
- [x] <span style="color: red;">**C. Mạng định nghĩa phần mềm SDN**</span>
- [ ] D. Công nghệ thực tế ảo VR

---

### Câu 98
Để xử lý các rủi ro dài hạn ở môi trường y tế, chương trình bảo mật nào phải được triển khai xuyên suốt vòng đời sản phẩm IoMT?

- [x] <span style="color: red;">**A. Phối hợp tiết lộ lỗ hổng CVD**</span>
- [ ] B. Chương trình thưởng lỗi ẩn danh
- [ ] C. Kiểm thử xâm nhập một lần xuất xưởng
- [ ] D. Ký hợp đồng bảo hiểm rủi ro mạng

---

### Câu 99
Trong thiết kế WBAN (IEEE 802.15.6), ngoài tính năng tiêu thụ năng lượng thấp, giao thức lớp MAC phải xử lý ưu tiên gì?

- [ ] A. Duy trì kết nối địa chỉ IPv4 liên tục trên mọi cảm biến
- [x] <span style="color: red;">**B. Phân bổ QoS ưu tiên luồng dữ liệu sinh tồn khẩn cấp**</span>
- [ ] C. Định tuyến lưới đa chặng xuyên qua hàng trăm nút mạng
- [ ] D. Hỗ trợ truyền tải luồng video phẫu thuật độ nét 4K

---

### Câu 100
Sự thay đổi triết lý bảo mật của FDA ("mọi lỗ hổng đã được biết đến chắc chắn sẽ bị tấn công") đòi hỏi các thiết bị IoMT phải coi trọng tính năng nào nhất từ cấp thiết kế hệ thống?

- [ ] A. Tối ưu giá thành sản xuất và giảm linh kiện phần cứng
- [x] <span style="color: red;">**B. Bảo mật từ thiết kế và giám sát hậu mãi chủ động**</span>
- [ ] C. Đẩy toàn bộ logic xử lý thô lên máy chủ đám mây ngoài
- [ ] D. Tắt hoàn toàn cơ chế cập nhật từ xa sau khi bán hàng

---

### Câu 101
Trong bài hướng dẫn thực hành sử dụng nền tảng nào làm Đám mây (Cloud) để quản trị luồng dữ liệu?

- [ ] A. Prometheus
- [x] <span style="color: red;">**B. ThingsBoard**</span>
- [ ] C. Grafana Loki
- [ ] D. Nextcloud

---

### Câu 102
Vi điều khiển nào được chọn làm Lớp Cảm nhận (Perception) vì có tích hợp sẵn Wi-Fi?

- [ ] A. ATmega328
- [ ] B. STM32
- [ ] C. PIC16
- [x] <span style="color: red;">**D. ESP32**</span>

---

### Câu 103
Cảm biến DHT22 kết nối với ESP32 thực hiện nhiệm vụ đo đạc thông số gì?

- [ ] A. Cường độ ánh sáng
- [ ] B. Áp suất khí quyển
- [ ] C. Nồng độ bụi mịn
- [x] <span style="color: red;">**D. Nhiệt độ và độ ẩm**</span>

---

### Câu 104
Giao thức truyền thông lớp ứng dụng được sử dụng để ESP32 gửi dữ liệu lên ThingsBoard là gì?

- [ ] A. AMQP
- [ ] B. SMTP
- [ ] C. ICMP
- [x] <span style="color: red;">**D. MQTT**</span>

---

### Câu 105
Cấu trúc dữ liệu chuỗi (Payload) được ThingsBoard yêu cầu để hiển thị các chỉ số biến thiên thường ở định dạng gì?

- [ ] A. YAML
- [x] <span style="color: red;">**B. JSON**</span>
- [ ] C. HTML
- [ ] D. CSV

---

### Câu 106
Quản trị viên sử dụng thông tin bảo mật nào do ThingsBoard cấp để thiết bị (ESP32) chứng thực khi kết nối MQTT?

- [ ] A. Mã PIN ghép nối Bluetooth
- [ ] B. Mật khẩu điểm phát Wi-Fi
- [x] <span style="color: red;">**C. Mã định danh Access Token**</span>
- [ ] D. Địa chỉ vật lý MAC thiết bị

---

### Câu 107
Ngôn ngữ lập trình chính được viết trên Arduino IDE cho ESP32 trong bài thực hành là gì?

- [ ] A. PHP
- [ ] B. Lua
- [x] <span style="color: red;">**C. C++**</span>
- [ ] D. Java

---

### Câu 108
ESP32 gửi dữ liệu lên ThingsBoard MQTT Broker thông qua cổng (port) TCP tiêu chuẩn nào?

- [ ] A. Port 443
- [ ] B. Port 5683
- [x] <span style="color: red;">**C. Port 1883**</span>
- [ ] D. Port 8080

---

### Câu 109
ESP32 đẩy chuỗi JSON chứa nhiệt độ/độ ẩm lên máy chủ thông qua chủ đề (topic) MQTT mặc định nào của ThingsBoard?

- [ ] A. `v1/devices/me/attributes`
- [ ] B. `v1/devices/me/rpc/request`
- [x] <span style="color: red;">**C. `v1/devices/me/telemetry`**</span>
- [ ] D. `v1/devices/me/config`

---

### Câu 110
Để duy trì kết nối mạng MQTT không bị rớt (timeout), mã nguồn hàm `loop()` phải liên tục xử lý trao đổi các gói tin nhịp tim nào?

- [x] <span style="color: red;">**A. PINGREQ / PINGRESP**</span>
- [ ] B. SYN / ACK
- [ ] C. DISCOVER / OFFER
- [ ] D. PUBREC / PUBREL

---

### Câu 111
Nền tảng ThingsBoard cung cấp tính năng gì để thiết lập các hành động tự động (như gửi Email khi nhiệt độ vượt $35^\circ C$)?

- [ ] A. Tường lửa Device Firewall
- [ ] B. Truy vấn SQL trực tiếp
- [ ] C. Huấn luyện AutoML nội bộ
- [x] <span style="color: red;">**D. Xử lý logic Rule Engine**</span>

---

### Câu 112
Khi sử dụng thư viện `PubSubClient.h` trên ESP32, tiến trình xác thực (Authentication) diễn ra ở bước gửi gói tin MQTT nào lên máy chủ?

- [ ] A. Gói tin SUBSCRIBE kèm bộ lọc chủ đề
- [ ] B. Gói tin PUBLISH đầu tiên mang dữ liệu
- [x] <span style="color: red;">**C. Gói tin CONNECT kèm mã Access Token**</span>
- [ ] D. Gói tin PINGREQ duy trì phiên kết nối

---

### Câu 113
Ngoài định dạng văn bản Plain JSON, ThingsBoard còn hỗ trợ định dạng truyền tải nhị phân nào giúp tối ưu dung lượng payload MQTT?

- [x] <span style="color: red;">**A. Protocol Buffers (Protobuf)**</span>
- [ ] B. Base64 String (Text)
- [ ] C. BSON Document (Binary)
- [ ] D. MessagePack (Compact)

---

### Câu 114
Nếu hệ thống IoT đòi hỏi cấp độ bảo mật cao hơn (như môi trường y tế), thiết bị ESP32 có thể dùng hình thức xác thực nào khác trên ThingsBoard thay vì Access Token?

- [ ] A. Xác thực cơ bản HTTP Basic Auth
- [ ] B. Khóa API tĩnh dùng chung toàn mạng
- [x] <span style="color: red;">**C. Chứng thư số X.509 cho giao thức mTLS**</span>
- [ ] D. Mã xác thực một lần OTP qua SMS

---

### Câu 115
Quá trình cấu trúc dữ liệu JSON trên ESP32 (ví dụ: biến đổi biến số thực `26.5` thành chuỗi `{"temperature": 26.5}`) thường được hỗ trợ bởi thư viện C++ phổ biến nào?

- [x] <span style="color: red;">**A. `ArduinoJson`**</span>
- [ ] B. `PubSubClient`
- [ ] C. `WiFiManager`
- [ ] D. `AsyncTCP`

---
