# Ngân hàng Câu hỏi Ôn tập IoT (Internet of Things)

> **Lưu ý dành cho Agent / Người học:**
> - Toàn bộ các câu hỏi bên dưới được định dạng theo hình thức **trắc nghiệm chọn nhiều (Multiple Choice)**.
> - Mỗi câu hỏi có 4 lựa chọn (A, B, C, D) và có thể có một hoặc nhiều đáp án đúng.
> - Định dạng lựa chọn sử dụng checkbox Markdown. Các phương án đúng đã được đánh dấu chính xác 100% bằng `- [x]`.

---

### Câu 1
Trong tiêu chuẩn NIST SP 800-232, đặc tính kỹ thuật nào phân biệt rõ nhất biến thể Ascon-AEAD128 với các hàm băm thông thường như Ascon-Hash256 khi triển khai trên vi điều khiển IoT?


- [ ] A. Nó tạo ra một cặp khóa bất đối xứng nội bộ tương tự RSA-2048 nhưng với kích thước khóa bị nén xuống chỉ còn 128-bit để tiết kiệm RAM.
- [x] <span style="color: red;">**B. Nó cho phép mã hóa luồng dữ liệu, đồng thời xác minh tính toàn vẹn và nguồn gốc dữ liệu trong cùng một vòng lặp tính toán duy nhất.**</span>
- [ ] C. Nó sử dụng cấu trúc bọt biển (sponge) thuần túy để tạo ra "dấu vân tay" kỹ thuật số cho firmware thay vì mã hóa dữ liệu đường truyền.
- [ ] D. Nó là một nguyên thủy dựa trên hoán vị hạng nhẹ chuyên dùng để thiết lập hầm VPN (Virtual Private Network) cho Kiến trúc Zero Trust.

---

### Câu 2
Đâu là lý do cốt lõi về mặt vật lý vô tuyến và kiến trúc mạng giúp Z-Wave Long Range (LR) đạt được khoảng cách truyền tải lên tới hơn 1 dặm (1.6 km) so với Z-Wave Classic?


- [ ] A. Sử dụng kỹ thuật điều chế FSK/GFSK nâng cao kết hợp với việc gia tăng số lượng bước nhảy (hop) trong mạng lưới (Mesh) lên tối đa 4000 node.
- [ ] B. Dịch chuyển dải tần hoạt động từ Sub-GHz (912/920 MHz) lên băng tần 2.4 GHz để tận dụng các ăng-ten khuếch đại đa hướng.
- [ ] C. Tích hợp giao thức IPv6 của Thread trực tiếp vào lớp MAC, giúp giảm tổn hao gói tin khi truyền xuyên qua các kết cấu bê tông cốt thép.
- [x] <span style="color: red;">**D. Chuyển từ điều chế FSK sang DSSS OQPSK, loại bỏ mạng lưới (mesh) để áp dụng kiến trúc hình sao (star topology), và gia tăng mạnh công suất phát.**</span>

---

### Câu 3
Trong giao thức quản trị thiết bị Lightweight M2M (LwM2M), sự kết hợp các công nghệ nào sau đây mang lại khả năng tiết kiệm năng lượng tối ưu nhất cho các cảm biến chạy pin hoạt động trên mạng băng thông hẹp (như NB-IoT/LTE-M)?


- [x] <span style="color: red;">**A. Giao thức CoAP/UDP, định dạng mã hóa nhị phân SenML CBOR/TLV, và chế độ Queue Mode cho phép thiết bị thức dậy theo chu kỳ rồi ngủ sâu.**</span>
- [ ] B. Giao thức MQTT/TCP, định dạng Protocol Buffers nhị phân, và tính năng Last Will and Testament duy trì qua cổng 188
- [ ] C. Giao thức CoAP/UDP, cấu trúc dữ liệu JSON qua HTTP, và cơ chế Retained Message trên máy chủ Broker.
- [ ] D. Giao thức HTTP/TCP, kiến trúc Zero Trust SP 800-207, và kỹ thuật vi phân đoạn (micro-segmentation) cách ly luồng dữ liệu.

---

### Câu 4
Trong quá trình thiết bị ủy quyền (Commissioner) xét duyệt một thiết bị mới tham gia vào mạng nội bộ của chuẩn Matter (Fabric), vai trò của Sổ cái Tuân thủ Phân tán (DCL) là gì?


- [ ] A. Lưu trữ tập trung khóa riêng (private key) của mọi chứng thư LDevID trên toàn cầu để phục vụ cho giao thức xác thực mTLS.
- [x] <span style="color: red;">**B. Cung cấp cơ sở dữ liệu tham chiếu phi tập trung ghi nhận các Tổ chức Chứng nhận Sản phẩm (PAA) hợp lệ, giúp xác minh chuỗi chứng chỉ của DAC (Device Attestation Certificate).**</span>
- [ ] C. Hoạt động như một máy chủ Bootstrapping (giống LwM2M) để cấp phát động địa chỉ IPv6 cho các node mạng Thread ẩn danh.
- [ ] D. Lưu trữ danh sách thu hồi chứng chỉ (CRL) cục bộ của mạng gia đình để tự động vô hiệu hóa thiết bị khi phát hiện tấn công di chuyển ngang.

---

### Câu 5
Khi truyền tải một bản cập nhật cấu hình có kích thước 4 KB trên một mạng IoT có tỷ lệ tổn hao (lossy network) cao, tại sao tính năng Block-Wise Transfers của CoAP lại mang tính sống còn?


- [ ] A. Vì MQTT sẽ tự động chia nhỏ gói tin 4 KB bằng chất lượng dịch vụ QoS 2, tiêu tốn quá nhiều chu kỳ bắt tay (handshake) thừa thãi của TCP.
- [ ] B. Vì Block-Wise Transfers mã hóa từng khối dữ liệu nhỏ bằng thuật toán Ascon-Hash256, ngăn ngừa tấn công Man-in-the-Middle tốt hơn so với TLS của MQTT.
- [x] <span style="color: red;">**C. Vì CoAP sử dụng UDP, Block-Wise Transfers giúp chia nhỏ tải trọng ở lớp ứng dụng, ngăn chặn sự cố phân mảnh thông điệp mất kiểm soát tại lớp mạng (IP layer) khi gói tin vượt quá giới hạn 1500 bytes.**</span>
- [ ] D. Vì MQTT giới hạn kích thước payload tối đa ở mức 2 Bytes (chỉ chứa tiêu đề header), nên không thể truyền tải bất kỳ file cấu hình nào lớn hơn 1500 bytes.

