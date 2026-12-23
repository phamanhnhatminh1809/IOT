# Ngân hàng câu hỏi Đề của Hội 50 câu

Ngân hàng 50 câu hỏi trắc nghiệm IoT (5 lựa chọn `A–E`) chuyển đổi từ `iot_1.pdf`, đã được kiểm định lý thuyết IoT, hiệu đính 18 câu sai/bỏ trống, chuẩn hóa lỗi chính tả và bổ sung giải thích ngắn gọn.

---

### Câu 1
Những định nghĩa nào là đúng cho IoT (Internet of Things):

- [ ] A. IoT còn được gọi là Internet của các vạn vật, dùng để chỉ một mạng có dây liên kết giữa các đối tượng, ví dụ như mạng kết nối các thiết bị gia dụng trong gia đình.
- [ ] B. Thuật ngữ "Internet of Things" đã được dùng để mô tả một số công nghệ và lĩnh vực nghiên cứu cho phép Internet tiếp cận với thế giới ảo của các đối tượng vật lý.
- [ ] C. Những thứ có danh tính và tính cách ảo hoạt động trong không gian thông minh sử dụng giao diện thông minh để kết nối và giao tiếp trong bối cảnh xã hội, môi trường và người dùng.
- [ ] D. Bằng cách nhúng các bộ thu phát di động tầm ngắn vào một loạt các tiện ích bổ sung và vật dụng hàng ngày, tạo điều kiện cho các hình thức giao tiếp mới giữa con người và đồ vật cũng như giữa chính các đồ vật với nhau.
- [x] <span style="color: red;">**E. Tất cả đều đúng**</span>

> **Giải thích:** Bộ tài liệu gốc tổng hợp 4 cách tiếp cận định nghĩa về IoT ở trên nên chọn phương án bao gồm tất cả. Lưu ý về mặt kỹ thuật hiện đại, IoT kết nối qua cả mạng không dây lẫn có dây (không chỉ riêng mạng có dây) và giúp Internet tương tác với thế giới vật lý thực thông qua biểu diễn số của đối tượng.

---

### Câu 2
Đặc điểm của hệ thống IoT

- [ ] A. Có chức năng trao đổi dữ liệu giữa các thiết bị xung quanh nó trong mạng LAN
- [x] <span style="color: red;">**B. Hệ thống nhúng với thiết bị điện tử, phần mềm, cảm biến; Cho phép các đối tượng trao đổi dữ liệu; Cho phép điều khiển từ xa**</span>
- [ ] C. Máy tính tích hợp trực tiếp + thế giới vật lý
- [ ] D. Cho phép các thiết bị có thể đọc và xử lý dữ liệu từ cảm biến
- [ ] E. Tất cả đều sai

> **Giải thích:** Hệ thống IoT kết hợp phần cứng nhúng (cảm biến, vi điều khiển), phần mềm và kết nối mạng để các đối tượng thu thập, trao đổi dữ liệu và được giám sát, điều khiển từ xa vượt ra ngoài phạm vi một mạng LAN cục bộ.

---

### Câu 3
Mô hình kiến trúc IoT theo thứ tự các lớp từ thấp đến cao

- [x] <span style="color: red;">**A. Things, connectivity, middleware, application, service**</span>
- [ ] B. Sensing & Identification, Information Processing, Integrated Application, Network Construction
- [ ] C. Application, service, middleware, things, connectivity.
- [ ] D. Network Construction, Sensing, Information Processing, Integrated Application.
- [ ] E. Sensing, Network Construction, Information Processing, Integrated Application.

> **Giải thích:** Đây là mô hình kiến trúc IoT 5 lớp sắp xếp từ thấp lên cao: Things (thiết bị/cảm biến) → Connectivity (kết nối) → Middleware (phần mềm trung gian) → Application (ứng dụng) → Service (dịch vụ). Lưu ý chuỗi Sensing → Network Construction → Information Processing → Integrated Application cũng là một mô hình 4 lớp hợp lệ từ thấp lên cao trong một số tài liệu khác.

---

### Câu 4
Giao thức truyền thông giữa lớp Things lên Internet trong kỹ thuật IoT sử dụng phổ biến hiện nay:

- [ ] A. Bluetooth, Zigbee, RFID, WiFi, PLC, Ethernet
- [ ] B. WiFi, Zigbee, Bluetooth, Lora, 3G/4G/LTE
- [ ] C. CoAP, MQTT, HTTP, XMPP, RESTful HTTP
- [ ] D. Câu b và c
- [x] <span style="color: red;">**E. Tất cả đều đúng**</span>

> **Giải thích:** Toàn bộ các công nghệ trên đều được sử dụng trong đường truyền từ lớp Things lên Internet: nhóm kết nối vật lý/cục bộ (Bluetooth, Zigbee, RFID, Wi-Fi, PLC, Ethernet), nhóm mạng không dây diện rộng/tầm gần (LoRa, 3G/4G/LTE) và nhóm giao thức tầng ứng dụng (CoAP, MQTT, HTTP, XMPP, RESTful HTTP). *(Đã hiệu đính từ bản gốc đánh dấu sai).*

---

### Câu 5
Nhà cung cấp Cloud cho hệ thống IoT

- [ ] A. Siemens, Mitshubishi, Delta, FPT
- [x] <span style="color: red;">**B. Azure IoT, OpenSensors, IBM BlueMix, AWS IoT**</span>
- [ ] C. Siemens, OpenSensors, Amazon webservices, IBM
- [ ] D. IBM BlueMix, Amazon webservices, Delta, AWS IoT
- [ ] E. Tất cả đều đúng

> **Giải thích:** Azure IoT (Microsoft), OpenSensors, IBM Bluemix và AWS IoT (Amazon) đều là các nền tảng đám mây cung cấp dịch vụ thu thập, lưu trữ và quản lý thiết bị IoT; trong khi Mitsubishi và Delta chủ yếu là hãng thiết bị tự động hóa công nghiệp.

---

