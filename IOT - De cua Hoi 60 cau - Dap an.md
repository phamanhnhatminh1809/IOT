# Ngân hàng câu hỏi Đề của Hội 60 câu

Ngân hàng 60 câu hỏi kiểm tra trắc nghiệm IoT (4 lựa chọn `A–D`) chuyển đổi từ `IoT_DeKiemTra.docx`, đã được kiểm định lý thuyết IoT (60/60 câu đúng), chuẩn hóa lỗi chính tả và bổ sung giải thích ngắn gọn.

---

### Câu 1
Công nghệ RFID (Radio-frequency identification) có phạm vi hoạt động (Range) tối đa được đề cập trong tài liệu là bao nhiêu?

- [ ] A. 10 cm.
- [ ] B. 10 mét.
- [ ] C. 100 mét.
- [x] <span style="color: red;">**D. 200 mét.**</span>

> **Giải thích:** Theo tài liệu môn học, tầm hoạt động tối đa `200 mét` tương ứng với thẻ Active RFID có nguồn pin phát tín hiệu chủ động; các loại Passive RFID thông thường có phạm vi đọc ngắn hơn nhiều (từ vài cm đến khoảng vài mét).

---

### Câu 2
I4 (Lack of Transport Encryption/Integrity Verification) trong bảo mật IoT là gì?

- [ ] A. Giao diện Cloud không an toàn.
- [x] <span style="color: red;">**B. Thiếu mã hóa tầng giao vận/Xác minh tính toàn vẹn (Lack of Transport Encryption/Integrity Verification).**</span>
- [ ] C. Giao diện Mobile không an toàn.
- [ ] D. Thiếu cấu hình bảo mật.

> **Giải thích:** Theo OWASP IoT Top 10 (2014), mục `I4` cảnh báo việc dữ liệu truyền qua mạng không được mã hóa (như thiếu TLS/DTLS) hoặc không xác minh tính toàn vẹn nên dễ bị nghe lén và chỉnh sửa trên đường truyền.

---

### Câu 3
Khái niệm IoE (Internet of Everything) của Cisco bao gồm các thành phần nào?

- [ ] A. Hardware, Communication, Protocols, Cloud Platforms.
- [x] <span style="color: red;">**B. People, Data, Process, Things.**</span>
- [ ] C. Capture, Disrupt, Manipulate.
- [ ] D. Sensors, Identifiers, Software, Internet.

> **Giải thích:** Cisco định nghĩa Internet of Everything (IoE) gồm 4 trụ cột liên kết chặt chẽ: `People` (con người), `Data` (dữ liệu), `Process` (quy trình) và `Things` (vạn vật).

---

### Câu 4
Khi lập trình GPIO cho Raspberry Pi, thư viện Python nào thường được sử dụng?

- [ ] A. mqtt.
- [ ] B. requests.
- [ ] C. pySerial.
- [x] <span style="color: red;">**D. RPi.GPIO (mặc định đi kèm trong HĐH Raspbian).**</span>

> **Giải thích:** `RPi.GPIO` là thư viện Python phổ biến được tích hợp sẵn trong hệ điều hành Raspbian/Raspberry Pi OS để cấu hình và điều khiển trực tiếp các chân GPIO.

---

### Câu 5
Đâu là một trong những nền tảng dịch vụ đám mây (Cloud Platforms) được liệt kê trong phần công nghệ IoT?

- [ ] A. Google Drive.
- [ ] B. Windows Azure.
- [ ] C. Salesforce.
- [x] <span style="color: red;">**D. AWS IoT.**</span>

> **Giải thích:** `AWS IoT` là nền tảng đám mây chuyên dụng cho kết nối, quản lý thiết bị và xử lý dữ liệu IoT quy mô lớn. *(Đã chuẩn hóa chính tả `Windows Azure`, `Salesforce`).*

---

### Câu 6
Thành phần nào được coi là quan trọng nhất trong các công nghệ phần cứng của IoT?

- [ ] A. ESP32 và Raspberry Pi.
- [x] <span style="color: red;">**B. Các cảm biến (Sensors).**</span>
- [ ] C. Các nền tảng đám mây (Cloud Platforms).
- [ ] D. Các máy tính nhúng (Embedded Computers).

> **Giải thích:** Cảm biến (Sensors) đóng vai trò thu thập dữ liệu từ thế giới vật lý để chuyển thành tín hiệu điện tử, là nguồn dữ liệu đầu vào cốt lõi của mọi hệ thống IoT.

---

### Câu 7
Trong phân loại nguy cơ bảo mật IoT, hành động "Disrupt" ám chỉ điều gì?