---

### Câu 6
Một đặc điểm kiến trúc phần mềm cốt lõi nào của framework TensorFlow Lite for Microcontrollers (TFLM) giúp nó có thể hoạt động an toàn và không bị tràn bộ nhớ trên các vi điều khiển chỉ có 64 KB RAM?


- [ ] A. Tự động chuyển hướng tính toán (Offloading) lên điện toán đám mây cục bộ thông qua CoAP khi lượng RAM sử dụng đạt ngưỡng 90%.
- [ ] B. Sử dụng cơ chế cấp phát bộ nhớ động (dynamic memory allocation - malloc) tiên tiến để mở rộng RAM ảo trên bộ nhớ Flash SPI.
- [ ] C. Tích hợp cơ chế thu gom rác (garbage collection) thời gian thực của Python để liên tục dọn dẹp các mảng (tensor) dữ liệu cảm biến cũ.
- [x] <span style="color: red;">**D. Sử dụng một bộ cấp phát bộ nhớ tĩnh (static arena allocator) không dùng lệnh malloc tại thời điểm chạy (runtime), giúp loại bỏ hoàn toàn rủi ro phân mảnh bộ nhớ.**</span>

---

### Câu 7
Theo hướng dẫn NIST SP 800-207, tại sao việc triển khai Kiến trúc Zero Trust (ZTA) bằng cách chỉ kiểm soát cổng truy cập trung tâm lại được coi là không đầy đủ nếu thiếu đi kỹ thuật Vi phân đoạn (micro-segmentation)?


- [ ] A. Vì cổng truy cập trung tâm không hỗ trợ giao thức EST hoặc BRSKI để cấp phát tự động chứng thư số IDevID cho thiết bị vừa xuất xưởng.
- [x] <span style="color: red;">**B. Vì ZTA kiểm soát chủ yếu luồng truy cập theo hướng Bắc-Nam (north-south), vi phân đoạn là bắt buộc để giam lỏng và ngăn chặn các mã độc lợi dụng đặc quyền để di chuyển ngang (lateral movement) trong lưu lượng mạng nội bộ (east-west traffic).**</span>
- [ ] C. Vì vi phân đoạn là cơ chế duy nhất cho phép hệ thống IoT chuyển đổi linh hoạt giữa giao thức MQTT (TCP) và CoAP (UDP) dựa trên chất lượng sóng vô tuyến.
- [ ] D. Vì không có vi phân đoạn, ZTA không thể mã hóa phần cứng Gốc tín nhiệm (Root of Trust) nếu thiết bị không được hàn sẵn chip TPM 2.0 trên bo mạch.

---

### Câu 8
Điểm thay đổi mang tính nền tảng nhất trong hướng dẫn an ninh mạng mới của FDA (hiệu lực từ tháng 3/2023) làm thay đổi triết lý thiết kế của các nhà sản xuất thiết bị IoMT là gì?


- [ ] A. Yêu cầu chuyển toàn bộ dữ liệu đo lường sinh tồn (vitals) của thiết bị WBAN lên nền tảng đám mây công cộng (Public Cloud) để chạy AI phát hiện bất thường liên tục
- [x] <span style="color: red;">**B. Chuyển trọng tâm đánh giá rủi ro từ "xác suất xảy ra lỗi phần cứng" sang "khả năng phần mềm bị khai thác" (exploitability) dựa trên nguyên lý mọi lỗ hổng đều sẽ bị tấn công, bắt buộc nhúng bảo mật vào Hệ thống Quản lý Chất lượng (QMS).**</span>
- [ ] C. Đánh giá rủi ro dựa trên "xác suất xảy ra lỗi" (probability) của thuật toán mã hóa, đồng thời cấm hoàn toàn việc sử dụng mạng vô tuyến cho các thiết bị cấy ghép sinh học
- [ ] D. Bắt buộc mọi thiết bị IoMT phải chuyển từ chuẩn WBAN (IEEE 802.15.6) sang sử dụng băng tần 2.4 GHz thương mại để dễ dàng trích xuất Bảng kê Khí cụ Phần mềm (SBOM).

---

### Câu 9
Công nghệ Hàm không thể sao chép vật lý (PUF) vô hiệu hóa kỹ thuật tấn công trích xuất khóa bảo mật từ vi mạch bằng phương thức nào?


- [x] <span style="color: red;">**A. Không lưu trữ khóa bí mật trong bộ nhớ không bay hơi (Flash/EEPROM), mà tạo ra chuỗi bit ngẫu nhiên dựa trên các biến thể vật lý vi mô bên trong silicon mỗi khi có tín hiệu thách thức (challenge).**</span>
- [ ] B. Chuyển khóa công khai (public key) vào vùng nhớ ảo của Điện toán đám mây và thiết lập cơ chế thay đổi khóa động liên tục bằng giao thức Diffie-Hellman sau mỗi mili-giây.
- [ ] C. Sử dụng thuật toán ASCON-AEAD128 để liên tục mã hóa và giải mã toàn bộ khối bộ nhớ EEPROM, khiến kẻ tấn công không thể đọc được chuỗi dữ liệu thô.
- [ ] D. Tiêu hủy hoàn toàn vi mạch bằng dòng điện cao áp (Tamper-Destruct) ngay khi phát hiện có sự rò rỉ điện từ từ một cuộc tấn công kênh kề (SCA).

---

### Câu 10
Trong kiến trúc bảo vệ FOTA, cơ chế "Chuyển đổi an toàn (A/B Partitioning / Fail-Safe)" khác biệt về mặt chức năng đối với cơ chế "Bảo vệ chống hạ cấp (Anti-rollback Protection)" ở điểm cốt lõi nào?