### Câu 6
Các thành phần cơ bản của một hệ thống IoT

- [ ] A. IoT devices, Gateway, Network, Cloud
- [ ] B. Things, Gateway, Network, Cloud, Internet
- [ ] C. IoT devices, Gateway, Internet, Data system
- [ ] D. Things, Gateway, Cloud, Analytics, User interface
- [x] <span style="color: red;">**E. Tất cả đều đúng**</span>

> **Giải thích:** Mỗi phương án liệt kê một góc nhìn đầy đủ các khối cốt lõi cấu thành một hệ thống IoT đầu-cuối gồm thiết bị/Things, Gateway, hạ tầng mạng/Internet, nền tảng Cloud, phân tích dữ liệu (Analytics) và giao diện người dùng (User interface).

---

### Câu 7
Các thành phần cơ bản của một IoT Device (Things)

- [ ] A. Sensor, Networks, Communication module, Cloud
- [ ] B. IoT devices, Gateway, Internet, Data system
- [ ] C. Sensor, controller, actuator, communication module
- [ ] D. Sensor, Gateway, Cloud, Analytics
- [x] <span style="color: red;">**E. Sensor, controller, actuator, communication module, power**</span>

> **Giải thích:** Một thiết bị IoT hoàn chỉnh cần đủ 5 khối: cảm biến (sensor), bộ điều khiển (controller), cơ cấu chấp hành (actuator), khối truyền thông (communication module) và khối nguồn cấp (power). *(Đã hiệu đính vì thiếu khối nguồn trong bản gốc).*

---

### Câu 8
Vai trò của Gateway trong hệ thống IoT:

- [ ] A. Gateway là cổng kết nối IoT quản lý lưu lượng dữ liệu hai chiều giữa các mạng và giao thức khác nhau.
- [ ] B. Thực hiện tiền xử lý dữ liệu được thu thập từ hàng nghìn cảm biến cục bộ trước khi truyền dữ liệu đó sang giai đoạn tiếp theo.
- [ ] C. Gateway dịch các giao thức mạng khác nhau bằng các thành phần phần mềm và đảm bảo khả năng tương tác của các thiết bị được kết nối.
- [ ] D. Gateway hoạt động như một lớp trung gian giữa các thiết bị và đám mây để bảo vệ hệ thống khỏi các cuộc tấn công độc hại và truy cập trái phép.
- [x] <span style="color: red;">**E. Tất cả đều đúng**</span>

> **Giải thích:** IoT Gateway đảm nhận đầy đủ cả 4 vai trò: định tuyến lưu lượng hai chiều, tiền xử lý dữ liệu biên trước khi gửi lên Cloud, chuyển đổi giao thức để các thiết bị tương tác với nhau và làm lớp trung gian bảo mật. *(Đã hiệu đính từ bản gốc).*

---

### Câu 9
Vai trò của Cloud trong hệ thống IoT:

- [ ] A. Cloud trong IoT cung cấp các công cụ để thu thập, xử lý, quản lý và lưu trữ lượng dữ liệu khổng lồ trong thời gian thực.
- [ ] B. Cloud là hệ thống các thiết bị thu thập dữ liệu từ các cảm biến trong mạng internet, lưu trữ dữ liệu và cung cấp các phân tích dự báo.
- [ ] C. Cloud là một mạng máy chủ hiệu suất cao tinh vi được tối ưu hóa để thực hiện xử lý dữ liệu tốc độ cao của hàng tỷ thiết bị, quản lý lưu lượng và cung cấp các phân tích chính xác.
- [x] <span style="color: red;">**D. Câu a và c**</span>
- [ ] E. Tất cả đều đúng

> **Giải thích:** Cloud là hạ tầng máy chủ hiệu suất cao cung cấp công cụ thu thập, lưu trữ, quản lý và phân tích dữ liệu lớn. Phát biểu nói Cloud là "hệ thống các thiết bị thu thập dữ liệu từ các cảm biến" là sai vì đó là vai trò của lớp thiết bị đầu cuối/Gateway. *(Đã hiệu đính từ bản gốc).*

---

### Câu 10
Vai trò của Analytics (phân tích dữ liệu) trong hệ thống IoT

- [ ] A. Analytics là quá trình chuyển đổi dữ liệu tương tự từ hàng tỷ thiết bị thông minh và cảm biến thành thông tin chi tiết hữu ích có thể diễn giải và sử dụng để phân tích chi tiết.
- [ ] B. Analytics phân tích thông minh theo thời gian thực giúp các kỹ sư tìm ra những điểm bất thường trong dữ liệu được thu thập và hành động nhanh chóng để ngăn chặn tình huống không mong muốn.
- [ ] C. Các doanh nghiệp lớn sử dụng dữ liệu khổng lồ được thu thập từ các thiết bị IoT và sử dụng thông tin chuyên sâu cho các cơ hội kinh doanh trong tương lai của họ.
- [x] <span style="color: red;">**D. Tất cả đều đúng**</span>
- [ ] E. Tất cả đều sai

> **Giải thích:** Analytics chuyển đổi dữ liệu thô từ cảm biến thành thông tin hữu ích, hỗ trợ phát hiện bất thường theo thời gian thực và khai phá cơ hội kinh doanh từ dữ liệu lớn.

---

### Câu 11
Vai trò của giao diện người dùng (user interface) trong hệ thống IoT

- [ ] A. Được thiết kế tương tác giữa người dùng với hệ thống để biến các tác vụ phức tạp thành các điều khiển bảng cảm ứng đơn giản.
- [ ] B. Giao diện người dùng có thể nhìn thấy và có thể được truy cập bởi người dùng. Người dùng sẽ quan tâm đến việc mua các thiết bị hoặc tiện ích thông minh mới nếu nó rất thân thiện với người dùng và tương thích với các tiêu chuẩn không dây phổ biến.
- [ ] C. Bảng điều khiển cảm ứng nhiều màu đã thay thế các công tắc cứng trong các thiết bị gia dụng của chúng tôi và xu hướng này đang gia tăng đối với hầu hết mọi thiết bị nhà thông minh.
- [x] <span style="color: red;">**D. Tất cả đều đúng**</span>
- [ ] E. Câu b và c