- [ ] A. Thay đổi nội dung firmware.
- [ ] B. Làm giả danh tính.
- [ ] C. Đánh cắp thông tin đăng nhập.
- [x] <span style="color: red;">**D. Phá vỡ hoặc làm gián đoạn tính sẵn sàng của các thiết bị và dịch vụ.**</span>

> **Giải thích:** Trong bộ ba nguy cơ Capture – Disrupt – Manipulate, `Disrupt` là các hành vi tấn công (như DoS/DDoS, gây nhiễu sóng) làm gián đoạn hoạt động và tính sẵn sàng của thiết bị/dịch vụ IoT.

---

### Câu 8
Các công nghệ IoT chính được liệt kê trong Chương 1 bao gồm những gì?

- [ ] A. Lập trình IoT và An toàn/Bảo mật IoT.
- [ ] B. RFID, NFC và Bluetooth.
- [x] <span style="color: red;">**C. Phần cứng, Truyền thông, Các giao thức, Phân tích dữ liệu, Nền tảng đám mây.**</span>
- [ ] D. Kiến trúc phân tầng và Kiến trúc tổng quan.

> **Giải thích:** Hệ sinh thái công nghệ IoT nền tảng bao gồm đủ 5 mảng: phần cứng, công nghệ truyền thông, giao thức, phân tích dữ liệu và nền tảng đám mây.

---

### Câu 9
I8 (Insufficient Security Configurability) nghĩa là gì?

- [ ] A. Thiếu bảo mật tầng vật lý.
- [x] <span style="color: red;">**B. Cấu hình bảo mật không an toàn hoặc không đầy đủ, không cho phép người dùng tùy chỉnh mức độ bảo mật.**</span>
- [ ] C. Giao diện web không an toàn.
- [ ] D. Phần mềm hoặc firmware không an toàn.

> **Giải thích:** Theo OWASP IoT Top 10 (2014), `I8` đề cập đến việc thiếu các tùy chọn cấu hình bảo mật (chính sách mật khẩu, phân quyền, mã hóa) hoặc cấu hình mặc định quá yếu.

---

### Câu 10
Yêu cầu bảo mật Confidentiality (Tính bảo mật) đảm bảo điều gì?

- [x] <span style="color: red;">**A. Thông tin chỉ có thể được truy cập bởi những người được ủy quyền.**</span>
- [ ] B. Danh tính của người dùng hoặc thiết bị được xác minh.
- [ ] C. Dữ liệu luôn luôn sẵn sàng để truy cập.
- [ ] D. Dữ liệu không bị sửa đổi trái phép.

> **Giải thích:** Trong mô hình bảo mật CIA (Confidentiality – Integrity – Availability), `Confidentiality` bảo vệ bí mật dữ liệu để chỉ các thực thể có quyền mới đọc được thông tin.

---

### Câu 11
Trong 10 vấn đề mất an toàn bảo mật IoT, I2 (Insufficient Authentication/Authorization) nghĩa là gì?

- [ ] A. Giao diện quản trị web không an toàn.
- [ ] B. Thiếu bảo mật tầng vật lý.
- [x] <span style="color: red;">**C. Xác thực/Ủy quyền không đủ an toàn.**</span>
- [ ] D. Phần mềm/Firmware không an toàn.

> **Giải thích:** `I2` phản ánh lỗi cho phép mật khẩu yếu, không khóa tài khoản khi dò mật khẩu hoặc kiểm tra phân quyền lỏng lẻo khiến kẻ tấn công truy cập trái phép.

---

### Câu 12
I6 (Insecure Cloud Interface) được coi là không an toàn, điều đó dẫn đến nguy cơ nào?

- [ ] A. Khó khăn update firmware.
- [ ] B. Thiếu sự đồng ý của user.
- [x] <span style="color: red;">**C. Dễ bị tấn công vào các dịch vụ và dữ liệu được lưu trữ trên nền tảng Cloud.**</span>
- [ ] D. Thiết bị không thể kết nối Wi-Fi.

> **Giải thích:** `I6` liên quan đến lỗ hổng trên giao diện web/API của nền tảng đám mây kết nối với thiết bị IoT, làm lộ dữ liệu hoặc cho phép chiếm quyền điều khiển từ xa.

---

### Câu 13
Hệ thống IoT và các công nghệ (Chương 2) bao gồm những phần nội dung chính nào?

- [ ] A. Tổng quan về IoT, Lập trình IoT, An toàn và Bảo mật IoT.
- [x] <span style="color: red;">**B. Kiến trúc hệ thống IoT, Truyền thông trong IoT, Các giao thức truyền thông cho IoT, Nền tảng đám mây IoT.**</span>
- [ ] C. MQTT, CoAP, HTTP, XMPP.
- [ ] D. Kiến trúc phân tầng, Phần cứng, Ứng dụng, Thách thức.