- [ ] A. A/B Partitioning dùng khóa đối xứng AES để mã hóa khối lượng lớn firmware, trong khi Anti-rollback dùng khóa bất đối xứng để kiểm tra chữ ký số.
- [ ] B. Cả hai cơ chế đều yêu cầu thiết bị phải khởi động lại hệ thống vào chế độ Queue Mode của LwM2M để nhận được chứng chỉ LDevID mới trước khi ghi đè Flash.
- [ ] C. A/B Partitioning ngăn chặn hacker sử dụng mã độc để hạ cấp hệ thống về phiên bản cũ có lỗi, trong khi Anti-rollback bảo vệ thiết bị không bị biến thành "cục gạch" khi cúp điện đột ngột.
- [x] <span style="color: red;">**D. A/B Partitioning tải firmware mới vào vùng nhớ song song để tự động khôi phục về hệ điều hành cũ nếu quá trình cập nhật bị lỗi; trong khi Anti-rollback dựa vào chỉ số phiên bản trong bootloader để từ chối vĩnh viễn việc cài đặt lại các firmware cũ chứa lỗ hổng đã biết.**</span>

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
- [x] <span style="color: red;">**B. Tính liên kết mạng (Interconnectivity)**</span>
- [ ] C. Quy mô khổng lồ
- [ ] D. Sự thay đổi động

---

### Câu 15
Dự kiến số lượng thiết bị IoT sẽ đạt đến quy mô nào trong thập kỷ tới?


- [ ] A. Trăm ngàn
- [ ] B. Vài triệu
- [x] <span style="color: red;">**C. Hàng tỷ đến hàng chục tỷ**</span>
- [ ] D. Vài chục triệu

---

### Câu 16
Sự không đồng nhất (heterogeneity) trong IoT mang ý nghĩa gì?


- [ ] A. Mọi thiết bị đều chạy chung một hệ điều hành
- [ ] B. Dữ liệu IoT không thể lưu trữ tập trung
- [x] <span style="color: red;">**C. Thiết bị đến từ nhiều nhà cung cấp, dùng phần cứng và mạng khác biệt**</span>
- [ ] D. Thiết bị IoT sử dụng chung một giao thức mạng

---

### Câu 17
Thuật ngữ nào mô tả bản sao của một vật thể vật lý trên không gian mạng?


- [ ] A. Đám mây vật lý
- [ ] B. Thực thể ảo
- [ ] C. Máy ảo
- [x] <span style="color: red;">**D. Bản sao kỹ thuật số (Digital twin)**</span>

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
- [ ] B. Xóa dữ liệu cũ mỗi ngày
- [ ] C. Chỉ hoạt động ở một mức điện áp cố định
- [ ] D. Không bao giờ thay đổi địa chỉ IP

---

### Câu 20
Tiêu chuẩn quốc tế nào cung cấp mô hình tham chiếu kiến trúc IoT tiêu chuẩn hóa bằng cách sử dụng từ vựng chung?


- [ ] A. ISO 9001
- [ ] B. NIST SP 800-207
- [ ] C. IEEE 802.11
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


- [ ] A. Giao tiếp qua cáp quang
- [ ] B. Tương thích chuẩn HTTP tuyệt đối
- [ ] C. Phải dùng điện toán đám mây 100%
- [x] <span style="color: red;">**D. Bảo vệ quyền riêng tư và sự mạch lạc ngữ nghĩa (semantic coherence)**</span>

---

### Câu 23
Mục đích cốt lõi của việc chia hệ thống thành 4 góc nhìn trong ISO/IEC 30141 là gì?


- [ ] A. Giảm chi phí sản xuất phần cứng
- [ ] B. Tăng băng thông truyền tải mạng
- [ ] C. Chuẩn hóa điện áp thiết bị
- [x] <span style="color: red;">**D. Cô lập sự phức tạp của từng thành phần để đảm bảo tính tương tác**</span>

---

### Câu 24
Cơ chế khởi động an toàn (secure boot) và quy trình phát hiện thiết bị thường được đặt nền móng tại lớp nào trong hệ thống IoT?


- [ ] A. Lớp Kinh doanh
- [x] <span style="color: red;">**B. Lớp Cảm nhận (Perception/Device Layer)**</span>
- [ ] C. Lớp Mạng
- [ ] D. Lớp Ứng dụng

---

### Câu 25
Yếu tố vật lý nào đặt ra giới hạn trên (upper limit) cho độ phức tạp của các giải pháp IoT tại lớp thiết bị?


- [ ] A. Khoảng cách địa lý đến máy chủ
- [ ] B. Chuẩn mạng di động (4G/5G)
- [ ] C. Kích thước màn hình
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


- [ ] A. Quản trị lợi nhuận
- [ ] B. Định tuyến gói tin
- [x] <span style="color: red;">**C. Thu thập dữ liệu thông qua cảm biến**</span>
- [ ] D. Tạo giao diện phần mềm cho người dùng

---

### Câu 28
Lớp mạng (Network Layer) chịu trách nhiệm chính cho việc gì?


- [ ] A. Đo đạc nhiệt độ
- [ ] B. Chạy mô hình AI
- [ ] C. Hiển thị bảng điều khiển
- [x] <span style="color: red;">**D. Truyền tải và định tuyến dữ liệu**</span>

---

### Câu 29
Mô hình nào bổ sung thêm "Lớp Kinh doanh" (Business Layer)?


- [ ] A. Kiến trúc 4 lớp
- [ ] B. Kiến trúc 3 lớp
- [x] <span style="color: red;">**C. Kiến trúc 5 lớp**</span>
- [ ] D. Mạng hình sao

---

### Câu 30
Điện toán đám mây (Cloud Computing) ưu việt trong việc gì đối với IoT?


- [ ] A. Đọc tín hiệu cảm biến vật lý
- [ ] B. Phản hồi tín hiệu trong 1 mili-giây
- [ ] C. Giảm tiêu thụ pin cho thiết bị
- [x] <span style="color: red;">**D. Phân tích dữ liệu lớn và lưu trữ lịch sử**</span>

---

### Câu 31
Sự khác biệt chính của kiến trúc 4 lớp so với 3 lớp là bổ sung thêm lớp nào?


- [ ] A. Lớp Giao vận
- [ ] B. Lớp Môi trường
- [ ] C. Lớp Cảm nhận
- [x] <span style="color: red;">**D. Lớp Xử lý (Processing Layer)**</span>

---

### Câu 32
Nhược điểm lớn nhất của việc đẩy toàn bộ dữ liệu thô từ cảm biến lên đám mây là gì?


- [x] <span style="color: red;">**A. Gây ra độ trễ cao và lãng phí băng thông**</span>
- [ ] B. Đám mây thiếu không gian lưu trữ
- [ ] C. Khó mã hóa dữ liệu
- [ ] D. Không hỗ trợ thuật toán AI

---