> **Giải thích:** Giao diện người dùng (UI) là lớp hiển thị và tương tác trực tiếp với con người, giúp đơn giản hóa việc vận hành hệ thống và ngày càng hướng tới điều khiển cảm ứng trực quan, thân thiện.

---

### Câu 12
Chức năng của IoT devices

- [ ] A. Thu thập dữ liệu, truyền dữ liệu, tác động điều khiển đến cơ cấu chấp hành
- [ ] B. Tiếp nhận thông tin, điều khiển thiết bị, hiển thị thông tin
- [ ] C. Thu thập xử lý dữ liệu, điều khiển cơ cấu chấp hành, hỗ trợ truyền thông
- [x] <span style="color: red;">**D. Thu thập xử lý dữ liệu, truyền dữ liệu, điều khiển cơ cấu chấp hành, hỗ trợ truyền thông**</span>
- [ ] E. Thu thập dữ liệu, điều khiển cơ cấu chấp hành, kết nối internet

> **Giải thích:** Thiết bị IoT đầy đủ thực hiện cả 4 nhóm chức năng: thu thập và xử lý dữ liệu cảm biến, truyền dữ liệu, điều khiển cơ cấu chấp hành và hỗ trợ các giao thức truyền thông.

---

### Câu 13
Vai trò của bộ điều khiển (Controller) trong IoT devices

- [ ] A. Là một vi điều khiển lõi bộ xử lý, bộ nhớ và các thiết bị ngoại vi đầu vào và đầu ra có thể lập trình được, có các chân GPIO, ADC, PWM và tích hợp power module.
- [ ] B. Vi điều khiển có các GPIO được cấu hình thành dữ liệu đầu vào (đọc) hoặc (viết) dữ liệu đầu ra, có tích hợp các chân ADC, PWM.
- [ ] C. Bộ vi điều khiển là bộ chuyển đổi tương tự sang số (ADC) được sử dụng để chuyển đổi dữ liệu tương tự đầu vào thành dạng mà bộ xử lý có thể nhận ra, có các mô-đun Điều chế độ rộng xung (PWM) cho phép xử lý và điều khiển các thiết bị.
- [x] <span style="color: red;">**D. Câu b và c đúng**</span>
- [ ] E. Tất cả đều đúng

> **Giải thích:** Vi điều khiển tích hợp GPIO, ADC và PWM phục vụ đọc/ghi tín hiệu và điều khiển ngoại vi; nó không mặc nhiên tích hợp sẵn khối nguồn công suất (power module) hoàn chỉnh bên trong chip.

---

### Câu 14
Thiết bị công nghệ truyền thông nào sau đây được mô tả: Chúng được tách biệt thành thiết bị thu và phát, một thiết bị gắn vào thẻ gọi là chip có lưu trữ thông tin bên trong, khi đi qua thiết bị đọc chúng được kích hoạt và truyền thông tin, khoảng cách truyền khoảng vài cm.

- [ ] A. Bluetooth
- [ ] B. Zigbee
- [ ] C. Z-Wave
- [ ] D. RFID loại chủ động
- [x] <span style="color: red;">**E. RFID loại thụ động**</span>

> **Giải thích:** Thẻ RFID thụ động (Passive RFID) không có pin riêng; nó thu năng lượng từ trường của đầu đọc khi đi vào vùng đọc gần để kích hoạt chip và gửi lại dữ liệu nhận dạng.

---

### Câu 15
Giao thức truyền không dây của các thiết bị IoT được sử dụng khoảng cách ngắn, tiêu thụ ít năng lượng, tính bảo mật cao, độ bền cao và tận dụng các mạng cảm biến và điều khiển không dây trong các ứng dụng IoT trong công nghiệp.

- [ ] A. Bluetooth
- [x] <span style="color: red;">**B. Zigbee**</span>
- [ ] C. Z-Wave
- [ ] D. RFID
- [ ] E. Wifi

> **Giải thích:** Zigbee (dựa trên IEEE 802.15.4) tiêu thụ năng lượng thấp, hỗ trợ mạng lưới (mesh) ổn định và bảo mật AES-128, rất phù hợp cho mạng cảm biến và điều khiển không dây.

---

### Câu 16
Giao thức truyền không dây IoT phổ biến nhất thường là một lựa chọn hàng đầu với nhiều nhà phát triển, khoảng cách ngắn hay sử dụng indoor, tốc độ truyền cao, nhanh và dữ liệu lớn, theo tiêu chuẩn IEEE 802.11n và tốn điện.

- [ ] A. Bluetooth
- [ ] B. Zigbee
- [ ] C. Z-Wave
- [ ] D. RFID
- [x] <span style="color: red;">**E. Wifi**</span>

> **Giải thích:** Wi-Fi tuân theo họ chuẩn IEEE 802.11 (như 802.11n), có băng thông và tốc độ truyền cao phù hợp cho lưu lượng dữ liệu lớn trong nhà nhưng tiêu thụ năng lượng đáng kể hơn BLE hay Zigbee.

---

### Câu 17
Kỹ thuật truyền thông không dây nào nhắm đến các ứng dụng mạng diện rộng khoảng cách xa đến 10km, tốc độ thấp, tiêu thụ ít năng lượng với các tính năng đặc biệt cần thiết để hỗ trợ liên lạc an toàn di động với chi phí thấp, hỗ trợ các mạng lớn với hàng triệu thiết bị, tốc độ dữ liệu nằm trong khoảng từ 0,3 kbps đến 50 kbps.

- [ ] A. NFC
- [ ] B. Zigbee
- [x] <span style="color: red;">**C. LoRaWAN**</span>
- [ ] D. Cellular
- [ ] E. Wifi