> **Giải thích:** Nội dung kiến thức về hệ thống và công nghệ IoT gồm 4 trụ cột: kiến trúc hệ thống, công nghệ truyền thông, các giao thức truyền thông và nền tảng đám mây IoT.

---

### Câu 14
Giao thức truyền thông điệp MQTT hoạt động theo mô hình nào?

- [ ] A. Client/Server.
- [ ] B. Request/Response.
- [x] <span style="color: red;">**C. Publish/Subscribe.**</span>
- [ ] D. Peer-to-Peer (Ngang hàng).

> **Giải thích:** MQTT sử dụng mô hình xuất bản – đăng ký (`Publish/Subscribe`) thông qua một máy chủ trung gian gọi là Broker để tách rời bên gửi và bên nhận.

---

### Câu 15
Để cấu hình một chân GPIO trên Raspberry Pi là đầu ra (Output), hàm nào sau đây được sử dụng?

- [x] <span style="color: red;">**A. GPIO.setup([pin], [GPIO.IN, GPIO.OUT]).**</span>
- [ ] B. GPIO.output([pin], [GPIO.LOW, GPIO.HIGH]).
- [ ] C. GPIO.input([pin]).
- [ ] D. GPIO.setmode(GPIO.BCM).

> **Giải thích:** Hàm `GPIO.setup(pin, GPIO.OUT)` trong `RPi.GPIO` dùng để thiết lập hướng hoạt động (đầu vào hoặc đầu ra) cho chân GPIO trước khi đọc/ghi dữ liệu.

---

### Câu 16
Một thách thức bảo mật được nêu trong tài liệu, liên quan đến lịch sử phát triển IoT là gì?

- [ ] A. Firmware cập nhật quá dễ dàng.
- [x] <span style="color: red;">**B. Thiết kế mạng truyền thông riêng, sau đó chuyển sang Internet gây rủi ro.**</span>
- [ ] C. Tất cả thiết bị cũ bảo mật kém được thay thế loại bỏ hoàn toàn.
- [ ] D. Các thiết bị IoT tuân thủ 100% chuẩn bảo mật mới.

> **Giải thích:** Nhiều hệ thống công nghiệp và thiết bị cũ ban đầu chỉ thiết kế chạy trong mạng riêng cô lập; khi kết nối trực tiếp ra Internet mà không gia cố bảo mật sẽ phát sinh nhiều lỗ hổng nghiêm trọng.

---

### Câu 17
"Tiến hóa của IoT" mô tả chuyển đổi từ hình thức ban đầu nào sang Internet of Things?

- [ ] A. Internet of Everything.
- [ ] B. Mạng cảm biến không dây WSN.
- [x] <span style="color: red;">**C. Internet of People.**</span>
- [ ] D. Intranet.

> **Giải thích:** Lộ trình tiến hóa thường được mô tả bắt đầu từ mạng kết nối con người (`Internet of People`) mở rộng sang kết nối vạn vật (`Internet of Things`) và tiến tới `Internet of Everything`.

---

### Câu 18
Tốc độ dữ liệu tối đa của GSM?

- [ ] A. 1.8 GHz.
- [x] <span style="color: red;">**B. 9.6 kbps.**</span>
- [ ] C. 100 Mbps.
- [ ] D. 1.9 GHz.

> **Giải thích:** Dịch vụ dữ liệu chuyển mạch kênh (CSD) của mạng di động `GSM` 2G truyền thống có tốc độ cơ bản là `9.6 kbps` (`GHz` là đơn vị tần số sóng mang, không phải tốc độ dữ liệu).

---

### Câu 19
Phương pháp nào để đọc trạng thái nút bấm trên Raspberry Pi, tránh việc chương trình phải liên tục kiểm tra trạng thái chân vào?

- [x] <span style="color: red;">**A. Interrupt/event-detect.**</span>
- [ ] B. Web server.
- [ ] C. Polling.
- [ ] D. Dùng time.sleep().

> **Giải thích:** Cơ chế ngắt / phát hiện sự kiện (`Interrupt/event-detect`) giúp CPU chỉ phản ứng khi tín hiệu nút bấm thay đổi cạnh xung, tiết kiệm tài nguyên hơn nhiều so với vòng lặp thăm dò liên tục (`Polling`).

---

### Câu 20
Fake Control Server là dạng tấn công gì?

- [ ] A. DoS vào Broker MQTT.
- [ ] B. Sniff network - Nghe lén.
- [ ] C. Steal firmware.
- [x] <span style="color: red;">**D. Giả mạo máy chủ điều khiển.**</span>

> **Giải thích:** Tấn công `Fake Control Server` giả mạo máy chủ quản trị để đánh lừa thiết bị IoT gửi dữ liệu nhạy cảm về hoặc thực thi lệnh điều khiển độc hại.