### Câu 33
Độ trễ (latency) điển hình khi xử lý IoT qua điện toán đám mây thường rơi vào khoảng nào?


- [ ] A. 1 - 2 giây
- [ ] B. 1 - 10 ms
- [x] <span style="color: red;">**C. 50 - 200 ms (hoặc cao hơn)**</span>
- [ ] D. Dưới 1 ms

---

### Câu 34
Điện toán biên (Edge Computing) có khả năng giảm độ trễ xuống mức nào?


- [x] <span style="color: red;">**A. 1 - 10 ms**</span>
- [ ] B. 50 ms
- [ ] C. 500 ms
- [ ] D. 100 ms

---

### Câu 35
Xu hướng TinyML trong IoT cho phép điều gì?


- [ ] A. Truyền dữ liệu siêu nhanh
- [ ] B. Nén video 4K trên thiết bị biên
- [ ] C. Xóa bỏ hoàn toàn lớp mạng
- [x] <span style="color: red;">**D. Thực thi mô hình AI/Machine Learning trực tiếp trên vi điều khiển hạn chế tài nguyên**</span>

---

### Câu 36
Trong kiến trúc 7 lớp của Dina Gamal Darwish, lớp Truyền thông (Communication) xử lý vấn đề gì thay vì chỉ định tuyến IP?


- [ ] A. Chuẩn hóa định dạng JSON
- [x] <span style="color: red;">**B. Quyết định về lưu lượng, chất lượng và năng lượng tiêu thụ**</span>
- [ ] C. Quản lý mô hình kinh doanh Trong kiến trúc 7 lớp của Dina Gamal Darwish, lớp Truyền thông (Communication) xử lý vấn đề gì thay vì chỉ định tuyến IP?
- [ ] D. Cấp phát chứng chỉ X.509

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


- [x] <span style="color: red;">**A. TensorFlow Lite for Microcontrollers (TFLM)**</span>
- [ ] B. Apache Hadoop
- [ ] C. AWS Greengrass
- [ ] D. PyTorch Cloud

---

### Câu 39
Việc ứng dụng điện toán biên mang lại lợi ích gì về mặt băng thông (backhaul bandwidth) cho mạng diện rộng?


- [x] <span style="color: red;">**A. Lọc và chỉ truyền dữ liệu đã tổng hợp/cảnh báo lên đám mây**</span>
- [ ] B. Bỏ qua hoàn toàn việc dùng mạng internet
- [ ] C. Nén định dạng video thành chuẩn H265
- [ ] D. Tăng băng thông tối đa của 5G

---

### Câu 40
Trong điện toán biên IoT, kỹ thuật nào thường dùng để nén các mô hình AI đồ sộ vừa với vi điều khiển?


- [ ] A. Load balancing
- [ ] B. Hypervisor virtualization
- [x] <span style="color: red;">**C. Quantization (lượng tử hóa) và Pruning (cắt tỉa)**</span>
- [ ] D. RSA Encryption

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


- [x] <span style="color: red;">**A. Xuất bản - Đăng ký (Publish/Subscribe)**</span>
- [ ] B. Mạng vòng (Token Ring)
- [ ] C. Bầu chọn (Polling)
- [ ] D. Yêu cầu - Phản hồi (Client/Server)

---

### Câu 43
Kích thước header cơ bản (tối thiểu) của gói tin MQTT là bao nhiêu?


- [ ] A. Không xác định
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


- [ ] A. Low-wattage M2M
- [ ] B. Linked Web M2M
- [ ] C. Local Wireless M2M
- [x] <span style="color: red;">**D. Lightweight Machine-to-Machine**</span>

---

### Câu 46
Mô hình kiến trúc của CoAP hoạt động theo nguyên lý nào?


- [ ] A. Mạng lưới (Mesh)
- [x] <span style="color: red;">**B. Yêu cầu - Phản hồi (Client/Server) tương tự HTTP**</span>
- [ ] C. Peer-to-peer phi tập trung
- [ ] D. Xuất bản/Đăng ký qua Broker

---

### Câu 47
Tính năng đảm bảo tin nhắn không bị mất và chỉ đến đích 1 lần trong MQTT thuộc về cơ chế nào?


- [x] <span style="color: red;">**A. Quality of Service (QoS mức 2)**</span>
- [ ] B. Last Will
- [ ] C. Retained Message
- [ ] D. PingREQ

---

### Câu 48
LwM2M cung cấp tính năng "Quá trình Bootstrapping" nhằm mục đích gì?


- [ ] A. Định tuyến lại mạng Wi-Fi
- [ ] B. Để khởi động lại thiết bị thủ công
- [x] <span style="color: red;">**C. Cấp thông tin xác thực, khóa bảo mật tự động khi xuất xưởng/kích hoạt lần đầu**</span>
- [ ] D. Nén dữ liệu video

---

### Câu 49
Ngữ nghĩa hoạt động (Semantics) của CoAP mượn lại cấu trúc của giao thức nào?


- [ ] A. SQL
- [x] <span style="color: red;">**B. RESTful của HTTP (GET, POST, PUT, DELETE)**</span>
- [ ] C. SNMP
- [ ] D. XML-RPC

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


- [ ] A. Node, Leaf, Root
- [x] <span style="color: red;">**B. Object, Instance, Resource (Đối tượng, Phiên bản, Tài nguyên)**</span>
- [ ] C. Class, Method, Variable
- [ ] D. Topic, Payload, Header

---

### Câu 52
Chế độ Queue Mode trong giao thức LwM2M có chức năng kỹ thuật gì?


- [x] <span style="color: red;">**A. Cho phép thiết bị pin thức dậy định kỳ nhận lệnh rồi ngủ tiếp, phù hợp với mạng NB-IoT/LTE-M**</span>
- [ ] B. Xóa các tin nhắn MQTT bị kẹt
- [ ] C. Tăng băng thông đường truyền lên đa luồng
- [ ] D. Xếp hàng tải file kích thước lớn qua TCP

---

### Câu 53
Cơ chế Block-Wise Transfers của CoAP giúp tránh được hiện tượng gì trên mạng IP?


- [x] <span style="color: red;">**A. Phân mảnh gói tin (fragmentation) khi dữ liệu vượt quá 1500 bytes (MTU)**</span>
- [ ] B. Trùng lặp địa chỉ MAC
- [ ] C. Tấn công DDoS
- [ ] D. Vòng lặp định tuyến (Routing loop)