> **Giải thích:** LoRaWAN là công nghệ LPWAN tầm xa (lên tới hơn 10 km ngoài trời thoáng), năng lượng cực thấp, băng thông hẹp với tốc độ dữ liệu đặc trưng từ `0.3 kbps` đến `50 kbps`.

---

### Câu 18
Chuẩn giao tiếp giữa các thiết bị với vi điều khiển nào sau đây có đặc điểm: sử dụng 4 dây truyền thông gồm: SCK, MISO, MOSI, SS cho truyền thông giữa một thiết bị Master với nhiều thiết bị Slave.

- [ ] A. TTL
- [ ] B. TCP/IP
- [x] <span style="color: red;">**C. SPI**</span>
- [ ] D. I2C
- [ ] E. UART

> **Giải thích:** SPI (Serial Peripheral Interface) dùng 4 đường tín hiệu `SCK`, `MISO`, `MOSI` và `SS/CS` theo kiến trúc 1 Master – nhiều Slave. Trong khi đó I2C chỉ dùng 2 đường `SDA` và `SCL`. *(Đã hiệu đính từ bản gốc).*

---

### Câu 19
Chuẩn giao tiếp giữa một bộ xử lý trung tâm với nhiều thiết bị IoT trên cùng một board mạch chỉ sử dụng hai đường truyền tín hiệu. Nó là giao thức truyền nối tiếp đồng bộ, các bit dữ liệu được truyền từng bit một theo các khoảng thời gian đều đặn được thiết lập bởi một tín hiệu đồng hồ tham chiếu.

- [ ] A. RS-232
- [ ] B. TCP/IP
- [ ] C. SPI
- [x] <span style="color: red;">**D. I2C**</span>
- [ ] E. UART

> **Giải thích:** I2C (Inter-Integrated Circuit) là giao thức nối tiếp đồng bộ chỉ dùng 2 đường tín hiệu `SDA` (dữ liệu) và `SCL` (xung nhịp đồng hồ), cho phép nhiều thiết bị giao tiếp trên cùng một bus.

---

### Câu 20
Chuẩn giao tiếp có 2 dây kết nối là RX và TX tương ứng với chức năng nhận dữ liệu và truyền dữ liệu sẽ lần lượt truyền từng bit, từng bit 1. Cách truyền dữ liệu: từ 1 khung dữ liệu cần truyền, sẽ đưa thêm vào đầu và cuối của khung này bit bắt đầu, bit chẵn lẻ, bit kết thúc. Khi đó 1 khung truyền sẽ được hình thành và đưa lên đường dây TX và bắt đầu quá trình truyền nối tiếp.

- [ ] A. USB
- [ ] B. TCP/IP
- [ ] C. SPI
- [ ] D. I2C
- [x] <span style="color: red;">**E. UART**</span>

> **Giải thích:** UART (Universal Asynchronous Receiver-Transmitter) sử dụng cặp chân `TX`/`RX` và đóng khung dữ liệu bất đồng bộ gồm start bit, data bits, parity bit (tùy chọn) và stop bit.

---

### Câu 21
Một giao thức truyền thông nối tiếp giữa 2 thiết bị sử dụng tín hiệu xung clock được truyền đồng thời với dữ liệu trên một đường truyền nối giữa hai thiết bị.

- [x] <span style="color: red;">**A. SPI**</span>
- [ ] B. TTL
- [ ] C. RS232
- [ ] D. I2C
- [ ] E. UART

> **Giải thích:** RS-232 và UART là truyền bất đồng bộ (không có dây xung clock đi kèm dữ liệu). Truyền thông nối tiếp đồng bộ có xung clock truyền kèm dữ liệu là SPI (lưu ý I2C cũng đồng bộ và đã được mô tả riêng bằng đặc điểm 2 dây ở câu trước). *(Đã hiệu đính từ bản gốc).*

---

### Câu 22
Chuẩn truyền thông giữa 2 thiết bị không cần hỗ trợ từ một tín hiệu xung clock bên ngoài.

- [ ] A. SPI
- [ ] B. TTL
- [ ] C. RS232
- [ ] D. I2C
- [x] <span style="color: red;">**E. UART**</span>

> **Giải thích:** UART là chuẩn giao tiếp nối tiếp bất đồng bộ nên hai thiết bị chỉ cần thống nhất trước tốc độ baud mà không cần đường xung clock chung. TTL chỉ là chuẩn mức điện áp logic, không phải giao thức truyền thông. *(Đã hiệu đính từ bản gốc).*

---

### Câu 23
Một khung truyền thông nối tiếp bao gồm:

- [ ] A. Bao gồm 10 bit: 1 start bit, 1 stop bit và 8 bit data
- [ ] B. Bao gồm 8 bit data
- [ ] C. Bao gồm 9 bit: 1 start bit, 1 stop bit và 7 bit data
- [ ] D. Bao gồm 11 bit: 1 start bit, 1 stop bit, 8 bit data và 1 parity bit.
- [x] <span style="color: red;">**E. Bao gồm 11 bit: 1 start bit, 1 stop bit, 8 bit data, 1 parity bit. Khi bắt đầu truyền start bit sẽ kéo xuống mức 0.**</span>

> **Giải thích:** Khung UART có bật kiểm tra chẵn lẻ (8E1/8O1) gồm 11 bit: 1 start bit (kéo đường truyền từ mức nghỉ 1 xuống 0 để báo bắt đầu), 8 bit dữ liệu, 1 parity bit và 1 stop bit. Lưu ý cấu hình 8N1 (không dùng parity) sẽ gồm 10 bit.

---

### Câu 24
Phương thức truyền dữ liệu mà hai thiết bị có thể gửi và nhận dữ liệu đồng thời gọi là:

- [ ] A. Truyền thông bán song công (half-duplex)
- [x] <span style="color: red;">**B. Truyền thông song công (full-duplex)**</span>
- [ ] C. Truyền thông song song
- [ ] D. Truyền thông bất đồng bộ
- [ ] E. Truyền thông hỗn hợp