---

### Câu 21
Integrity đảm bảo điều gì?

- [ ] A. Tính bí mật dữ liệu.
- [ ] B. Thiết bị chạy đúng.
- [ ] C. Dịch vụ sẵn sàng.
- [x] <span style="color: red;">**D. Dữ liệu không bị sửa đổi trái phép.**</span>

> **Giải thích:** Tính toàn vẹn (`Integrity`) đảm bảo dữ liệu luôn chính xác và không bị chèn, xóa hay chỉnh sửa trái phép trong quá trình lưu trữ lẫn truyền tải.

---

### Câu 22
Giao thức thường sử dụng tầng ứng dụng IOT?

- [ ] A. Ethernet.
- [x] <span style="color: red;">**B. MQTT.**</span>
- [ ] C. ZigBee.
- [ ] D. TCP/IP.

> **Giải thích:** `MQTT` là giao thức tầng ứng dụng chuyên dùng cho truyền thông điệp IoT gọn nhẹ; Ethernet và Zigbee nằm ở tầng thấp hơn (liên kết/mạng), còn TCP/IP là bộ giao thức nền.

---

### Câu 23
I5 Privacy Concerns là vấn đề gì?

- [ ] A. Xác thực và uỷ quyền.
- [ ] B. Phần mềm có lỗ hổng.
- [x] <span style="color: red;">**C. Quyền riêng tư truy cập dữ liệu cá nhân.**</span>
- [ ] D. Tầng vật lý bảo mật kém.

> **Giải thích:** `I5` cảnh báo các rủi ro về quyền riêng tư khi thiết bị IoT thu thập quá mức dữ liệu cá nhân hoặc thiếu cơ chế bảo vệ, kiểm soát quyền truy cập thông tin người dùng.

---

### Câu 24
ESP32 trong hệ thống thủy canh Chương 3 thực hiện nhiệm vụ?

- [ ] A. Dashboard trình bày dữ liệu.
- [x] <span style="color: red;">**B. Thu thập dữ liệu & điều khiển thiết bị.**</span>
- [ ] C. Authentication.
- [ ] D. MQTT Broker.

> **Giải thích:** ESP32 đóng vai trò nút biên đọc dữ liệu từ các cảm biến (nhiệt độ, độ ẩm, pH/mực nước...) và điều khiển trực tiếp các cơ cấu chấp hành như bơm nước, đèn, quạt.

---

### Câu 25
Định nghĩa cơ bản về IoT?

- [ ] A. Mạng thiết bị nhúng cục bộ.
- [x] <span style="color: red;">**B. Mạng vật thể có định danh rõ ràng, nhúng với phần mềm thông minh, cảm biến và khả năng kết nối Internet phổ biến.**</span>
- [ ] C. Mạng chỉ gồm cảm biến và điều khiển.
- [ ] D. Mạng kết nối người-máy.

> **Giải thích:** Đặc trưng cốt lõi của IoT là các đối tượng vật lý có định danh riêng, được nhúng cảm biến/phần mềm và kết nối Internet để trao đổi dữ liệu trên phạm vi rộng.

---

### Câu 26
Arduino Uno dùng vi điều khiển?

- [ ] A. Raspberry Pi.
- [ ] B. ARM 32 bit.
- [x] <span style="color: red;">**C. ATmega 8 bit.**</span>
- [ ] D. ESP32.

> **Giải thích:** Board Arduino Uno tiêu chuẩn sử dụng vi điều khiển `ATmega328P` kiến trúc AVR 8-bit.

---

### Câu 27
Thành phần cơ bản cấu thành IoT?

- [ ] A. HTTP, Ethernet.
- [x] <span style="color: red;">**B. Sensors, Identifiers, Software, Internet.**</span>
- [ ] C. CPU, RAM, HDD.
- [ ] D. People, Data, Process, Things.

> **Giải thích:** Cấu thành kỹ thuật cơ bản của IoT gồm cảm biến (`Sensors`), định danh thiết bị (`Identifiers`), phần mềm (`Software`) và hạ tầng kết nối (`Internet`); bộ 4 `People, Data, Process, Things` là định nghĩa `IoE` của Cisco.

---

### Câu 28
Decorator tạo route xử lý trong Flask?

- [ ] A. @app.run()
- [ ] B. @app.get()
- [ ] C. @app.start()
- [x] <span style="color: red;">**D. @app.route()**</span>

> **Giải thích:** `@app.route()` là decorator chuẩn và tổng quát trong Flask dùng để ánh xạ đường dẫn URL tới hàm xử lý (hỗ trợ nhiều phương thức HTTP như GET, POST). Riêng `@app.get()` chỉ là cú pháp rút gọn cho phương thức GET được bổ sung từ Flask 2.0+.