---

### Câu 54
Các định dạng mã hóa nhị phân nào được LwM2M kết hợp để giảm thiểu dung lượng tải trọng (payload) thay cho JSON?


- [ ] A. YAML và TOML
- [ ] B. Base64
- [x] <span style="color: red;">**C. SenML CBOR và TLV**</span>
- [ ] D. XML và HTML

---

### Câu 55
Trong MQTT, tính năng "Last Will and Testament" (LWT) hoạt động ra sao?


- [ ] A. Mã hóa dữ liệu trước khi thiết bị hỏng
- [ ] B. Cập nhật firmware tự động khi mất điện
- [x] <span style="color: red;">**C. Broker sẽ gửi một tin nhắn định trước cho các subscriber nếu thiết bị bị ngắt kết nối đột ngột**</span>
- [ ] D. Xóa mọi log dữ liệu trên thiết bị

---

### Câu 56
Tiêu chuẩn mật mã hạng nhẹ dành cho thiết bị hạn chế do NIST phát hành là gì?


- [ ] A. ISO 27001
- [x] <span style="color: red;">**B. NIST SP 800-232**</span>
- [ ] C. NIST SP 800-207
- [ ] D. IEEE 802.1AR

---

### Câu 57
Thuật toán mật mã nào đã được NIST chọn làm chuẩn mật mã hạng nhẹ toàn cầu năm 2025?


- [ ] A. SHA-1
- [x] <span style="color: red;">**B. ASCON**</span>
- [ ] C. AES-256
- [ ] D. RSA-2048

---

### Câu 58
Tấn công kênh kề (Side-Channel Attack - SCA) khai thác điểm yếu từ đâu?


- [ ] A. Cổng mở trên tường lửa
- [ ] B. Mật khẩu mặc định yếu
- [x] <span style="color: red;">**C. Rò rỉ vật lý (như điện năng, thời gian tính toán, bức xạ) của vi mạch**</span>
- [ ] D. Giao diện người dùng lỗi

---

### Câu 59
Cơ chế Cập nhật FOTA có ý nghĩa gì trong bảo mật IoT?


- [ ] A. Khóa thiết bị khi bị trộm
- [ ] B. Quét virus cục bộ
- [x] <span style="color: red;">**C. Cập nhật phần mềm/firmware từ xa qua mạng**</span>
- [ ] D. Chống sét cho thiết bị

---

### Câu 60
Nguyên tắc cơ bản của Kiến trúc Zero Trust là gì?


- [x] <span style="color: red;">**A. Không bao giờ cấp quyền tin cậy ngầm định dựa trên vị trí mạng**</span>
- [ ] B. Tắt hoàn toàn tường lửa
- [ ] C. Dùng một mật khẩu duy nhất cho cả công ty
- [ ] D. Tin tưởng mọi thiết bị trong mạng nội bộ

---

### Câu 61
Công nghệ PUF (Physically Unclonable Function) tạo ra khóa bảo mật dựa trên yếu tố gì?


- [ ] A. Địa chỉ MAC của thiết bị
- [x] <span style="color: red;">**B. Sự biến thiên ngẫu nhiên siêu nhỏ về đặc tính vật lý sinh ra trong quá trình chế tạo vi mạch**</span>
- [ ] C. Thuật toán sinh số giả ngẫu nhiên bằng phần mềm
- [ ] D. Mật khẩu do người dùng nhập vào

---

### Câu 62
Thuật toán Ascon-AEAD128 có đặc tính gì vượt trội cho thiết bị nhỏ?


- [ ] A. Yêu cầu bộ nhớ RAM tối thiểu 1GB
- [x] <span style="color: red;">**B. Mã hóa và xác minh tính toàn vẹn dữ liệu trong cùng một vòng lặp tính toán duy nhất**</span>
- [ ] C. Mã hóa bằng hệ thống khóa công khai RSA
- [ ] D. Chỉ chạy được trên điện toán đám mây

---

### Câu 63
Bảo vệ chống hạ cấp (Anti-rollback Protection) trong FOTA nhằm ngăn chặn điều gì?


- [ ] A. Cúp điện khi đang tải file
- [ ] B. Mất kết nối mạng Wi-Fi
- [ ] C. Hacker đọc trộm mã nguồn firmware
- [x] <span style="color: red;">**D. Kẻ tấn công ép thiết bị cài đặt lại firmware cũ chứa lỗ hổng**</span>

---

### Câu 64
Chứng thư số IDevID theo chuẩn IEEE 802.1AR đóng vai trò gì?


- [ ] A. Xác thực người dùng đăng nhập
- [ ] B. Mật khẩu mã hóa cơ sở dữ liệu
- [x] <span style="color: red;">**C. Bằng chứng mật mã vĩnh viễn (giấy khai sinh) được nhà sản xuất nạp vào chip bảo mật**</span>
- [ ] D. Chứng chỉ tạm thời của mạng Wi-Fi

---

### Câu 65
Mục đích chính của việc chia bộ nhớ Flash thành hai phân vùng độc lập (A/B Partitioning) trong FOTA là gì?


- [ ] A. Nén dung lượng firmware
- [ ] B. Tăng gấp đôi tốc độ xử lý
- [x] <span style="color: red;">**C. Đảm bảo thiết bị khôi phục tự động về phân vùng cũ nếu bản cập nhật lỗi hoặc mất điện**</span>
- [ ] D. Chạy hai hệ điều hành song song

---

### Câu 66
Trong cơ chế chống tấn công kênh kề (SCA) qua sóng Wi-Fi (như ESP8266), kỹ thuật Phòng thủ mục tiêu di động (MTD) thực hiện phương thức nào?


- [x] <span style="color: red;">**A. Thay thế khóa động mã hóa đối xứng liên tụcc sau mỗi chu kỳ bằng giao thức Diffie-Hellman**</span>
- [ ] B. Liên tục đổi địa chỉ IP
- [ ] C. Mã hóa bằng khóa RSA 4096-bit cho mọi gói tin
- [ ] D. Bọc chì xung quanh vi điều khiển

---

### Câu 67
Hàm băm Ascon-Hash256 của tiêu chuẩn NIST SP 800-232 giúp bảo mật IoT như thế nào?