> **Giải thích:** Song công toàn phần (full-duplex) cho phép hai thiết bị truyền và nhận đồng thời theo cả hai chiều. Truyền song song (parallel) là gửi nhiều bit cùng lúc trên nhiều đường dây dữ liệu. *(Đã hiệu đính từ bản gốc).*

---

### Câu 25
Truyền thông nối tiếp loại nào mà mức điện áp truyền từ 0V-3.3V hoặc 5V. Mức 5V hoặc 3.3V gọi là mức idle line (mức cao) và 0V là mức logic thấp.

- [ ] A. SPI
- [x] <span style="color: red;">**B. TTL**</span>
- [ ] C. RS232
- [ ] D. I2C
- [ ] E. UART

> **Giải thích:** Mức điện áp logic `0V` (thấp) và `3.3V` hoặc `5V` (cao/idle) là đặc trưng của chuẩn mức điện áp TTL, khác với chuẩn RS-232 sử dụng điện áp lưỡng cực âm/dương (`-13V` đến `+13V`). *(Đã hiệu đính từ bản gốc).*

---

### Câu 26
Truyền thông nối tiếp loại nào mà có mức điện áp truyền từ -13V đến +13V. Mức điện áp từ -5V÷ -13V gọi là mức thấp và +5V÷ +13V là mức logic cao.

- [ ] A. SPI
- [ ] B. TTL
- [x] <span style="color: red;">**C. RS232**</span>
- [ ] D. I2C
- [ ] E. UART

> **Giải thích:** Trong các lựa chọn, chỉ RS-232 sử dụng dải điện áp lưỡng cực âm/dương từ `-13V` đến `+13V` (chuẩn EIA-232 cho phép tới `±15V`). Lưu ý về mặt điện học thực tế, RS-232 dùng logic đảo: điện áp âm đại diện mức 1 (Mark/Idle) và điện áp dương đại diện mức 0 (Space).

---

### Câu 27
Truyền thông nối tiếp nào được sử dụng để liên lạc giữa nhiều thiết bị trong khoảng cách ngắn và ở tốc độ cao. Sử dụng một Master để bắt đầu liên lạc và cung cấp đồng hồ điều khiển tốc độ truyền dữ liệu. Một hoặc nhiều Slave sẽ được gửi dữ liệu khi được chọn.

- [x] <span style="color: red;">**A. SPI**</span>
- [ ] B. TTL
- [ ] C. RS232
- [ ] D. I2C
- [ ] E. UART

> **Giải thích:** Mô tả 1 Master cung cấp xung clock điều khiển tốc độ cao và chọn từng Slave qua chân `SS/CS` là đặc trưng của SPI. RS-232 chỉ giao tiếp điểm-nối-điểm bất đồng bộ, không có Master/Slave hay clock. *(Đã hiệu đính từ bản gốc).*

---

### Câu 28
Cho một thiết bị 64 pixel LED display có các chân như hình vẽ. Thiết bị này có thể truyền theo kiểu truyền thông nào với Arduino:

![Sơ đồ chân module LED ma trận 64 pixel kết nối với Arduino](/images/hoi50-q28-led-matrix-spi.svg)

- [x] <span style="color: red;">**A. SPI**</span>
- [ ] B. TTL
- [ ] C. RS232
- [ ] D. I2C
- [ ] E. UART

> **Giải thích:** Sơ đồ module LED ma trận 64 pixel (MAX7219) thể hiện rõ các chân `MOSI → DIN`, `SS → CS` và `SCK → CLK` (cùng `VCC`, `GND`), đây chính là giao tiếp chuẩn SPI. *(Đã hiệu đính từ bản gốc).*

---

### Câu 29
Cho 2 Arduino nối LCD với nhau như hình vẽ. Với 2 chân Vcc và GND, 2 chân SCL (Serial Clock) và SDA (Serial Data). Kết nối kiểu này là:

![Sơ đồ kết nối Arduino Uno với màn hình LCD qua 4 chân VCC, GND, SDA, SCL](/images/hoi50-q29-arduino-lcd-i2c.svg)

- [ ] A. SPI
- [ ] B. TTL
- [ ] C. RS232
- [x] <span style="color: red;">**D. I2C**</span>
- [ ] E. UART

> **Giải thích:** Module LCD 16x2 gắn mạch chuyển đổi PCF8574 sử dụng 2 đường tín hiệu `SDA` (Serial Data, nối `A4`) và `SCL` (Serial Clock, nối `A5`), đặc trưng của giao tiếp I2C.

---

### Câu 30
Mỗi thiết bị kết nối với internet hay mạng máy tính đều được gán một nhãn số. Đó là địa chỉ IP, dùng để xác định nó như một điểm đến của giao tiếp. Địa chỉ Ipvx là loại phiên bản cũ có độ dài địa chỉ là 32 bit và tạo ra 4 byte mỗi byte cách nhau dấu chấm bao gồm 3 byte lớp mạng và 1 byte lớp host.

- [ ] A. TCP/IP
- [x] <span style="color: red;">**B. Ipv4**</span>
- [ ] C. Ipv6
- [ ] D. Câu a và b
- [ ] E. Câu b và c

> **Giải thích:** Chỉ IPv4 mới có độ dài `32 bit` (4 byte viết dưới dạng thập phân có dấu chấm); IPv6 có độ dài `128 bit` (16 byte) biểu diễn bằng hệ thập lục phân. *(Đã hiệu đính từ bản gốc).*

---

### Câu 31
Địa chỉ IP được cung cấp bởi ISP (Internet Service Provider) khi bạn kết nối vào Internet, nó là địa chỉ dùng để xác định máy tính của bạn trên Internet và địa chỉ này là duy nhất, có nghĩa là sẽ không thể có 2 máy tính có cùng 1 địa chỉ IP trên Internet. Nó là địa chỉ không thay đổi kể cả khi bạn ngắt kết nối và kết nối lại vào Internet. Nó là loại địa chỉ IP loại nào?