---

### Câu 29
Ví dụ thiết bị Wearables?

- [x] <span style="color: red;">**A. Mũ bảo hiểm, kính, đồng hồ, vòng tay, nhẫn.**</span>
- [ ] B. Router, Embedded computer.
- [ ] C. Xe hơi, Smart Home.
- [ ] D. Smartphone, Tablet.

> **Giải thích:** Thiết bị đeo thông minh (Wearables) là các phụ kiện gắn trực tiếp lên cơ thể người như đồng hồ, vòng tay, nhẫn, kính hay mũ bảo hiểm thông minh để theo dõi sức khỏe và hoạt động.

---

### Câu 30
Chương 3 Lập trình IoT bao gồm các nội dung chính nào?

- [ ] A. Khái niệm IoT.
- [ ] B. Bảo mật IoT.
- [ ] C. Giao thức truyền thông IoT.
- [x] <span style="color: red;">**D. Lập trình Arduino/ESP32/RPi, Dịch vụ Cloud IoT, Lập trình hệ thống IoT.**</span>

> **Giải thích:** Phần thực hành lập trình IoT bao trùm việc lập trình thiết bị đầu cuối (`Arduino`/`ESP32`/`Raspberry Pi`), kết nối dịch vụ đám mây IoT và tích hợp hệ thống hoàn chỉnh.

---

### Câu 31
Để khởi tạo tín hiệu PWM ("Analog") trên Raspberry Pi, hàm nào sau đây được sử dụng để thiết lập tần số hoạt động?

- [ ] A. GPIO.output([pin], GPIO.HIGH).
- [ ] B. pwm.ChangeDutyCycle([duty cycle]).
- [x] <span style="color: red;">**C. GPIO.PWM([pin], [frequency]).**</span>
- [ ] D. pwm.start([duty cycle]).

> **Giải thích:** `GPIO.PWM(pin, frequency)` khởi tạo đối tượng PWM trên chân chỉ định với tần số `frequency` (Hz); sau đó mới gọi `start()` và `ChangeDutyCycle()` để điều chỉnh độ rộng xung.

---

### Câu 32
Dạng tấn công "Inject bad configuration/firmware" là gì?

- [ ] A. Giả mạo máy chủ điều khiển.
- [x] <span style="color: red;">**B. Tiêm cấu hình/firmware độc hại.**</span>
- [ ] C. Tấn công vào các cổng mở.
- [ ] D. Đánh cắp thông tin đăng nhập.

> **Giải thích:** Tấn công chèn cấu hình sai hoặc firmware độc hại lợi dụng cơ chế cập nhật thiếu xác thực chữ ký số để chiếm quyền kiểm soát lâu dài trên thiết bị IoT.

---

### Câu 33
RabbitMQ dùng giao thức?

- [ ] A. HTTP.
- [x] <span style="color: red;">**B. AMQP.**</span>
- [ ] C. CoAP.
- [ ] D. MQTT.

> **Giải thích:** `RabbitMQ` là message broker mã nguồn mở triển khai giao thức cốt lõi `AMQP` (Advanced Message Queuing Protocol) để định tuyến thông điệp đáng tin cậy qua Exchange và Queue.

---

### Câu 34
Vấn đề I10 (Poor Physical Security) nói về?

- [x] <span style="color: red;">**A. Thiếu bảo mật tầng vật lý.**</span>
- [ ] B. Thiết bị không được gắn thẻ RFID.
- [ ] C. Cấu hình bảo mật quá yếu.
- [ ] D. Thiếu giám sát từ xa.

> **Giải thích:** `I10` đề cập đến việc kẻ tấn công có thể tiếp cận trực tiếp phần cứng thiết bị (như cổng UART/JTAG, thẻ nhớ SD, nút reset) để trích xuất dữ liệu hoặc firmware.

---

### Câu 35
Khi chạy Web Server bằng Flask trên Raspberry Pi, tham số `host='0.0.0.0'` trong lệnh `app.run()` có ý nghĩa gì?

- [ ] A. Chỉ chạy port 5000.
- [ ] B. Chỉ truy cập ở local.
- [ ] C. Debug mode.
- [x] <span style="color: red;">**D. Truy cập được từ mọi thiết bị trong LAN.**</span>

> **Giải thích:** Binding vào `0.0.0.0` cho phép Flask lắng nghe trên tất cả giao diện mạng của Raspberry Pi thay vì chỉ `127.0.0.1`, nhờ vậy các máy khác trong mạng LAN có thể truy cập được.

---

### Câu 36
Bluetooth hoạt động ở tần số?

- [ ] A. 5.0 GHz.
- [x] <span style="color: red;">**B. 2.4 GHz.**</span>
- [ ] C. 13.56 MHz.
- [ ] D. 433 MHz.