- [ ] A. Xác thực kết nối Bluetooth
- [ ] B. Thiết lập hầm VPN mã hóa
- [x] <span style="color: red;">**C. Đóng vai trò làm vân tay số siêu nhẹ để nhận diện sự giả mạo trong bản vá firmware**</span>
- [ ] D. Trực tiếp ngăn chặn tấn công DDoS

---

### Câu 68
Việc áp dụng Vi phân đoạn (micro-segmentation) trong Kiến trúc Zero Trust chủ yếu để triệt tiêu hình thức tấn công nào?


- [ ] A. Tấn công từ chối dịch vụ phân tán (DDoS)
- [x] <span style="color: red;">**B. Lây nhiễm phần mềm độc hại qua di chuyển ngang (lateral movement) ở lưu lượng nội bộ mạng**</span>
- [ ] C. Bơm mã SQL
- [ ] D. Lừa đảo Phishing qua Email

---

### Câu 69
Khi ứng dụng PKI vào danh tính thiết bị quy mô lớn, chứng thư LDevID (Locally Significant Device Identifier) có đặc tính gì so với IDevID?


- [x] <span style="color: red;">**A. Được nhà vận hành mạng cấp, có vòng đời ngắn, có thể thu hồi/cấp mới**</span>
- [ ] B. Chỉ dùng để ký firmware
- [ ] C. Được ghi chết vào ROM và không thể thay thế
- [ ] D. Không sử dụng chuẩn X.509

---

### Câu 70
Quá trình Khởi động an toàn (Secure Boot) sử dụng công cụ gì để xác minh tính toàn vẹn của firmware trước khi thực thi?


- [x] <span style="color: red;">**A. Khóa công khai nhúng cứng trong bootloader để xác minh chữ ký điện tử**</span>
- [ ] B. Hàm băm MD5
- [ ] C. Khóa bí mật đối xứng AES
- [ ] D. Mật khẩu quản trị viên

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


- [ ] A. Băng tần 2.4 GHz
- [x] <span style="color: red;">**B. Băng tần Sub-GHz (dưới 1 GHz, ví dụ 908.42 MHz tại Mỹ)**</span>
- [ ] C. Băng tần vô tuyến FM
- [ ] D. Băng tần siêu cao (5 GHz)

---

### Câu 73
Ưu điểm nổi bật nhất của giao thức vô tuyến dùng tần số Sub-GHz (như Z-Wave) so với 2.4 GHz trong nhà là gì?


- [ ] A. Độ trễ bằng 0
- [ ] B. Miễn phí bản quyền hoàn toàn
- [ ] C. Băng thông dữ liệu khổng lồ (truyền được video)
- [x] <span style="color: red;">**D. Ít tổn hao năng lượng khi đâm xuyên qua tường, kết cấu vật lý**</span>

---

### Câu 74
Zigbee sử dụng cấu trúc liên kết mạng nào để mở rộng vùng phủ sóng?


- [ ] A. Mạng dạng vòng (Ring)
- [x] <span style="color: red;">**B. Mạng lưới (Mesh)**</span>
- [ ] C. Mạng hình sao (Star)
- [ ] D. Điểm - Điểm (Point-to-point)

---

### Câu 75
Tiêu chuẩn mới ra đời cuối năm 2022 nhằm hợp nhất các hệ sinh thái nhà thông minh (Apple, Google, Amazon) tên là gì?


- [ ] A. Thread
- [ ] B. CHIP
- [ ] C. Weave
- [x] <span style="color: red;">**D. Matter**</span>

---

### Câu 76
Mạng lưới Zigbee có khả năng hỗ trợ quy mô mở rộng tối đa lên đến bao nhiêu node (thiết bị)?


- [ ] A. 232 nodes
- [ ] B. 4,000 nodes
- [ ] C. Không giới hạn
- [x] <span style="color: red;">**D. Lên đến 65,000 nodes**</span>

---

### Câu 77
Mạng lưới (Mesh) của Z-Wave Classic giới hạn số lượng bước nhảy (hop) tín hiệu tối đa là bao nhiêu?


- [x] <span style="color: red;">**A. 4 bước nhảy**</span>
- [ ] B. 2 bước nhảy
- [ ] C. Không giới hạn bước nhảy
- [ ] D. 15 bước nhảy

---

### Câu 78
Giao thức Matter chạy trên nền tảng địa chỉ mạng nào?


- [x] <span style="color: red;">**A. IPv6**</span>
- [ ] B. IPX/SPX
- [ ] C. IPv4
- [ ] D. MAC-address routing

---

### Câu 79
Z-Wave Long Range (LR) đã loại bỏ kiến trúc mạng lưới (Mesh) để chuyển sang dùng cấu trúc mạng gì nhằm đạt khoảng cách kết nối xa?


- [ ] A. Mạng vòng (Token ring)
- [x] <span style="color: red;">**B. Mạng hình sao (Star Topology)**</span>
- [ ] C. Mạng cây (Tree)
- [ ] D. Peer-to-Peer

---

### Câu 80
Tại sao mạng Zigbee dễ bị mất tính ổn định tại các môi trường căn hộ chung cư đông đúc?


- [x] <span style="color: red;">**A. Dễ bị "nhiễu sóng kênh" (co-channel interference) do trùng băng tần 2.4 GHz với quá nhiều Wi-Fi Router và lò vi sóng**</span>
- [ ] B. Pin của Zigbee yếu hơn Wi-Fi
- [ ] C. Tần số sóng quá thấp không xuyên được cửa gỗ
- [ ] D. Z-Wave chèn ép tín hiệu

---

### Câu 81
Z-Wave Long Range (LR) mở rộng tầm phủ sóng lên tới hơn 1 dặm (1.6km) bằng cách gia tăng công suất phát và thay đổi phương thức điều chế sóng sang kỹ thuật nào?


- [ ] A. QAM-64
- [ ] B. OFDM
- [ ] C. FSK (Frequency-shift keying) tiêu chuẩn
- [x] <span style="color: red;">**D. DSSS OQPSK**</span>

---

### Câu 82
Giao thức Thread được thiết kế chuyên biệt để hoạt động dựa trên tiêu chuẩn vô tuyến vật lý nào?


- [ ] A. IEEE 802.11 (Wi-Fi)
- [ ] B. IEEE 802.3 (Ethernet)
- [x] <span style="color: red;">**C. IEEE 802.15.4**</span>
- [ ] D. IEEE 802.1AR

---