- [ ] A. Private IP tĩnh
- [x] <span style="color: red;">**B. Public IP tĩnh**</span>
- [ ] C. Public IP động
- [ ] D. Private IP động
- [ ] E. Tất cả đều đúng

> **Giải thích:** Địa chỉ do ISP cấp, định danh duy nhất trên Internet (Public) và giữ cố định kể cả sau khi ngắt rồi kết nối lại (Static) chính là Public IP tĩnh.

---

### Câu 32
Để cấu hình cho một địa chỉ Ipv4 trên máy tính, các mục nào được cấu hình theo nó:

- [ ] A. TCP/IP
- [x] <span style="color: red;">**B. IP address, Subnet mask, Gateway**</span>
- [ ] C. DNS server
- [ ] D. Tất cả đều đúng
- [ ] E. Tất cả đều sai

> **Giải thích:** Bộ tham số mạng cốt lõi để cấu hình một địa chỉ IPv4 gồm `IP address`, `Subnet mask` và `Default Gateway`. `TCP/IP` là tên bộ giao thức mạng chứ không phải trường cấu hình, còn `DNS server` là tham số phân giải tên miền bổ sung đi kèm. *(Đã hiệu đính từ bản gốc).*

---

### Câu 33
Địa chỉ IP được dùng để xác định máy tính của bạn trên một mạng riêng nào đó, như mạng nội bộ của các công ty, trường học. Nó được người điều hành gán cho mỗi máy tính trong mạng riêng của mình, người điều hành này được quyền gán bất kỳ địa chỉ IP nào tuỳ thích miễn là nằm trong dãy IP được quy định sẵn cho mạng riêng của công ty.

- [x] <span style="color: red;">**A. Private IP tĩnh**</span>
- [ ] B. Public IP tĩnh
- [ ] C. Public IP động
- [ ] D. Private IP động
- [ ] E. Tất cả đều đúng

> **Giải thích:** Địa chỉ thuộc dải mạng nội bộ (Private) được quản trị viên gán thủ công cố định cho từng máy là Private IP tĩnh; ngược lại Private IP động được máy chủ DHCP tự động cấp phát. *(Đã hiệu đính từ bản gốc).*

---

### Câu 34
Thiết bị nào sau đây được gọi là thiết bị mạng:

- [ ] A. Máy tính PC, Laptop, Smartphone, Máy in
- [x] <span style="color: red;">**B. Router, Hub, Repeater, Bridge**</span>
- [ ] C. Laptop, Smartphone, Router
- [ ] D. Máy tính PC, Repeater, Cable, Connection
- [ ] E. Tất cả đều đúng

> **Giải thích:** `Router`, `Hub`, `Repeater` và `Bridge` đều là thiết bị mạng chuyên dụng phục vụ chuyển tiếp, khuếch đại và định tuyến dữ liệu; còn PC, Laptop, Smartphone, máy in là thiết bị đầu cuối (end devices). *(Đã hiệu đính từ bản gốc).*

---

### Câu 35
Địa chỉ IP được cung cấp bởi ISP (Internet Service Provider) khi bạn kết nối vào Internet, nó là địa chỉ dùng để xác định máy tính của bạn trên Internet và địa chỉ này là duy nhất, có nghĩa là sẽ không thể có 2 máy tính có cùng 1 địa chỉ IP trên Internet. Nó là địa chỉ thay đổi khi bạn ngắt kết nối và kết nối lại vào Internet. Nó là loại địa chỉ IP loại nào?

- [ ] A. Private IP tĩnh
- [ ] B. Public IP tĩnh
- [x] <span style="color: red;">**C. Public IP động**</span>
- [ ] D. Private IP động
- [ ] E. Tất cả đều đúng

> **Giải thích:** Địa chỉ do ISP cấp, duy nhất trên Internet (Public) và có thể thay đổi mỗi khi ngắt kết nối rồi kết nối lại (Dynamic) là Public IP động. *(Đã hiệu đính từ bản gốc).*

---

### Câu 36
Định nghĩa sau đây được gọi là gì? liên quan đến cấu trúc kết nối với nhau của một số thiết bị trong mạng cục bộ (LAN). Phương pháp được sử dụng để kết nối các thiết bị trên mạng với các loại cáp, đầu nối, thiết bị mạng.

- [x] <span style="color: red;">**A. Topo vật lý (Physical Topology)**</span>
- [ ] B. Topo logic (Logical Topology)
- [ ] C. Network topology
- [ ] D. Tất cả đều đúng
- [ ] E. Chỉ câu a và c đúng

> **Giải thích:** Topo vật lý (Physical Topology) mô tả cách bố trí và kết nối thực tế bằng dây cáp, đầu nối và thiết bị mạng trong LAN; không bao gồm Topo logic. *(Đã hiệu đính từ bản gốc).*

---

### Câu 37
Định nghĩa sau đây được gọi là gì? liên quan đến kiến trúc của cơ chế giao tiếp giữa các thiết bị trong một mạng sử dụng thiết bị mạng như router và switch. Nó mô tả cách thức hoạt động và làm thế nào mà các thiết bị có thể trao đổi dữ liệu.

- [ ] A. Topo vật lý (Physical Topology)
- [x] <span style="color: red;">**B. Topo logic (Logical Topology)**</span>
- [ ] C. Network topology
- [ ] D. Tất cả đều đúng
- [ ] E. Chỉ câu a và c đúng

> **Giải thích:** Topo logic (Logical Topology) mô tả luồng dữ liệu và cơ chế giao tiếp thực tế giữa các thiết bị trong mạng qua router/switch, độc lập với cách đi dây vật lý. *(Đã bổ sung đáp án bị bỏ trống trong bản gốc).*

---

### Câu 38
Một mạng được thiết kế bao gồm: Máy tính, card mạng, phương tiện mạng và thiết bị mạng để hoạt động trong một diện tích hạn chế, và được kiểm soát riêng tư của quản trị cục bộ, cho phép nhiều quyền truy cập vào với phương tiện băng thông cao, cho phép kết nối với các thiết bị vật lý lân cận.