> **Giải thích:** Bluetooth (cả Classic và BLE) hoạt động trong băng tần ISM không cần cấp phép `2.4 GHz`.

---

### Câu 37
Theo tài liệu, khái niệm "Things" trong IoT bao gồm những gì?

- [x] <span style="color: red;">**A. Mọi thứ: thiết bị, con người, động vật, cây, xe...**</span>
- [ ] B. Chỉ các thiết bị điện tử.
- [ ] C. Chỉ thiết bị đã chuẩn hóa.
- [ ] D. Chỉ máy tính embedded.

> **Giải thích:** Theo định nghĩa mở rộng của IoT, "Things" bao hàm mọi đối tượng có thể được gắn định danh và thu thập/trao đổi dữ liệu như thiết bị, phương tiện, cây trồng, động vật hay con người.

---

### Câu 38
Nền tảng dịch vụ đám mây IoT nào sau đây được liệt kê trong Chương 2?

- [x] <span style="color: red;">**A. AWS IoT.**</span>
- [ ] B. Salesforce.
- [ ] C. Office 365.
- [ ] D. Oracle Cloud.

> **Giải thích:** `AWS IoT` là nền tảng dịch vụ đám mây chuyên biệt hỗ trợ quản trị thiết bị, bảo mật chứng chỉ và luồng dữ liệu MQTT/HTTP trong IoT.

---

### Câu 39
Yêu cầu bảo mật Availability đảm bảo?

- [ ] A. Truy cập được bên thứ ba.
- [x] <span style="color: red;">**B. Các dịch vụ và tài nguyên của hệ thống sẵn sàng.**</span>
- [ ] C. Độ chính xác của dữ liệu.
- [ ] D. Phục hồi sau thảm họa.

> **Giải thích:** Tính sẵn sàng (`Availability`) đảm bảo thiết bị, dịch vụ và dữ liệu luôn hoạt động ổn định và có thể truy cập kịp thời bởi người dùng hợp lệ khi cần.

---

### Câu 40
Khi lập trình Web Server trên Raspberry Pi để điều khiển GPIO qua Internet, framework Python nào được sử dụng để xây dựng Pi thành một Local Web Server?

- [ ] A. Tornado.
- [ ] B. Pyramid.
- [x] <span style="color: red;">**C. Flask Microframework.**</span>
- [ ] D. Django.

> **Giải thích:** `Flask` là microframework Python gọn nhẹ, dễ tích hợp trực tiếp với `RPi.GPIO` để xây dựng web server cục bộ trên Raspberry Pi.

---

### Câu 41
Yêu cầu bảo mật Authenticity đảm bảo?

- [ ] A. Đường truyền được mã hóa.
- [ ] B. Không gián đoạn dịch vụ.
- [ ] C. Dữ liệu chính xác hoàn chỉnh.
- [x] <span style="color: red;">**D. Xác minh danh tính người dùng, dịch vụ.**</span>

> **Giải thích:** Tính xác thực (`Authenticity`) đảm bảo người dùng, thiết bị hoặc dịch vụ đúng là chủ thể mà nó tuyên bố thông qua mật khẩu, token hoặc chứng thư số.

---

### Câu 42
Trong thư viện RPi.GPIO, để thiết lập giá trị đầu ra kỹ thuật số (Digital Output) cho một chân, người ta sử dụng hàm nào?

- [ ] A. GPIO.input()
- [ ] B. GPIO.PWM()
- [x] <span style="color: red;">**C. GPIO.output([pin], [GPIO.LOW, GPIO.HIGH])**</span>
- [ ] D. GPIO.ChangeDutyCycle()

> **Giải thích:** Sau khi đã cấu hình chân là đầu ra bằng `GPIO.setup()`, lệnh `GPIO.output(pin, GPIO.HIGH/LOW)` được dùng để xuất mức logic cao hoặc thấp ra chân đó.

---

### Câu 43
Dạng tấn công nào liên quan đến việc sử dụng các công cụ để "Sniff data on private network"?

- [ ] A. Attack device ports.
- [x] <span style="color: red;">**B. Nghe lén dữ liệu.**</span>
- [ ] C. Attack server ports.
- [ ] D. Đánh cắp thông tin đăng nhập.

> **Giải thích:** "Sniff data" là hành vi bắt gói tin và nghe lén dữ liệu lưu thông trên mạng, đặc biệt nguy hiểm khi giao thức không bật mã hóa tầng giao vận.

---

### Câu 44
Vấn đề I3 (Insecure Network Service) nói về?