### Câu 83
Để tham gia vào mạng nội bộ của Matter (Fabric), một thiết bị bắt buộc phải xuất trình loại chứng chỉ bảo mật nào?


- [x] <span style="color: red;">**A. Chứng chỉ Xác thực Thiết bị (DAC - Device Attestation Certificate)**</span>
- [ ] B. Token JWT
- [ ] C. Chứng chỉ LDevID
- [ ] D. Khóa PGP

---

### Câu 84
Trong kiến trúc bảo mật của Matter, Sổ cái Tuân thủ Phân tán (DCL) đóng vai trò gì?


- [x] <span style="color: red;">**A. Ghi nhận chuỗi chứng chỉ trung gian của các Tổ chức Chứng nhận Sản phẩm (PAA) hợp lệ trên toàn cầu**</span>
- [ ] B. Lưu trữ dữ liệu cảm biến nhiệt độ
- [ ] C. Ghi log các cuộc tấn công DDoS
- [ ] D. Lưu trữ mật khẩu Wi-Fi của người dùng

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


- [ ] A. Thiết bị dùng nhiều pin hơn
- [ ] B. Mạng thường xuyên rớt
- [x] <span style="color: red;">**C. Sự gián đoạn có thể gây hậu quả trực tiếp đến tính mạng con người**</span>
- [ ] D. Thiết bị đắt tiền hơn

---

### Câu 88
Thiết bị nào sau đây là ví dụ điển hình của hệ thống IoMT?


- [ ] A. Camera bãi giữ xe
- [ ] B. Khóa cửa vân tay
- [x] <span style="color: red;">**C. Máy đo nhịp tim cấy ghép sinh họcc**</span>
- [ ] D. Rơ-le điều khiển đèn

---

### Câu 89
Tổ chức FDA ban hành quy định an ninh mạng nghiêm ngặt cho thiết bị y tế trực thuộc quốc gia nào?


- [ ] A. Vương quốc Anh
- [x] <span style="color: red;">**B. Hoa Kỳ**</span>
- [ ] C. Liên minh Châu Âu (EU)
- [ ] D. Nhật Bản

---

### Câu 90
WBAN trong kiến trúc truyền thông IoMT mang nghĩa là gì?


- [ ] A. Wired Base Area Network
- [ ] B. Web-Based Application Network
- [x] <span style="color: red;">**C. Wireless Body Area Network (Mạng không dây trên cơ thể)**</span>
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


- [ ] A. Dung lượng bộ nhớ
- [ ] B. Tần suất cập nhật firmware
- [ ] C. Giá thành của thiết bị
- [x] <span style="color: red;">**D. Khả năng có thể bị khai thác (exploitability) của lỗ hổng**</span>

---

### Câu 93
Mạng WBAN được thiết kế với ưu tiên đặc thù nào nhằm bảo vệ sức khỏe bệnh nhân?


- [x] <span style="color: red;">**A. Năng lượng cực thấp và giảm thiểu bức xạ điện từ thẩm thấu vào mô cơ thể**</span>
- [ ] B. Băng sóng cực rộng (Ultra-Wideband)
- [ ] C. Tốc độ truyền tải siêu cao (Gigabit)
- [ ] D. Phát sóng ra xa bán kính 1km

---

### Câu 94
Quy định của FDA yêu cầu các nhà sản xuất IoMT nộp kèm tài liệu gì định dạng máy-đọc-được (machine-readable) cho từng hồ sơ cấp phép?


- [ ] A. Sơ đồ mạch điện
- [ ] B. Báo cáo doanh thu
- [ ] C. Danh sách khách hàng
- [x] <span style="color: red;">**D. Bảng kê Khí cụ Phần mềm (SBOM - Software Bill of Materials)**</span>

---

### Câu 95
Việc không tuân thủ hướng dẫn an ninh mạng cho thiết bị y tế của FDA bị xem là gì dưới Đạo luật FD&C (Section 301)?


- [x] <span style="color: red;">**A. Hành vi bị cấm (prohibited act)**</span>
- [ ] B. Lỗi bảo hành
- [ ] C. Vi phạm hành chính nhẹ
- [ ] D. Được phép nộp phạt để bỏ qua

---

### Câu 96
Hướng dẫn an ninh mạng của FDA (hiệu lực từ 29/3/2023) bắt buộc các nhà phát triển thiết bị y tế phải nhúng bảo mật vào quy trình nào của doanh nghiệp?


- [ ] A. Hệ thống Quản trị Nhân sự (HRMS)
- [ ] B. Chiến dịch Marketing
- [ ] C. Chuỗi cung ứng phần cứng thuần túy
- [x] <span style="color: red;">**D. Hệ thống Quản lý Chất lượng (QMS - Quality Management System)**</span>

---

### Câu 97
Công nghệ nào có thể được tích hợp với WBAN để cho phép quản trị tài nguyên mạng linh hoạt và cấu hình linh động các cảm biến y tế?


- [ ] A. Blockchain
- [ ] B. Điện toán lượng tử
- [x] <span style="color: red;">**C. Mạng định nghĩa bằng phần mềm (SDN - Software Defined Networking)**</span>
- [ ] D. Virtual Reality (VR)

---

### Câu 98
Để xử lý các rủi ro dài hạn ở môi trường y tế, chương trình bảo mật nào phải được triển khai xuyên suốt vòng đời sản phẩm IoMT?


- [x] <span style="color: red;">**A. Phối hợp tiết lộ lỗ hổng (CVD - Coordinated Vulnerability Disclosure)**</span>
- [ ] B. Thưởng tiền cho Hacker (Bug Bounty)
- [ ] C. Phân quyền ẩn danh hoàn toàn
- [ ] D. Mua bảo hiểm rủi ro mạng

---

### Câu 99
Trong thiết kế WBAN (IEEE 802.15.6), ngoài tính năng tiêu thụ năng lượng thấp, giao thức lớp MAC phải xử lý ưu tiên gì?


- [ ] A. Duy trì kết nối IPv4 liên tụcc
- [x] <span style="color: red;">**B. Phân bổ QoS linh hoạt để xử lý các luồng dữ liệu sinh tồn khẩn cấp (Emergency traffic)**</span>
- [ ] C. Định tuyến đa chặng (Mesh routing) qua 100 node
- [ ] D. Hỗ trợ truyền video 4K phẫu thuật

---