- [ ] A. Mạng WAN
- [ ] B. Mạng MAN
- [ ] C. Mạng SAN
- [x] <span style="color: red;">**D. Mạng LAN**</span>
- [ ] E. Mạng VPN

> **Giải thích:** Mạng cục bộ (LAN - Local Area Network) bao phủ diện tích địa lý nhỏ (phòng lab, tòa nhà, văn phòng) dưới sự quản lý nội bộ với tốc độ và băng thông cao.

---

### Câu 39
Trong mô hình OSI 7 lớp, tầng nào thực hiện các chức năng thiết lập các liên kết, duy trì và hủy bỏ các liên kết dữ liệu. Kiểm soát lỗi và kiểm soát lưu lượng. Chia thông tin thành các khung thông tin, truyền các khung tuần tự và xử lý các thông điệp xác nhận từ bên máy thu gửi về. Tháo gỡ các khung thành chuỗi bit không cấu trúc chuyển xuống tầng vật lý.

- [x] <span style="color: red;">**A. Tầng liên kết dữ liệu**</span>
- [ ] B. Tầng trình bày
- [ ] C. Tầng phiên
- [ ] D. Tầng vận chuyển
- [ ] E. Tầng mạng

> **Giải thích:** Tầng Liên kết dữ liệu (Data Link Layer - Layer 2) đảm nhiệm đóng gói dữ liệu thành khung (frame), kiểm soát lỗi/lưu lượng ở mức liên kết và chuyển thành chuỗi bit xuống tầng Vật lý.

---

### Câu 40
Mô hình này là mô hình gì có đặc điểm: có 4 tầng chồng lên nhau, mỗi tầng có chức năng và nhiệm vụ khác nhau gồm tầng vật lý (Physical), Tầng mạng (Internet), Tầng giao vận (Transport), Tầng ứng dụng (Application). Đây là một bộ giao thức trao đổi thông tin được dùng để truyền tải, kết nối những thiết bị trong mạng Internet.

- [ ] A. Modbus Model
- [x] <span style="color: red;">**B. TCP/IP Model**</span>
- [ ] C. Ethernet Model
- [ ] D. OSI Model
- [ ] E. Tất cả đều đúng

> **Giải thích:** Mô hình TCP/IP gồm 4 tầng chuẩn: Truy cập mạng/Vật lý, Internet, Giao vận (Transport) và Ứng dụng (Application), là nền tảng cốt lõi của Internet.

---

### Câu 41
Mạng được gọi là mạng lưu trữ nối kết các tài nguyên liên quan đến lưu trữ trong mạng lại với nhau với tốc độ kết nối dữ liệu cao giữa các thiết bị lưu trữ ngoại vi, đồng thời cho khả năng mở rộng cao. Nó bao gồm phần cứng nhiều và phần mềm chuyên biệt dùng cho quản lý, giám sát và cấu hình mạng.

- [ ] A. Mạng WAN
- [ ] B. Mạng MAN
- [x] <span style="color: red;">**C. Mạng SAN**</span>
- [ ] D. Mạng LAN
- [ ] E. Mạng VPN

> **Giải thích:** Mạng SAN (Storage Area Network) là mạng tốc độ cao chuyên dụng kết nối các thiết bị và tài nguyên lưu trữ trong trung tâm dữ liệu.

---

### Câu 42
Một giao thức truyền thông điệp theo mô hình publish/subscribe, sử dụng băng thông thấp, độ tin cậy cao và có khả năng hoạt động trong điều kiện đường truyền không ổn định. Có đặc điểm: Hình thức: Truyền tải bản tin từ xa; Kiến trúc: Client/Broker; Mô hình: Xuất bản /Đăng ký; Kích thước Header: 2 Byte; Giao thức truyền: TCP.

- [ ] A. CoAP
- [ ] B. AMQP
- [x] <span style="color: red;">**C. MQTT**</span>
- [ ] D. HTTP
- [ ] E. TCP/IP

> **Giải thích:** MQTT dùng kiến trúc Client/Broker theo mô hình Publish/Subscribe, chạy trên nền TCP và có fixed header tối thiểu rất gọn chỉ `2 byte`.

---

### Câu 43
Trong mô hình OSI 7 lớp, tầng nào thực hiện các chức năng chọn đường đi cho các gói tin nguồn tới đích có thể trong cùng một mạng hoặc khác mạng nhau. Đường có thể được cố định, có thể đường đi là động (Dynamic) có thể thay đổi với từng gói tin tùy theo trạng thái tải tức thời của mạng.

- [ ] A. Tầng ứng dụng
- [ ] B. Tầng trình bày
- [ ] C. Tầng phiên
- [ ] D. Tầng vận chuyển
- [x] <span style="color: red;">**E. Tầng mạng**</span>

> **Giải thích:** Tầng Mạng (Network Layer - Layer 3) phụ trách đánh địa chỉ logic (IP) và định tuyến (routing) gói tin từ nguồn đến đích qua các mạng khác nhau.

---

### Câu 44
Giao thức truyền thông áp dụng cho các hệ thống thông tin siêu phương tiện phân tán, cộng tác, cho phép người dùng giao tiếp dữ liệu trên internet. Nó là một giao thức yêu cầu/phản hồi không trạng thái, nơi các Client yêu cầu thông tin từ Server và Server sẽ phản hồi các yêu cầu này theo đó (mỗi yêu cầu độc lập với yêu cầu khác). Có đặc điểm: Hình thức: Giao thức truyền siêu văn bản; Kiến trúc: Client/Server; Mô hình: Yêu cầu/phản hồi; Kích thước Header: không định nghĩa; Giao thức truyền: TCP.

- [ ] A. CoAP
- [ ] B. AMQP
- [ ] C. MQTT
- [x] <span style="color: red;">**D. HTTP**</span>
- [ ] E. TCP/IP

> **Giải thích:** HTTP (Hypertext Transfer Protocol) là giao thức truyền siêu văn bản chạy trên TCP, hoạt động theo mô hình Client/Server yêu cầu/phản hồi phi trạng thái (stateless).