- [ ] A. Thiếu cấu hình bảo mật.
- [ ] B. Privacy Concerns.
- [ ] C. Phần mềm/firmware không an toàn.
- [x] <span style="color: red;">**D. Dịch vụ mạng không an toàn, ví dụ như Telnet, FTP không được bảo vệ.**</span>

> **Giải thích:** `I3` cảnh báo các dịch vụ và cổng mạng không cần thiết hoặc lỗi thời, không mã hóa (như Telnet, FTP) chạy trực tiếp trên thiết bị IoT.

---

### Câu 45
MQTT QoS đảm bảo phía nhận chỉ nhận được dữ liệu đúng 1 lần và quá trình này phải trải qua 4 bước bắt tay?

- [ ] A. QoS1.
- [ ] B. None.
- [ ] C. QoS0.
- [x] <span style="color: red;">**D. QoS2.**</span>

> **Giải thích:** `QoS 2` (Exactly Once) sử dụng chuỗi bắt tay 4 bước (`PUBLISH` → `PUBREC` → `PUBREL` → `PUBCOMP`) để đảm bảo bản tin không mất và không bị trùng lặp.

---

### Câu 46
Giao thức truyền thông KHÔNG PHẢI là giao thức truyền thông tầng ứng dụng?

- [ ] A. RESTful HTTP.
- [x] <span style="color: red;">**B. TCP/UDP.**</span>
- [ ] C. MQTT.
- [ ] D. CoAP.

> **Giải thích:** `TCP` và `UDP` thuộc tầng giao vận (Transport Layer), đóng vai trò nền tảng để các giao thức tầng ứng dụng như HTTP, MQTT và CoAP chạy ở phía trên.

---

### Câu 47
ESP32 chạy hệ điều hành nào?

- [ ] A. Raspbian.
- [ ] B. Linux.
- [ ] C. Windows IoT.
- [x] <span style="color: red;">**D. FreeRTOS.**</span>

> **Giải thích:** SDK chính thức ESP-IDF của `ESP32` tích hợp hệ điều hành thời gian thực `FreeRTOS` hỗ trợ đa tác vụ trên hai lõi vi xử lý. *(Đã chuẩn hóa chính tả `Windows IoT`, `FreeRTOS`).*

---

### Câu 48
Trong ví dụ về ứng dụng sử dụng HTTP Smart Locker, thiết bị có vai trò điều khiển là?

- [ ] A. Web frontend.
- [ ] B. Server backend.
- [x] <span style="color: red;">**C. ATmega2560.**</span>
- [ ] D. Android device.

> **Giải thích:** Vi điều khiển `ATmega2560` đảm nhận phần điều khiển phần cứng tại chỗ (như khóa điện tử, cảm biến cửa, giao tiếp module) trong mô hình Smart Locker.

---

### Câu 49
Thách thức chung lớn nhất của IoT?

- [ ] A. Tốc độ IoT quá nhanh.
- [x] <span style="color: red;">**B. Privacy & Security.**</span>
- [ ] C. Mạng lưới kết nối con người.
- [ ] D. Thiếu ứng dụng Smart Retail.

> **Giải thích:** Khi hàng tỷ thiết bị hạn chế tài nguyên kết nối Internet và thu thập dữ liệu nhạy cảm, an ninh bảo mật và quyền riêng tư (`Privacy & Security`) luôn là thách thức lớn nhất.

---

### Câu 50
Lĩnh vực áp dụng IoT nhanh nhất với nhiều cảm biến để theo dõi bệnh nhân?

- [ ] A. Utilities.
- [x] <span style="color: red;">**B. Healthcare.**</span>
- [ ] C. Agriculture.
- [ ] D. Retail.

> **Giải thích:** Lĩnh vực y tế (`Healthcare` / IoMT) triển khai mạnh mẽ các cảm biến đeo và thiết bị giám sát sinh hiệu liên tục để theo dõi sức khỏe bệnh nhân từ xa.

---

### Câu 51
Công nghệ IoT có tần số hoạt động 13.56 MHz?

- [ ] A. Bluetooth.
- [ ] B. WiFi.
- [x] <span style="color: red;">**C. NFC.**</span>
- [ ] D. RFID.

> **Giải thích:** `NFC` (Near Field Communication) luôn hoạt động duy nhất ở tần số `13.56 MHz` trong tầm rất gần. Lưu ý riêng phân nhánh `HF RFID` cũng dùng `13.56 MHz`, nhưng thuật ngữ `RFID` nói chung bao gồm cả dải LF và UHF nên `NFC` là đáp án đặc trưng chính xác nhất.

---

### Câu 52
Vấn đề I7 (Insecure Mobile Interface) liên quan?

- [ ] A. Giao diện Web.
- [ ] B. Giao diện Cloud.
- [ ] C. Giao diện API.
- [x] <span style="color: red;">**D. Giao diện Mobile app.**</span>