### Câu 100
Sự thay đổi triết lý bảo mật của FDA ("mọi lỗ hổng đã được biết đến chắc chắn sẽ bị tấn công") đòi hỏi các thiết bị IoMT phải coi trọng tính năng nào nhất từ cấp thiết kế hệ thống?


- [ ] A. Giảm giá thành sản xuất
- [x] <span style="color: red;">**B. Secure-by-design (Bảo mật từ khâu thiết kế) và giám sát hậu mãi chủ động (postmarket surveillance)**</span>
- [ ] C. Thiết kế đẹp mắt
- [ ] D. Tăng thời lượng pin vô hạn

---

### Câu 101
Trong bài hướng dẫn thực hành sử dụng nền tảng nào làm Đám mây (Cloud) để quản trị luồng dữ liệu?


- [ ] A. OneDrive
- [x] <span style="color: red;">**B. ThingsBoard**</span>
- [ ] C. Dropbox
- [ ] D. Google Drive

---

### Câu 102
Vi điều khiển nào được chọn làm Lớp Cảm nhận (Perception) vì có tích hợp sẵn Wi-Fi?


- [ ] A. Intel Core i9
- [ ] B. Arduino Uno
- [ ] C. Raspberry Pi 4
- [x] <span style="color: red;">**D. ESP32**</span>

---

### Câu 103
Cảm biến DHT22 kết nối với ESP32 thực hiện nhiệm vụ đo đạc thông số gì?


- [ ] A. Ánh sáng
- [ ] B. Tốc độ gió
- [ ] C. Chất lượng không khí (AQI)
- [x] <span style="color: red;">**D. Nhiệt độ và độ ẩm**</span>

---

### Câu 104
Giao thức truyền thông lớp ứng dụng được sử dụng để ESP32 gửi dữ liệu lên ThingsBoard là gì?


- [ ] A. FTP
- [ ] B. SMTP
- [ ] C. ICMP
- [x] <span style="color: red;">**D. MQTT**</span>

---

### Câu 105
Cấu trúc dữ liệu chuỗi (Payload) được ThingsBoard yêu cầu để hiển thị các chỉ số biến thiên thường ở định dạng gì?


- [ ] A. HTML
- [x] <span style="color: red;">**B. JSON**</span>
- [ ] C. MP3
- [ ] D. PDF

---

### Câu 106
Quản trị viên sử dụng thông tin bảo mật nào do ThingsBoard cấp để thiết bị (ESP32) chứng thực khi kết nối MQTT?


- [ ] A. Mã PIN 4 số
- [ ] B. Mật khẩu Wi-Fi cục bộ
- [x] <span style="color: red;">**C. Access Token (Định danh bảo mật)**</span>
- [ ] D. Địa chỉ MAC

---

### Câu 107
Ngôn ngữ lập trình chính được viết trên Arduino IDE cho ESP32 trong bài thực hành là gì?


- [ ] A. Python
- [ ] B. PHP
- [x] <span style="color: red;">**C. C++**</span>
- [ ] D. Java

---

### Câu 108
ESP32 gửi dữ liệu lên ThingsBoard MQTT Broker thông qua cổng (port) TCP tiêu chuẩn nào?


- [ ] A. Port 443
- [ ] B. Port 80
- [x] <span style="color: red;">**C. Port 1883**</span>
- [ ] D. Port 21

---

### Câu 109
ESP32 đẩy chuỗi JSON chứa nhiệt độ/độ ẩm lên máy chủ thông qua chủ đề (topic) MQTT mặc định nào của ThingsBoard?


- [ ] A. `system/admin/data`
- [ ] B. `sensor/dht22/read`
- [x] <span style="color: red;">**C. `v1/devices/me/telemetry`**</span>
- [ ] D. `iot/update`

---

### Câu 110
Để duy trì kết nối mạng MQTT không bị rớt (timeout), mã nguồn hàm `loop()` phải liên tục xử lý trao đổi các gói tin nhịp tim nào?


- [x] <span style="color: red;">**A. PINGREQ / PINGRESP**</span>
- [ ] B. SYN / ACK
- [ ] C. DISCOVER / OFFER
- [ ] D. GET / POST

---

### Câu 111
Nền tảng ThingsBoard cung cấp tính năng gì để thiết lập các hành động tự động (như gửi Email khi nhiệt độ vượt $35^\circ C$)?


- [ ] A. Tính năng Firewall
- [ ] B. SQL Database trực tiếp
- [ ] C. Machine Learning tự động
- [x] <span style="color: red;">**D. Xử lý Logic (Rule Engine)**</span>

---

### Câu 112
Khi sử dụng thư viện `PubSubClient.h` trên ESP32, tiến trình xác thực (Authentication) diễn ra ở bước gửi gói tin MQTT nào lên máy chủ?


- [ ] A. Gói tin SUBSCRIBE
- [ ] B. Gói tin PUBLISH
- [x] <span style="color: red;">**C. Gói tin CONNECT (kèm Access Token ở trường Username)**</span>
- [ ] D. Gói tin DISCONNECT

---

### Câu 113
Ngoài định dạng văn bản Plain JSON, ThingsBoard còn hỗ trợ định dạng truyền tải nhị phân nào giúp tối ưu dung lượng payload MQTT?


- [x] <span style="color: red;">**A. Protocol Buffers (Protobuf)**</span>
- [ ] B. Base64 String
- [ ] C. BSON
- [ ] D. MessagePack

---

### Câu 114
Nếu hệ thống IoT đòi hỏi cấp độ bảo mật cao hơn (như môi trường y tế), thiết bị ESP32 có thể dùng hình thức xác thực nào khác trên ThingsBoard thay vì Access Token?


- [ ] A. Xác thực khuôn mặt
- [ ] B. Quét mã vạch
- [x] <span style="color: red;">**C. Chứng thư số X.509 cho giao thức mTLS**</span>
- [ ] D. Mật khẩu dùng một lần (OTP)

---

### Câu 115
Quá trình cấu trúc dữ liệu JSON trên ESP32 (ví dụ: biến đổi biến số thực `26.5` thành chuỗi `{"temperature": 26.5}`) thường được hỗ trợ bởi thư viện C++ phổ biến nào?


- [x] <span style="color: red;">**A. `ArduinoJson`**</span>
- [ ] B. `ESP8266WebServer`
- [ ] C. `Wifi.h`
- [ ] D. `LiquidCrystal`

---