---

### Câu 45
Chương trình sau thực hiện công việc gì?

```cpp
int LED01 = 2;
void setup()
{
  pinMode(LED01, OUTPUT);
}
void loop()
{
  digitalWrite(LED01, HIGH);
  delay(1000);
  digitalWrite(LED01, LOW);
  delay(1000);
}
```

- [ ] A. Cài đặt truyền thông nối tiếp
- [x] <span style="color: red;">**B. Tạo chớp tắt Led với chu kỳ 1s**</span>
- [ ] C. Tạo chớp tắt Led với chu kỳ 10s
- [ ] D. Bật led sáng 10s
- [ ] E. Bật led sáng 1s, tắt led 10s

> **Giải thích:** Đoạn mã bật LED sáng `1000 ms` (1s) rồi tắt `1000 ms` (1s) lặp vô hạn. Về mặt vật lý chính xác, một chu kỳ đầy đủ (sáng + tắt) bằng `2s`; trong 5 lựa chọn đã cho thì phương án chớp tắt LED mỗi 1s là đáp án gần đúng nhất mà đề hướng tới.

---

### Câu 46
Xác định giao thức truyền thông: là một giao thức đơn giản chi phí thấp được thiết kế riêng cho các thiết bị hiệu năng thấp (chẳng hạn như vi điều khiển) và nơi mạng có băng thông thấp. Giao thức này được sử dụng để trao đổi dữ liệu M2M. Có đặc điểm: Hình thức: Giao thức ứng dụng ràng buộc; Kiến trúc: Client/Server; Mô hình: Yêu cầu/phản hồi; Kích thước Header: 4 Byte; Giao thức truyền: UDP.

- [x] <span style="color: red;">**A. CoAP**</span>
- [ ] B. AMQP
- [ ] C. MQTT
- [ ] D. HTTP
- [ ] E. TCP/IP

> **Giải thích:** CoAP (Constrained Application Protocol) là giao thức nhẹ cho thiết bị hạn chế tài nguyên, chạy trên nền UDP theo mô hình Request/Response với header cố định `4 byte`.

---

### Câu 47
Mạng này gọi là gì khi có đặc điểm là mạng dữ liệu băng rộng được thiết kế cho phạm vi trong thành phố, thị xã. Khoảng cách thường nhỏ hơn 100 km. Xét về quy mô địa lý phạm vi bao phủ tầm trung, nó đóng vai trò kết nối 2 mạng LAN lại với nhau, thường sử dụng không dây (Wireless) hoặc sử dụng cáp quang (Optical Fiber). Nó được xây dựng bởi tiêu chuẩn quốc tế IEEE 802-2001.

- [ ] A. Mạng WAN
- [x] <span style="color: red;">**B. Mạng MAN**</span>
- [ ] C. Mạng SAN
- [ ] D. Mạng Ethernet
- [ ] E. Mạng VPN

> **Giải thích:** Mạng đô thị (MAN - Metropolitan Area Network) có phạm vi bao phủ cấp thành phố/thị xã (dưới 100 km), dùng để liên kết nhiều mạng LAN bằng cáp quang hoặc không dây.

---

### Câu 48
Mạng này gọi là gì khi có đặc điểm: là công nghệ kết nối các văn phòng, trung tâm dữ liệu, ứng dụng đám mây và bộ nhớ đám mây với nhau. Phạm vi của nó phủ nhiều vị trí trải dài trên một khu vực địa lý cụ thể, hoặc thậm chí trên khắp thế giới. Nó cho phép giao tiếp bằng giọng nói và video. Chia sẻ tài nguyên giữa nhân viên và khách hàng. Truy cập kho lưu trữ dữ liệu và sao lưu dữ liệu từ xa. Kết nối với các ứng dụng chạy trên đám mây.

- [x] <span style="color: red;">**A. Mạng WAN**</span>
- [ ] B. Mạng MAN
- [ ] C. Mạng SAN
- [ ] D. Mạng Ethernet
- [ ] E. Mạng VPN

> **Giải thích:** Mạng diện rộng (WAN - Wide Area Network) kết nối các văn phòng, trung tâm dữ liệu và dịch vụ đám mây trải dài nhiều khu vực địa lý hoặc trên phạm vi toàn cầu.

---

### Câu 49
Con vi điều khiển nào sau đây được dùng trong hệ thống IoT có các chức năng: Truyền thông wifi theo tiêu chuẩn 802.11 b/g/n, sử dụng giao thức TCP/IP, có 10 GPIO, 1 Analog, 1SPI , 2 UART, 1 I2C/I2S, PWM.

- [ ] A. Vi điều khiển PIC
- [ ] B. Arduino UNO R3
- [x] <span style="color: red;">**C. ESP8266 – NodeMCU**</span>
- [ ] D. STM32
- [ ] E. ESP32

> **Giải thích:** `ESP8266 – NodeMCU` tích hợp Wi-Fi `802.11 b/g/n`, ngăn xếp TCP/IP và nổi bật với chỉ `1` kênh ADC (Analog) cùng số chân GPIO hạn chế hơn nhiều so với ESP32.

---

### Câu 50
Kiểu mô hình nào được dùng làm mô hình căn bản các tiến trình truyền thông, là cơ sở chung để các hệ thống khác nhau có thể liên kết và truyền thông được với nhau. Nó chia các giao thức truyền thông thành 7 tầng và mỗi tầng có những chức năng khác nhau để giải quyết phần hẹp của tiến trình truyền thông.

- [ ] A. Modbus Model
- [ ] B. TCP/IP Model
- [ ] C. Ethernet Model
- [x] <span style="color: red;">**D. OSI Model**</span>
- [ ] E. Tất cả đều đúng

> **Giải thích:** Mô hình tham chiếu 7 tầng chuẩn trong truyền thông mạng là OSI Model (Open Systems Interconnection). *(Đã sửa lỗi chính tả `OSC model` trong bản gốc).*

---