> **Giải thích:** `I7` trong OWASP IoT Top 10 (2014) đề cập tới các lỗ hổng trên ứng dụng di động dùng để cấu hình, giám sát và điều khiển thiết bị IoT.

---

### Câu 53
Hàm `loop()` trong Arduino dùng để?

- [ ] A. Xử lý Ngắt.
- [x] <span style="color: red;">**B. Chạy lặp sau khi setup.**</span>
- [ ] C. Thiết lập thư viện và khai báo.
- [ ] D. Thiết lập giá trị ban đầu hệ thống.

> **Giải thích:** Sau khi hàm `setup()` chạy một lần duy nhất lúc khởi động để cấu hình hệ thống, hàm `loop()` sẽ được thực thi lặp đi lặp lại vô hạn.

---

### Câu 54
Vấn đề I9 (Insecure Software/Firmware) là?

- [ ] A. Privacy.
- [x] <span style="color: red;">**B. Software/Firmware chứa lỗ hổng.**</span>
- [ ] C. Xác thực yếu không đủ an toàn.
- [ ] D. Thiếu mã hóa tầng giao vận.

> **Giải thích:** `I9` cảnh báo thiết bị sử dụng phần mềm hoặc firmware lỗi thời, chưa vá lỗ hổng hoặc không có cơ chế cập nhật OTA an toàn kèm xác minh chữ ký.

---

### Câu 55
Hai hàm chính của Arduino?

- [x] <span style="color: red;">**A. setup() & loop()**</span>
- [ ] B. init() & run()
- [ ] C. main() & process()
- [ ] D. setup() & main()

> **Giải thích:** Mọi chương trình Arduino (sketch) tiêu chuẩn bắt buộc định nghĩa hai hàm cốt lõi là `setup()` (chạy 1 lần khi khởi động) và `loop()` (chạy lặp liên tục).

---

### Câu 56
Vấn đề I1 (Insecure Web Interface) là?

- [ ] A. Cloud insecure.
- [x] <span style="color: red;">**B. Web interface insecure.**</span>
- [ ] C. Mobile insecure.
- [ ] D. No transport encryption.

> **Giải thích:** `I1` đứng đầu bảng OWASP IoT Top 10 (2014), đề cập đến các lỗ hổng trên giao diện web quản trị thiết bị như SQLi, XSS, CSRF hoặc tài khoản mặc định dễ đoán.

---

### Câu 57
Nguy cơ bảo mật "Capture" là gì?

- [x] <span style="color: red;">**A. Đánh cắp/trộm dữ liệu.**</span>
- [ ] B. Tiêm mã độc.
- [ ] C. Làm gián đoạn.
- [ ] D. Làm sai lệch cấu hình.

> **Giải thích:** Trong phân loại Capture – Disrupt – Manipulate, `Capture` chỉ hành vi nghe lén, thu thập hoặc đánh cắp trái phép dữ liệu và thông tin định danh trên hệ thống IoT.

---

### Câu 58
Một thách thức cho IoT?

- [ ] A. Chi phí phần cứng cao.
- [x] <span style="color: red;">**B. Privacy & security.**</span>
- [ ] C. Thiếu ứng dụng Smart Home.
- [ ] D. Tốc độ Internet chậm.

> **Giải thích:** An ninh bảo mật và quyền riêng tư dữ liệu (`Privacy & security`) vẫn là rào cản và thách thức trọng tâm đối với việc mở rộng triển khai IoT quy mô lớn.

---

### Câu 59
Hệ thống MQTT gồm?

- [ ] A. Gateway - Cloud.
- [ ] B. Publisher - Subscriber.
- [x] <span style="color: red;">**C. Broker - Clients.**</span>
- [ ] D. Sensors - Actuators.

> **Giải thích:** Kiến trúc đầy đủ của MQTT gồm máy chủ trung tâm `Broker` và các thiết bị `Clients`; mỗi Client có thể đóng vai trò Publisher, Subscriber hoặc cả hai. Thiếu Broker thì hệ thống MQTT không thể chuyển tiếp bản tin.

---

### Câu 60
Ví dụ task giao tiếp MQTT của ESP32 với server là?

- [ ] A. Control actuators.
- [x] <span style="color: red;">**B. MQTT_EVENT_HANDLER**</span>
- [ ] C. READ_SENSOR_DATA.
- [ ] D. Publish KeepAlive.

> **Giải thích:** Trong ứng dụng ESP-IDF sử dụng thành phần MQTT Client trên ESP32, `MQTT_EVENT_HANDLER` là hàm/tác vụ xử lý các sự kiện giao tiếp MQTT (kết nối, đăng ký topic, nhận dữ liệu, ngắt kết nối) giữa ESP32 và máy chủ Broker.

---
