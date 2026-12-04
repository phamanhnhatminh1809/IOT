# Ngân hàng Câu hỏi Ôn tập Nâng cao IoT (Toàn bộ 5 Chương Bài giảng)

> **Lưu ý dành cho Agent / Người học:**
> - Toàn bộ **150 câu hỏi** bên dưới bao quát toàn diện kiến thức của **5 file bài giảng** trong thư mục `docs/` (môn *IT4735 – IoT and Applications*), bao gồm cả lý thuyết, sơ đồ kiến trúc, bảng so sánh giao thức, mã nguồn thực hành và tình huống bảo mật/dự án.
> - Mỗi câu hỏi có 4 lựa chọn (A, B, C, D) và có đúng 1 đáp án chính xác nhất.
> - Định dạng lựa chọn sử dụng checkbox Markdown. Phương án đúng được đánh dấu chính xác 100% bằng `- [x] <span style="color: red;">**...**</span>` và tương thích hoàn toàn với `web/parser.js`.
> - Mỗi câu hỏi đều kèm **khối giải thích chi tiết** (cơ sở bài giảng và lý do đúng/sai cho từng lựa chọn A, B, C, D) đặt ngay dưới các phương án.
>
> **Phạm vi phân bổ theo 5 chương tài liệu:**
> - **Câu 1 – 30:** Chương 1 – Tổng quan về IoT (`1. Tổng quan về IoT.pptx.pdf`)
> - **Câu 31 – 60:** Chương 2 – Hệ thống IoT và các công nghệ (`2. Hệ thống IoT và các công nghệ.pptx.pdf`)
> - **Câu 61 – 105:** Chương 3 – Lập trình IoT (`3. Lập trình IoT (1).pptx.pdf`)
> - **Câu 106 – 130:** Chương 4 – An toàn và Bảo mật IoT (`4. An toàn và Bảo mật IoT.pptx.pdf`)
> - **Câu 131 – 150:** Chương 5 – Xây dựng ứng dụng IoT (`5. Xây dựng ứng dụng IoT.pptx.pdf`)

---

### Câu 1
Trong định nghĩa chuẩn về IoT (Internet of Things) trình bày ở Chương 1, sự khác biệt cốt lõi biến một mạng cảm biến rời rạc thành hệ thống IoT hoàn chỉnh nằm ở sự kết hợp đồng thời của bốn yếu tố nào?


- [ ] A. Thiết bị chấp hành công suất lớn, giao diện đồ họa 3D, máy chủ vật lý tại chỗ và băng thông cáp quang.
- [x] <span style="color: red;">**B. Cảm biến thu thập dữ liệu, định danh rõ ràng cho từng phần tử (`Identifiers`), phần mềm phân tích thông minh và kết nối Internet rộng khắp.**</span>
- [ ] C. Phần mềm kế toán doanh nghiệp, hệ thống lưu trữ băng từ, mạng LAN nội bộ cô lập và cảm biến quang học.
- [ ] D. Bộ vi xử lý 64-bit đa nhân, hệ điều hành thời gian thực thương mại, cổng USB tốc độ cao và giao thức truyền tệp FTP.

> **Giải thích:** Theo Slide 5 Chương 1, một hệ thống IoT hoàn chỉnh phải hội tụ đủ 4 thành phần: `Sensors`, `Identifiers`, `Software` phân tích dữ liệu và `Internet connectivity`.
> - **A (Sai):** Chỉ liệt kê thiết bị công suất và hạ tầng cục bộ, thiếu định danh `Identifiers`, cảm biến và phần mềm phân tích.
> - **B (Đúng):** Khớp chính xác 4 thành phần cốt lõi trong định nghĩa IoT: cảm biến thu thập, định danh rõ ràng, phần mềm phân tích và kết nối Internet rộng khắp.
> - **C (Sai):** Mạng LAN cô lập và băng từ không đáp ứng đặc tính kết nối Internet rộng khắp và phân tích IoT.
> - **D (Sai):** Cấu hình phần cứng máy tính cao cấp và giao thức FTP không phải là 4 yếu tố định nghĩa IoT.

---
### Câu 2
Khi mở rộng khái niệm "Things" thành "anything" và "everything" (thiết bị gia dụng, tòa nhà, xe cộ, con người, động thực vật...), hai yếu tố nền tảng nào bắt buộc phải đi kèm với "Things" để chúng có thể giao tiếp và trao đổi dữ liệu qua Internet?


- [ ] A. Pin năng lượng mặt trời và bộ nhớ Flash dung lượng cao.
- [ ] B. Màn hình cảm ứng trực quan và hệ điều hành Linux nhúng.
- [x] <span style="color: red;">**C. Các chuẩn giao tiếp (`Standards`) và các quy trình xử lý (`Processes`).**</span>
- [ ] D. Địa chỉ IPv4 công cộng tĩnh và tường lửa phần cứng chuyên dụng.

> **Giải thích:** Theo Slide 6 Chương 1, mọi đối tượng vật lý (`Things`) muốn giao tiếp qua Internet cần đi kèm `Standards` và `Processes`.
> - **A (Sai):** Pin mặt trời hay Flash chỉ là phần cứng tùy chọn, không phải yếu tố quy chuẩn giao tiếp của `Things`.
> - **B (Sai):** Nhiều thiết bị IoT rất nhỏ gọn không có màn hình cảm ứng hay hệ điều hành Linux.
> - **C (Đúng):** Slide 6 khẳng định `Things` bao gồm các chuẩn giao tiếp (`Standards`) và quy trình (`Processes`) để kết nối Internet trao đổi dữ liệu.
> - **D (Sai):** Thiết bị IoT không bắt buộc phải có IPv4 tĩnh hay tường lửa phần cứng chuyên dụng.

---
### Câu 3
Theo mô hình Internet of Everything (IoE) do Cisco đề xuất, thành phần nào chịu trách nhiệm phân phối đúng dữ liệu đến đúng người hoặc đúng máy tại đúng thời điểm để tạo ra giá trị thực tế?


- [x] <span style="color: red;">**A. Process (Quy trình).**</span>
- [ ] B. Things (Vạn vật).
- [ ] C. Data (Dữ liệu).
- [ ] D. People (Con người).

> **Giải thích:** Theo Slide 7 Chương 1, trong mô hình IoE của Cisco, `Process` chịu trách nhiệm điều phối dữ liệu đến đúng người hoặc đúng máy tại đúng thời điểm.
> - **A (Đúng):** `Process` (Quy trình) đảm bảo luồng phân phối thông tin đúng đối tượng và đúng thời điểm để tạo giá trị.
> - **B (Sai):** `Things` chỉ là tập hợp các thiết bị, đối tượng vật lý kết nối mạng.
> - **C (Sai):** `Data` đóng vai trò xử lý dữ liệu thông minh để hỗ trợ ra quyết định, không phải khâu phân phối theo quy trình.
> - **D (Sai):** `People` đại diện cho yếu tố kết nối con người vào hệ sinh thái IoE.

---
### Câu 4
So với khái niệm IoT truyền thống (tập trung vào kết nối giữa các vật thể vật lý và dữ liệu), mô hình IoE (Internet of Everything) của Cisco bổ sung trực tiếp hai trụ cột nào để hoàn thiện vòng khép kín ra quyết định?


- [ ] A. Cloud Platforms và Edge Gateways.
- [ ] B. Embedded Computers và RF Transceivers.
- [ ] C. Encryption Keys và Firewall Policies.
- [x] <span style="color: red;">**D. People (Con người) và Process (Quy trình).**</span>

> **Giải thích:** Theo Slide 5–7 Chương 1, IoT tập trung vào `Things` – `Data` – `Internet`, còn Cisco IoE mở rộng thêm 2 trụ cột là `People` và `Process`.
> - **A (Sai):** Cloud Platforms và Edge Gateways thuộc lớp kiến trúc hạ tầng triển khai, không phải tên trụ cột IoE.
> - **B (Sai):** Embedded Computers và RF Transceivers là thành phần phần cứng, không phải hai trụ cột mở rộng của IoE.
> - **C (Sai):** Encryption Keys và Firewall Policies thuộc lĩnh vực bảo mật chứ không phải trụ cột mô hình IoE.
> - **D (Đúng):** Cisco bổ sung `People` (kết nối con người) và `Process` (quy trình phân phối dữ liệu) bên cạnh `Data` và `Things`.

---
### Câu 5
Xét sơ đồ "Basis Requirements for IoT solution" (Các yêu cầu cơ bản của giải pháp IoT), bốn yêu cầu nền tảng được phân bổ chính xác theo thứ tự từ lớp Things → IoT Network → Ứng dụng đầu cuối như thế nào?


- [ ] A. (1) Cloud Storage → (2) Routing → (3) WiFi Direct → (4) Big Data Visualization.
- [x] <span style="color: red;">**B. (1) Địa chỉ duy nhất (`Unique Address`) & (2) Cảm nhận/Chấp hành (`Sensing & actuating`) → (3) Khả năng truyền thông (`Ability to Communicate`) → (4) Thông báo & Điều khiển (`Notification & Control`).**</span>
- [ ] C. (1) Định danh MAC → (2) Mã hóa AES → (3) Cân bằng tải HTTP → (4) Tự động nâng cấp phần cứng.
- [ ] D. (1) Cấp nguồn 5V → (2) Giao tiếp I2C → (3) Mạng ngang hàng P2P → (4) Lưu trữ cục bộ không cần Internet.

> **Giải thích:** Theo sơ đồ Basis Requirements ở Slide 8 Chương 1, giải pháp IoT đi từ lớp `Things` lên `IoT Network` rồi tới ứng dụng đầu cuối theo 4 yêu cầu chuẩn.
> - **A (Sai):** Cloud Storage và WiFi Direct là công nghệ cụ thể, không phải 4 yêu cầu tổng quát trong sơ đồ Slide 8.
> - **B (Đúng):** Đúng thứ tự 3 tầng: `Things` cần `Unique Address` và `Sensing & actuating`; `IoT Network` cần `Ability to Communicate`; tầng trên cần `Notification & Control`.
> - **C (Sai):** Mã hóa AES hay nâng cấp phần cứng tự động không phải 4 nhãn yêu cầu trong sơ đồ cơ bản này.
> - **D (Sai):** Nguồn 5V, giao tiếp I2C hay lưu trữ không cần Internet đi ngược mô hình kết nối mạng IoT.

---
### Câu 6
Trong câu hỏi đặt vấn đề "Tại sao cần giám sát và điều khiển 'things'?" của Chương 1, nếu một nút cảm biến có khả năng đo đạc (`Sensing`) nhưng thiếu yêu cầu "Unique Address" trong lớp Things thì hệ quả kỹ thuật trực tiếp nào sẽ xảy ra ở lớp ứng dụng?


- [ ] A. Thiết bị không thể chuyển đổi tín hiệu tương tự (analog) sang tín hiệu số (digital).
- [ ] B. Mạng truyền thông không thể sử dụng sóng vô tuyến băng tần 2.4 GHz.
- [x] <span style="color: red;">**C. Hệ thống không thể phân biệt nguồn gốc dữ liệu đến từ đối tượng vật lý nào để gửi thông báo hoặc ra lệnh điều khiển đích danh.**</span>
- [ ] D. Cảm biến sẽ tiêu thụ gấp đôi năng lượng khi ở chế độ ngủ sâu (deep sleep).

> **Giải thích:** Theo Slide 5 và Slide 8 Chương 1, `Unique Address` (`Identifiers`) giúp xác định chính xác danh tính của từng đối tượng vật lý trong mạng.
> - **A (Sai):** Việc chuyển đổi tín hiệu analog sang digital do bộ ADC/sensing module đảm nhiệm, không phụ thuộc địa chỉ mạng.
> - **B (Sai):** Tần số vô tuyến 2.4 GHz thuộc tầng vật lý RF, không bị vô hiệu hóa chỉ vì thiếu địa chỉ định danh.
> - **C (Đúng):** Thiếu địa chỉ duy nhất, hệ thống không thể phân biệt dữ liệu đến từ thiết bị nào hay gửi lệnh điều khiển đúng đối tượng.
> - **D (Sai):** Chế độ ngủ sâu phụ thuộc quản lý nguồn phần cứng chứ không tự tăng gấp đôi năng lượng do thiếu địa chỉ.

---
### Câu 7
Một kỹ sư thiết kế hệ thống tưới tiêu thông minh đã trang bị cảm biến độ ẩm đất gắn địa chỉ định danh duy nhất, có kết nối Internet và van điện từ đóng/mở nước, nhưng người dùng không nhận được cảnh báo hay điều chỉnh được ngưỡng tưới trên điện thoại. Theo 4 yêu cầu cơ bản của giải pháp IoT, hệ thống đang thiếu mảnh ghép nào?


- [ ] A. Unique Address.
- [ ] B. Sensing & actuating.
- [ ] C. Ability to Communicate.
- [x] <span style="color: red;">**D. Notification & Control.**</span>

> **Giải thích:** Theo Slide 8 Chương 1, giao diện cảnh báo và thao tác điều khiển từ phía người dùng thuộc yêu cầu thứ 4 là `Notification & Control`.
> - **A (Sai):** Cảm biến đã có địa chỉ định danh duy nhất nên không thiếu `Unique Address`.
> - **B (Sai):** Hệ thống đã có cảm biến độ ẩm (`Sensing`) và van điện từ (`actuating`).
> - **C (Sai):** Hệ thống đã có kết nối Internet nên đã đáp ứng `Ability to Communicate`.
> - **D (Đúng):** Người dùng chưa nhận được cảnh báo và chưa chỉnh được ngưỡng tưới nghĩa là thiếu khâu `Notification & Control`.

---
### Câu 8
Trong lộ trình tiến hóa 5 giai đoạn của Internet (từ *Pre-Internet* đến *Internet of Things*), giai đoạn nào đánh dấu sự chuyển dịch từ "Web 2.0" (*e-productivity, e-commerce*) sang kỷ nguyên "Social media" (*Skype, Facebook, YouTube*) nhờ động lực từ điện thoại thông minh và ứng dụng?


- [x] <span style="color: red;">**A. Từ `Internet of services` sang `Internet of people`.**</span>
- [ ] B. Từ `Pre-Internet` sang `Internet of content`.
- [ ] C. Từ `Internet of content` sang `Internet of services`.
- [ ] D. Từ `Internet of people` sang `Internet of things`.

> **Giải thích:** Theo biểu đồ tiến hóa 5 giai đoạn ở Slide 9 Chương 1, `Web 2.0` gắn với `Internet of services` và bước tiếp theo là `Internet of people` (`Social media`).
> - **A (Đúng):** Chuyển từ `Internet of services` (Web 2.0: e-productivity, e-commerce) sang `Internet of people` (Social media) nhờ `+ smart phones and applications`.
> - **B (Sai):** `Pre-Internet` sang `Internet of content` là bước chuyển từ điện thoại/SMS sang WWW và email.
> - **C (Sai):** `Internet of content` sang `Internet of services` là bước chuyển từ WWW sang Web 2.0.
> - **D (Sai):** `Internet of people` sang `Internet of things` là bước chuyển từ mạng xã hội sang giao tiếp Machine-to-machine.

---
### Câu 9
Theo sơ đồ tiến hóa của IoT ở Chương 1, bước chuyển từ `Internet of people` ("Social media") sang `Internet of things` ("Machine to machine") được thúc đẩy bởi hai nhóm yếu tố "+ smart" nào?


- [ ] A. `+ smart networks` và `+ smart IT platforms and services`.
- [ ] B. `+ smart phones and applications` và `+ smart email servers`.
- [x] <span style="color: red;">**C. `+ smart devices, objects, data` và `+ smart Data and ambient context`.**</span>
- [ ] D. `+ smart fixed telephony` và `+ smart SMS gateways`.

> **Giải thích:** Theo Slide 9 Chương 1, hai nhãn công nghệ đệm màu vàng gắn với `Internet of things` là `+ smart devices, objects, data` và `+ smart Data and ambient context`.
> - **A (Sai):** `+ smart networks` và `+ smart IT platforms and services` thuộc hai bước chuyển đầu (sang Content và Services).
> - **B (Sai):** `+ smart phones and applications` thuộc bước chuyển sang `Internet of people`, không có `smart email servers`.
> - **C (Đúng):** Đúng với hai động lực cuối của sơ đồ Slide 9 thúc đẩy kỷ nguyên `Machine to machine` (IoT).
> - **D (Sai):** Điện thoại cố định và SMS thuộc giai đoạn `Pre-Internet` (Human to human).

---
### Câu 10
Vì sao quá trình dịch chuyển từ *Internet of People (IoP)* sang *Internet of Things (IoT)* có thể diễn ra nhanh chóng trên phạm vi toàn cầu mà không cần xây dựng lại toàn bộ mạng truyền dẫn vật lý từ đầu?


- [ ] A. Vì mọi cảm biến IoT đều tự phát ra sóng vệ tinh quỹ đạo thấp mà không cần trạm thu phát mặt đất.
- [x] <span style="color: red;">**B. Vì IoT tận dụng các phương tiện hạ tầng mạng toàn cầu đã có sẵn từ kỷ nguyên kết nối con người để kết nối vạn vật.**</span>
- [ ] C. Vì IoT chỉ hoạt động cục bộ qua cổng nối tiếp UART nên không phụ thuộc hạ tầng Internet.
- [ ] D. Vì các thiết bị IoT loại bỏ hoàn toàn giao thức TCP/IP để dùng chung một chuẩn vô tuyến duy nhất.

> **Giải thích:** Theo Slide 10 Chương 1, IoT mở rộng từ Internet of People bằng cách kế thừa chính hạ tầng mạng sẵn có trên toàn cầu.
> - **A (Sai):** Đa số cảm biến IoT kết nối qua Wi-Fi, mạng di động hoặc gateway mặt đất, không tự phát sóng vệ tinh.
> - **B (Đúng):** Slide 10 nêu rõ IoT kết nối mọi thứ (`things`) bằng cách sử dụng các phương tiện hạ tầng Internet đã có.
> - **C (Sai):** UART chỉ là giao tiếp nối tiếp tầm gần trên mạch, không phải cơ chế tạo nên hạ tầng IoT toàn cầu.
> - **D (Sai):** IoT không loại bỏ TCP/IP mà thường xây dựng chồng giao thức dựa trên hoặc tương thích với hạ tầng IP.

---
### Câu 11
Trong mô hình kết nối giao thông minh họa khái niệm "Things connecting with Things" (Slide 12 Chương 1), sự phối hợp giữa Mobile Router (`MR`) và các Mobile Node (`MNN1, MNN2, MNN3`) trên xe kết nối với trạm cảnh sát, trạm xăng và xưởng sửa chữa qua cả mạng 3G lẫn WiFi phản ánh đặc trưng thách thức nào?


- [ ] A. Mọi thiết bị trong IoT đều đồng nhất về cấu hình phần cứng và giao thức.
- [ ] B. Dữ liệu IoT chỉ có thể truyền một chiều từ xe về trung tâm mà không trao đổi ngữ cảnh.
- [x] <span style="color: red;">**C. Tài nguyên và mạng truyền thông trong IoT có tính chất phức tạp và không đồng nhất (`Complex and heterogeneous resources and networks`).**</span>
- [ ] D. Các nút di động bắt buộc phải ngắt kết nối Internet khi chuyển vùng giữa WiFi và 3G.

> **Giải thích:** Slide 12 Chương 1 minh họa mạng xe kết nối đa giao diện (`MR`, `MNN`, 3G, WiFi) với kết luận trực tiếp về tính phức tạp và không đồng nhất.
> - **A (Sai):** Trái ngược hoàn toàn với thực tế IoT vốn rất đa dạng về phần cứng, năng lực tính toán và mạng.
> - **B (Sai):** Sơ đồ thể hiện mũi tên hai chiều trao đổi `Context informations` giữa các nút và Internet.
> - **C (Đúng):** Khớp nguyên văn ghi chú trên Slide 12: `Complex and heterogeneous resources and networks`.
> - **D (Sai):** Mobile Router (`MR`) cho phép chuyển tiếp kết nối linh hoạt qua cả 3G và WiFi chứ không bắt ngắt Internet.

---
### Câu 12
So sánh ba mô hình kiến trúc tổng quan của hệ thống IoT (*Present and Future Architectures of IoT* ở Slide 13 Chương 1), điểm tiến hóa rõ rệt nhất ở mô hình trung gian có `Fog node` so với mô hình `Cloud` tập trung truyền thống là gì?


- [ ] A. Loại bỏ hoàn toàn Cloud khỏi hệ thống và buộc các thiết bị chỉ lưu trữ dữ liệu trên thẻ nhớ SD.
- [x] <span style="color: red;">**B. Các cụm thiết bị cục bộ có thể giao tiếp trực tiếp với nhau và tiền xử lý qua nút sương mù (`Fog node`) trước khi kết nối lên `Cloud`.**</span>
- [ ] C. Mọi cảm biến ở biên phải kết nối điểm-điểm trực tiếp với vệ tinh thay vì qua trạm trung gian.
- [ ] D. Chuyển toàn bộ dịch vụ xác thực và lưu trữ dài hạn xuống từng bóng đèn thông minh.

> **Giải thích:** Theo Slide 13 Chương 1, mô hình giữa bổ sung `Fog node` nằm gần cụm thiết bị để giảm phụ thuộc trực tiếp vào `Cloud`.
> - **A (Sai):** Mô hình vẫn giữ kết nối từ `Fog node` tới `Cloud`, không loại bỏ hoàn toàn điện toán đám mây.
> - **B (Đúng):** Các cụm thiết bị có cơ chế `Communication between each other` và kết nối qua `Fog node` trung gian trước khi lên `Cloud`.
> - **C (Sai):** Cảm biến không kết nối trực tiếp vệ tinh trong kiến trúc Fog.
> - **D (Sai):** Thiết bị biên tài nguyên thấp không đủ khả năng gánh toàn bộ dịch vụ xác thực và lưu trữ dài hạn của Cloud.

---
### Câu 13
Theo sơ đồ "Present and Future Architectures of IoT", kiến trúc tương lai (mô hình thứ ba bên phải) hướng tới xu thế kết nối nào giữa các đối tượng IoT?


- [x] <span style="color: red;">**A. Kết nối ngang hàng/mạng lưới phi tập trung trực tiếp giữa các thiết bị thông minh mà không phụ thuộc điểm nghẽn trung tâm.**</span>
- [ ] B. Tập trung toàn bộ lưu lượng thô về một máy chủ Datacenter duy nhất qua kết nối hữu tuyến.
- [ ] C. Cấm hoàn toàn việc trao đổi dữ liệu giữa hai thiết bị đặt trong cùng một ngôi nhà hoặc phương tiện.
- [ ] D. Chỉ cho phép điện thoại thông minh giao tiếp với thiết bị IoT thông qua cổng USB vật lý.

> **Giải thích:** Mô hình thứ ba bên phải trong Slide 13 Chương 1 biểu diễn mạng lưới kết nối trực tiếp nhiều chiều giữa các đối tượng IoT không qua nút tập trung.
> - **A (Đúng):** Sơ đồ cho thấy các thiết bị (điện thoại, laptop, xe, nhà, đèn, máy bay...) liên kết chéo trực tiếp dạng ngang hàng/phi tập trung.
> - **B (Sai):** Tập trung toàn bộ lưu lượng về một Datacenter là đặc trưng của mô hình tập trung ban đầu, không phải mô hình tương lai.
> - **C (Sai):** Mô hình tương lai khuyến khích thiết bị giao tiếp trực tiếp với nhau thay vì ngăn cấm.
> - **D (Sai):** Kết nối giữa các thiết bị thông minh trong tương lai là kết nối mạng không dây/IP tự động, không phải cắm cáp USB.

---
### Câu 14
Trong sơ đồ kiến trúc phân tầng 4 lớp của hệ thống IoT (Slide 14 Chương 1), bộ ba thành phần `API`, `Web Service` và `Datacenter / Cloud` thuộc về tầng nào?


- [ ] A. Sensing Layer.
- [ ] B. Network Layer.
- [x] <span style="color: red;">**C. Middle-ware Layer.**</span>
- [ ] D. Application Layer.

> **Giải thích:** Theo sơ đồ kiến trúc 4 tầng ở Slide 14 Chương 1, `Middle-ware Layer` nằm giữa `Network Layer` và `Application Layer`.
> - **A (Sai):** `Sensing Layer` chứa các cảm biến và cơ cấu chấp hành như Temperature Sensor, Actuator, Smart Smoke Detection.
> - **B (Sai):** `Network Layer` chứa các thành phần truyền dẫn và định tuyến như Transmission, Internet, WiFi, Routing.
> - **C (Đúng):** Sơ đồ Slide 14 đặt chính xác `API`, `Web Service`, `Datacenter` và `Cloud` bên trong `Middle-ware Layer`.
> - **D (Sai):** `Application Layer` chứa các ứng dụng đầu cuối như Smart Home, Smart Transport, Smart Buildings, Smart Healthcare.

---
### Câu 15
Một thiết bị phát hiện khói thông minh (`Smart Smoke Detection`) kết hợp với cảm biến siêu âm (`Ultrasonic Sensors`) và bộ chấp hành (`Actuator`) đóng vai trò thu nhận tín hiệu và tác động vật lý trong mô hình 4 tầng. Các thành phần này được xếp vào tầng nào?


- [ ] A. Application Layer.
- [ ] B. Middle-ware Layer.
- [ ] C. Network Layer.
- [x] <span style="color: red;">**D. Sensing Layer.**</span>

> **Giải thích:** Theo Slide 14 Chương 1, mọi cảm biến thu thập và thiết bị chấp hành tương tác trực tiếp với môi trường vật lý đều nằm ở tầng dưới cùng.
> - **A (Sai):** `Application Layer` phục vụ người dùng cuối và nghiệp vụ (Smart Home, Smart Healthcare...), không chứa linh kiện cảm biến thô.
> - **B (Sai):** `Middle-ware Layer` xử lý dịch vụ phần mềm trung gian như API, Web Service và Cloud.
> - **C (Sai):** `Network Layer` đảm nhiệm truyền tải và định tuyến gói tin (WiFi, Internet, Routing).
> - **D (Đúng):** Slide 14 xếp trực tiếp `Temperature Sensor`, `Actuator`, `Smart Smoke Detection` và `Ultrasonic Sensors` vào `Sensing Layer`.

---
### Câu 16
Trong 5 nhóm công nghệ cốt lõi xây dựng nên một hệ thống IoT (Mục 1.3 Chương 1), đâu là nhóm chịu trách nhiệm trực tiếp cho việc trích xuất tri thức và phát hiện quy luật từ khối dữ liệu thu thập được?


- [x] <span style="color: red;">**A. Phân tích dữ liệu (`Data Analysis`).**</span>
- [ ] B. Phần cứng (`Hardware`).
- [ ] C. Truyền thông (`Communication`).
- [ ] D. Nền tảng đám mây (`Cloud Platforms`).

> **Giải thích:** Trong 5 nhóm công nghệ IoT ở Slide 15 Chương 1, `Data Analysis` chuyên trách việc phân tích, khai phá dữ liệu thu thập được.
> - **A (Đúng):** `Data Analysis` (Phân tích dữ liệu) xử lý dữ liệu thô để tìm ra quy luật, tri thức và cảnh báo.
> - **B (Sai):** `Hardware` bao gồm máy tính nhúng và các module cảm biến vật lý.
> - **C (Sai):** `Communication` tập trung vào đường truyền và công nghệ kết nối mạng (WiFi, BLE, LTE-A...).
> - **D (Sai):** `Cloud Platforms` cung cấp hạ tầng nền tảng đám mây (AWS, Azure, GCP, BlueMix) để vận hành dịch vụ.

---
### Câu 17
Trong danh sách các máy tính nhúng (`Embedded Computers`) minh họa phần cứng IoT ở Slide 16 Chương 1, nhóm thiết bị nào được giới thiệu gồm đủ cả bo mạch vi điều khiển lẫn máy tính đơn bo (SBC)?


- [ ] A. STM32 Nucleo, Jetson Orin, PIC16F877A, PLC Siemens và FPGA Xilinx.
- [x] <span style="color: red;">**B. BeagleBone Black, Intel Galileo, Arduino Uno, Raspberry Pi và ESP32.**</span>
- [ ] C. ATmega2560, Banana Pi, Micro:bit, Orange Pi và Teensy 4.1.
- [ ] D. LoRa32u4, MSP430, NodeMCU ESP8266, nRF52840 và Jetson Nano.

> **Giải thích:** Slide 16 Chương 1 minh họa đúng 5 bo mạch máy tính nhúng tiêu biểu đại diện cho cả hai dòng vi điều khiển và SBC.
> - **A (Sai):** STM32, PIC16F877A, PLC Siemens hay FPGA Xilinx không xuất hiện trong Slide 16.
> - **B (Đúng):** Khớp đúng 5 thiết bị có ảnh minh họa trên Slide 16: `BeagleBone Black`, `Intel Galileo`, `Arduino Uno`, `Raspberry Pi` và `ESP32`.
> - **C (Sai):** Banana Pi, Micro:bit hay Teensy 4.1 không có trong danh sách phần cứng của slide này.
> - **D (Sai):** MSP430, nRF52840 hay Jetson Nano không nằm trong hình minh họa Slide 16.

---
### Câu 18
Theo tài liệu Chương 1, tại sao cảm biến (`Sensors`) được xem là thành phần quan trọng nhất trong IoT, và một module cảm biến hoàn chỉnh (như ví dụ XBee) thường cấu thành từ ba khối chức năng nào?


- [ ] A. Khối hiển thị LCD, khối giải mã âm thanh và khối cổng mạng Ethernet RJ45.
- [ ] B. Khối tản nhiệt chủ động, khối lưu trữ ổ cứng SSD và khối định tuyến BGP.
- [x] <span style="color: red;">**C. Khối cung cấp/quản lý năng lượng (`energy/power`), khối cảm biến (`sensing`) và khối truyền nhận vô tuyến (`RF module`).**</span>
- [ ] D. Khối chuyển đổi nguồn AC-DC 220V, khối bàn phím ma trận và khối máy chủ web cục bộ.

> **Giải thích:** Theo Slide 17 Chương 1, một module cảm biến IoT điển hình gồm 3 thành phần: cấp nguồn, đo cảm biến và truyền nhận vô tuyến RF.
> - **A (Sai):** Màn hình LCD hay cổng RJ45 không phải cấu phần bắt buộc của một module cảm biến nhỏ gọn.
> - **B (Sai):** Cảm biến IoT thường tiết kiệm năng lượng, không dùng tản nhiệt chủ động hay ổ cứng SSD.
> - **C (Đúng):** Khớp đúng 3 khối nêu tại Slide 17: `energy/power modules`, `sensing modules` và `RF modules` (WiFi, ZigBee, Bluetooth...).
> - **D (Sai):** Nguồn AC-DC 220V hay bàn phím ma trận không phải cấu trúc tiêu chuẩn của node cảm biến.

---
### Câu 19
Trong một bài toán theo dõi chuyển động và định hướng 3 chiều của thiết bị bay không người lái hoặc vòng tay thể thao, nhóm cảm biến nào trong bảng phân loại Slide 18–19 Chương 1 phù hợp nhất để đo đồng thời gia tốc, tốc độ góc xoay và từ trường phương hướng?


- [ ] A. Acoustic sensors, micro flow sensors và gas RFID sensors.
- [ ] B. Humidity sensors, pressure sensors và photoresistors.
- [ ] C. Tilt switch, reed switch và passive buzzer.
- [x] <span style="color: red;">**D. Accelerometers, gyroscopes và magnetometers.**</span>

> **Giải thích:** Theo bảng và vòng tròn phân loại cảm biến ở Slide 18–19 Chương 1, nhóm chuyển động/định hướng gồm gia tốc kế, con quay và từ kế.
> - **A (Sai):** Nhóm này đo âm thanh, vi lưu lượng và khí gas, không đo được góc xoay hay hướng từ trường.
> - **B (Sai):** Nhóm này đo độ ẩm, áp suất không khí và cường độ ánh sáng.
> - **C (Sai):** Công tắc rung (`Tilt`), công tắc từ (`Reed`) và còi (`Buzzer`) không đo được định hướng 3 trục liên tục.
> - **D (Đúng):** `Accelerometers` đo gia tốc, `gyroscopes` đo tốc độ góc xoay và `magnetometers` đo từ trường định hướng.

---
### Câu 20
Khi phân biệt các module cảm biến/chấp hành phòng thí nghiệm (*Laboratory type*, Slide 20 Chương 1), bộ đôi linh kiện nào dùng để đóng cắt tải điện công suất cao (Relay) và phát hiện ngọn lửa/từ trường không tiếp xúc (`Reed Switch` / `Hall`)?


- [x] <span style="color: red;">**A. `Relay` đóng cắt tải; `Flame` phát hiện lửa; `Reed Switch` hoặc `Hall Magnetic` phát hiện từ trường.**</span>
- [ ] B. `Rotary Encoders` đóng cắt tải AC; `Passive Buzzer` đo nhiệt độ; `Photoresistor` đo lưu lượng nước.
- [ ] C. `Tap Module` phát hiện lửa; `Ball Switch` đo nhịp tim; `IR Emission` đóng cắt điện 220V.
- [ ] D. `Joystick` đo áp suất khí quyển; `Heartbeat` tạo ánh sáng RGB; `Shock` đo độ ẩm không khí.

> **Giải thích:** Theo bảng cảm biến phòng thí nghiệm (Laboratory type) ở Slide 20 Chương 1, mỗi module có chức năng vật lý đặc thù.
> - **A (Đúng):** `Relay` là rơ-le đóng cắt tải điện, `Flame` phát hiện tia hồng ngoại từ ngọn lửa, `Reed Switch`/`Hall Magnetic` phát hiện từ trường.
> - **B (Sai):** `Rotary Encoders` đo góc quay/xung cơ học và `Photoresistor` (quang trở) đo ánh sáng, không phải lưu lượng nước.
> - **C (Sai):** `Tap Module` cảm nhận gõ/chấn động và `IR Emission` phát tia hồng ngoại chứ không đóng cắt tải 220V.
> - **D (Sai):** `Joystick` là cần điều khiển và `Heartbeat` đo nhịp tim chứ không tạo ánh sáng RGB.

---
### Câu 21
Theo phân loại thiết bị đeo thông minh (`Wearables IoT`) ở Slide 21–22 Chương 1, cặp phân nhóm nào khớp chính xác giữa vị trí đeo trên cơ thể và dòng thiết bị chiếm tỷ trọng thị trường lớn nhất trong biểu đồ thống kê?


- [ ] A. Vị trí `Torso` (giày, tất) và dòng `Smart Glasses` chiếm 50% thị phần.
- [x] <span style="color: red;">**B. Vị trí `Arm` (đồng hồ, vòng tay, nhẫn) gắn liền với dòng `Activity Trackers` (33%) và `Smart Watches` (25%).**</span>
- [ ] C. Vị trí `Head` (trang sức, vòng cổ) gắn liền với dòng `Healthcare Devices` chiếm 75% thị phần.
- [ ] D. Vị trí `Neck` (mũ bảo hiểm, kính) gắn liền với dòng `Activity Trackers` chiếm 10% thị phần.

> **Giải thích:** Theo Slide 21–22 Chương 1, thiết bị đeo ở tay (`Arm`) chiếm tỷ trọng lớn nhất trong infographic thị trường Wearables.
> - **A (Sai):** Vị trí `Torso` là quần áo/ba lô (không phải giày tất thuộc `Feet`), còn `Smart Glasses` chỉ chiếm 10%.
> - **B (Đúng):** Slide 21 xếp đồng hồ/vòng tay/nhẫn vào vị trí `Arm`, khớp với biểu đồ Slide 22 nơi `Activity Trackers` (33%) và `Smart Watches` (25%) dẫn đầu.
> - **C (Sai):** Vị trí `Head` là mũ/kính, còn `Healthcare Devices` chỉ chiếm 7% chứ không phải 75%.
> - **D (Sai):** Vị trí `Neck` là trang sức/vòng cổ, còn kính thuộc `Head` và `Activity Trackers` chiếm 33%.

---
### Câu 22
Dựa trên sơ đồ tổng quan truyền thông IoT của Postscapes (Slide 23 Chương 1), nhóm công nghệ nào được xếp vào chuẩn mạng `PAN` (Personal Area Network – IEEE 802.15) thay vì `LAN` (802.11) hay `MAN` (802.16)?


- [ ] A. WiMax và LTE Advanced.
- [ ] B. WiFi (802.11) và Ethernet băng rộng.
- [x] <span style="color: red;">**C. Bluetooth, ZigBee, Z-Wave, 6LoWPAN, UWB và RFID/NFC.**</span>
- [ ] D. Chỉ duy nhất mạng vệ tinh InterPlanetary Network.

> **Giải thích:** Theo chú thích chuẩn IEEE góc dưới phải của sơ đồ Postscapes (Slide 23 Chương 1), chuẩn `802.15` ứng với mạng cá nhân `PAN`.
> - **A (Sai):** `WiMax` thuộc chuẩn `MAN` (802.16), còn `LTE Advanced` thuộc nhóm mạng diện rộng di động `WAN`.
> - **B (Sai):** `WiFi` thuộc chuẩn `LAN` (802.11), còn Ethernet là kết nối mạng cục bộ có dây.
> - **C (Đúng):** Sơ đồ Slide 23 nối dải `Bluetooth, UWB, Z-Wave, ZigBee, 6LoWPAN, NFC, ANT, RFID` trực tiếp với nhánh `PAN (802.15)`.
> - **D (Sai):** InterPlanetary Network là khái niệm mạng không gian tầm siêu xa, không thuộc mạng cá nhân `PAN`.

---
### Câu 23
Khi phân tích hình ảnh giao điểm `IoT – Big Data – Analytics` (Slide 26 Chương 1), quy trình phân tích dữ liệu IoT (`Data Analytic`) vận hành theo luồng tương tác hai chiều nào?


- [ ] A. Dữ liệu từ Data Monitoring Applications được tạo ra trước rồi gửi ngược xuống cảm biến để lưu vào EEPROM.
- [ ] B. Cảm biến tự chạy thuật toán Big Data độc lập và xóa sạch dữ liệu ngay sau khi đo mà không gửi đi đâu.
- [x] <span style="color: red;">**C. Dữ liệu từ cảm biến thiết bị IoT được chuyển tới hệ thống Data Analytic xử lý, kết nối hai chiều với các ứng dụng giám sát (`Data Monitoring Applications`).**</span>
- [ ] D. Chỉ sử dụng bảng tính thủ công để nhập số liệu từ màn hình thiết bị thay vì thu thập tự động.

> **Giải thích:** Theo Slide 26 Chương 1, hệ thống phân tích dữ liệu là cầu nối xử lý hai chiều giữa dữ liệu cảm biến IoT và ứng dụng giám sát.
> - **A (Sai):** Dữ liệu đo đạc phát sinh từ cảm biến hiện trường trước chứ không xuất phát từ ứng dụng giám sát.
> - **B (Sai):** Cảm biến không đủ tài nguyên tự chạy toàn bộ hệ thống Big Data hay xóa dữ liệu trước khi gửi.
> - **C (Đúng):** Sơ đồ Slide 26 biểu diễn mũi tên hai chiều từ `Sensors data from IoT device` ↔ `Data Analytic` ↔ `Data Monitoring Applications` tại giao điểm IoT–Big Data–Analytics.
> - **D (Sai):** IoT thu thập dữ liệu tự động từ thiết bị chứ không nhập liệu thủ công vào bảng tính.

---
### Câu 24
Bốn nền tảng dịch vụ đám mây IoT (`IoT Cloud Platforms`) tiêu biểu được giới thiệu trực tiếp ở Slide 27 Chương 1 (và nhắc lại ở Chương 2) bao gồm những cái tên nào?


- [ ] A. Oracle Cloud, Alibaba Cloud, DigitalOcean và Heroku.
- [ ] B. Salesforce IoT, SAP Hana, Tencent Cloud và Vercel.
- [ ] C. OpenStack, Proxmox, Cloudflare Workers và Firebase.
- [x] <span style="color: red;">**D. IBM BlueMix, AWS IoT, Google Cloud IoT và Azure IoT.**</span>

> **Giải thích:** Theo Slide 27 Chương 1 (và Slide 36 Chương 2), tài liệu liệt kê đúng 4 nền tảng đám mây IoT tiêu biểu.
> - **A (Sai):** DigitalOcean hay Heroku là nền tảng hạ tầng/PaaS web tổng quát, không nằm trong danh sách Slide 27.
> - **B (Sai):** Salesforce IoT, SAP Hana hay Vercel không được liệt kê trong Slide 27.
> - **C (Sai):** OpenStack hay Proxmox là phần mềm ảo hóa/cloud riêng, không nằm trong 4 biểu tượng đám mây ở Slide 27.
> - **D (Đúng):** Khớp chính xác 4 nền tảng trên Slide 27: `IBM BlueMix`, `AWS IoT`, `Google Cloud IoT` và `Azure IoT`.

---
### Câu 25
Trong bản đồ ứng dụng đô thị thông minh (Slide 28 Chương 1), giải pháp thu thập thông tin trực tiếp từ `CanBus` trên phương tiện để gửi cảnh báo thời gian thực khi xảy ra sự cố khẩn cấp hoặc tư vấn cho tài xế thuộc nhóm ứng dụng nào?


- [x] <span style="color: red;">**A. Vehicle Auto-diagnosis (Tự chẩn đoán phương tiện).**</span>
- [ ] B. Structural Health (Giám sát kết cấu công trình).
- [ ] C. Electromagnetic Levels (Đo mức bức xạ điện từ).
- [ ] D. Quality of Shipment Conditions (Giám sát điều kiện vận chuyển hàng hóa).

> **Giải thích:** Trong bản đồ thành phố thông minh ở Slide 28 Chương 1, nhãn góc phải phía dưới mô tả rõ ứng dụng đọc dữ liệu `CanBus` trên xe.
> - **A (Đúng):** Slide 28 định nghĩa `Vehicle Auto-diagnosis` là thu thập thông tin từ `CanBus` để cảnh báo khẩn cấp thời gian thực hoặc tư vấn tài xế.
> - **B (Sai):** `Structural Health` giám sát độ rung và tình trạng vật liệu của cầu, tòa nhà và công trình lịch sử.
> - **C (Sai):** `Electromagnetic Levels` đo năng lượng bức xạ từ trạm thu phát di động và router WiFi.
> - **D (Sai):** `Quality of Shipment Conditions` giám sát rung lắc, va đập và chuỗi lạnh khi vận chuyển hàng hóa.

---
### Câu 26
Trong mô hình `Smart Retail` kết hợp chuỗi cung ứng (Slide 31 Chương 1), ngoài các cổng `IoT Gateway (MQ Broker)` và phần mềm POS thời gian thực, công nghệ nào được tích hợp để quản lý `SKU QR Code` và `Smart Contract` giữa Nhà sản xuất – Trung tâm phân phối – Cửa hàng bán lẻ?


- [ ] A. Mạng nơ-ron tích chập (CNN) cục bộ trên thẻ giá giấy.
- [x] <span style="color: red;">**B. Công nghệ Blockchain.**</span>
- [ ] C. Giao thức truyền tải tệp FTP không mã hóa.
- [ ] D. Công nghệ thực tế ảo tăng cường (AR) trên kệ hàng.

> **Giải thích:** Sơ đồ Smart Retail ở Slide 31 Chương 1 kết hợp IoT Gateway với `Smart Contract` và `SKU QR Code` trên nền tảng sổ cái phân tán.
> - **A (Sai):** Mạng CNN xử lý thị giác máy tính không thực thi hợp đồng thông minh chuỗi cung ứng.
> - **B (Đúng):** Cả mục (2) `SKU QR Code (Block Chain)` và mục (3) `Smart Contract for Supply Chain (Block Chain)` đều chỉ rõ công nghệ `Blockchain`.
> - **C (Sai):** FTP là giao thức truyền tệp cũ không bảo mật, không có cơ chế hợp đồng thông minh.
> - **D (Sai):** Thực tế ảo tăng cường (AR) không xuất hiện trong sơ đồ kiến trúc chuỗi cung ứng bán lẻ Slide 31.

---
### Câu 27
Trong kịch bản mua sắm tự động gồm 4 bước minh họa bằng thẻ gắn trên hàng hóa và quần áo (Slide 33 Chương 1), khi khách hàng lấy một chai chất tẩy rửa ra khỏi kệ hàng (bước 3), hệ thống IoT thực hiện hành động thông minh nào?


- [ ] A. Khóa cửa ra vào cửa hàng và yêu cầu nhân viên bảo vệ kiểm tra hóa đơn giấy.
- [ ] B. Xóa toàn bộ thông tin thẻ tín dụng của khách hàng khỏi máy chủ cửa hàng.
- [x] <span style="color: red;">**C. Đầu đọc tại kệ nhận biết món hàng đã được lấy đi, tự động thông báo cho nhân viên bổ sung hàng mới lên kệ.**</span>
- [ ] D. Yêu cầu khách hàng tự quét mã vạch bằng ứng dụng ngân hàng trước khi bỏ vào giỏ.

> **Giải thích:** Theo kịch bản mua sắm 4 bước minh họa ở Slide 33 Chương 1, bước (3) mô tả phản ứng của kệ hàng thông minh khi sản phẩm được nhấc ra.
> - **A (Sai):** Hệ thống không khóa cửa hay bắt kiểm tra hóa đơn giấy vì việc thanh toán ở bước (4) diễn ra tự động.
> - **B (Sai):** Thông tin thanh toán chỉ được xử lý ở bước (4) qua microchip thẻ tín dụng tại quầy thu ngân.
> - **C (Đúng):** Đúng với mô tả bước (3): đầu đọc tại kệ phát hiện hàng được lấy đi và báo nhân viên châm thêm hàng mới.
> - **D (Sai):** Kịch bản dùng thẻ gắn sẵn trên sản phẩm và đầu đọc tự động, không yêu cầu khách tự quét mã vạch.

---
### Câu 28
Theo sơ đồ chuỗi giá trị `Transportation` của Raymond James (Slide 38 Chương 1), sau khi thu thập các thuộc tính trọng yếu (`Location, Vehicle Metrics, Driver Behavior, Hours & Miles Driven`) và truyền về `Secure data centers`, bước cuối cùng (`Information`) tạo ra giá trị gì?


- [ ] A. Lưu trữ thô dữ liệu nhị phân trên thẻ nhớ của xe tải mà không cần hiển thị.
- [ ] B. Tự động ngắt động cơ xe ngay khi xe di chuyển ra khỏi vùng phủ sóng WiFi.
- [ ] C. Phát sóng quảng cáo âm thanh trực tiếp qua loa ngoài của xe buýt.
- [x] <span style="color: red;">**D. Cung cấp báo cáo và phân tích trực quan có thể truy cập qua thiết bị web và di động.**</span>

> **Giải thích:** Theo sơ đồ 6 bước `Transportation` ở Slide 38 Chương 1, bước cuối `Information` chuyển dữ liệu đã xử lý thành báo cáo phục vụ người quản lý.
> - **A (Sai):** Dữ liệu được truyền qua vệ tinh/mạng về trung tâm dữ liệu bảo mật chứ không giữ thô trên thẻ nhớ xe.
> - **B (Sai):** Sơ đồ không mô tả tính năng tự động tắt động cơ khi mất sóng WiFi.
> - **C (Sai):** Mục tiêu của hệ thống vận tải là phân tích đội xe, không phải phát quảng cáo âm thanh.
> - **D (Đúng):** Khớp nguyên văn chú thích dưới bước `Information`: báo cáo và phân tích truy cập được qua thiết bị web và di động.

---
### Câu 29
Trong nhóm sản phẩm IoT thương mại (Slide 40–42 Chương 1), sản phẩm `Netatmo Weather Station` và thùng rác thông minh `BigBelly` giải quyết lần lượt hai bài toán thực tế nào?


- [x] <span style="color: red;">**A. Netatmo đo nhiệt độ, độ ẩm tương đối và nồng độ CO2 trong nhà; BigBelly cảnh báo khi thùng rác đầy để tối ưu lộ trình thu gom.**</span>
- [ ] B. Netatmo đo đường huyết từ xa qua mạng di động; BigBelly điều khiển bóng đèn đổi màu theo ảnh chụp.
- [ ] C. Netatmo theo dõi chu kỳ giấc ngủ ban đêm; BigBelly đếm số lượng trứng còn lại trong tủ lạnh.
- [ ] D. Netatmo điều khiển nồi nấu chậm từ xa; BigBelly tự động pha dung dịch dinh dưỡng cho cây thủy canh.

> **Giải thích:** Theo thông tin sản phẩm trên Slide 41–42 Chương 1, `Netatmo` là trạm thời tiết trong nhà còn `BigBelly` là thùng rác thông minh.
> - **A (Đúng):** Slide 41 ghi rõ Netatmo đo nhiệt độ, độ ẩm tương đối và CO2 trong nhà; Slide 42 ghi BigBelly cảnh báo khi cần đổ rác.
> - **B (Sai):** Đo đường huyết là sản phẩm `Telcare` (Slide 40), còn đổi màu đèn là `Smart Lighting` (Philips Hue, Slide 41).
> - **C (Sai):** Theo dõi giấc ngủ là `Withings Aura` (Slide 41), còn đếm trứng là `Egg Minder` (Slide 40).
> - **D (Sai):** Nồi nấu chậm là `WeMo Smart Slow Cooker` (Slide 42), còn thủy canh là `Niwa` (Slide 40).

---
### Câu 30
Theo tổng kết ở Slide 43 Chương 1, đâu là tập hợp đầy đủ nhất các thách thức vĩ mô và kỹ thuật đang cản trở sự phát triển của IoT?


- [ ] A. Giá thành linh kiện bán dẫn ngày càng đắt đỏ và sự khan hiếm tuyệt đối địa chỉ IPv6 trên toàn cầu.
- [x] <span style="color: red;">**B. Quá nhiều chuẩn công nghệ khác nhau, chính phủ khó quản trị tốc độ đổi mới quá nhanh, rủi ro quyền riêng tư/bảo mật, thiếu cơ quan điều hành chung và dễ bị tấn công qua Internet.**</span>
- [ ] C. Cảm biến không thể đo các đại lượng vật lý ngoài trời và tốc độ xử lý của điện toán đám mây chậm hơn vi điều khiển 8-bit.
- [ ] D. Thiếu hụt hoàn toàn các ngôn ngữ lập trình bậc cao và không có nền tảng đám mây thương mại nào hỗ trợ kết nối thiết bị.

> **Giải thích:** Slide 43 Chương 1 liệt kê đủ 5 thách thức lớn nhất về chuẩn hóa, quản trị nhà nước, quyền riêng tư và an ninh mạng của IoT.
> - **A (Sai):** Giá linh kiện bán dẫn ngày càng tối ưu và IPv6 có không gian địa chỉ cực lớn chứ không khan hiếm.
> - **B (Đúng):** Tổng hợp chính xác cả 5 gạch đầu dòng trên Slide 43 Chương 1.
> - **C (Sai):** Cảm biến IoT đo được đa dạng môi trường ngoài trời và đám mây mạnh hơn rất nhiều so với vi điều khiển 8-bit.
> - **D (Sai):** Hiện có rất nhiều ngôn ngữ (C/C++, Python, Java) và nền tảng đám mây hỗ trợ IoT.

---
### Câu 31
Khi triển khai một hệ thống IoT quy mô lớn theo mô hình 4 tầng ở Chương 2 (Slide 5), kỹ sư cần đặt các thành phần `API`, `Web Service` và `Datacenter` ở tầng nào để tách biệt logic tích hợp dịch vụ khỏi hạ tầng truyền dẫn `Routing` và `WiFi`?


- [ ] A. Tầng Sensing Layer.
- [ ] B. Tầng Network Layer.
- [x] <span style="color: red;">**C. Tầng Middle-ware Layer.**</span>
- [ ] D. Tầng Application Layer.

> **Giải thích:** Theo sơ đồ kiến trúc 4 tầng ở Slide 5 Chương 2, phần mềm dịch vụ trung gian tách biệt lớp ứng dụng với lớp truyền dẫn mạng nằm ở `Middle-ware Layer`.
> - **A (Sai):** `Sensing Layer` chỉ chứa các phần tử vật lý như cảm biến nhiệt độ, khói, siêu âm và bộ chấp hành.
> - **B (Sai):** `Network Layer` chứa các thành phần truyền dẫn và định tuyến (`Transmission, Internet, WiFi, Routing`).
> - **C (Đúng):** Các thành phần `API`, `Web Service`, `Datacenter` và `Cloud` thuộc đúng `Middle-ware Layer` trên Slide 5.
> - **D (Sai):** `Application Layer` là tầng trên cùng dành cho các bài toán nghiệp vụ (Smart Home, Smart Transport...).

---
### Câu 32
Quan sát kiến trúc nền tảng IoT minh họa bằng sơ đồ `AerCloud` (Slide 14 Chương 2), sự khác biệt về hướng luồng dữ liệu giữa nhánh đi qua `Rules Engine` và nhánh đi qua `Storage` tới lớp `Application` là gì?


- [ ] A. Rules Engine chỉ nhận dữ liệu qua Bluetooth, còn Storage chỉ nhận dữ liệu qua ZigBee.
- [x] <span style="color: red;">**B. Rules Engine chủ động đẩy dữ liệu/cảnh báo sang ứng dụng (`Data Push`), trong khi Storage phục vụ ứng dụng chủ động truy vấn kéo dữ liệu về (`Data Pull`).**</span>
- [ ] C. Cả Rules Engine và Storage đều chỉ hoạt động khi thiết bị sử dụng giao thức XMPP trên cổng 80.
- [ ] D. Storage trực tiếp điều khiển cảm biến ở tầng vật lý mà không cần thông qua kết nối mạng.

> **Giải thích:** Sơ đồ `AerCloud` ở Slide 14 Chương 2 phân tách rõ hai cơ chế đưa dữ liệu lên `Application`: đẩy chủ động từ `Rules Engine` và kéo theo truy vấn từ `Storage`.
> - **A (Sai):** Nhánh `Any Connectivity` tiếp nhận cả mạng di động, WiFi và gateway vào chung các giao thức REST API/MQTT/CoAP/Custom.
> - **B (Đúng):** Mũi tên trên sơ đồ ghi rõ `Rules Engine → Data Push → Application` và `Application → Data Pull → Storage`.
> - **C (Sai):** Sơ đồ AerCloud hỗ trợ REST API, MQTT, CoAP và Custom chứ không giới hạn vào XMPP cổng 80.
> - **D (Sai):** `Storage` nằm ở phần nền tảng đám mây trung tâm để lưu trữ dữ liệu, không điều khiển trực tiếp phần cứng vật lý.

---
### Câu 33
Trong mô hình kiến trúc kết hợp `Fog node` ở Chương 2 (Slide 4), lợi ích trực tiếp nhất của việc đặt nút `Fog` giữa cụm thiết bị (`Communication between each other`) và `Cloud` là gì?


- [ ] A. Bắt buộc mọi thiết bị biên phải truyền thẳng toàn bộ dữ liệu thô qua mạng vệ tinh lên Cloud.
- [ ] B. Loại bỏ hoàn toàn khả năng giao tiếp ngang hàng giữa các thiết bị trong cùng cụm cục bộ.
- [x] <span style="color: red;">**C. Xử lý trung gian gần nguồn dữ liệu cho các cụm thiết bị, giảm tải và giảm độ trễ so với mô hình phụ thuộc hoàn toàn vào Cloud.**</span>
- [ ] D. Thay thế hoàn toàn giao thức TCP/IP bằng tín hiệu tương tự trên đường dây điện thoại cố định.

> **Giải thích:** Theo Slide 4 Chương 2, việc bổ sung `Fog node` giúp tiền xử lý cục bộ cho các nhóm thiết bị giao tiếp gần nhau trước khi đưa lên `Cloud`.
> - **A (Sai):** Kiến trúc Fog giúp lọc và xử lý bớt dữ liệu tại biên chứ không đẩy toàn bộ dữ liệu thô qua vệ tinh.
> - **B (Sai):** Trong mô hình Fog ở Slide 4, các cụm thiết bị vẫn có kết nối `Communication between each other`.
> - **C (Đúng):** Nút sương mù (`Fog node`) đặt gần thiết bị giúp giảm băng thông đẩy lên Cloud và giảm độ trễ phản hồi.
> - **D (Sai):** IoT vẫn sử dụng hạ tầng TCP/IP chứ không quay về đường dây điện thoại analog.

---
### Câu 34
Theo thông số kỹ thuật trình bày ở Slide 8 Chương 2, công nghệ nhận dạng qua tần số vô tuyến `RFID` hoạt động trên nhiều dải tần từ LF, HF, UHF đến Microwave với tầm hoạt động tối đa lên tới bao nhiêu?


- [x] <span style="color: red;">**A. Từ 10 cm đến 200 m.**</span>
- [ ] B. Chỉ dưới 0.2 m (20 cm).
- [ ] C. Từ 1 km đến 15 km ngoài trời.
- [ ] D. Cố định đúng 10 m trong mọi dải tần.

> **Giải thích:** Theo thông số `RFID` ở Slide 8 Chương 2, khoảng cách đọc thẻ trải rộng tùy theo dải tần và loại thẻ.
> - **A (Đúng):** Slide 8 ghi chính xác tầm hoạt động (`Range`) của RFID là từ `10 cm đến 200 m`.
> - **B (Sai):** Dưới `0.2 m` là thông số phạm vi của `NFC` (Slide 9), không phải giới hạn tối đa của RFID.
> - **C (Sai):** 1 km đến 15 km là tầm của mạng di động/LPWAN, vượt xa thông số RFID trong bài giảng.
> - **D (Sai):** Tầm đọc RFID thay đổi rất lớn giữa các dải tần LF, HF, UHF và Microwave chứ không cố định 10 m.

---
### Câu 35
Một hệ thống kiểm soát ra vào tòa nhà và thu phí đường bộ không dừng (`Road tolls, Building Access, Inventory`) sử dụng công nghệ RFID. Nếu thiết bị được triển khai tại Bắc Mỹ (`North America`) ở dải tần UHF, dải tần chuẩn theo Slide 8 Chương 2 là bao nhiêu (và khác với dải tần UHF ở Châu Âu)?


- [ ] A. Bắc Mỹ dùng 13.56 MHz, Châu Âu dùng 2.4 GHz.
- [ ] B. Bắc Mỹ dùng 865–868 MHz, Châu Âu dùng 902–928 MHz.
- [x] <span style="color: red;">**C. Bắc Mỹ dùng 902–928 MHz, còn Châu Âu dùng 865–868 MHz (bên cạnh 433 MHz).**</span>
- [ ] D. Cả Bắc Mỹ và Châu Âu đều chỉ dùng duy nhất dải LF 120–150 kHz cho UHF.

> **Giải thích:** Theo Slide 8 Chương 2, dải tần `UHF` của RFID được phân bổ khác nhau theo quy định vô tuyến giữa Châu Âu và Bắc Mỹ.
> - **A (Sai):** `13.56 MHz` là dải tần HF (không phải UHF), còn `2.4 GHz` thuộc dải Microwave/Bluetooth/WiFi.
> - **B (Sai):** Phương án này đảo ngược hai dải tần UHF chuẩn giữa Châu Âu và Bắc Mỹ.
> - **C (Đúng):** Slide 8 ghi rõ UHF gồm `433 MHz`, `865–868 MHz (Europe)` và `902–928 MHz (North America)`.
> - **D (Sai):** Dải `120–150 kHz` là dải tần thấp (`LF`), không phải dải siêu cao tần (`UHF`).

---
### Câu 36
So sánh hai công nghệ không dây tầm ngắn `NFC` và `RFID` dựa trên dữ liệu Slide 8–9 Chương 2, nhận định nào sau đây chính xác nhất?


- [ ] A. NFC hoạt động ở tần số 2.4 GHz giống Bluetooth, còn RFID không có dải tần 13.56 MHz.
- [ ] B. NFC có tầm phủ sóng xa tới 100 m nên dùng cho thu phí cao tốc, còn RFID chỉ dùng dưới 0.2 m.
- [ ] C. Cả NFC và RFID đều không thể sử dụng cho bài toán kiểm soát truy cập (`Access Control`).
- [x] <span style="color: red;">**D. NFC dùng chung tần số 13.56 MHz với dải HF của RFID nhưng giới hạn tầm hoạt động dưới 0.2 m, phù hợp cho ví thông minh và thẻ chạm.**</span>

> **Giải thích:** Đối chiếu Slide 8 (`RFID`) và Slide 9 (`NFC`) Chương 2 cho thấy NFC dùng chung tần số HF 13.56 MHz nhưng tầm đọc cực ngắn.
> - **A (Sai):** NFC hoạt động ở `13.56 MHz` (không phải 2.4 GHz), và RFID có dải HF `13.56 MHz`.
> - **B (Sai):** Tầm phủ sóng `1–100 m` thuộc về Bluetooth/WiFi/RFID tầm xa, còn NFC chỉ hoạt động dưới `0.2 m`.
> - **C (Sai):** Cả hai Slide 8 và Slide 9 đều liệt kê `Access Control` / `Building Access` trong ví dụ ứng dụng.
> - **D (Đúng):** Khớp chính xác thông số Slide 8–9: NFC dùng `13.56 MHz`, `Range < 0.2 m`, phù hợp ví thông minh, thẻ chạm và kiểm soát ra vào.

---
### Câu 37
Khi lựa chọn công nghệ kết nối cho thiết bị theo dõi thể thao (`fitness trackers`) và tai nghe rảnh tay (`hands-free headsets`) cần phạm vi kết nối 1–100 m và tiêu thụ năng lượng thấp (Slide 7 & 10 Chương 2), thông số kỹ thuật chuẩn của `Bluetooth` là gì?


- [ ] A. Băng tần 13.56 MHz, tốc độ cố định 9.6 kbps.
- [x] <span style="color: red;">**B. Băng tần 2.4 GHz, phạm vi hoạt động từ 1 m đến 100 m.**</span>
- [ ] C. Băng tần 850 MHz / 1.9 GHz, phạm vi dưới 0.2 m.
- [ ] D. Băng tần 4.9/5.0 GHz, bắt buộc sử dụng bộ định tuyến WiMax.

> **Giải thích:** Theo Slide 10 Chương 2, `Bluetooth` hoạt động ở băng tần phổ biến 2.4 GHz cho thiết bị cá nhân tầm ngắn–trung bình.
> - **A (Sai):** `13.56 MHz` là tần số của NFC/RFID HF, còn `9.6 kbps` là tốc độ của GSM trong Slide 12.
> - **B (Đúng):** Slide 10 ghi chính xác `Frequency: 2.4 GHz`, `Range: 1–100 m`, ví dụ gồm headsets, key dongles và fitness trackers.
> - **C (Sai):** `850 MHz / 1.9 GHz` là băng tần GSM tại Mỹ, còn `< 0.2 m` là phạm vi của NFC.
> - **D (Sai):** `4.9/5.0 GHz` thuộc WiFi và Bluetooth kết nối trực tiếp thiết bị không cần bộ định tuyến WiMax.

---
### Câu 38
Theo Slide 11 Chương 2, ngoài hai băng tần phổ biến 2.4 GHz và 4.9/5.0 GHz, công nghệ `WiFi` còn được liệt kê hoạt động trên băng tần nào và tầm phủ sóng thông thường là bao nhiêu?


- [x] <span style="color: red;">**A. Băng tần 3.6 GHz; phạm vi thông thường tới 100 m nhưng có thể mở rộng thêm.**</span>
- [ ] B. Băng tần 120–150 kHz; phạm vi cố định tối đa 10 cm.
- [ ] C. Băng tần 433 MHz; phạm vi tối đa dưới 0.2 m.
- [ ] D. Băng tần 865–868 MHz; phạm vi tối đa đúng 10 m không thể mở rộng.

> **Giải thích:** Theo thông số `WiFi` ở Slide 11 Chương 2, ngoài 2.4 GHz và 4.9/5.0 GHz còn có băng tần 3.6 GHz.
> - **A (Đúng):** Khớp nguyên văn Slide 11: băng tần `2.4 GHz, 3.6 GHz và 4.9/5.0 GHz`; tầm phủ thông thường tới `100 m` nhưng có thể mở rộng.
> - **B (Sai):** `120–150 kHz` và `10 cm` là thông số của RFID dải LF.
> - **C (Sai):** `433 MHz` thuộc RFID UHF, còn `< 0.2 m` là phạm vi của NFC.
> - **D (Sai):** `865–868 MHz` là băng tần RFID UHF Châu Âu, không phải băng tần chuẩn của WiFi.

---
### Câu 39
Một doanh nghiệp triển khai đồng hồ đo thông minh (`smart meter`) và theo dõi tài sản (`asset tracking`) sử dụng mạng di động `GSM` ở cả thị trường Châu Âu và Mỹ. Theo Slide 12 Chương 2, tốc độ truyền dữ liệu và các băng tần GSM tương ứng của hai khu vực này là gì?


- [ ] A. Tốc độ 100 Mbps; Châu Âu dùng 2.4 GHz, Mỹ dùng 5.0 GHz.
- [ ] B. Tốc độ 1 Mbps; Châu Âu dùng 850 MHz & 1.9 GHz, Mỹ dùng 900 MHz & 1.8 GHz.
- [x] <span style="color: red;">**C. Tốc độ 9.6 kbps; Châu Âu dùng 900 MHz & 1.8 GHz, Mỹ dùng 850 MHz & 1.9 GHz.**</span>
- [ ] D. Tốc độ 250 kbps; cả Châu Âu và Mỹ đều dùng duy nhất 13.56 MHz.

> **Giải thích:** Theo Slide 12 Chương 2, chuẩn di động `GSM` có tốc độ truyền cơ bản thấp (9.6 kbps) và khác băng tần giữa Châu Âu với Mỹ.
> - **A (Sai):** `100 Mbps` và `2.4/5.0 GHz` là thông số của WiFi tốc độ cao, không phải GSM trên Slide 12.
> - **B (Sai):** Phương án này đảo ngược hai cặp băng tần GSM giữa Châu Âu và Mỹ.
> - **C (Đúng):** Slide 12 ghi rõ `Data Rate: 9.6 kbps`; `Europe: 900 MHz & 1.8 GHz`; `US: 1.9 GHz & 850 MHz`.
> - **D (Sai):** `13.56 MHz` là tần số của NFC/RFID HF chứ không phải mạng di động GSM.

---
### Câu 40
Theo Slide 13 Chương 2, trong danh sách các công nghệ truyền thông IoT bổ sung (`3G, 4G LTE, ANT, Dash7, Ethernet, GPRS, PLC/Powerline, QR/EPC, WiMax, X-10, 802.15.4, Z-Wave, Zigbee`), bộ giao thức nào đóng vai trò là mạng xương sống (`Backbone`)?


- [ ] A. Zigbee, Z-Wave, ANT và Dash7.
- [ ] B. X-10, PLC/Powerline và EPC.
- [ ] C. RFID, NFC và Bluetooth Low Energy.
- [x] <span style="color: red;">**D. IPv4, IPv6 và TCP/UDP.**</span>

> **Giải thích:** Góc phải của Slide 13 Chương 2 ghi rõ các giao thức nền xương sống (`Backbone`) kết nối mạng IoT.
> - **A (Sai):** Zigbee, Z-Wave, ANT và Dash7 là các công nghệ truyền thông vô tuyến chặng truy cập, không phải backbone Internet.
> - **B (Sai):** X-10, PLC/Powerline và EPC thuộc nhóm công nghệ bổ sung ở cột bên trái Slide 13.
> - **C (Sai):** RFID, NFC và BLE là công nghệ kết nối tầm gần/cá nhân.
> - **D (Đúng):** Slide 13 ghi chính xác `Backbone: IPv4, IPv6, TCP/UDP`.

---
### Câu 41
Dựa vào bảng so sánh 4 giao thức truyền thông tầng ứng dụng ở Slide 16 Chương 2 (`CoAP`, `MQTT`, `RESTful HTTP`, `XMPP`), giao thức nào sử dụng mô hình `Client-Server` nhưng lại chạy trên giao thức nền `UDP` và đóng gói dữ liệu dạng `Nhị phân`?


- [x] <span style="color: red;">**A. CoAP (Constrained Application Protocol).**</span>
- [ ] B. MQTT (Message Queue Telemetry Transport).
- [ ] C. RESTful HTTP.
- [ ] D. XMPP (Extensible Messaging and Presence Protocol).

> **Giải thích:** Theo bảng so sánh ở Slide 16 Chương 2, chỉ có một giao thức trong 4 giao thức ứng dụng chạy trên giao thức nền `UDP`.
> - **A (Đúng):** `CoAP` dùng mô hình `Client-Server (Yêu cầu/Phản hồi)`, chạy trên `UDP`, rất nhẹ và định dạng dữ liệu `Nhị phân`.
> - **B (Sai):** `MQTT` dùng mô hình `Publish/Subscribe` và chạy trên `TCP`.
> - **C (Sai):** `RESTful HTTP` chạy trên `TCP`, độ nặng `Nặng` và thường dùng `JSON, XML`.
> - **D (Sai):** `XMPP` dùng mô hình `Nhắn tin/Hiện diện`, chạy trên `TCP` và dùng định dạng `XML`.

---
### Câu 42
Một hệ thống cảm biến công nghiệp chạy pin có tài nguyên vi điều khiển cực kỳ hạn chế (RAM/Flash rất nhỏ), cần mô hình Yêu cầu/Phản hồi nhẹ nhất có thể, không cần duy trì kết nối TCP tốn overhead. Theo bảng so sánh Slide 16 Chương 2, lựa chọn tối ưu nhất là gì?


- [ ] A. RESTful HTTP vì định dạng JSON/XML nhẹ hơn nhị phân.
- [x] <span style="color: red;">**B. CoAP vì chạy trên UDP, độ nặng "Rất nhẹ", định dạng nhị phân và tối ưu cho thiết bị tài nguyên rất hạn chế.**</span>
- [ ] C. XMPP vì sử dụng XML nên tiết kiệm băng thông nhất trên mạng cảm biến.
- [ ] D. MQTT vì chạy trên UDP và hoạt động theo mô hình Client-Server.

> **Giải thích:** Bảng Slide 16 Chương 2 chỉ rõ giao thức chuyên biệt cho thiết bị IoT tài nguyên rất hạn chế với mô hình Yêu cầu/Phản hồi.
> - **A (Sai):** HTTP được đánh giá là `Nặng` và chạy trên TCP, không tối ưu cho vi điều khiển tài nguyên rất hạn chế.
> - **B (Đúng):** `CoAP` chạy trên `UDP` không tốn chi phí thiết lập phiên TCP, rất nhẹ, đóng gói nhị phân và hướng tới thiết bị tài nguyên rất hạn chế.
> - **C (Sai):** `XMPP` dùng `XML` khá rườm rà và có độ nặng `Tương đối nặng`.
> - **D (Sai):** `MQTT` chạy trên `TCP` và dùng mô hình `Publish/Subscribe`, không phải UDP hay Client-Server.

---
### Câu 43
So sánh `RESTful HTTP` và `XMPP` theo đúng các tiêu chí trong bảng tổng hợp Slide 16 Chương 2, điểm khác biệt chính xác giữa hai giao thức này nằm ở đâu?


- [ ] A. HTTP chạy trên UDP còn XMPP chạy trên TCP.
- [ ] B. HTTP dùng định dạng nhị phân thuần túy còn XMPP dùng định dạng JSON.
- [x] <span style="color: red;">**C. HTTP theo mô hình Client-Server (thường dùng JSON, XML; độ nặng "Nặng") cho Web APIs, còn XMPP theo mô hình Nhắn tin/Hiện diện (XML; "Tương đối nặng") cho Chat/nhắn tin thời gian thực.**</span>
- [ ] D. HTTP chuyên dùng cho nhắn tin hiện diện còn XMPP chuyên dùng cho thiết bị tài nguyên rất hạn chế.

> **Giải thích:** Đối chiếu hai cột `RESTful HTTP` và `XMPP` trong bảng Slide 16 Chương 2 về mô hình, độ nặng, định dạng và ứng dụng.
> - **A (Sai):** Trong bảng Slide 16, cả `RESTful HTTP` và `XMPP` đều dùng giao thức nền `TCP`.
> - **B (Sai):** HTTP thường dùng `JSON, XML` (không phải nhị phân thuần túy), còn XMPP dùng `XML` (không phải JSON).
> - **C (Đúng):** Khớp chính xác 4 dòng tiêu chí của bảng Slide 16 giữa `RESTful HTTP` và `XMPP`.
> - **D (Sai):** Nhắn tin/Hiện diện là của `XMPP`, còn thiết bị tài nguyên rất hạn chế là ứng dụng chính của `CoAP`.

---
### Câu 44
Khi phân tích tiêu chí "Định dạng dữ liệu" của 4 giao thức ở Slide 16 Chương 2, tại sao `MQTT` được đánh giá là `Nhị phân (linh hoạt)` trong khi `CoAP` là `Nhị phân` và `XMPP` gắn chặt với `XML`?


- [ ] A. Vì MQTT bắt buộc mọi payload phải chuyển thành thẻ XML trước khi gửi qua Broker.
- [ ] B. Vì MQTT chỉ cho phép truyền số nguyên 8-bit trong gói tin CONNECT.
- [x] <span style="color: red;">**C. Vì header điều khiển của MQTT rất gọn ở dạng nhị phân nhưng phần payload hoàn toàn linh hoạt (có thể là chuỗi thô, JSON hay nhị phân tùy ứng dụng).**</span>
- [ ] D. Vì MQTT tự động nén toàn bộ gói tin UDP bằng thuật toán ZIP trước khi phát sóng.

> **Giải thích:** Theo Slide 16 Chương 2, `MQTT` ghi định dạng `Nhị phân (linh hoạt)` vì không ép buộc kiểu dữ liệu nội dung bản tin như XML của XMPP.
> - **A (Sai):** XMPP mới dùng XML; MQTT không bao giờ ép payload phải là thẻ XML.
> - **B (Sai):** MQTT cho phép truyền chuỗi, JSON hoặc nhị phân tùy biến kích thước chứ không giới hạn 8-bit trong CONNECT.
> - **C (Đúng):** Phần tiêu đề điều khiển của MQTT rất gọn ở dạng nhị phân, còn phần payload hoàn toàn linh hoạt tùy ứng dụng.
> - **D (Sai):** MQTT chạy trên TCP (không phải UDP) và không tự nén ZIP gói tin.

---
### Câu 45
Giả sử bạn cần thiết kế hai phân hệ: (1) Giao tiếp M2M hàng nghìn cảm biến bất đồng bộ theo kênh sự kiện trên đường truyền băng thông hẹp; (2) Ứng dụng di động gọi Web API truy vấn thông tin người dùng. Theo Slide 16 Chương 2, cặp giao thức phù hợp nhất lần lượt là gì?


- [ ] A. (1) XMPP và (2) CoAP.
- [ ] B. (1) RESTful HTTP và (2) MQTT.
- [ ] C. (1) CoAP và (2) XMPP.
- [x] <span style="color: red;">**D. (1) MQTT và (2) RESTful HTTP.**</span>

> **Giải thích:** Dựa vào dòng `Ứng dụng chính` và `Mô hình` ở bảng Slide 16 Chương 2 để chọn đúng giao thức cho từng phân hệ.
> - **A (Sai):** `XMPP` thiên về chat/hiện diện trên XML, còn `CoAP` không phải lựa chọn chính cho Web APIs di động.
> - **B (Sai):** Đảo ngược hai vai trò: HTTP nặng cho M2M cảm biến, còn MQTT không phải Web API yêu cầu/phản hồi chuẩn.
> - **C (Sai):** `CoAP` không theo mô hình Pub/Sub M2M, còn `XMPP` không tối ưu làm Web APIs như RESTful HTTP.
> - **D (Đúng):** `MQTT` phù hợp cho IoT và nhắn tin M2M (Pub/Sub), còn `RESTful HTTP` phù hợp cho Web APIs và ứng dụng di động.

---
### Câu 46
Trong kiến trúc thực tế của dự án `Smart Locker Project` minh họa giao tiếp HTTP (Slide 19 Chương 2), bộ phận nào đảm nhận vai trò vi điều khiển điều phối trực tiếp các ngăn tủ (`Lockers Controller`) kết nối với đầu đọc thẻ `RFID tag reader` và thiết bị điều khiển Android?


- [x] <span style="color: red;">**A. Vi điều khiển ATmega2560.**</span>
- [ ] B. Raspberry Pi 4 chạy Node-RED.
- [ ] C. Bộ định tuyến RabbitMQ Broker.
- [ ] D. Máy chủ cơ sở dữ liệu Oracle trên AWS.

> **Giải thích:** Trong ảnh kiến trúc thực tế `Smart Locker Project` ở Slide 19 Chương 2, các hộp chú thích chỉ rõ phần cứng điều khiển tủ.
> - **A (Đúng):** Nhãn `Lockers Controller (ATmega2560)` chỉ thẳng vào bo mạch vi điều khiển điều phối các ngăn tủ và đầu đọc RFID.
> - **B (Sai):** Raspberry Pi 4 hay Node-RED không xuất hiện trong sơ đồ dự án Smart Locker ở Slide 19.
> - **C (Sai):** RabbitMQ thuộc mục 2.3.3 AMQP, không phải bộ điều khiển tủ Smart Locker.
> - **D (Sai):** Máy chủ back-end và web front-end trong ví dụ là máy chủ nội bộ/API trường chứ không nêu Oracle AWS.

---
### Câu 47
Xét đoạn mã Java Android gửi HTTP request trong Slide 20–21 Chương 2 (`requestUserInfor`):
```java
conn.setRequestMethod("POST");
conn.setConnectTimeout(timeout);
conn.setReadTimeout(timeout);
conn.setRequestProperty("Content-Type", "application/json; charset=utf-8");
```
Việc thiết lập đồng thời `setConnectTimeout` và `setReadTimeout` cùng header `Content-Type` như trên có ý nghĩa kỹ thuật gì?


- [ ] A. Chuyển đổi giao thức nền từ TCP sang UDP để giảm tiêu thụ pin cho điện thoại.
- [x] <span style="color: red;">**B. Giới hạn thời gian chờ thiết lập kết nối lẫn thời gian chờ đọc dữ liệu phản hồi, đồng thời khai báo với API server rằng body gửi lên là JSON mã hóa UTF-8.**</span>
- [ ] C. Tự động mã hóa chuỗi JSON bằng thuật toán bất đối xứng trước khi gọi `url.openConnection()`.
- [ ] D. Bắt buộc server phải giữ kết nối mở vĩnh viễn giống giao thức Keep-Alive của MQTT.

> **Giải thích:** Đoạn mã Java Android ở Slide 20 Chương 2 dùng `HttpURLConnection` để cấu hình một yêu cầu `POST` gửi dữ liệu JSON đáng tin cậy.
> - **A (Sai):** `HttpURLConnection` hoạt động trên HTTP/TCP, không chuyển sang UDP.
> - **B (Đúng):** `setConnectTimeout` và `setReadTimeout` tránh treo ứng dụng khi mạng chậm/mất gói; `Content-Type: application/json; charset=utf-8` báo server giải mã body dạng JSON UTF-8.
> - **C (Sai):** Header `Content-Type` chỉ khai báo định dạng dữ liệu chứ không thực hiện mã hóa bất đối xứng.
> - **D (Sai):** Timeout dùng để giới hạn thời gian chờ ngắt kết nối khi quá hạn, trái ngược với giữ kết nối vĩnh viễn.

---
### Câu 48
Tiếp tục xét đoạn mã Java Android trong Slide 21–22 Chương 2: sau khi tạo `JSONObject` bằng `jsonObj.accumulate(...)` và ghi chuỗi JSON ra `BufferedWriter`, tại sao lập trình viên phải kiểm tra `conn.getResponseCode() == HttpURLConnection.HTTP_OK` trước khi đọc `conn.getInputStream()` và gọi `conn.disconnect()`?


- [ ] A. Vì `HTTP_OK` là mã trạng thái 404 báo hiệu server đã đóng hàng đợi RabbitMQ.
- [ ] B. Vì nếu không gọi `disconnect()`, chuỗi JSON sẽ không được `flush()` xuống luồng mạng.
- [x] <span style="color: red;">**C. Để đảm bảo server trả về thành công (HTTP 200) trước khi đọc luồng nội dung phản hồi, tránh lỗi khi đọc nhầm trang lỗi và giải phóng kết nối mạng sau khi hoàn tất.**</span>
- [ ] D. Vì `getInputStream()` chỉ đọc được dữ liệu khi phương thức là `GET`, còn `POST` luôn trả về mã lỗi.

> **Giải thích:** Theo luồng xử lý phản hồi HTTP trong Slide 21–22 Chương 2, ứng dụng phải kiểm tra mã HTTP trả về trước khi đọc luồng và đóng kết nối.
> - **A (Sai):** `HttpURLConnection.HTTP_OK` là mã thành công `200`, không phải mã lỗi `404`.
> - **B (Sai):** `writer.flush()` đã đẩy dữ liệu đi trước đó; `disconnect()` dùng để đóng và giải phóng kết nối HTTP.
> - **C (Đúng):** Kiểm tra `HTTP_OK` (200) xác nhận API xử lý thành công trước khi đọc `InputStream`, tránh đọc sai nội dung lỗi, và `disconnect()` giải phóng tài nguyên mạng.
> - **D (Sai):** Cả `GET` và `POST` đều trả về dữ liệu phản hồi qua `getInputStream()` nếu server trả mã 200.

---
### Câu 49
Trong đoạn mã Slide 21 Chương 2, ba cặp khóa-giá trị nào được đóng gói vào đối tượng `JSONObject` để gửi lên endpoint `https://203.171.20.94:8080/api/AccessControl/GetUserInfor`?


- [ ] A. `username`, `password`, `token`.
- [ ] B. `temperature`, `humidity`, `pressure`.
- [ ] C. `queueName`, `exchangeType`, `routingKey`.
- [x] <span style="color: red;">**D. `deviceId`, `qrCodeId`, `qrCodeValue`.**</span>

> **Giải thích:** Slide 21 Chương 2 hiển thị trực tiếp 3 lệnh `jsonObj.accumulate(...)` tạo payload gửi tới `GetUserInfor`.
> - **A (Sai):** Mã nguồn Android không dùng các trường `username`, `password`, `token`.
> - **B (Sai):** `temperature`, `humidity`, `pressure` là dữ liệu cảm biến BME280 ở Chương 3.
> - **C (Sai):** `queueName`, `exchangeType`, `routingKey` là khái niệm của AMQP/RabbitMQ.
> - **D (Đúng):** Khớp nguyên văn 3 khóa trong Slide 21: `deviceId`, `qrCodeId` và `qrCodeValue`.

---
### Câu 50
Theo Slide 23–25 Chương 2, đặc tính nào khiến giao thức `MQTT` (*The Messaging and Data Exchange Protocol of the IoT*) đặc biệt thích hợp cho các đường truyền mạng không ổn định?


- [x] <span style="color: red;">**A. Hoạt động theo mô hình Publish/Subscribe tách rời bên gửi và bên nhận thông qua Broker, sử dụng băng thông thấp và có cơ chế QoS đảm bảo độ tin cậy.**</span>
- [ ] B. Gửi trực tiếp từng khung HTML đầy đủ giữa các cảm biến mà không cần máy chủ trung gian.
- [ ] C. Chạy trên giao thức UDP không kết nối và bắt buộc mọi client phải biết địa chỉ IP của nhau.
- [ ] D. Chỉ truyền dữ liệu khi tất cả các client đều đang mở trình duyệt web để nhận phản hồi đồng bộ.

> **Giải thích:** Theo Slide 23 Chương 2, MQTT được thiết kế cho đường truyền băng thông thấp và không ổn định nhờ mô hình Pub/Sub tách biệt client qua Broker.
> - **A (Đúng):** Các client chỉ cần kết nối Broker, không cần biết nhau hay mở kết nối đồng thời, tiêu tốn ít băng thông và hỗ trợ các mức QoS.
> - **B (Sai):** MQTT dùng gói tin rất gọn chứ không gửi khung HTML đầy đủ giữa các cảm biến.
> - **C (Sai):** MQTT chạy trên `TCP` (không phải UDP) và các client không cần biết địa chỉ IP của nhau nhờ có Broker.
> - **D (Sai):** MQTT hoạt động bất đồng bộ cho M2M không phụ thuộc trình duyệt web.

---
### Câu 51
Quan sát sơ đồ kiến trúc `MQTT` ở Slide 24 và Slide 26 Chương 2: giả sử `Temperature sensor` thực hiện `Publish: "75° F"` lên chủ đề `"temp"`, trong khi `Computer` và `Mobile device` cùng `Subscribe` chủ đề `"temp"` (nhưng một thiết bị thứ tư chỉ subscribe `"house/kitchen/door"`). Kết quả chuyển tiếp thông điệp của `MQTT Broker` là gì?


- [ ] A. Broker chỉ gửi `"75° F"` cho `Computer` vì một message chỉ được giao cho tối đa một client.
- [x] <span style="color: red;">**B. Broker phân phối bản sao thông điệp `"75° F"` tới cả `Computer` và `Mobile device`, còn thiết bị chỉ subscribe `"house/kitchen/door"` sẽ không nhận được.**</span>
- [ ] C. Broker phát quảng bá (broadcast) `"75° F"` tới mọi thiết bị đang kết nối bất kể chúng đăng ký topic nào.
- [ ] D. Temperature sensor tự kết nối TCP trực tiếp tới `Computer` và `Mobile device` để gửi dữ liệu mà không qua Broker.

> **Giải thích:** Theo cơ chế định tuyến theo chủ đề (`Topic`) trong Slide 24–26 Chương 2, Broker chỉ đẩy thông điệp tới những client đã đăng ký đúng topic đó.
> - **A (Sai):** Một topic có thể có nhiều subscriber và Broker sẽ gửi bản sao tới tất cả các subscriber hợp lệ.
> - **B (Đúng):** Cả `Computer` và `Mobile device` đều subscribe `"temp"` nên cùng nhận được `"75° F"`; thiết bị subscribe topic khác không nhận được.
> - **C (Sai):** MQTT không phát broadcast bừa bãi cho client không đăng ký topic tương ứng.
> - **D (Sai):** Các client trong MQTT không kết nối P2P trực tiếp mà luôn đi qua `MQTT Broker`.

---
### Câu 52
Trong hệ thống thực hành MQTT minh họa ở Slide 27 và 29 Chương 2, phần mềm nào thường đóng vai trò MQTT Broker cục bộ cài trên Raspberry Pi (đi kèm công cụ lập trình luồng trực quan), và công cụ nào được dùng để kiểm thử nhanh việc publish/subscribe MQTT?


- [ ] A. Apache Tomcat và Wireshark.
- [ ] B. MySQL Server và Postman.
- [x] <span style="color: red;">**C. Mosquitto (kết hợp Node-RED) và công cụ kiểm thử MQTTBox.**</span>
- [ ] D. Flask Web Server và Arduino Serial Plotter.

> **Giải thích:** Slide 27 và Slide 29 Chương 2 giới thiệu rõ bộ công cụ triển khai và kiểm thử MQTT thực hành.
> - **A (Sai):** Apache Tomcat là web container Java còn Wireshark là công cụ bắt gói tin mạng, không phải MQTT Broker/tester trong slide.
> - **B (Sai):** MySQL là hệ quản trị CSDL và Postman chuyên kiểm thử HTTP API.
> - **C (Đúng):** Slide 27 minh họa `Mosquitto` và `Node-RED` chạy trên Raspberry Pi; Slide 29 nêu ví dụ kiểm thử bằng tool `MQTTBox`.
> - **D (Sai):** Flask chạy HTTP Web Server còn Serial Plotter vẽ đồ thị dữ liệu cổng nối tiếp Arduino.

---
### Câu 53
Một cảm biến công suất điện năng gửi dữ liệu thống kê tiêu thụ điện mỗi giây về máy chủ; nếu mất một vài gói tin lẻ tẻ thì mẫu sau sẽ bù lại, nhưng đường truyền di động 3G rất hẹp và cần tiết kiệm băng thông tối đa. Theo Slide 28 Chương 2, nên cấu hình mức `QoS` nào?


- [ ] A. QoS 2 vì có 4 bước bắt tay giúp tiết kiệm lưu lượng nhất.
- [ ] B. QoS 1 vì luôn gửi lặp vô hạn cho đến khi hết pin.
- [ ] C. QoS 3 vì là mức cao nhất trong đặc tả MQTT.
- [x] <span style="color: red;">**D. QoS 0 ("fire and forget"), gửi đúng 1 lần và chỉ dựa vào xác nhận của tầng TCP/IP.**</span>

> **Giải thích:** Theo Slide 28 Chương 2, dữ liệu thống kê gửi liên tục mà có thể chấp nhận mất vài mẫu lẻ trên đường truyền hẹp phù hợp với mức QoS nhẹ nhất.
> - **A (Sai):** `QoS 2` tốn chi phí truyền thông cao nhất vì phải thực hiện 4 bước bắt tay.
> - **B (Sai):** `QoS 1` gửi lại cho tới khi nhận xác nhận từ Broker/đầu kia, tốn thêm gói tin xác nhận.
> - **C (Sai):** Đặc tả MQTT chỉ có 3 mức QoS là `0, 1, 2`, không tồn tại `QoS 3`.
> - **D (Đúng):** `QoS 0` (fire and forget) gửi đúng 1 lần chỉ dựa vào tầng TCP/IP nên tối ưu băng thông nhất khi chấp nhận mất mát nhỏ.

---
### Câu 54
So sánh cơ chế đảm bảo độ tin cậy giữa `QoS 1` và `QoS 2` trong giao thức MQTT (Slide 28 Chương 2), nhận xét nào sau đây đúng nhất?


- [x] <span style="color: red;">**A. QoS 1 đảm bảo bên nhận nhận được ít nhất 1 lần (có thể bị trùng lặp nếu gói xác nhận thất lạc), còn QoS 2 trải qua 4 bước bắt tay để đảm bảo nhận đúng 1 lần duy nhất.**</span>
- [ ] B. QoS 1 trải qua 4 bước bắt tay nên chậm hơn QoS 2, còn QoS 2 chỉ dùng xác nhận ở tầng TCP/IP.
- [ ] C. Cả QoS 1 và QoS 2 đều không gửi bất kỳ gói tin xác nhận (ACK) nào từ phía nhận về phía gửi.
- [ ] D. QoS 2 dùng cho dữ liệu có thể mất mát, còn QoS 1 dùng cho giao dịch tài chính tuyệt đối không được trùng lặp.

> **Giải thích:** Slide 28 Chương 2 phân biệt rõ cơ chế đảm bảo chuyển phát của `QoS 1` (at least once) và `QoS 2` (exactly once).
> - **A (Đúng):** Khớp chính xác định nghĩa Slide 28: `QoS 1` xác nhận ít nhất 1 lần (có thể nhận >1 lần), `QoS 2` qua 4 bước bắt tay đảm bảo nhận đúng 1 lần.
> - **B (Sai):** Đảo ngược hai cơ chế: `QoS 2` mới là mức trải qua 4 bước bắt tay, còn `QoS 0` mới chỉ dùng TCP/IP.
> - **C (Sai):** `QoS 1` và `QoS 2` đều sử dụng các gói tin xác nhận ở tầng giao thức MQTT.
> - **D (Sai):** Giao dịch quan trọng không được trùng lặp phải dùng `QoS 2`, còn dữ liệu chịu mất mát dùng `QoS 0`.

---
### Câu 55
Trong kịch bản giao dịch thanh toán hoặc lệnh đóng/ngắt máy cắt điện công nghiệp qua MQTT mà việc nhận trùng lặp lệnh 2 lần sẽ gây hậu quả nghiêm trọng, kỹ sư bắt buộc phải chọn mức QoS nào và phải chấp nhận đánh đổi điều gì?


- [ ] A. Chọn QoS 0 và chấp nhận mất lệnh trên đường truyền không ổn định.
- [x] <span style="color: red;">**B. Chọn QoS 2 và chấp nhận độ trễ/chi phí lưu lượng cao hơn do phải trải qua 4 bước bắt tay.**</span>
- [ ] C. Chọn QoS 1 và chấp nhận lệnh bị thực thi hai lần liên tiếp.
- [ ] D. Chọn cả QoS 0 và QoS 1 đồng thời để tự hủy gói tin trùng trên Broker.

> **Giải thích:** Khi lệnh không được phép mất và cũng tuyệt đối không được thực thi hai lần, `QoS 2` là lựa chọn duy nhất đúng ở Slide 28 Chương 2.
> - **A (Sai):** `QoS 0` có nguy cơ mất lệnh nếu rớt kết nối ứng dụng trước khi xử lý.
> - **B (Đúng):** `QoS 2` đảm bảo phía nhận chỉ nhận đúng 1 lần duy nhất, đánh đổi bằng độ trễ và lưu lượng cao hơn do 4 bước bắt tay.
> - **C (Sai):** `QoS 1` có thể gây nhận trùng lặp làm lệnh đóng/ngắt thực thi 2 lần.
> - **D (Sai):** Mỗi lần publish chỉ chọn một giá trị QoS duy nhất (0, 1 hoặc 2).

---
### Câu 56
Theo mô tả ở Slide 30–31 Chương 2, trong kiến trúc truyền nhận thông điệp dựa trên hàng đợi của `RabbitMQ` (sử dụng giao thức `AMQP` – *Advanced Message Queue Protocol*), trình tự đúng của luồng gửi nhận 5 bước là gì?


- [ ] A. (1) Consumer → (2) Queue → (3) Broker → (4) Exchange → (5) Producer.
- [ ] B. (1) Producer → (2) Queue trực tiếp bỏ qua Exchange → (3) Topic → (4) Consumer → (5) ACK.
- [x] <span style="color: red;">**C. (1) Producer gửi message tới Broker → (2) Exchange tiếp nhận → (3) Định tuyến qua Binding → (4) Lưu vào các Queue → (5) Consumer nhận message từ Queue.**</span>
- [ ] D. (1) Producer → (2) Binding → (3) Consumer → (4) Exchange → (5) Queue.

> **Giải thích:** Sơ đồ đánh số 1 → 5 ở Slide 31 Chương 2 mô tả chính xác đường đi của thông điệp trong RabbitMQ (AMQP).
> - **A (Sai):** Đảo ngược hoàn toàn chiều từ `Consumer` về `Producer`.
> - **B (Sai):** Trong kiến trúc RabbitMQ ở Slide 31, Producer gửi tới `Exchange` trước rồi mới qua `Binding` vào `Queues`, không bỏ qua Exchange.
> - **C (Đúng):** Khớp đúng thứ tự 1→5 trên Slide 31: (1) Producer → (2) Exchange → (3) Binding → (4) Queues → (5) Consumer.
> - **D (Sai):** `Consumer` là bên nhận cuối cùng từ `Queue`, không đứng trước `Exchange`.

---
### Câu 57
Quan sát sơ đồ 4 loại `Exchange` của RabbitMQ ở Slide 32 Chương 2 (`direct`, `topic`, `fanout`, `headers`), nếu một thông điệp cần được sao chép và gửi đồng thời đến tất cả các hàng đợi (`Queue 4`, `Queue 5`, `Queue 6`) đang liên kết với Exchange đó mà không cần xét `Routing Key`, loại Exchange nào phải được sử dụng?


- [ ] A. `direct` Exchange.
- [ ] B. `topic` Exchange.
- [ ] C. `headers` Exchange.
- [x] <span style="color: red;">**D. `fanout` Exchange.**</span>

> **Giải thích:** Sơ đồ 4 loại Exchange ở Slide 32 Chương 2 cho thấy rõ cách từng Exchange xử lý `Binding` tới các hàng đợi.
> - **A (Sai):** `direct` Exchange định tuyến theo `Binding Key` khớp chính xác (ví dụ `PDF process` vào riêng `Queue 1`).
> - **B (Sai):** `topic` Exchange định tuyến dựa trên mẫu khớp `Routing Pattern` như `eu.de.*` hay `us.#`.
> - **C (Sai):** `headers` Exchange định tuyến dựa trên các thuộc tính header của message thay vì bỏ qua mọi điều kiện để broadcast.
> - **D (Đúng):** `fanout` Exchange sao chép và đẩy message tới toàn bộ các hàng đợi (`Queue 4, 5, 6`) liên kết với nó bất kể Routing Key.

---
### Câu 58
Trong sơ đồ Slide 32 Chương 2, `Direct Exchange` định tuyến dựa trên `Binding Key` khớp chính xác (ví dụ `PDF process` → `Queue 1`), còn `Topic Exchange` sử dụng `Routing Pattern` như `eu.de.*` (vào `Queue 2`) và `us.#` (vào `Queue 3`). Nếu một producer gửi thông điệp có routing key là `us.ny.order` tới Topic Exchange này, thông điệp sẽ đi vào hàng đợi nào?


- [x] <span style="color: red;">**A. `Queue 3` (vì ký tự `#` khớp nhiều từ phân cách bởi dấu chấm sau `us.`).**</span>
- [ ] B. `Queue 2` (vì `eu.de.*` khớp mọi chuỗi kết thúc bất kỳ).
- [ ] C. `Queue 1` (vì Direct Exchange tự động nhận bản sao từ Topic Exchange).
- [ ] D. Không vào hàng đợi nào vì dấu `#` chỉ khớp tối đa một từ duy nhất.

> **Giải thích:** Trong `Topic Exchange` (Slide 32 Chương 2), ký tự `*` khớp đúng 1 từ còn ký tự `#` khớp 0 hoặc nhiều từ phân cách bởi dấu chấm.
> - **A (Đúng):** Routing key `us.ny.order` bắt đầu bằng `us.` và theo sau là 2 từ nên khớp với mẫu `us.#` đi vào `Queue 3`.
> - **B (Sai):** Mẫu `eu.de.*` yêu cầu tiền tố `eu.de.` và đúng 1 từ phía sau nên không khớp `us.ny.order`.
> - **C (Sai):** `Queue 1` gắn với `Direct Exchange`, không tự động nhận bản sao từ `Topic Exchange`.
> - **D (Sai):** Ký tự `*` mới khớp đúng 1 từ, còn `#` khớp nhiều từ.

---
### Câu 59
Phân tích đoạn mã nguồn `Sender.java` sử dụng thư viện `com.rabbitmq.client` (Slide 34 Chương 2):
```java
channel.queueDeclare(QUEUE_NAME, false, false, false, null);
String message = "Hello World! Publish message to broker";
channel.basicPublish("", QUEUE_NAME, null, message.getBytes(StandardCharsets.UTF_8));
```
Tham số chuỗi rỗng `""` ở vị trí đầu tiên và `QUEUE_NAME` ở vị trí thứ hai trong lời gọi `channel.basicPublish("", QUEUE_NAME, ...)` mang ý nghĩa gì trong AMQP/RabbitMQ?


- [ ] A. Không dùng Exchange và xóa hàng đợi `"hello"` ngay sau khi gửi.
- [x] <span style="color: red;">**B. Gửi qua Default Exchange (chuỗi rỗng `""`) của RabbitMQ với Routing Key trùng chính xác với tên hàng đợi `QUEUE_NAME` (`"hello"`).**</span>
- [ ] C. Tạo một Fanout Exchange tên rỗng để gửi tin nhắn tới toàn bộ các queue trên server `203.171.20.94`.
- [ ] D. Tạm thời ngắt kết nối TCP khỏi `ConnectionFactory` rồi mới mã hóa UTF-8.

> **Giải thích:** Trong `Sender.java` (Slide 34 Chương 2), Producer không tự tạo Exchange đặt tên riêng mà tận dụng cơ chế mặc định của RabbitMQ.
> - **A (Sai):** Chuỗi `""` vẫn gửi qua Exchange mặc định chứ không bỏ qua cơ chế định tuyến hay xóa hàng đợi.
> - **B (Đúng):** Trong RabbitMQ, tên Exchange `""` là `Default Exchange` (loại direct ngầm định), tự động định tuyến tới hàng đợi có tên trùng với `Routing Key` (`QUEUE_NAME`).
> - **C (Sai):** Default Exchange hoạt động theo kiểu `direct` khớp tên hàng đợi, không phải `fanout` phát toàn bộ.
> - **D (Sai):** Lệnh `basicPublish` vẫn chạy trên kênh kết nối TCP hiện tại.

---
### Câu 60
Xét đoạn mã nguồn `Recv.java` trong Slide 35 Chương 2:
```java
DeliverCallback deliverCallback = (consumerTag, delivery) -> {
  String message = new String(delivery.getBody(), "UTF-8");
  System.out.println(" [x] Received '" + message + "'");
};
channel.basicConsume(QUEUE_NAME, true, deliverCallback, consumerTag -> { });
```
Tham số `true` truyền vào vị trí thứ hai của `channel.basicConsume(...)` quyết định hành vi gì của Consumer đối với RabbitMQ Broker?


- [ ] A. Bắt buộc Producer phải mã hóa message bằng chứng thư số TLS trước khi gửi.
- [ ] B. Chỉ nhận duy nhất một message đầu tiên rồi tự động đóng kênh (`channel.close()`).
- [x] <span style="color: red;">**C. Bật chế độ tự động xác nhận (`autoAck = true`): ngay khi giao message cho consumer, Broker coi như message đã được xử lý xong và có thể xóa khỏi hàng đợi.**</span>
- [ ] D. Chuyển đổi hàng đợi `"hello"` thành Fanout Exchange để chia sẻ tải cho các server khác.

> **Giải thích:** Trong chữ ký hàm `basicConsume(queue, autoAck, deliverCallback, cancelCallback)` của `Recv.java` (Slide 35 Chương 2), tham số thứ hai là cờ `autoAck`.
> - **A (Sai):** Mã hóa TLS được cấu hình tại `ConnectionFactory`, không phải tham số boolean của `basicConsume`.
> - **B (Sai):** Consumer tiếp tục lắng nghe cho đến khi nhấn `Ctrl+C`, không tự đóng kênh sau 1 message.
> - **C (Đúng):** `true` bật `autoAck`: Broker tự coi message đã được xác nhận ngay khi gửi tới consumer và xóa khỏi hàng đợi.
> - **D (Sai):** `basicConsume` đăng ký consumer đọc từ một hàng đợi, không biến đổi hàng đợi thành Fanout Exchange.

---
### Câu 61
Theo tài liệu Chương 3 (Slide 4), điểm khác biệt kiến trúc cơ bản giữa bo mạch `Arduino Uno` so với `ESP32` và `Raspberry Pi` khi lập trình nhúng là gì?


- [x] <span style="color: red;">**A. Arduino Uno dùng vi điều khiển 8-bit Microchip ATmega328 và chạy trực tiếp chương trình không có hệ điều hành.**</span>
- [ ] B. Arduino Uno dùng bộ vi xử lý Broadcom 64-bit Quad Core và chạy hệ điều hành Linux Raspbian.
- [ ] C. Arduino Uno tích hợp sẵn Wi-Fi 2.4 GHz và chạy đa nhiệm trên nhân FreeRTOS.
- [ ] D. Arduino Uno chỉ lập trình được bằng ngôn ngữ Python thông qua trình duyệt Web Flask.

> **Giải thích:** Theo Slide 4 Chương 3, Arduino Uno thuộc nhóm bo mạch vi điều khiển đơn giản chạy trực tiếp mã nạp (`bare-metal`), khác với SoC chạy RTOS hay máy tính đơn bo chạy Linux.
> - **A (Đúng):** Slide 4 ghi rõ Arduino dùng vi điều khiển ATMega 8-bit không có hệ điều hành, cụ thể Arduino Uno dùng `Microchip ATmega328`.
> - **B (Sai):** Broadcom 64-bit Quad Core và hệ điều hành Linux Raspbian là cấu hình của `Raspberry Pi 3` (Slide 24).
> - **C (Sai):** Tích hợp sẵn Wi-Fi và hệ điều hành `FreeRTOS` là đặc trưng của `ESP32` (Slide 8).
> - **D (Sai):** Arduino Uno lập trình bằng C/C++ trên Arduino IDE, không chạy Python Flask.

---
### Câu 62
Quan sát sơ đồ chân của bo mạch `Arduino Uno` (Slide 4 Chương 3), các ký hiệu chú thích `~`, cặp chân `0, 1`, cụm chân `A0–A5` và đầu cắm 6 chân `ICSP` tương ứng chính xác với chức năng nào?


- [ ] A. `~` là chân nguồn 5V; `0, 1` là đầu vào Analog; `A0–A5` là chân PWM; `ICSP` là cổng USB.
- [ ] B. `~` là chân nối đất GND; `0, 1` là cổng I2C; `A0–A5` là chân ngắt ngoài; `ICSP` là khe cắm thẻ SD.
- [x] <span style="color: red;">**C. `~` là các chân xuất xung PWM; `0, 1` là cổng nối tiếp (Serial port RX/TX); `A0–A5` là đầu vào Analog; `ICSP` là cổng nạp nối tiếp trong mạch (In-Circuit Serial Programming).**</span>
- [ ] D. `~` là chân truyền thông SPI; `0, 1` là đầu ra DAC; `A0–A5` là chân nguồn 3.3V; `ICSP` là cổng xuất HDMI.

> **Giải thích:** Sơ đồ chú thích bo mạch `Arduino Uno` ở Slide 4 Chương 3 phân vùng rõ dãy chân số, cổng nối tiếp, chân tương tự và đầu nạp `ICSP`.
> - **A (Sai):** Các chân `~` hỗ trợ xung PWM (không phải nguồn 5V), chân `0, 1` là Serial (không phải Analog), còn `A0–A5` là đầu vào Analog.
> - **B (Sai):** Ký hiệu `~` không phải GND, `0, 1` là Serial RX/TX (không phải I2C), và `ICSP` là đầu cắm nạp chương trình chứ không phải khe thẻ SD.
> - **C (Đúng):** Khớp hoàn toàn các nhãn chú thích trên Slide 4: `~: PWM`, `0,1: Serial port`, `A0–A5: Analog input`, `ICSP: In circuit Serial programming`.
> - **D (Sai):** Cổng `ICSP` dùng nạp trình nối tiếp trong mạch, không phải cổng HDMI; Arduino Uno cũng không có đầu ra DAC riêng trên chân `0, 1`.

---
### Câu 63
Trong cấu trúc chương trình chuẩn (`Sketch`) của Arduino IDE (Slide 5–6 Chương 3), nếu một kỹ sư muốn khởi tạo cấu hình chân `pinMode(...)` và tốc độ Serial một lần duy nhất lúc khởi động, rồi liên tục đọc cảm biến trong suốt vòng đời cấp nguồn, đoạn mã đó phải phân bố thế nào giữa `setup()` và `loop()`?


- [ ] A. Đặt toàn bộ vào `loop()` và bỏ trống `setup()` vì `setup()` chạy lặp lại mỗi 1 mili-giây.
- [ ] B. Đặt cấu hình `pinMode` vào `loop()` còn logic đọc cảm biến đặt trong `setup()`.
- [ ] C. Đặt cả hai vào một hàm tự đặt tên `main()` vì Arduino IDE không nhận diện `setup()` và `loop()`.
- [x] <span style="color: red;">**D. Đặt phần khởi tạo giá trị/cấu hình ban đầu trong `void setup()` và đặt vòng lặp đọc cảm biến thực thi liên tục sau khi khởi tạo trong `void loop()`.**</span>

> **Giải thích:** Theo cấu trúc code chuẩn ở Slide 5 Chương 3, một Sketch Arduino luôn tách phần khởi tạo một lần và vòng lặp thực thi liên tục.
> - **A (Sai):** `setup()` chỉ chạy đúng 1 lần khi khởi động/reset chứ không lặp lại mỗi mili-giây.
> - **B (Sai):** Đảo ngược hai hàm: nếu để `pinMode` trong `loop()` sẽ bị gọi lặp lại vô ích còn phần đọc cảm biến trong `setup()` chỉ chạy 1 lần.
> - **C (Sai):** Môi trường Arduino quy ước bắt buộc hai hàm `setup()` và `loop()`, không dùng `main()` trực tiếp.
> - **D (Đúng):** `void setup()` dùng khai báo giá trị khởi tạo ban đầu, còn `void loop()` chứa các lệnh chạy lặp lại liên tục sau `setup()`.

---
### Câu 64
Dựa vào sơ đồ `Arduino Language Reference` (Slide 7 Chương 3), ba nhóm cấu thành tài liệu tham khảo ngôn ngữ Arduino gồm `Structure`, `Variables` và `Functions`. Trong đó, hằng số `INPUT_PULLUP`, `LED_BUILTIN` và hàm `analogWrite()` (tạo xung PWM) lần lượt thuộc nhóm nào?


- [ ] A. `INPUT_PULLUP` và `LED_BUILTIN` thuộc `Structure`; `analogWrite()` thuộc `Variables`.
- [x] <span style="color: red;">**B. `INPUT_PULLUP` và `LED_BUILTIN` thuộc `Variables` (Constants); `analogWrite()` thuộc `Functions` (Analog I/O).**</span>
- [ ] C. Cả ba đều thuộc nhóm `Control Structures` bên trong `Structure`.
- [ ] D. `INPUT_PULLUP` thuộc `Functions`; `LED_BUILTIN` và `analogWrite()` thuộc `Data Types`.

> **Giải thích:** Theo sơ đồ `Arduino Language Reference` ở Slide 7 Chương 3, tài liệu chia làm 3 nhánh lớn: `Structure`, `Variables` và `Functions`.
> - **A (Sai):** `INPUT_PULLUP` và `LED_BUILTIN` là hằng số nằm dưới nhánh `Variables`, còn `analogWrite()` nằm dưới `Functions`.
> - **B (Đúng):** Khớp đúng vị trí trên Slide 7: `INPUT_PULLUP` và `LED_BUILTIN` thuộc `Variables (Constants)`, còn `analogWrite() - PWM` thuộc `Functions (Analog I/O)`.
> - **C (Sai):** `Control Structures` chỉ chứa `if`, `for`, `switch case`, `while`, `do...while`, `break`.
> - **D (Sai):** `Data Types` chứa kiểu dữ liệu (`void`, `boolean`), không chứa hàm `analogWrite()`.

---
### Câu 65
Một sinh viên muốn dùng Arduino Uno để điều khiển độ sáng đèn LED tăng dần rồi giảm dần (như ví dụ `Fading` minh họa ở Slide 6 Chương 3) trên một chân số Digital. Yêu cầu phần cứng và hàm gọi bắt buộc phải thỏa mãn điều gì?


- [x] <span style="color: red;">**A. Phải nối LED vào chân Digital có dấu `~` (hỗ trợ PWM, như chân 9) và sử dụng hàm `analogWrite(pin, value)`.**</span>
- [ ] B. Phải nối LED vào chân `A0` (Analog input) và sử dụng hàm `analogRead(pin)`.
- [ ] C. Có thể nối vào bất kỳ chân nào kể cả chân nguồn `VIN` và dùng hàm `Serial.begin(9600)`.
- [ ] D. Phải nối vào chân `0` và `1` rồi gọi `digitalRead()` liên tục với chu kỳ 1 giây.

> **Giải thích:** Theo Slide 4 và Slide 6 Chương 3 (ví dụ `Fading`), để thay đổi độ sáng LED mượt mà trên chân Digital cần dùng kỹ thuật băm xung PWM.
> - **A (Đúng):** Phải nối vào chân Digital có dấu `~` (hỗ trợ PWM như chân 9 trong ví dụ `Fading`) và gọi `analogWrite(pin, value)` từ 0–255.
> - **B (Sai):** Chân `A0` và hàm `analogRead()` dùng để đọc điện áp tương tự đầu vào, không phải xuất xung điều khiển LED.
> - **C (Sai):** Chân `VIN` là chân cấp nguồn chứ không phải chân GPIO lập trình được.
> - **D (Sai):** Chân `0, 1` là Serial RX/TX và `digitalRead()` là hàm đọc trạng thái đầu vào chứ không điều chỉnh độ sáng LED.

---
### Câu 66
Trong phần giới thiệu `Arduino IDE` (Slide 6 Chương 3), hai nút chức năng đầu tiên trên thanh công cụ có nhãn chú thích `verify sketch` (biểu tượng dấu tích) và `compile and upload sketch to Arduino` (biểu tượng mũi tên), còn vùng đen phía dưới gọi là `Error console`. Vai trò thực sự của `verify sketch` trước khi nạp xuống bo mạch là gì?


- [ ] A. Tự động nạp trực tiếp mã máy qua cổng ICSP mà không cần kiểm tra lỗi cú pháp.
- [ ] B. Mở cửa sổ Serial Monitor để xem dữ liệu văn bản từ bo mạch gửi lên máy tính.
- [x] <span style="color: red;">**C. Biên dịch và kiểm tra lỗi cú pháp/liên kết của mã nguồn (`Sketch`) trên máy tính trước khi tải xuống bo mạch.**</span>
- [ ] D. Xóa toàn bộ bộ nhớ Flash của vi điều khiển ATmega328 về trạng thái xuất xưởng.

> **Giải thích:** Theo chú thích giao diện `Arduino IDE` ở Slide 6 Chương 3, nút `verify sketch` tách biệt bước kiểm tra mã với bước nạp xuống bo mạch.
> - **A (Sai):** Nút có biểu tượng mũi tên (`compile and upload`) mới thực hiện nạp xuống bo mạch qua cổng USB/Serial.
> - **B (Sai):** Nút mở `Serial Monitor` nằm riêng ở biểu tượng kính lúp phía góc phải thanh công cụ.
> - **C (Đúng):** `verify sketch` biên dịch mã nguồn và hiển thị lỗi (nếu có) ở vùng `Error console` trên PC mà chưa nạp xuống phần cứng.
> - **D (Sai):** Arduino IDE không dùng nút Verify để xóa sạch Flash về xuất xưởng.

---
### Câu 67
Theo Slide 8 Chương 3, bo mạch `ESP32` khác biệt nổi bật với Arduino Uno ở chỗ nó là hệ thống trên chip (SoC) hỗ trợ sẵn kết nối Wi-Fi và chạy nền hệ điều hành thời gian thực nào?


- [ ] A. Windows 10 IoT Core.
- [ ] B. Ubuntu Server 22.04.
- [x] <span style="color: red;">**C. FreeRTOS.**</span>
- [ ] D. Android Things.

> **Giải thích:** Slide 8 Chương 3 giới thiệu rõ nền tảng phần mềm mặc định đi kèm bộ SDK/Arduino core của `ESP32`.
> - **A (Sai):** Windows 10 IoT Core từng hướng tới các bo mạch ARM như Raspberry Pi, không chạy trên ESP32.
> - **B (Sai):** Ubuntu Server cần RAM/Flash lớn và MMU, không chạy được trên vi điều khiển ESP32.
> - **C (Đúng):** Slide 8 ghi rõ: Lập trình với ESP32 có hệ điều hành thời gian thực `FreeRTOS`.
> - **D (Sai):** Android Things không phải hệ điều hành nhúng mặc định của ESP32.

---
### Câu 68
Quan sát sơ đồ chân chi tiết của bo mạch ESP32 (Slide 8 Chương 3), cặp chân `DAC` (`DAC_1`, `DAC_2`) xuất tín hiệu tương tự thực và cặp chân giao tiếp `I2C` (`SDA`, `SCL`) mặc định tương ứng với các chân GPIO nào?


- [ ] A. `DAC` ở `GPIO34, GPIO35`; `I2C` ở `GPIO02 (SDA), GPIO04 (SCL)`.
- [ ] B. `DAC` ở `GPIO16, GPIO17`; `I2C` ở `GPIO36 (SDA), GPIO39 (SCL)`.
- [x] <span style="color: red;">**C. `DAC` ở `GPIO25 (DAC_1), GPIO26 (DAC_2)`; `I2C` ở `GPIO21 (SDA), GPIO22 (SCL)`.**</span>
- [ ] D. `DAC` ở `GPIO18, GPIO19`; `I2C` ở `GPIO12 (SDA), GPIO13 (SCL)`.

> **Giải thích:** Sơ đồ chân chi tiết của module ESP32 trên Slide 8 Chương 3 chú thích màu cam cho `DAC PIN` và màu xanh nhạt cho `COMM. INTERFACE`.
> - **A (Sai):** `GPIO34, GPIO35` là chân ngõ vào chỉ đọc (ADC), không có bộ DAC.
> - **B (Sai):** `GPIO16, GPIO17` là các chân `U2RXD/U2TXD` (UART2), còn `GPIO36, GPIO39` là `ADC1_0/ADC1_3`.
> - **C (Đúng):** Trên sơ đồ Slide 8, `GPIO25` là `DAC_1`, `GPIO26` là `DAC_2`, `GPIO21` là `SDA` và `GPIO22` là `SCL`.
> - **D (Sai):** `GPIO18, GPIO19, GPIO12, GPIO13` trên sơ đồ không phải cặp chân DAC hay chân I2C mặc định.

---
### Câu 69
Để lập trình `ESP32` trên `Arduino IDE` (Slide 10–14 Chương 3), trình tự cấu hình và cài đặt Add-on chính xác nhất là gì?


- [ ] A. Mở `Tools > Port`, chọn `Arduino Uno`, sau đó chép file `.json` vào thư mục `/static`.
- [ ] B. Chạy lệnh `sudo apt-get install python3-esp32` ngay trong cửa sổ Serial Monitor của Arduino IDE.
- [ ] C. Cài thư viện `RPi.GPIO` từ Library Manager rồi chọn board `BeagleBone Black`.
- [x] <span style="color: red;">**D. Vào `File > Preferences` dán URL `package_esp32_index.json` vào `Additional Boards Manager URLs`, mở `Tools > Board > Boards Manager...` cài gói `esp32 by Espressif Systems`, rồi chọn đúng bo mạch như `DOIT ESP32 DEVKIT V1`.**</span>

> **Giải thích:** Slide 10–14 Chương 3 hướng dẫn chi tiết từng bước tích hợp gói bo mạch ESP32 của Espressif vào Arduino IDE.
> - **A (Sai):** Không thể nạp ESP32 bằng cách chọn board `Arduino Uno` hay chép file vào `/static` (thư mục của Flask).
> - **B (Sai):** Serial Monitor chỉ dùng giao tiếp nối tiếp với bo mạch, không phải cửa sổ dòng lệnh cài gói `apt-get` của Linux.
> - **C (Sai):** `RPi.GPIO` là thư viện Python của Raspberry Pi và `BeagleBone Black` là bo mạch khác hoàn toàn.
> - **D (Đúng):** Đúng tuần tự Slide 10–14: thêm URL `package_esp32_index.json` ở `Preferences` → cài `esp32 by Espressif Systems` trong `Boards Manager` → chọn board `DOIT ESP32 DEVKIT V1`.

---
### Câu 70
Khi cắm bo mạch `ESP32` vào máy tính Windows qua cáp micro-USB nhưng chưa biết bo mạch đang nhận cổng nối tiếp nào để chọn trong `Tools > Port` của Arduino IDE (Slide 18–19 Chương 3), thao tác chuẩn cần thực hiện là gì?


- [x] <span style="color: red;">**A. Mở `Device Manager`, kiểm tra mục `Ports (COM & LPT)` tìm thiết bị cầu chuyển đổi như `Silicon Labs CP210x USB to UART Bridge (COMx)` rồi chọn đúng cổng `COMx` đó trong Arduino IDE.**</span>
- [ ] B. Mở trình duyệt truy cập `http://127.0.0.1:5000/` để Flask tự động gán cổng COM cho ESP32.
- [ ] C. Vào `File > Examples > WiFi > WiFiScan` để trình biên dịch tự động dò cổng USB trên bo mạch.
- [ ] D. Đổi tốc độ nạp Flash xuống `100 Hz` và dùng cổng `COM1` mặc định cho mọi máy tính.

> **Giải thích:** Slide 18–19 Chương 3 minh họa cách xác định đúng cổng COM của ESP32 trên Windows trước khi nạp chương trình.
> - **A (Đúng):** Mở `Device Manager` → mục `Ports (COM & LPT)` để xem số COM của `Silicon Labs CP210x USB to UART Bridge` (ví dụ COM8), rồi chọn lại trong `Tools > Port`.
> - **B (Sai):** `http://127.0.0.1:5000/` là địa chỉ Web Server Flask chạy trên Raspberry Pi, không quản lý cổng COM USB của Windows.
> - **C (Sai):** `WiFiScan` chỉ là sketch mẫu quét mạng Wi-Fi xung quanh sau khi đã nạp code lên ESP32.
> - **D (Sai):** Tốc độ nạp của ESP32 thường là 921600 (không phải 100 Hz) và cổng COM thay đổi theo từng máy chứ không cố định `COM1`.

---
### Câu 71
Xét đoạn chương trình LED Blinky cho ESP32 ở Slide 20 Chương 3:
```cpp
int LED_BUILTIN = 2;
void setup() { pinMode(LED_BUILTIN, OUTPUT); }
void loop() {
  digitalWrite(LED_BUILTIN, HIGH); delay(1000);
  digitalWrite(LED_BUILTIN, LOW);  delay(1000);
}
```
Khi chạy chương trình này trên module ESP32 thực tế, trạng thái đèn LED gắn ở chân `GPIO2` sẽ hoạt động như thế nào?


- [ ] A. Sáng liên tục không tắt vì `delay(1000)` chỉ có tác dụng trong hàm `setup()`.
- [x] <span style="color: red;">**B. Sáng 1 giây rồi tắt 1 giây lặp lại vô hạn (chu kỳ 2 giây).**</span>
- [ ] C. Nhấp nháy với tần số PWM 1000 Hz và duty cycle 50%.
- [ ] D. Chỉ sáng 1 lần trong 1 giây lúc mới cấp nguồn rồi tắt vĩnh viễn.

> **Giải thích:** Trong hàm `loop()` ở Slide 20 Chương 3, hai lệnh bật/tắt xen kẽ hai lần `delay(1000)` lặp đi lặp lại vô hạn.
> - **A (Sai):** `delay(1000)` nằm trong `loop()` nên có tác dụng giữ trạng thái `HIGH` 1000 ms và `LOW` 1000 ms ở mỗi chu kỳ.
> - **B (Đúng):** Chân `LED_BUILTIN = 2` xuất mức `HIGH` 1000 ms (1 giây) rồi mức `LOW` 1000 ms (1 giây), tạo chu kỳ chớp tắt 2 giây liên tục.
> - **C (Sai):** Chương trình dùng `digitalWrite` bật/tắt 1 giây chứ không cấu hình PWM 1000 Hz.
> - **D (Sai):** Hàm `loop()` chạy lặp vô hạn khi bo mạch còn nguồn chứ không dừng sau 1 lần.

---
### Câu 72
Phân tích đoạn mã kết nối Wi-Fi cho ESP32 ở Slide 22–23 Chương 3:
```cpp
#include <WiFi.h>
void setup() {
  Serial.begin(115200);
  WiFi.begin(ssid, password);
  while (WiFi.status() != WL_CONNECTED) {
    delay(500);
    Serial.println("Connecting to WiFi..");
  }
  Serial.println("Connected to the WiFi network");
}
```
Nếu người dùng mở `Serial Monitor` nhưng chỉ đặt tốc độ baud là `9600` (thay vì `115200`), hoặc nhập sai `password` Wi-Fi, hiện tượng nào sẽ quan sát được?


- [ ] A. Nếu sai mật khẩu, vòng `while` thoát ngay lập tức và in `"Connected to the WiFi network"`.
- [ ] B. Nếu baud rate là 9600, ESP32 tự động đổi hàm `Serial.begin` về 9600 nên văn bản vẫn hiển thị rõ nét.
- [x] <span style="color: red;">**C. Nếu đặt sai baud 9600 sẽ thấy ký tự lỗi/rác trên Serial Monitor; còn nếu đặt đúng `115200` nhưng sai mật khẩu Wi-Fi, chương trình lặp mãi ở thông báo `"Connecting to WiFi.."` mỗi 500 ms.**</span>
- [ ] D. Chương trình sẽ không biên dịch được nếu chưa gọi `WiFi.begin()` bên trong hàm `loop()`.

> **Giải thích:** Theo Slide 22–23 Chương 3, giao tiếp Serial yêu cầu khớp tốc độ baud giữa ESP32 và máy tính, còn vòng `while` chỉ thoát khi kết nối Wi-Fi thành công.
> - **A (Sai):** Nếu sai mật khẩu, `WiFi.status()` không thể đạt `WL_CONNECTED` nên vòng `while` không thể thoát.
> - **B (Sai):** ESP32 không tự động dò đổi tốc độ `Serial.begin(115200)` theo cài đặt trên Serial Monitor.
> - **C (Đúng):** Lệch baud rate (115200 vs 9600) gây hiển thị ký tự lỗi; sai mật khẩu khiến `WiFi.status() != WL_CONNECTED` luôn đúng và in lặp lại mỗi 500 ms.
> - **D (Sai):** `WiFi.begin()` đặt trong `setup()` hoàn toàn hợp lệ và biên dịch bình thường theo đúng Slide 22.

---
### Câu 73
Theo thông số phần cứng của `Raspberry Pi 3 Model B` minh họa ở Slide 24 Chương 3, thiết bị này sử dụng bộ vi xử lý, dung lượng RAM, số chân GPIO mở rộng và nguồn cấp Micro USB khuyến nghị nào?


- [ ] A. Vi xử lý ATmega328 8-bit, 512 KB Flash, 14 chân GPIO, nguồn 3.3V / 500 mA.
- [ ] B. Vi xử lý Intel Pentium 32-bit, 4 GB RAM, 20 chân GPIO, nguồn 12V / 1A.
- [ ] C. Vi xử lý ESP-WROOM-32 Dual Core, 520 KB SRAM, 30 chân GPIO, nguồn 9V qua jack tròn.
- [x] <span style="color: red;">**D. Vi xử lý Broadcom BCM2837 64-bit Quad Core 1.2 GHz, 1 GB RAM, 40 chân Extended GPIO, nguồn Micro USB tới 2.5A.**</span>

> **Giải thích:** Sơ đồ phần cứng `Raspberry Pi 3 Model B` ở Slide 24 Chương 3 liệt kê đầy đủ thông số SoC, RAM, header và nguồn điện.
> - **A (Sai):** ATmega328 8-bit là vi điều khiển của `Arduino Uno` (Slide 4).
> - **B (Sai):** Raspberry Pi 3 dùng chip ARM Broadcom chứ không dùng Intel Pentium x86 hay nguồn 12V.
> - **C (Sai):** ESP-WROOM-32 với 520 KB SRAM là thông số của module `ESP32`.
> - **D (Đúng):** Khớp chính xác các chú thích trên Slide 24: `Broadcom BCM2837 64bit Quad Core CPU at 1.2GHz, 1GB RAM`, `40 Pin Extended GPIO`, nguồn `Micro USB tới 2.5 Amps`.

---
### Câu 74
Trong lập trình GPIO trên Raspberry Pi bằng Python (`RPi.GPIO`), sự khác nhau giữa hai chế độ đánh số chân `GPIO.setmode(GPIO.BOARD)` và `GPIO.setmode(GPIO.BCM)` (Slide 26–29 Chương 3) là gì?


- [x] <span style="color: red;">**A. `GPIO.BOARD` đánh số theo thứ tự chân vật lý trên header P1 của bo mạch (1–40), còn `GPIO.BCM` đánh số theo tên kênh GPIO trong đặc tả chip Broadcom.**</span>
- [ ] B. `GPIO.BOARD` chỉ dùng cho đầu vào Analog, còn `GPIO.BCM` chỉ dùng cho xuất tín hiệu HDMI.
- [ ] C. `GPIO.BOARD` đánh số bắt đầu từ 0 theo ngôn ngữ C++, còn `GPIO.BCM` đánh số theo địa chỉ IP mạng LAN.
- [ ] D. Hai chế độ hoàn toàn giống hệt nhau về số hiệu chân đối với mọi chân trên header 40 pin.

> **Giải thích:** Step 2 ở Slide 29 Chương 3 định nghĩa rõ hai quy ước đánh số chân khi lập trình `RPi.GPIO`.
> - **A (Đúng):** Khớp nguyên văn Slide 29: `GPIO.BOARD` dùng số hiệu chân trên header bo mạch (1–40), còn `GPIO.BCM` dùng số hiệu theo đặc tả chip Broadcom.
> - **B (Sai):** Cả hai chế độ đều dùng cho GPIO số (và Raspberry Pi không có chân đọc Analog tích hợp sẵn).
> - **C (Sai):** Không có chế độ nào đánh số từ 0 theo C++ hay theo địa chỉ IP.
> - **D (Sai):** Số chân vật lý trên header P1 và số GPIO Broadcom khác nhau ở hầu hết các chân (ví dụ BCM 18 là BOARD Pin 12).

---
### Câu 75
Dựa theo ví dụ nối mạch 2 LED và 1 nút bấm trên Raspberry Pi ở Slide 27 Chương 3 (`GPIO 18`, `GPIO 23`, `GPIO 17` theo chuẩn Broadcom BCM), nếu một lập trình viên đổi sang dùng chế độ `GPIO.setmode(GPIO.BOARD)` thì ba số chân tương ứng trên header P1 phải sửa thành bao nhiêu?


- [ ] A. Chân 18, chân 23 và chân 17.
- [x] <span style="color: red;">**B. Chân 12 (`GPIO 18`), chân 16 (`GPIO 23`) và chân 11 (`GPIO 17`).**</span>
- [ ] C. Chân 11 (`GPIO 18`), chân 12 (`GPIO 23`) và chân 16 (`GPIO 17`).
- [ ] D. Chân 1 (`3.3V`), chân 2 (`5V`) và chân 6 (`Ground`).

> **Giải thích:** Slide 27 và sơ đồ header Slide 26 Chương 3 cung cấp bảng quy đổi trực tiếp giữa số chân `BCM` và số chân vật lý `BOARD` trên header P1.
> - **A (Sai):** Số `18, 23, 17` là số hiệu `BCM`; trên header P1 các số chân đó tương ứng với tín hiệu khác.
> - **B (Đúng):** Slide 27 ghi rõ: `GPIO 18 = Pin 12`, `GPIO 23 = Pin 16` và `GPIO 17 = P1 pin 11`.
> - **C (Sai):** Hoán đổi nhầm vị trí chân `11` và `12` giữa `GPIO 18` và `GPIO 17`.
> - **D (Sai):** Chân 1, 2 và 6 trên header là các chân cấp nguồn `3.3V`, `5V` và `Ground`, không phải GPIO điều khiển.

---
### Câu 76
Trong API `RPi.GPIO` (Slide 30–33 Chương 3), xét một chân đang cấu hình `GPIO.OUT` dùng điều chế độ rộng xung `PWM` ở tần số 1000 Hz:
```python
pwm = GPIO.PWM(18, 1000)
pwm.start(50)
pwm.ChangeDutyCycle(75)
```
Chuỗi lệnh trên thực hiện chính xác điều gì?


- [ ] A. Khởi tạo chân 18 làm ngõ vào với điện trở kéo lên, đọc giá trị trong 50 ms rồi chuyển sang 75 ms.
- [ ] B. Xuất xung vuông 1000 V trong 50 giây rồi tăng lên 75 giây trước khi dừng hẳn.
- [x] <span style="color: red;">**C. Khởi tạo kênh PWM trên chân 18 ở tần số 1000 Hz, bắt đầu phát với chu kỳ nhiệm vụ (duty cycle) 50%, sau đó tăng độ rộng xung lên 75% (trong thang 0–100%).**</span>
- [ ] D. Tạo ngắt sự kiện trên chân 18 với thời gian chống dội `bouncetime` là 1000 ms.

> **Giải thích:** Slide 31 Chương 3 trình bày chi tiết cú pháp 3 hàm khởi tạo và điều chỉnh xung PWM trong `RPi.GPIO`.
> - **A (Sai):** Chân PWM là ngõ ra (`GPIO.OUT`), và các tham số `50`, `75` là phần trăm chu kỳ nhiệm vụ (`0–100%`), không phải mili-giây.
> - **B (Sai):** Các chân GPIO của Raspberry Pi hoạt động ở mức logic 3.3V (không thể xuất 1000 V) và tham số `50, 75` không phải số giây.
> - **C (Đúng):** Khớp chính xác API Slide 31: `GPIO.PWM(18, 1000)` đặt tần số 1000 Hz, `start(50)` phát 50% duty cycle, `ChangeDutyCycle(75)` đổi lên 75%.
> - **D (Sai):** Hàm tạo ngắt sự kiện là `GPIO.add_event_detect(...)` chứ không phải `GPIO.PWM(...)`.

---
### Câu 77
Khi kết thúc hoặc khởi đầu một chương trình sử dụng `RPi.GPIO` trên Raspberry Pi (Slide 33 Chương 3), mục đích của `GPIO.cleanup()` so với `GPIO.setwarnings(False)` là gì?


- [ ] A. `GPIO.cleanup()` xóa hệ điều hành Raspbian trên thẻ nhớ, còn `GPIO.setwarnings(False)` ngắt kết nối Wi-Fi.
- [ ] B. `GPIO.cleanup()` đổi chế độ từ BCM sang BOARD, còn `GPIO.setwarnings(False)` dừng toàn bộ luồng PWM.
- [ ] C. Hai hàm hoàn toàn đồng nghĩa và có thể dùng thay thế cho nhau để xuất mức điện áp cao `GPIO.HIGH`.
- [x] <span style="color: red;">**D. `GPIO.cleanup()` giải phóng và đặt lại các chân GPIO đã dùng để tránh xung đột với chương trình khác, còn `GPIO.setwarnings(False)` chỉ tắt thông báo cảnh báo khi chân đã được cấu hình trước đó.**</span>

> **Giải thích:** Step 5 ở Slide 33 Chương 3 phân biệt giữa thao tác dọn dẹp tài nguyên phần cứng thực sự và thao tác chỉ ẩn cảnh báo.
> - **A (Sai):** `GPIO.cleanup()` chỉ reset trạng thái các chân GPIO đã dùng trong script Python, hoàn toàn không đụng tới thẻ nhớ hay Wi-Fi.
> - **B (Sai):** `cleanup()` không đổi chế độ đánh số chân, còn tắt PWM là nhiệm vụ của `pwm.stop()`.
> - **C (Sai):** Hai hàm có chức năng hoàn toàn khác nhau và không hàm nào dùng để xuất mức `GPIO.HIGH`.
> - **D (Đúng):** Slide 33 nêu rõ: `GPIO.cleanup()` giải phóng chân tránh xung đột khi dùng lại ở chương trình khác, còn `GPIO.setwarnings(False)` chỉ tắt cảnh báo.

---
### Câu 78
Xét Ví dụ 2 ở Slide 35 Chương 3:
```python
GPIO.setmode(GPIO.BOARD)
GPIO.setup(11, GPIO.OUT)
while True:
    GPIO.output(11, GPIO.LOW)
    time.sleep(1)
    GPIO.output(11, GPIO.HIGH)
    time.sleep(2)
```
Nếu LED được mắc nối tiếp sao cho sáng khi chân 11 ở mức `HIGH`, kết quả hoạt động chính xác của LED là gì (lưu ý đơn vị của `time.sleep` trong Python)?


- [x] <span style="color: red;">**A. LED tắt trong 1 giây, sau đó sáng trong 2 giây và lặp lại vô hạn.**</span>
- [ ] B. LED tắt trong 1 mili-giây, sau đó sáng trong 2 mili-giây vì `time.sleep` tính bằng ms.
- [ ] C. LED sáng trong 1 giây rồi tắt trong 2 giây.
- [ ] D. Chương trình báo lỗi ngay ở dòng `GPIO.output(11, GPIO.LOW)` vì chân 11 ở chế độ `BOARD` là chân Ground.

> **Giải thích:** Theo Slide 33 và Ví dụ 2 ở Slide 35 Chương 3, hàm `time.sleep(seconds)` nhận tham số tính bằng giây.
> - **A (Đúng):** `GPIO.output(11, GPIO.LOW)` kèm `time.sleep(1)` tắt LED 1 giây, sau đó `GPIO.HIGH` kèm `time.sleep(2)` bật LED 2 giây lặp lại mãi.
> - **B (Sai):** `time.sleep()` của Python dùng đơn vị giây, khác với `delay()` của Arduino dùng đơn vị mili-giây.
> - **C (Sai):** Đảo ngược trạng thái bật/tắt vì lệnh `LOW` (tắt) chạy trước trong 1 giây rồi mới tới `HIGH` (sáng) 2 giây.
> - **D (Sai):** Ở chế độ `GPIO.BOARD`, chân `11` là chân GPIO hợp lệ (tương ứng BCM `GPIO 17`, không phải Ground).

---
### Câu 79
Quan sát Ví dụ 3 đọc nút bấm (Slide 36 Chương 3) và Ví dụ tổng hợp (Slide 39 Chương 3), sự khác biệt về trạng thái logic đọc được từ `GPIO.input(pin)` khi cấu hình điện trở kéo xuống (`GPIO.PUD_DOWN`) so với kéo lên (`GPIO.PUD_UP`) khi nút bấm chưa được nhấn (trạng thái nghỉ) là gì?


- [ ] A. Cả `PUD_DOWN` và `PUD_UP` đều luôn trả về `True` (1) khi chưa nhấn nút.
- [x] <span style="color: red;">**B. Với `PUD_DOWN` (nối 3.3V khi nhấn), trạng thái nghỉ đọc được là `0` (LOW); còn với `PUD_UP` (nối GND khi nhấn), trạng thái nghỉ đọc được là `1`/`True` (HIGH) và chuyển về `0`/`False` khi nhấn nút.**</span>
- [ ] C. Với `PUD_DOWN`, chân đọc được là `HIGH`, còn `PUD_UP` đọc được là `LOW` khi chưa nhấn nút.
- [ ] D. `PUD_DOWN` và `PUD_UP` chỉ áp dụng cho chân cấu hình `GPIO.OUT` để điều chỉnh độ sáng đèn LED.

> **Giải thích:** So sánh điện trở kéo xuống (`PUD_DOWN`, Slide 36) và kéo lên (`PUD_UP`, Slide 39) khi đọc nút bấm bằng `GPIO.input()`.
> - **A (Sai):** Với `PUD_DOWN`, chân bị kéo xuống mức 0 (`False`) khi chưa nhấn nút.
> - **B (Đúng):** `PUD_DOWN` giữ chân ở mức thấp `0` khi nhả và lên `1` khi nhấn nối nguồn; ngược lại `PUD_UP` giữ chân ở mức cao `1/True` khi nhả và xuống `0/False` khi nhấn nối GND.
> - **C (Sai):** Đảo ngược logic điện áp của hai loại điện trở kéo.
> - **D (Sai):** `PUD_DOWN` và `PUD_UP` chỉ dùng cho chân cấu hình ngõ vào (`GPIO.IN`) để tránh trạng thái trôi nổi (floating).

---
### Câu 80
So sánh hai kỹ thuật đọc trạng thái nút bấm trình bày ở Slide 37 Chương 3: Phương pháp Thăm dò (`Polling`) và Phương pháp Ngắt (`Interrupts` / `event-detect`), ưu điểm vượt trội và cơ chế thực thi của phương pháp Ngắt là gì?


- [ ] A. Ngắt bắt buộc vòng lặp chính phải kiểm tra liên tục `GPIO.input()` không cần `sleep()`, nhờ vậy giảm tải cho hàm callback.
- [ ] B. Hàm `my_callback` trong `GPIO.add_event_detect` chạy nối tiếp bên trong vòng lặp `while True` nên không hoạt động khi dùng `time.sleep()`.
- [x] <span style="color: red;">**C. Ngắt lắng nghe sự kiện chuyển cạnh (`RISING`, `FALLING`, `BOTH`) trên chân vào và kích hoạt hàm `callback` chạy trong một luồng riêng khi có sự kiện, không cần kiểm tra định kỳ liên tục.**</span>
- [ ] D. Ngắt chỉ nhận diện được mức điện áp tĩnh chứ không phát hiện được cạnh lên (`RISING`) hay cạnh xuống (`FALLING`).

> **Giải thích:** Slide 37 Chương 3 đối chiếu cơ chế Thăm dò (`Polling`) kiểm tra định kỳ với cơ chế Ngắt (`Interrupts / event-detect`) phản ứng theo sự kiện.
> - **A (Sai):** Kiểm tra liên tục `GPIO.input()` trong vòng lặp là nhược điểm của `Polling`, không phải `Interrupt`.
> - **B (Sai):** Slide 37 ghi rõ `my_callback` chạy trong một luồng riêng (`separate thread`) nên hoạt động độc lập kể cả khi luồng chính đang `time.sleep()`.
> - **C (Đúng):** Khớp nguyên văn Slide 37: `GPIO.add_event_detect` lắng nghe các sự kiện cạnh (`RISING`, `FALLING`, `BOTH`) và gọi `my_callback` ở luồng riêng.
> - **D (Sai):** Ngắt phát hiện chính xác sự chuyển mức theo cạnh `RISING` (lên), `FALLING` (xuống) hoặc `BOTH` (cả hai).

---
### Câu 81
Xét chương trình đọc nút bấm bằng xử lý ngắt ở Slide 38 Chương 3:
```python
GPIO.add_event_detect(swtch, GPIO.BOTH, switchledstate, 600)
try:
    while(True):
        time.sleep(1)
except KeyboardInterrupt:
    GPIO.cleanup()
```
Trong đoạn mã trên, hai tham số `GPIO.BOTH`, `600` và lệnh `time.sleep(1)` trong vòng lặp `while(True)` lần lượt đảm nhiệm vai trò gì?


- [ ] A. `GPIO.BOTH` bật cả 2 LED cùng lúc; `600` là tần số PWM (Hz); `time.sleep(1)` để tắt ngắt sau 1 giây.
- [ ] B. `GPIO.BOTH` chỉ bắt cạnh lên; `600` là thời gian giữ LED sáng (600 giây); `time.sleep(1)` để tăng tốc độ CPU lên 100%.
- [ ] C. `GPIO.BOTH` là tên chân số 600; `time.sleep(1)` bắt buộc để làm mới bộ đệm bàn phím trước khi bấm Ctrl+C.
- [x] <span style="color: red;">**D. `GPIO.BOTH` kích hoạt ngắt ở cả cạnh lên lẫn cạnh xuống; `600` là `bouncetime` (600 ms) tối thiểu giữa 2 lần phát sinh sự kiện để chống dội; `time.sleep(1)` giữ tiến trình chính không chiếm 100% CPU.**</span>

> **Giải thích:** Phân tích từng tham số của `add_event_detect` ở Slide 37–38 Chương 3 cùng chú thích `#to avoid 100% CPU usage` trên vòng `while(True)`.
> - **A (Sai):** `GPIO.BOTH` là loại sự kiện cạnh (không phải bật 2 LED) và `600` là thời gian chống dội phím (không phải tần số PWM).
> - **B (Sai):** `GPIO.BOTH` bắt cả hai cạnh (không riêng cạnh lên) và `600` là mili-giây (`bouncetime`), còn `time.sleep(1)` để giảm chứ không tăng tải CPU.
> - **C (Sai):** `GPIO.BOTH` là hằng số sự kiện chứ không phải số chân 600.
> - **D (Đúng):** `GPIO.BOTH` bắt cả cạnh lên/xuống; `600` là `bouncetime` tính bằng ms (tránh nhiễu cơ học); `time.sleep(1)` giúp vòng lặp chính không ngốn 100% CPU.

---
### Câu 82
Truy vết logic của hàm xử lý ngắt ở Slide 38 Chương 3: ban đầu `ledstate = True`, chân `led` (Pin 8) được khởi tạo `initial=ledstate` (đang bật). Mỗi lần có sự kiện cạnh hợp lệ trên chân `swtch` (Pin 7), hàm `switchledstate` thực thi `ledstate = not(ledstate)` và `GPIO.output(led, ledstate)`. Nếu người dùng nhấn rồi thả nút bấm 1 lần (với thời gian giữ nút > 600 ms), trạng thái cuối cùng của `led` là gì?


- [x] <span style="color: red;">**A. Vẫn là `True` (bật), vì nhấn nút tạo cạnh `RISING` (đảo thành `False`) và thả nút sau > 600 ms tạo cạnh `FALLING` (đảo lại thành `True`).**</span>
- [ ] B. Chuyển hẳn thành `False` (tắt) vì `GPIO.BOTH` bỏ qua cạnh xuống khi thả nút.
- [ ] C. Gây lỗi `RuntimeError` vì hàm callback không được phép sửa biến toàn cục `ledstate`.
- [ ] D. Nhấp nháy vô hạn 600 lần mỗi giây ngay cả khi đã ngừng tác động nút bấm.

> **Giải thích:** Truy vết biến `ledstate` ban đầu bằng `True` qua hàm `switchledstate` với sự kiện `GPIO.BOTH` ở Slide 38 Chương 3.
> - **A (Đúng):** Nhấn nút tạo sự kiện cạnh thứ nhất (sau >600 ms mới thả) làm `ledstate` đảo `True → False`; thả nút tạo sự kiện cạnh thứ hai đảo `False → True`.
> - **B (Sai):** `GPIO.BOTH` lắng nghe cả hai cạnh `RISING` và `FALLING`, nên khi thả nút hàm callback vẫn chạy một lần nữa.
> - **C (Sai):** Hàm `switchledstate` đã khai báo `global ledstate` nên sửa biến toàn cục hoàn toàn hợp lệ.
> - **D (Sai):** Sự kiện chỉ phát sinh khi có chuyển cạnh trên nút bấm chứ không tự lặp vô hạn khi giữ yên.

---
### Câu 83
Phân tích Ví dụ tổng hợp ở Slide 39 Chương 3:
- `pwmPin = 18` (100 Hz, `dc = 95`), `ledPin = 23`, `butPin = 17` (`GPIO.PUD_UP`).
- Khi `GPIO.input(butPin)` là `True` (nhả nút): `pwm.ChangeDutyCycle(dc)` và `ledPin` ở mức `LOW`.
- Khi `GPIO.input(butPin)` là `False` (nhấn giữ nút): `pwm.ChangeDutyCycle(100-dc)`, `ledPin` `HIGH` 0.075s rồi `LOW` 0.075s.
Khi người dùng **nhấn giữ nút**, hai đèn LED ở chân `pwmPin` và `ledPin` thay đổi thế nào?


- [ ] A. LED PWM sáng rực hơn (duty cycle tăng lên 100%) còn `ledPin` tắt hẳn.
- [x] <span style="color: red;">**B. LED PWM giảm độ sáng xuống rất mờ (duty cycle giảm từ 95% xuống `100 - 95 = 5%`), đồng thời `ledPin` nhấp nháy nhanh với chu kỳ 0.15 giây (sáng 0.075s, tắt 0.075s).**</span>
- [ ] C. LED PWM tắt hoàn toàn (`pwm.stop()`), còn `ledPin` sáng liên tục ở mức `HIGH`.
- [ ] D. Không có sự thay đổi nào vì `PUD_UP` khiến `GPIO.input(butPin)` luôn trả về `True` kể cả khi nhấn nút.

> **Giải thích:** Đọc hiểu nhánh `else: # button is pressed` trong chương trình tổng hợp Slide 39 Chương 3 (`dc = 95`, `butPin` dùng `PUD_UP`).
> - **A (Sai):** Khi nhấn nút, `ChangeDutyCycle(100-dc)` giảm duty cycle xuống `5%` (rất mờ) chứ không tăng lên 100%, và `ledPin` nhấp nháy chứ không tắt hẳn.
> - **B (Đúng):** Khi `GPIO.input(butPin)` là `False` (nhấn nút), PWM đổi thành `100 - 95 = 5%` và `ledPin` bật 0.075s rồi tắt 0.075s (chu kỳ 0.15s).
> - **C (Sai):** `pwm.stop()` chỉ được gọi trong khối `except KeyboardInterrupt:` khi nhấn Ctrl+C.
> - **D (Sai):** Nhờ điện trở kéo lên `PUD_UP`, khi nhấn nút chân nối GND nên `GPIO.input(butPin)` chuyển về `False` và đi vào nhánh `else`.

---
### Câu 84
Cũng trong Ví dụ tổng hợp ở Slide 39 Chương 3, khối `except KeyboardInterrupt:` gọi lần lượt `pwm.stop()` và `GPIO.cleanup()`. Nếu lập trình viên nhấn `Ctrl+C` để thoát chương trình nhưng quên viết khối `except` này, hệ quả trực tiếp là gì?


- [ ] A. Tệp Python bị xóa khỏi thư mục `/home/pi/Documents`.
- [ ] B. Không thể dùng phím `Ctrl+C` để ngắt vòng lặp `while 1:` trên Raspberry Pi.
- [x] <span style="color: red;">**C. Tín hiệu PWM và cấu hình chân GPIO vẫn còn giữ trạng thái cũ, dẫn đến cảnh báo hoặc xung đột chân khi chạy chương trình GPIO kế tiếp.**</span>
- [ ] D. Bo mạch Raspberry Pi bị khóa vĩnh viễn không thể truy cập qua mạng LAN.

> **Giải thích:** Slide 33 và Slide 39 Chương 3 nhấn mạnh tầm quan trọng của việc dọn dẹp PWM và chân GPIO trước khi thoát chương trình.
> - **A (Sai):** Thoát đột ngột không bao giờ xóa tệp mã nguồn Python trên đĩa.
> - **B (Sai):** `Ctrl+C` vẫn ném ngoại lệ `KeyboardInterrupt` làm dừng chương trình dù không viết `except`.
> - **C (Đúng):** Nếu bỏ qua `pwm.stop()` và `GPIO.cleanup()`, chân GPIO vẫn giữ cấu hình/tín hiệu cũ gây cảnh báo hoặc xung đột khi chạy script khác.
> - **D (Sai):** Lỗi không dọn dẹp GPIO chỉ ảnh hưởng trạng thái các chân phần cứng, không khóa quyền truy cập mạng LAN.

---
### Câu 85
Trong sơ đồ mô hình điều khiển GPIO qua Web Server trên Raspberry Pi ở Slide 40 Chương 3, các chân `GPIO.13`, `GPIO.19`, `GPIO.26` và hai chân `GPIO.20`, `GPIO.16` đóng vai trò gì trong hệ thống?


- [ ] A. Cả 5 chân đều làm đầu vào đọc dữ liệu từ 5 cảm biến nhiệt độ DHT22.
- [ ] B. `GPIO.13, 19, 26` là đầu vào từ Button/Motion Detector; `GPIO.20, 16` là đầu ra điều khiển LED.
- [ ] C. Cả 5 chân chỉ dùng để truyền tín hiệu mạng Ethernet 10/100 ra Local Network.
- [x] <span style="color: red;">**D. `GPIO.13, 19, 26` là ngõ ra (`OUT: Actuators`) điều khiển 3 đèn LED; `GPIO.20, 16` là ngõ vào (`IN: Sensors`) đọc nút bấm (`Button`) và cảm biến chuyển động (`Motion Detector`).**</span>

> **Giải thích:** Sơ đồ phần cứng kết nối với Flask WebServer trên Slide 40 Chương 3 phân tách rõ nhóm chân `OUT: Actuators` (trên) và `IN: Sensors` (dưới).
> - **A (Sai):** Trên sơ đồ chỉ có 2 cảm biến/ngõ vào ở phía dưới và 3 đèn LED ngõ ra ở phía trên.
> - **B (Sai):** Đảo ngược hướng mũi tên và nhãn chú thích `OUT: Actuators` với `IN: Sensors` trên sơ đồ Slide 40.
> - **C (Sai):** Các chân GPIO điều khiển thiết bị ngoại vi chứ không phải đường truyền Ethernet 10/100.
> - **D (Đúng):** Khớp đúng nhãn Slide 40: `GPIO.13, 19, 26` nối 3 LED (`OUT: Actuators`), còn `GPIO.20, 16` nối `Button` và `Motion Detector` (`IN: Sensors`).

---
### Câu 86
Khi xây dựng Local Web Server trên Raspberry Pi bằng Python Flask Microframework (Slide 43–52 Chương 3), quy ước cấu trúc thư mục bắt buộc để hàm `render_template('index.html')` và thẻ `<link rel="stylesheet" href='../static/style.css' />` hoạt động đúng là gì?


- [x] <span style="color: red;">**A. Tệp `index.html` phải đặt trong thư mục `templates/`, còn `style.css` và hình ảnh đặt trong thư mục `static/` nằm cùng cấp với `app.py`.**</span>
- [ ] B. Cả `index.html` và `style.css` phải đặt cùng trong thư mục `/etc/flask/public/` bên ngoài dự án.
- [ ] C. `index.html` phải đặt trong `static/`, còn `style.css` đặt trong `templates/`.
- [ ] D. Phải biên dịch `index.html` và `style.css` thành mã nhị phân `.bin` trước khi khởi chạy `python3 app.py`.

> **Giải thích:** Slide 43, 49 và 51 Chương 3 quy định cấu trúc thư mục chuẩn của một ứng dụng Python Flask (`/myFirstApp` chứa `app.py`, `/templates`, `/static`).
> - **A (Đúng):** Slide 49 ghi rõ Flask tìm tệp HTML trong thư mục `templates` cùng cấp `app.py`, còn Slide 51–58 đặt CSS và ảnh trong thư mục `static`.
> - **B (Sai):** Flask không yêu cầu đưa tệp giao diện ra thư mục hệ thống `/etc/flask/public/`.
> - **C (Sai):** Hoán đổi nhầm vị trí của hai thư mục quy ước `templates` và `static`.
> - **D (Sai):** Tệp HTML và CSS là văn bản thuần được Flask nạp và phục vụ trực tiếp, không cần biên dịch ra `.bin`.

---
### Câu 87
Trong mã nguồn khởi chạy ứng dụng Flask ở Slide 44–46 và Slide 53 Chương 3:
```python
app.run(debug=True, host='0.0.0.0')
```
Vì sao phải truyền `host='0.0.0.0'` thay vì để mặc định `127.0.0.1`, và người dùng dùng điện thoại trong cùng mạng LAN truy cập Raspberry Pi (giả sử IP là `192.168.1.3`) qua cổng mặc định nào của Flask?


- [ ] A. Để chạy giao thức HTTPS trên cổng 443 với chứng thư số X.509 tự ký.
- [ ] B. Để khóa không cho bất kỳ máy nào khác truy cập, chỉ mở được trên trình duyệt Chromium của Raspberry Pi.
- [x] <span style="color: red;">**C. Để lắng nghe kết nối từ mọi giao diện mạng giúp thiết bị khác trong mạng nội bộ truy cập được qua cổng mặc định `5000` (ví dụ `http://192.168.1.3:5000/`).**</span>
- [ ] D. Để chuyển đổi Flask sang giao thức MQTT Broker chạy trên cổng 1883.

> **Giải thích:** Theo Slide 45–46 và Slide 53 Chương 3, tham số `host='0.0.0.0'` mở rộng phạm vi lắng nghe ra mạng LAN trên cổng mặc định của Flask.
> - **A (Sai):** `app.run(debug=True, host='0.0.0.0')` chạy HTTP thường trên cổng `5000`, không tự bật HTTPS cổng 443.
> - **B (Sai):** Ngược lại: giữ `127.0.0.1` mới giới hạn truy cập nội bộ trên máy Pi, còn `0.0.0.0` cho phép thiết bị khác truy cập.
> - **C (Đúng):** Slide 45 ghi `host='0.0.0.0'` giúp ứng dụng web truy cập được từ mọi thiết bị trên mạng, và Slide 46/53 minh họa cổng mặc định là `5000`.
> - **D (Sai):** Flask là web server HTTP/HTML, không phải MQTT Broker cổng 1883.

---
### Câu 88
Theo giải thích ở Slide 47 Chương 3, một route trong Flask như `@app.route('/')` / `def index(): return 'Hello world'` gồm ba thành phần nào?


- [ ] A. Tên cơ sở dữ liệu MySQL, cổng GPIO đầu vào và hàm ngắt callback.
- [ ] B. Biến CSS toàn cục, khóa phiên (session key) và bộ định tuyến RabbitMQ.
- [ ] C. Địa chỉ MAC thiết bị, tốc độ baud Serial và thời gian trễ `time.sleep()`.
- [x] <span style="color: red;">**D. Decorator `@app.route(...)` xác định URL điểm vào, tên hàm (`index`) đại diện cho route và giá trị `return` là nội dung trả về trình duyệt.**</span>

> **Giải thích:** Slide 47 Chương 3 phân tích rõ cấu tạo 3 phần của một định tuyến cơ bản trong Flask.
> - **A (Sai):** Route Flask ánh xạ URL web vào hàm Python, không định nghĩa tên CSDL hay ngắt phần cứng trong cú pháp `@app.route`.
> - **B (Sai):** Cú pháp route không liên quan đến biến CSS, session key hay RabbitMQ.
> - **C (Sai):** Route URL không cấu hình địa chỉ MAC, tốc độ baud hay `time.sleep()`.
> - **D (Đúng):** Khớp chính xác 3 phần ở Slide 47: `@app.route('/')` định nghĩa URL vào, `def index():` đặt tên cho route và `return '...'` trả về nội dung trang.

---
### Câu 89
Phân tích đoạn mã định tuyến động (`dynamic route`) điều khiển 3 đèn LED của Raspberry Pi qua Internet ở Slide 55–57 Chương 3:
```python
@app.route('/<deviceName>/<action>')
def do(deviceName, action):
    if deviceName == "ledRed": actuator = ledRed
    ...
    if action == "on": GPIO.output(actuator, GPIO.HIGH)
    if action == "off": GPIO.output(actuator, GPIO.LOW)
```
Khi người dùng nhấn nút `<a href="/ledRed/on" class="button">TURN ON</a>` trên giao diện web (Slide 58), luồng thực thi nào diễn ra tiếp theo trong hàm `do` để cập nhật lại giao diện?


- [x] <span style="color: red;">**A. `GPIO.output(ledRed, GPIO.HIGH)` bật chân BCM 13, hàm đọc lại trạng thái các chân bằng `GPIO.input(...)` vào `templateData` và trả về `render_template('index.html', ...)` cùng bộ biến trạng thái đó.**</span>
- [ ] B. Hàm trả về tệp JSON thô qua cổng 1883 và không gọi `render_template`.
- [ ] C. Hàm gọi `GPIO.cleanup()` ngay sau `GPIO.output(actuator, GPIO.HIGH)` làm tắt ngay đèn LED vừa bật.
- [ ] D. Trình duyệt tự động chạy mã Python `RPi.GPIO` trực tiếp trên điện thoại mà không gửi yêu cầu HTTP về Raspberry Pi.

> **Giải thích:** Theo mã nguồn điều khiển GPIO qua Flask ở Slide 55–58 Chương 3, mỗi yêu cầu URL điều khiển vừa tác động phần cứng vừa render lại trạng thái mới nhất.
> - **A (Đúng):** Hàm `do('ledRed', 'on')` xuất `GPIO.HIGH` ra chân `ledRed` (BCM 13), đọc lại trạng thái 3 LED bằng `GPIO.input(...)` vào `templateData` rồi gọi `render_template('index.html', ...)`.
> - **B (Sai):** Ví dụ Slide 57 trả về trang HTML qua `render_template`, không trả JSON qua cổng 1883.
> - **C (Sai):** Hàm `do()` không gọi `GPIO.cleanup()`; nếu gọi sẽ xóa thiết lập chân LED ngay sau khi bật.
> - **D (Sai):** Trình duyệt chỉ gửi yêu cầu HTTP GET tới đường dẫn `/ledRed/on` để mã Python phía Raspberry Pi thực thi `RPi.GPIO`.

---
### Câu 90
Trong mã nguồn Flask điều khiển LED (Slide 55–56 Chương 3), dù 3 chân `ledRed` (13), `ledYellow` (19), `ledGreen` (26) đều đã được cấu hình là `GPIO.OUT`, tại sao trong cả `index()` và `do()` lập trình viên vẫn gọi `GPIO.input(ledRed)`?


- [ ] A. Để chuyển đổi tạm thời chân `ledRed` từ chế độ `GPIO.OUT` thành đầu vào đọc nút bấm.
- [x] <span style="color: red;">**B. Để đọc trạng thái hiện tại (0 hoặc 1 / HIGH hoặc LOW) đang xuất trên chân GPIO đầu ra đó nhằm truyền ra template hiển thị `Status`.**</span>
- [ ] C. Vì `GPIO.output` trả về một chuỗi HTML cần được lọc qua `GPIO.input`.
- [ ] D. Để kích hoạt xung PWM ở tần số 1000 Hz cho cả 3 đèn LED.

> **Giải thích:** Slide 56–57 Chương 3 sử dụng `GPIO.input(pin)` trên các chân đang cấu hình `GPIO.OUT` để đồng bộ trạng thái thực tế lên giao diện web.
> - **A (Sai):** Gọi `GPIO.input()` không làm thay đổi chế độ `GPIO.OUT` đã thiết lập trước đó bằng `GPIO.setup()`.
> - **B (Đúng):** `GPIO.input()` đọc mức logic hiện tại (0 hoặc 1) đang có trên chân đầu ra để gán vào `ledRedSts`, `ledYellowSts`, `ledGreenSts` hiển thị trên web.
> - **C (Sai):** `GPIO.output()` là thủ tục xuất tín hiệu trả về `None`, không trả về chuỗi HTML.
> - **D (Sai):** Ứng dụng điều khiển bật/tắt kỹ thuật số (`HIGH/LOW`), không dùng PWM 1000 Hz.

---
### Câu 91
Quan sát tệp HTML template trong Slide 58 Chương 3:
```html
<h3> RED LED --> {{ledRed}}</h3>
```
Cặp dấu ngoặc nhọn kép `{{ledRed}}` hoạt động như thế nào khi Flask xử lý lệnh `return render_template('index.html', **templateData)`?


- [ ] A. Là cú pháp CSS định nghĩa màu nền `#54ff9f` cho dòng chữ `RED LED`.
- [ ] B. Là hàm JavaScript chạy phía trình duyệt để mở kết nối WebSocket tới ESP32.
- [x] <span style="color: red;">**C. Là biến mẫu (Jinja2 template placeholder) được Flask thay thế bằng giá trị của khóa `'ledRed'` trong từ điển `templateData` trước khi gửi HTML về trình duyệt.**</span>
- [ ] D. Là thẻ chú thích HTML bị trình duyệt bỏ qua không hiển thị lên màn hình.

> **Giải thích:** Slide 56–58 Chương 3 minh họa cơ chế truyền biến động từ Python Flask sang tệp HTML thông qua bộ nạp mẫu Jinja2.
> - **A (Sai):** Cú pháp CSS quy định màu nền nằm riêng trong tệp `style.css` ở Slide 60, không dùng cặp `{{...}}`.
> - **B (Sai):** `{{ledRed}}` được xử lý trên server bởi Flask trước khi trả HTML về trình duyệt, không phải mã JavaScript mở WebSocket.
> - **C (Đúng):** Đây là cú pháp placeholder của template Flask/Jinja2: giá trị `0` hoặc `1` của khóa `'ledRed'` trong `templateData` sẽ được điền vào vị trí này khi render.
> - **D (Sai):** Chú thích HTML có dạng `<!-- ... -->`, còn `{{ledRed}}` hiển thị trực tiếp trạng thái `0/1` lên trang web.

---
### Câu 92
Để triển khai ứng dụng web điều khiển GPIO Raspberry Pi (Slide 43–60 Chương 3), lệnh cài đặt Flask trên Raspberry Pi OS và lệnh chạy server lần lượt là gì?


- [ ] A. `pip install arduino-ide` và `gcc app.py -o app`.
- [ ] B. `npm install express` và `node app.py`.
- [ ] C. `sudo apt-get install rabbitmq-server` và `java app.py`.
- [x] <span style="color: red;">**D. `sudo apt-get install python3-flask` và `python3 app.py`.**</span>

> **Giải thích:** Slide 43 và Slide 46 Chương 3 cung cấp chính xác câu lệnh cài đặt gói Flask cho Python 3 và lệnh khởi chạy ứng dụng.
> - **A (Sai):** `arduino-ide` và `gcc` dùng cho lập trình C/C++, không cài đặt hay chạy Flask Python.
> - **B (Sai):** `npm install express` và `node` thuộc hệ sinh thái Node.js, không phải Python Flask.
> - **C (Sai):** `rabbitmq-server` và `java` dùng cho bài toán AMQP ở Chương 2.
> - **D (Đúng):** Khớp nguyên văn Slide 43 & 46: cài bằng `sudo apt-get install python3-flask` và chạy bằng `python3 app.py`.

---
### Câu 93
Theo sơ đồ `ESP32 Publish Data to Raspberry Pi LAMP Server` (Slide 61 Chương 3), thành phần phần cứng, giao thức truyền dữ liệu và bộ phần mềm máy chủ trên Raspberry Pi được kết hợp như thế nào?


- [x] <span style="color: red;">**A. ESP32/ESP8266 gắn cảm biến `BME280` (nhiệt độ, độ ẩm, áp suất) gửi `HTTP POST` mỗi 30 giây qua Wi-Fi tới Raspberry Pi chạy `LAMP` (Linux, Apache, MySQL, PHP).**</span>
- [ ] B. Arduino Uno gắn cảm biến siêu âm gửi bản tin `CoAP/UDP` mỗi 1 giây tới máy chủ Windows IIS chạy MongoDB.
- [ ] C. Raspberry Pi gửi bản tin `MQTT` mỗi 30 giây tới ESP32 chạy máy chủ PHP và cơ sở dữ liệu PostgreSQL.
- [ ] D. ESP32 kết nối trực tiếp với trình duyệt laptop qua Bluetooth OBD II mà không cần router Wi-Fi hay cơ sở dữ liệu.

> **Giải thích:** Sơ đồ ở Slide 61 Chương 3 minh họa trọn vẹn mô hình thu thập dữ liệu cảm biến môi trường từ ESP32/ESP8266 đẩy về Raspberry Pi LAMP Server.
> - **A (Đúng):** Khớp chính xác các khối trên Slide 61: `ESP32 or ESP8266 + BME280 sensor` đo Temperature/Humidity/Pressure gửi `HTTP POST request every 30 seconds` tới `Raspberry Pi LAMP server (Linux Apache MySQL PHP)`.
> - **B (Sai):** Sơ đồ không dùng Arduino Uno, CoAP/UDP hay Windows IIS MongoDB.
> - **C (Sai):** Chiều gửi dữ liệu là từ ESP32/ESP8266 lên Raspberry Pi LAMP Server qua HTTP POST, không phải từ Pi xuống ESP32 qua MQTT.
> - **D (Sai):** Sơ đồ minh họa rõ kết nối qua `Wi-Fi` thông qua `router (access point)` và lưu trữ vào `MySQL`.

---
### Câu 94
Trong kiến trúc LAMP Server ở Slide 61 Chương 3, hai kịch bản PHP `/post-esp-data.php` và `/esp-data.php` đảm nhiệm hai vai trò tách biệt nào?


- [ ] A. `/post-esp-data.php` dùng để hiển thị biểu đồ cho người dùng, còn `/esp-data.php` dùng để biên dịch firmware ESP32.
- [x] <span style="color: red;">**B. `/post-esp-data.php` tiếp nhận dữ liệu cảm biến từ HTTP POST của ESP32 để ghi vào MySQL, còn `/esp-data.php` truy vấn MySQL để trực quan hóa dữ liệu trên mạng cục bộ.**</span>
- [ ] C. Cả hai tệp đều chạy trực tiếp bên trong vi điều khiển ESP8266 để tạo điểm phát Wi-Fi.
- [ ] D. `/post-esp-data.php` làm MQTT Broker, còn `/esp-data.php` làm RabbitMQ Exchange.

> **Giải thích:** Hai hộp biểu tượng PHP trong sơ đồ Slide 61 Chương 3 thể hiện rõ quy trình ghi dữ liệu và truy xuất hiển thị trên mạng cục bộ.
> - **A (Sai):** Đảo ngược chức năng hai tệp PHP, đồng thời máy chủ LAMP không biên dịch firmware ESP32.
> - **B (Đúng):** Trên sơ đồ Slide 61, `/post-esp-data.php` nhận HTTP POST và thực hiện `Publish sensor readings to database (MySQL)`, còn `/esp-data.php` đọc từ MySQL để `Data visualization on your local network`.
> - **C (Sai):** Các tệp `.php` chạy trên Apache web server của Raspberry Pi, không chạy bên trong ESP8266.
> - **D (Sai):** Hệ thống ở Slide 61 sử dụng HTTP POST + MySQL + PHP, không sử dụng MQTT Broker hay RabbitMQ.

---
### Câu 95
Theo Mục 3.2 (Slide 62 Chương 3), ba dịch vụ cần thiết phải có trên máy chủ/đám mây cho một hệ thống IoT và hai hướng giải pháp triển khai tổng quát là gì?


- [ ] A. Dịch vụ biên dịch C++, dịch vụ in 3D, dịch vụ DHCP; hai giải pháp là dùng USB hoặc thẻ nhớ SD.
- [ ] B. Dịch vụ email, dịch vụ DNS, dịch vụ VPN; hai giải pháp là mạng có dây hoặc vệ tinh.
- [x] <span style="color: red;">**C. Lưu trữ dữ liệu (`database`), trình bày/giám sát (`representation/Dashboard`) và phân tích dữ liệu; hai giải pháp là tự xây dựng phần mềm trên máy chủ hoặc dùng nền tảng IoT cloud services.**</span>
- [ ] D. Dịch vụ nén ảnh, dịch vụ giải mã video và dịch vụ diệt virus; hai giải pháp là Polling hoặc Interrupt.

> **Giải thích:** Slide 62 Chương 3 tổng kết 3 dịch vụ lõi trên máy chủ IoT và 2 phương án xây dựng hạ tầng.
> - **A (Sai):** Biên dịch C++, in 3D hay DHCP không phải 3 dịch vụ dữ liệu IoT nêu ở Slide 62.
> - **B (Sai):** Email, DNS hay VPN là dịch vụ mạng/hạ tầng chung, không phải 3 dịch vụ trình bày ở mục 3.2.
> - **C (Đúng):** Khớp nguyên văn Slide 62: 3 dịch vụ là lưu trữ (`database`), trình bày/giám sát (`Dashboard`) và phân tích dữ liệu; 2 giải pháp là tự xây dựng trên máy chủ hoặc dùng nền tảng IoT cloud services.
> - **D (Sai):** Polling và Interrupt là kỹ thuật đọc nút bấm GPIO (Slide 37), không phải giải pháp triển khai dịch vụ máy chủ.

---
### Câu 96
Trong bài toán thiết kế hệ thống ứng dụng IoT cho nông nghiệp thủy canh (`Smart Hydroponic`, Slide 63–66 Chương 3), bộ thông số cảm biến đặc thù cần thu thập và cơ chế giao tiếp của ESP32 với các cơ cấu chấp hành (`pumps, lamp, fan, heater`) là gì?


- [ ] A. Cảm biến vân tay, GPS, gia tốc kế; điều khiển trực tiếp động cơ 220V từ chân GPIO 3.3V không cần cách ly.
- [ ] B. Cảm biến bụi mịn PM2.5, NO2, CO; điều khiển thiết bị chấp hành qua giao thức Bluetooth OBD II.
- [ ] C. Cảm biến nhịp tim ECG, ánh sáng RGB; giao tiếp với bơm nước thông qua thẻ NFC 13.56 MHz.
- [x] <span style="color: red;">**D. Cảm biến `pH`, `TDS/EC`, nhiệt độ, độ ẩm; giao tiếp điều khiển các thiết bị chấp hành thông qua `relay`.**</span>

> **Giải thích:** Slide 63–66 Chương 3 mô tả chi tiết các cảm biến dung dịch/môi trường thủy canh và mạch giao tiếp đóng cắt cơ cấu chấp hành.
> - **A (Sai):** Chân GPIO ESP32 hoạt động ở mức 3.3V dòng nhỏ, không thể kéo trực tiếp tải công suất hay động cơ 220V nếu không qua mạch cách ly/relay.
> - **B (Sai):** Bụi mịn PM2.5 và OBD II là cảm biến/thiết bị của bài toán không khí và giao thông ở Chương 5.
> - **C (Sai):** Bơm nước không điều khiển qua thẻ NFC 13.56 MHz.
> - **D (Đúng):** Slide 63–66 chỉ rõ bộ cảm biến `EC/TDS, pH, temp, humidity` và `Interface to actuator by relay` để điều khiển `pumps, lamp, fan, heater`.

---
### Câu 97
Quan sát sơ đồ kiến trúc hệ thống thủy canh 3 phần (Slide 65 Chương 3) sử dụng `MQTT Broker (iot.eclipse.org)` và `Database (MySQL)`, 4 dịch vụ MQTT chạy trên Server (Part 2) bao gồm những dịch vụ nào?


- [x] <span style="color: red;">**A. `Authentication service`, `Collect (sensors data) service`, `Control service` và `keep_alive service`.**</span>
- [ ] B. `HTML Rendering service`, `CSS Styling service`, `PWM Timer service` và `UART Bridge service`.
- [ ] C. `DNS Resolver`, `ARP Cache`, `UPnP Port Forwarder` và `SSH Tunnel`.
- [ ] D. `Arduino Compiler`, `Boards Manager`, `Device Manager` và `Serial Plotter`.

> **Giải thích:** Khung `Part 2: mqtt services on Server` ở Slide 65 Chương 3 liệt kê chính xác 4 dịch vụ lắng nghe và điều phối tương ứng với 4 topic trên Broker.
> - **A (Đúng):** Khớp nguyên văn 4 dịch vụ trên Slide 65: `Authentication service`, `Collect (sensors data) service`, `Control service` và `keep_alive service`.
> - **B (Sai):** HTML/CSS là phần giao diện Web Server (Part 3), còn PWM/UART thuộc phần cứng/firmware thiết bị.
> - **C (Sai):** DNS, ARP, UPnP và SSH là các giao thức mạng/hệ thống, không phải 4 dịch vụ MQTT của hệ thống thủy canh.
> - **D (Sai):** Arduino Compiler hay Device Manager là công cụ lập trình trên máy tính cá nhân.

---
### Câu 98
Theo đúng thứ tự đánh số luồng thông điệp `(1a)` → `(4b)` trong sơ đồ kiến trúc hệ thống thủy canh (Slide 65 Chương 3), cơ chế xác thực thiết bị trước khi gửi dữ liệu cảm biến diễn ra như thế nào?


- [ ] A. ESP32 gửi ngay dữ liệu cảm biến ở bước `(1a)` không cần xác thực, sau đó mới gửi mật khẩu ở bước `(4a)`.
- [x] <span style="color: red;">**B. ESP32 publish `(id, passwd)` lên `authentication topics` `(1a)` cho `Authentication service` subscribe `(1b)`; Server trả kết quả `PASS/FAIL` qua `(1c)–(1d)`, sau đó ESP32 mới publish `(id, sensors data, KEY)` lên `collect topics` `(2a)`.**</span>
- [ ] C. Server chủ động publish `(id, passwd)` của người dùng web xuống `control topic` để xin ESP32 cấp quyền truy cập MySQL.
- [ ] D. Mọi thiết bị ESP32 gửi dữ liệu thẳng vào `MySQL` qua cổng 3306 mà không đi qua MQTT Broker.

> **Giải thích:** Luồng bước `(1a)` đến `(2b)` trên sơ đồ Slide 65 Chương 3 minh họa quy trình xác thực thiết bị trước khi cho phép gửi dữ liệu cảm biến kèm `KEY`.
> - **A (Sai):** Thiết bị phải qua bước `(1a)–(1d)` nhận kết quả xác thực `PASS/FAIL` trước khi gửi dữ liệu ở bước `(2a)`.
> - **B (Đúng):** Khớp đúng nhãn và mũi tên Slide 65: `(1a)` ESP32 publish `(id, passwd)` → `(1b)` Authentication service subscribe → `(1c)–(1d)` trả `PASS/FAIL` → `(2a)` ESP32 publish `(id, sensors data, KEY)`.
> - **C (Sai):** ESP32 mới là bên gửi `(id, passwd)` lên `authentication topics` để Server kiểm tra; `control topic` dành cho lệnh điều khiển `(3a)–(3b)`.
> - **D (Sai):** ESP32 giao tiếp qua `MQTT Broker (iot.eclipse.org)`, không kết nối thẳng vào cổng MySQL.

---
### Câu 99
Cũng trong sơ đồ Slide 65 Chương 3, để tiết kiệm năng lượng cho thiết bị `ESP32` (Part 1) và hỗ trợ theo dõi/vận hành phía `Web server app` (Part 3), hai phần này được thiết kế với các tính năng cụ thể nào?


- [ ] A. ESP32 luôn ép CPU chạy 100% không nghỉ; Web server app chỉ xuất tệp văn bản thô không có đồ thị.
- [ ] B. ESP32 chạy hệ điều hành Windows IoT; Web server app chỉ cho phép đọc MySQL mà không có GUI gửi lệnh điều khiển.
- [x] <span style="color: red;">**C. ESP32 dùng chế độ `light sleep` hoặc `power save mode` trên firmware; Web server app đảm nhiệm trình bày dữ liệu (`views, graphs`), quản lý dữ liệu (`database query`), giao diện điều khiển (`Control GUI`) và phân tích dữ liệu.**</span>
- [ ] D. ESP32 sử dụng `Polling` nút bấm không nghỉ; Web server app tắt toàn bộ chức năng truy vấn cơ sở dữ liệu.

> **Giải thích:** Hai khung chú thích `Part 1: Device (ESP32)` và `Part 3: Web server app` ở phía dưới Slide 65 Chương 3 nêu rõ các yêu cầu thiết kế này.
> - **A (Sai):** ESP32 cần tối ưu năng lượng chứ không ép CPU 100%, và Web server app có vẽ biểu đồ (`views, graphs`).
> - **B (Sai):** ESP32 dùng FreeRTOS (không phải Windows IoT) và Web server app có `Control GUI` để gửi lệnh điều khiển xuống ESP32.
> - **C (Đúng):** Khớp chính xác nội dung `Part 1` (`light sleep or power save mode`) và `Part 3` (`views, graphs`, `database query`, `Control GUI`, `Data Analysis`) trên Slide 65.
> - **D (Sai):** Web server app sử dụng trực tiếp truy vấn cơ sở dữ liệu (`Database Query`) với MySQL.

---
### Câu 100
Theo sơ đồ `Kiến trúc Firmware trên thiết bị ESP32` (Slide 67 Chương 3), ngay sau khi `START`, hệ thống khởi tạo song song ba nhánh thực thi nào?


- [ ] A. Chỉ khởi chạy `TASK 5` và chờ người dùng bấm nút trên trang web Flask rồi mới kết nối Wi-Fi.
- [ ] B. Chạy tuần tự: đọc hết cảm biến trong 1 năm → ghi vào EEPROM → sau đó mới bật Wi-Fi và MQTT.
- [ ] C. Chạy `TASK 4` gửi dữ liệu rác trước, rồi mới gọi `TASK 2` đọc cảm biến và kiểm tra `Authenticated?`.
- [x] <span style="color: red;">**D. Nhánh 1 kết nối Wi-Fi → khởi chạy MQTT → vào `TASK 1 (MQTT_EVENT_HANDLER)`; đồng thời chạy song song `TASK 2 (READ SENSOR_DATA)` và `TASK 3 (CONTROL ACTUATORS)`.**</span>

> **Giải thích:** Sơ đồ khối Firmware ESP32 ở Slide 67 Chương 3 rẽ 3 đường song song ngay từ nút `START` để tận dụng đa nhiệm FreeRTOS.
> - **A (Sai):** Không thể chạy `TASK 5` (Publish KeepAlive) khi chưa kết nối Wi-Fi và MQTT.
> - **B (Sai):** ESP32 không chờ đọc cảm biến suốt 1 năm vào EEPROM mới bật mạng; các task chạy song song ngay lúc khởi động.
> - **C (Sai):** `TASK 4` phụ thuộc kết quả `Authenticated? = YES` trong `TASK 1`, không thể chạy trước khi xác thực.
> - **D (Đúng):** Đúng với 3 đường đi từ `START` trên Slide 67: nhánh giữa `Connect wifi → Start MQTT → TASK 1`, nhánh trái `TASK 2 (READ SENSOR_DATA)` và nhánh phải `TASK 3 (CONTROL ACTUATORS)`.

---
### Câu 101
Phân tích luồng dữ liệu giữa 5 Task trong sơ đồ Firmware ESP32 (Slide 67 Chương 3): hai cấu trúc trung gian `Sensors data buffer` và `Command queue` đóng vai trò kết nối các cặp Task nào?


- [x] <span style="color: red;">**A. `TASK 2 (READ SENSOR_DATA)` ghi vào `Sensors data buffer` để `TASK 4 (Publish sensors data)` đọc và gửi đi; `TASK 1` nhận lệnh (`Receive command`) đẩy vào `Command queue` để `TASK 3 (CONTROL ACTUATORS)` lấy ra thực thi.**</span>
- [ ] B. `TASK 5 (Publish KeepAlive)` ghi vào `Sensors data buffer` để `TASK 3` điều khiển đèn LED; `TASK 2` đọc lệnh từ `Command queue`.
- [ ] C. `Command queue` chỉ lưu thông tin mật khẩu Wi-Fi, còn `Sensors data buffer` chỉ lưu lịch sử lỗi biên dịch.
- [ ] D. Cả `TASK 2` và `TASK 3` đều ghi trực tiếp vào `MQTT Broker` mà không thông qua hàng đợi hay bộ đệm nào.

> **Giải thích:** Hai hình bình hành `Sensors data buffer` và `Command queue` trên Slide 67 Chương 3 đóng vai trò hàng đợi/bộ đệm giao tiếp giữa các FreeRTOS Task.
> - **A (Đúng):** Mũi tên trên Slide 67 chỉ rõ: `TASK 2` đẩy dữ liệu vào `Sensors data buffer` cho `TASK 4` publish; `TASK 1` nhận lệnh đẩy vào `Command queue` cho `TASK 3` điều khiển actuator.
> - **B (Sai):** `TASK 5` chỉ publish gói tin giữ kết nối (`KeepAlive`) chứ không ghi dữ liệu cảm biến vào buffer.
> - **C (Sai):** Cấu hình Wi-Fi không nằm trong `Command queue`, và buffer chứa giá trị cảm biến chứ không chứa log biên dịch.
> - **D (Sai):** `TASK 2` và `TASK 3` tách biệt khỏi tầng mạng MQTT thông qua hai vùng đệm trung gian là `Sensors data buffer` và `Command queue`.

---
### Câu 102
Trong nhánh `TASK 1 (MQTT_EVENT_HANDLER)` của sơ đồ Firmware ESP32 (Slide 67 Chương 3), điều kiện rẽ nhánh `Authenticated?` kiểm soát việc kích hoạt các tác vụ nào?


- [ ] A. Nếu `NO` thì bỏ qua xác thực và lập tức chạy `TASK 4` gửi dữ liệu cảm biến lên Broker.
- [x] <span style="color: red;">**B. Nếu `NO` thì lặp lại bước `Request Authentication`; chỉ khi `YES` mới kích hoạt nhận lệnh (`Receive command`) đồng thời cho phép `TASK 4 (Publish sensors data)` và `TASK 5 (Publish KeepAlive)` hoạt động.**</span>
- [ ] C. Nếu `YES` thì dừng ngay kết nối Wi-Fi và tắt `TASK 3` để tiết kiệm pin.
- [ ] D. Nếu `NO` thì tự động chuyển đổi giao thức từ MQTT sang CoAP/UDP.

> **Giải thích:** Khối điều kiện hình thoi `Authenticated?` bên trong `TASK 1 (MQTT_EVENT_HANDLER)` ở Slide 67 Chương 3 kiểm soát trạng thái phiên làm việc.
> - **A (Sai):** Nếu `NO`, luồng đi xuống `Request Authentication` và quay vòng lại kiểm tra, không cho phép `TASK 4` gửi dữ liệu.
> - **B (Đúng):** Đúng với hai nhánh `NO` (lặp `Request Authentication`) và `YES` (cho phép `Receive command`, `TASK 4 Publish sensors data` và `TASK 5 Publish KeepAlive`) trên Slide 67.
> - **C (Sai):** Khi xác thực thành công (`YES`), hệ thống duy trì Wi-Fi và bật nhận lệnh cho `TASK 3` chứ không tắt thiết bị.
> - **D (Sai):** Firmware sử dụng thống nhất giao thức MQTT trên TCP, không tự chuyển sang CoAP/UDP.

---
### Câu 103
Xét tình huống phát triển một bộ điều khiển tưới thủy canh cần vừa đọc liên tục cảm biến `pH/EC`, vừa duy trì kết nối MQTT ổn định để nhận lệnh bật/tắt bơm tức thời mà không bị `delay()` làm treo mạch. Dựa trên kiến thức Chương 3, vì sao `ESP32` phù hợp hơn `Arduino Uno` cho kiến trúc 5 Task này?


- [ ] A. Vì Arduino Uno không hỗ trợ ngôn ngữ C++ trên Arduino IDE.
- [ ] B. Vì Arduino Uno có tới 40 chân GPIO và RAM 1 GB nên quá cồng kềnh cho mạch PCB nhỏ.
- [x] <span style="color: red;">**C. Vì ESP32 tích hợp sẵn Wi-Fi và hệ điều hành FreeRTOS cho phép chạy đa nhiệm song song các Task độc lập (đọc cảm biến, xử lý sự kiện MQTT, điều khiển relay, gửi keep-alive), trong khi Arduino Uno dùng ATmega328 8-bit không có HĐH và không có Wi-Fi tích hợp.**</span>
- [ ] D. Vì ESP32 sử dụng Python Flask Microframework làm nhân điều khiển ngắt thời gian thực.

> **Giải thích:** Đối chiếu Slide 4 (Arduino Uno) và Slide 8, 66–67 (ESP32) Chương 3 cho thấy lý do phần cứng và hệ điều hành quyết định khả năng đa nhiệm kết nối mạng.
> - **A (Sai):** Arduino Uno vẫn lập trình bằng C/C++ trên Arduino IDE bình thường.
> - **B (Sai):** 40 chân GPIO và 1 GB RAM là thông số của `Raspberry Pi 3`, không phải `Arduino Uno` (ATmega328).
> - **C (Đúng):** `ESP32` là SoC có Wi-Fi tích hợp và chạy `FreeRTOS` hỗ trợ chạy song song các Task độc lập không bị chặn bởi `delay()`, trong khi Arduino Uno 8-bit thiếu cả Wi-Fi lẫn HĐH.
> - **D (Sai):** Flask là web framework Python trên Raspberry Pi, không phải nhân điều khiển thời gian thực của ESP32.

---
### Câu 104
So sánh hai mô hình truyền dữ liệu từ `ESP32` lên máy chủ đã học ở Chương 3: gửi `HTTP POST` định kỳ 30s lên `Raspberry Pi LAMP Server` (Mục 3.1.4) so với giao tiếp hai chiều qua `MQTT Broker` trong hệ thống thủy canh (Mục 3.3). Điểm hạn chế lớn nhất của mô hình HTTP POST đơn thuần khi cần điều khiển thiết bị chấp hành từ Dashboard là gì?


- [ ] A. HTTP POST không thể gửi các thông số nhiệt độ, độ ẩm, áp suất sang PHP để lưu vào MySQL.
- [ ] B. LAMP Server không hỗ trợ cơ sở dữ liệu quan hệ MySQL trên Raspberry Pi.
- [ ] C. Cảm biến BME280 chỉ hoạt động với giao thức MQTT, không thể đọc được nếu dùng HTTP POST.
- [x] <span style="color: red;">**D. HTTP POST theo chu kỳ 30s chỉ đẩy dữ liệu một chiều từ ESP32 lên server; server không thể chủ động đẩy lệnh điều khiển tức thời xuống ESP32 theo cơ chế Publish/Subscribe như MQTT.**</span>

> **Giải thích:** Đối chiếu mô hình Client-Server theo chu kỳ (Slide 61) với mô hình Publish/Subscribe hai chiều (Slide 65) ở Chương 3.
> - **A (Sai):** Slide 61 chứng minh HTTP POST vẫn gửi tốt nhiệt độ, độ ẩm, áp suất của BME280 sang `/post-esp-data.php` để lưu MySQL.
> - **B (Sai):** Mô hình LAMP (Linux, Apache, MySQL, PHP) trên Raspberry Pi sử dụng chính MySQL.
> - **C (Sai):** Cảm biến BME280 giao tiếp với ESP32 qua I2C/SPI, hoàn toàn độc lập với giao thức mạng HTTP hay MQTT.
> - **D (Đúng):** Trong mô hình `HTTP POST` 30s một lần, ESP32 chỉ chủ động đẩy dữ liệu lên server; server không thể chủ động push lệnh điều khiển xuống ngay lập tức như khi ESP32 subscribe `control topic` của MQTT.

---
### Câu 105
Giả sử trên cùng một Raspberry Pi, bạn vừa chạy Web Server Flask tại `app.py` (điều khiển 3 LED ở BCM 13, 19, 26 qua HTTP) vừa muốn tích hợp nhận sự kiện nút bấm vật lý ở Pin 11 (BOARD) / GPIO 17 (BCM) ngay lập tức không bỏ lỡ xung bấm ngắn. Phương án kết hợp kỹ thuật chuẩn nhất từ Chương 3 là gì?


- [x] <span style="color: red;">**A. Thống nhất dùng một chế độ `GPIO.setmode(GPIO.BCM)` cho toàn bộ chương trình (gồm chân 13, 19, 26 và nút 17), kết hợp `GPIO.add_event_detect` với `bouncetime` phù hợp để xử lý nút bấm trên luồng ngắt riêng thay vì `while True` thăm dò gây nghẽn Flask.**</span>
- [ ] B. Gọi xen kẽ `GPIO.setmode(GPIO.BCM)` cho đèn LED và `GPIO.setmode(GPIO.BOARD)` cho nút bấm trong cùng một script để tối ưu tốc độ.
- [ ] C. Dùng vòng lặp `while True:` không có `time.sleep()` đặt trước dòng `app.run(host='0.0.0.0')` để thăm dò nút bấm.
- [ ] D. Cắm nút bấm vào cổng HDMI của Raspberry Pi và dùng `sudo apt-get install python3-flask` để tự động nhận diện ngắt.

> **Giải thích:** Kết hợp nguyên tắc lập trình `RPi.GPIO` (Slide 29, 37–38) và Flask Web Server (Slide 55–57) trong Chương 3.
> - **A (Đúng):** `RPi.GPIO` chỉ cho phép một chế độ đánh số chân hiệu lực (`GPIO.BCM` cho cả chân 13, 19, 26 và GPIO 17), đồng thời dùng ngắt `add_event_detect` (chạy luồng riêng) để không chặn vòng lặp phục vụ HTTP của Flask.
> - **B (Sai):** Thư viện `RPi.GPIO` không cho phép gọi đổi qua lại giữa `BCM` và `BOARD` lẫn lộn cho từng chân trong cùng phiên chạy.
> - **C (Sai):** Đặt vòng lặp `while True:` vô tận trước `app.run(...)` sẽ khiến máy chủ web Flask không bao giờ khởi chạy được.
> - **D (Sai):** Cổng HDMI chỉ xuất hình ảnh/âm thanh và `python3-flask` không xử lý ngắt nút bấm vật lý.

---
### Câu 106
Theo Mục 4.1 (Slide 4 Chương 4), nguyên nhân lịch sử và kỹ thuật nào dẫn đến tình trạng các hệ thống IoT hiện đại tồn tại nhiều lỗ hổng nghiêm trọng khó khắc phục triệt để?


- [ ] A. Mọi thiết bị IoT ngay từ đầu đều được thiết kế trên nền tảng phần cứng siêu máy tính bảo mật tuyệt đối.
- [x] <span style="color: red;">**B. Thiết kế ban đầu dành cho mạng truyền thông riêng rồi chuyển sang mạng IP/Internet, khó cập nhật firmware, thiết bị bảo mật kém đã triển khai thực tế và yêu cầu bảo mật ngày càng phức tạp hơn.**</span>
- [ ] C. Các thiết bị IoT không sử dụng hệ điều hành hay phần mềm nên không bao giờ phát sinh lỗ hổng cập nhật.
- [ ] D. Toàn bộ dữ liệu IoT đều chỉ truyền qua cáp quang nội bộ nên không tiếp xúc với môi trường Internet công cộng.

> **Giải thích:** Slide 4 Chương 4 chỉ ra 4 vấn đề cốt lõi xuất phát từ lịch sử chuyển đổi hạ tầng và vòng đời bảo trì thiết bị IoT.
> - **A (Sai):** Thiết bị IoT ban đầu được thiết kế cho mạng riêng với yêu cầu bảo mật cơ bản, hoàn toàn không phải siêu máy tính bảo mật tuyệt đối.
> - **B (Đúng):** Khớp đầy đủ 4 ý trên Slide 4: chuyển từ mạng truyền thông riêng sang IP/Internet, khó cập nhật firmware, thiết bị bảo mật kém đã dùng thực tế và phát sinh lỗi/yêu cầu phức tạp hơn.
> - **C (Sai):** Thiết bị IoT vẫn chạy firmware/phần mềm nhúng nên luôn tiềm ẩn lỗ hổng cần vá.
> - **D (Sai):** Đa phần hệ thống IoT kết nối trực tiếp qua mạng IP và Internet công cộng (Slide 4 & 7).

---
### Câu 107
Trong phân loại 3 nhóm nguy cơ bảo mật IoT ở Slide 5 Chương 4 (`Capture`, `Disrupt`, `Manipulate`), nếu kẻ tấn công thực hiện đánh sập dịch vụ khiến cảm biến báo cháy hoặc bộ điều khiển không thể hoạt động và phản hồi kịp thời, hành vi này thuộc nhóm nguy cơ nào và vi phạm trực tiếp yêu cầu bảo mật nào ở Slide 6?


- [ ] A. Nhóm `Capture`, vi phạm yêu cầu `Confidentiality`.
- [ ] B. Nhóm `Manipulate`, vi phạm yêu cầu `Authenticity`.
- [x] <span style="color: red;">**C. Nhóm `Disrupt`, vi phạm trực tiếp yêu cầu `Availability` (Tính sẵn sàng).**</span>
- [ ] D. Nhóm `Capture`, vi phạm trực tiếp yêu cầu `Integrity` (Tính toàn vẹn).

> **Giải thích:** Slide 5–6 Chương 4 phân loại 3 nguy cơ bảo mật IoT (`Capture`, `Disrupt`, `Manipulate`) và 4 yêu cầu bảo mật (`Confidentiality`, `Availability`, `Integrity`, `Authenticity`).
> - **A (Sai):** `Capture` là đánh cắp/thu giữ dữ liệu trái phép, ảnh hưởng tới tính bí mật (`Confidentiality`).
> - **B (Sai):** `Manipulate` là sửa đổi/thao túng dữ liệu hoặc hành vi điều khiển trái phép.
> - **C (Đúng):** Đánh sập dịch vụ làm thiết bị không phản hồi thuộc nguy cơ gián đoạn (`Disrupt`), phá vỡ tính sẵn sàng (`Availability`).
> - **D (Sai):** Tính toàn vẹn (`Integrity`) bị xâm phạm khi dữ liệu bị sửa đổi (`Manipulate`), không phải khi bị nghe lén (`Capture`).

---
### Câu 108
Ánh xạ cặp bộ ba nguy cơ (`Capture`, `Disrupt`, `Manipulate`) vào bốn yêu cầu bảo mật IoT ở Slide 5–6 Chương 4 (`Confidentiality`, `Availability`, `Integrity`, `Authenticity`), mối tương quan nào sau đây chính xác nhất?


- [ ] A. `Capture` làm gián đoạn đường truyền (`Availability`); `Disrupt` đánh cắp bí mật (`Confidentiality`).
- [ ] B. `Manipulate` chỉ ảnh hưởng tới tốc độ xung nhịp CPU chứ không ảnh hưởng `Integrity`.
- [ ] C. `Authenticity` và `Integrity` hoàn toàn không liên quan đến nguy cơ `Manipulate` hay giả mạo danh tính.
- [x] <span style="color: red;">**D. `Capture` xâm phạm tính bí mật (`Confidentiality`); `Disrupt` phá vỡ tính sẵn sàng (`Availability`); `Manipulate` đe dọa tính toàn vẹn (`Integrity`) và tính xác thực (`Authenticity`).**</span>

> **Giải thích:** Đối chiếu Slide 5 và Slide 6 Chương 4 về tác động tương ứng giữa 3 nhóm nguy cơ với 4 thuộc tính an toàn thông tin IoT.
> - **A (Sai):** Đảo ngược hai khái niệm: `Capture` xâm phạm `Confidentiality` (bí mật), còn `Disrupt` mới gây gián đoạn `Availability` (sẵn sàng).
> - **B (Sai):** `Manipulate` (thao túng, làm sai lệch dữ liệu/lệnh) tác động trực tiếp đến tính toàn vẹn (`Integrity`).
> - **C (Sai):** Khi kẻ tấn công thao túng hoặc giả mạo danh tính gửi lệnh (`Manipulate`), cả tính toàn vẹn (`Integrity`) lẫn tính xác thực (`Authenticity`) đều bị đe dọa.
> - **D (Đúng):** Ánh xạ chính xác: `Capture` ↔ `Confidentiality`, `Disrupt` ↔ `Availability`, `Manipulate` ↔ `Integrity` và `Authenticity`.

---
### Câu 109
Theo sơ đồ "Hạ tầng IoT thông dụng" của OWASP ở Slide 7 Chương 4, bốn thành phần chính tương tác qua hai vùng mạng (`Private or Public Internet` và `Public Internet`) gồm những thực thể nào?


- [x] <span style="color: red;">**A. `IoT Device` (callback chờ lệnh), `Control Server`, `Remote Control App` (điều khiển từ xa) và `Configuration App` (cấu hình/cập nhật firmware).**</span>
- [ ] B. `Sensor Node`, `RabbitMQ Exchange`, `Flask Static Folder` và `Arduino Serial Monitor`.
- [ ] C. `MQTTBox`, `LAMP PHP Script`, `Smart Meter` và `Bluetooth OBD II`.
- [ ] D. `Local Router`, `Substation DMS`, `Historian Server` và `USB Flash Drive`.

> **Giải thích:** Sơ đồ `Hạ tầng IoT thông dụng` của OWASP ở Slide 7 Chương 4 mô tả 4 thành phần tương tác qua Private/Public Internet.
> - **A (Đúng):** Khớp đúng 4 thực thể trên sơ đồ Slide 7: `IoT Device` (callback chờ lệnh), `Control Server`, `Remote Control App` và `Configuration App`.
> - **B (Sai):** RabbitMQ, Flask Static Folder hay Arduino Serial Monitor là các công cụ cụ thể ở Chương 2–3, không phải mô hình hạ tầng OWASP.
> - **C (Sai):** MQTTBox, LAMP PHP hay Smart Meter không phải tên 4 thành phần chuẩn trong sơ đồ OWASP Slide 7.
> - **D (Sai):** Substation DMS và Historian Server thuộc kiến trúc lưới điện Smart Grid ở Chương 5.

---
### Câu 110
Trong sơ đồ hạ tầng IoT thông dụng của OWASP (Slide 7 Chương 4), thực thể `Configuration App` (ứng dụng của kỹ thuật viên/quản trị viên) có hai đường tác động mũi tên đi tới đâu?


- [ ] A. Chỉ kết nối tới `Remote Control App` qua Bluetooth tầm ngắn.
- [x] <span style="color: red;">**B. Cấu hình hoặc cập nhật firmware trực tiếp cho `IoT Device` (`Configure or Update Firmware`) và cấu hình cho `Control Server` (`Configure`).**</span>
- [ ] C. Chỉ gửi dữ liệu cảm biến từ `IoT Device` lên cơ sở dữ liệu MySQL.
- [ ] D. Đóng vai trò làm trạm phát Wi-Fi trung gian cho mọi `Remote Control App`.

> **Giải thích:** Quan sát hai đường mũi tên xuất phát từ biểu tượng `Configuration App` trên sơ đồ Slide 7 Chương 4.
> - **A (Sai):** `Configuration App` không kết nối tới `Remote Control App` trên sơ đồ Slide 7.
> - **B (Đúng):** Sơ đồ ghi rõ hai mũi tên từ `Configuration App`: mũi tên liền `Configure or Update Firmware` tới `IoT Device` và mũi tên đứt `Configure` tới `Control Server`.
> - **C (Sai):** Luồng dữ liệu cảm biến hoặc chờ lệnh đi từ `IoT Device` lên `Control Server`, không phải từ `Configuration App`.
> - **D (Sai):** `Configuration App` là công cụ quản trị cấu hình, không làm trạm phát Wi-Fi trung gian cho người dùng cuối.

---
### Câu 111
Quan sát sơ đồ tấn công `Fake Control Server` (Slide 8 Chương 4), kẻ tấn công khai thác cơ chế kết nối nào của `IoT Device` để chiếm quyền điều khiển thiết bị?


- [ ] A. Kẻ tấn công cắm trực tiếp USB vào `Remote Control App` của người dùng để đọc tin nhắn SMS.
- [ ] B. Kẻ tấn công đánh sập cổng mạng của `Configuration App` bằng gói tin ICMP.
- [x] <span style="color: red;">**C. Chuyển hướng luồng `Callback and wait for commands` của `IoT Device` từ `Control Server` thật sang một `Fake Control Server` do hacker kiểm soát.**</span>
- [ ] D. Thay thế cảm biến DHT22 trên bo mạch ESP32 bằng điện trở nhiệt giả.

> **Giải thích:** Sơ đồ tấn công `Fake Control Server` ở Slide 8 Chương 4 minh họa việc bẻ hướng kết nối đi ra từ `IoT Device`.
> - **A (Sai):** Tấn công này nhắm vào luồng kết nối mạng giữa `IoT Device` và `Control Server`, không cần cắm USB vào điện thoại.
> - **B (Sai):** Đánh sập cổng mạng là kịch bản tấn công cổng mở (`Attack on open ports`), không tạo ra máy chủ điều khiển giả.
> - **C (Đúng):** Sơ đồ Slide 8 cho thấy đường đứt màu cam `Callback and wait for commands` của `IoT Device` bị chuyển hướng vào `Fake Control Server` thay vì `Control Server` thật.
> - **D (Sai):** Slide 8 không đề cập đến việc thay thế cảm biến phần cứng DHT22.

---
### Câu 112
Phân biệt hai dạng tấn công `Attack on device open ports` (Slide 9) và `Attack on server open ports` (Slide 10) trong mô hình OWASP ở Chương 4:


- [ ] A. Cả hai đều chỉ tấn công thông qua việc lấy cắp mật khẩu trên `Remote Control App`.
- [ ] B. `Attack on device open ports` là tấn công vào cổng mở của `Control Server`, còn `Attack on server open ports` là tấn công vào cổng mở trên xe/thiết bị IoT.
- [ ] C. Cả hai dạng tấn công đều không thể phòng chống bằng việc đóng các cổng mạng không cần thiết.
- [x] <span style="color: red;">**D. `Attack on device open ports` khai thác trực tiếp các cổng đang mở trên `IoT Device`, trong khi `Attack on server open ports` nhắm vào các cổng dịch vụ đang mở trên `Control Server`.**</span>

> **Giải thích:** Đối chiếu hướng mũi tên tấn công màu đỏ trên hai sơ đồ Slide 9 và Slide 10 Chương 4.
> - **A (Sai):** Đánh cắp thông tin đăng nhập thuộc kịch bản `Steal Credential` (Slide 11), khác với khai thác cổng mở.
> - **B (Sai):** Hoán đổi ngược mục tiêu tấn công giữa Slide 9 (`IoT Device`) và Slide 10 (`Control Server`).
> - **C (Sai):** Các hạng mục OWASP (I3, I10) khuyến nghị giảm thiểu cổng mạng/cổng ngoài mở không cần thiết để phòng chống dạng tấn công này.
> - **D (Đúng):** Slide 9 có mũi tên tấn công hướng vào `IoT Device`, còn Slide 10 có mũi tên `Attack` hướng trực tiếp vào `Control Server`.

---
### Câu 113
Trong hai kịch bản tấn công `Steal Credential` (Slide 11) và `Inject bad configuration or firmware` (Slide 12) ở Chương 4, kẻ tấn công đóng vai trò giả mạo tương ứng với hai thành phần nào trong hạ tầng IoT?


- [x] <span style="color: red;">**A. `Steal Credential` dùng thông tin xác thực đánh cắp để giả dạng `Remote Control App` gửi lệnh tới `Control Server`; `Inject bad configuration or firmware` mạo danh `Configuration App` để tiêm cấu hình/firmware độc hại vào `IoT Device` và `Control Server`.**</span>
- [ ] B. `Steal Credential` thay thế `Control Server` bằng máy chủ giả; `Inject bad configuration or firmware` chỉ nghe lén trên đường truyền riêng.
- [ ] C. `Steal Credential` tấn công vật lý cổng USB của xe; `Inject bad configuration or firmware` chỉ nhắm vào ứng dụng `Remote Control App`.
- [ ] D. Cả hai kịch bản đều chỉ xảy ra khi thiết bị IoT ngừng hoạt động và đã tắt nguồn hoàn toàn.

> **Giải thích:** Đối chiếu hai sơ đồ `Steal Credential` (Slide 11) và `Inject bad configuration or firmware` (Slide 12) với hạ tầng gốc ở Slide 7 Chương 4.
> - **A (Đúng):** Slide 11 minh họa hacker đứng ở nhánh `Remote control` (Public Internet) giả dạng `Remote Control App` gọi vào `Control Server`; Slide 12 minh họa hacker thay vị trí `Configuration App` tiêm cấu hình/firmware xấu vào cả `IoT Device` lẫn `Control Server`.
> - **B (Sai):** Thay thế `Control Server` là `Fake Control Server` (Slide 8), còn nghe lén mạng riêng là `Sniff data on private network` (Slide 13).
> - **C (Sai):** Cả hai kịch bản Slide 11 và 12 đều tấn công qua kết nối mạng/logic xác thực/cấu hình, không phải cắm USB vật lý lên xe.
> - **D (Sai):** Các cuộc tấn công này diễn ra khi hệ thống đang vận hành hoặc trong quá trình giao tiếp/cập nhật.

---
### Câu 114
Khi `IoT Device` trao đổi dữ liệu với `Control Server` qua vùng `Private Internet` nhưng không áp dụng mã hóa tầng giao vận (kịch bản `Sniff data on private network`, Slide 13 Chương 4), rủi ro bảo mật trực tiếp nhất xảy ra là gì?


- [ ] A. Thiết bị IoT bị cháy hỏng phần cứng ngay lập tức do quá tải dòng điện.
- [x] <span style="color: red;">**B. Kẻ tấn công nằm trên mạng riêng có thể nghe lén toàn bộ lưu lượng gói tin truyền ở dạng văn bản rõ (`clear text`) giữa thiết bị và máy chủ.**</span>
- [ ] C. Firmware của thiết bị tự động bị hạ cấp về phiên bản cũ mà không cần nạp lại.
- [ ] D. Cổng USB trên thiết bị tự động mở khóa quyền quản trị root cho người dùng cuối.

> **Giải thích:** Sơ đồ `Sniff data on private network` (Slide 13 Chương 4) đặt biểu tượng kính lúp soi chuỗi bit `0101...` ngay trên luồng giao tiếp vùng `Private Internet`.
> - **A (Sai):** Nghe lén thụ động gói tin mạng không gây cháy hỏng phần cứng thiết bị.
> - **B (Đúng):** Khi thiếu mã hóa tầng giao vận (I4), kẻ tấn công bám được vào mạng riêng có thể đọc trọn vẹn dữ liệu nhạy cảm truyền ở dạng rõ (`clear text`).
> - **C (Sai):** Nghe lén mạng riêng là hành vi thu thập thụ động (`Capture`), không tự động hạ cấp firmware.
> - **D (Sai):** Cổng USB vật lý thuộc tầng vật lý (I10), không tự mở khóa chỉ vì lưu lượng mạng bị nghe lén.

---
### Câu 115
Theo danh mục **OWASP IoT Top 10** trình bày ở Mục 4.3 (Slide 14 Chương 4), mã định danh nào tương ứng với nhóm lỗ hổng `Lack of Transport Encryption/Integrity Verification` và nhóm `Insufficient Security Configurability`?


- [ ] A. `I1` và `I2`.
- [ ] B. `I6` và `I7`.
- [x] <span style="color: red;">**C. `I4` (Thiếu mã hóa tầng giao vận/kiểm tra toàn vẹn) và `I8` (Cấu hình bảo mật không an toàn).**</span>
- [ ] D. `I9` và `I10`.

> **Giải thích:** Slide 14 Chương 4 liệt kê đầy đủ danh mục 10 vấn đề mất an toàn bảo mật IoT của OWASP từ `I1` đến `I10`.
> - **A (Sai):** `I1` là `Insecure Web Interface` và `I2` là `Insufficient Authentication/Authorization`.
> - **B (Sai):** `I6` là `Insecure Cloud Interface` và `I7` là `Insecure Mobile Interface`.
> - **C (Đúng):** Khớp chính xác danh sách Slide 14: `I4` là `Lack of Transport Encryption/Integrity Verification` và `I8` là `Insufficient Security Configurability`.
> - **D (Sai):** `I9` là `Insecure Software/Firmware` và `I10` là `Poor Physical Security`.

---
### Câu 116
Xét hạng mục **I1 – Insecure Web Interface** (Giao diện quản trị không an toàn, Slide 15 Chương 4), ba rào cản (`Obstacles`) phổ biến nào thường bị khai thác trên giao diện quản trị web của thiết bị IoT?


- [ ] A. Bật xác thực hai yếu tố (2FA), sử dụng SSL/TLS chuẩn và ẩn danh hóa dữ liệu cá nhân.
- [ ] B. Tắt giao thức UPnP, đóng toàn bộ cổng USB vật lý và ký số mọi bản cập nhật.
- [ ] C. Dùng thuật toán mã hóa độc quyền, thu thập thiếu dữ liệu và thiếu cổng HDMI.
- [x] <span style="color: red;">**D. Tên đăng nhập/mật khẩu mặc định (`Default usernames and passwords`), không khóa tài khoản khi sai nhiều lần (`No account lockout`) và các lỗ hổng web `XSS, CSRF, SQLi`.**</span>

> **Giải thích:** Infographic hạng mục số 1 (`I1 – Insecure Web Interface`) ở Slide 15 Chương 4 chỉ rõ 3 `Obstacles` trên giao diện quản trị web của thiết bị IoT.
> - **A (Sai):** 2FA, SSL/TLS và ẩn danh hóa là các giải pháp bảo mật (`Solutions`), không phải lỗ hổng (`Obstacles`).
> - **B (Sai):** Tắt UPnP, đóng cổng USB và ký số cập nhật là các biện pháp khắc phục thuộc `I3`, `I10` và `I9`.
> - **C (Sai):** Mã hóa độc quyền thuộc `I4`, thu thập thiếu dữ liệu không phải rào cản của I1.
> - **D (Đúng):** Khớp nguyên văn 3 mục `Obstacles` trên Slide 15: `Default usernames and passwords`, `No account lockout` và `XSS, CSRF, SQLi vulnerabilities`.

---
### Câu 117
Để khắc phục đồng bộ cả hai hạng mục **I1 (Insecure Web Interface)** và **I2 (Insufficient Authentication/Authorization)** theo khuyến nghị trong infographic OWASP ở Slide 15–16 Chương 4, giải pháp nào KHÔNG nằm trong nhóm biện pháp được đề xuất?


- [x] <span style="color: red;">**A. Dùng một mật khẩu mặc định duy nhất không cho phép người dùng thay đổi để dễ hỗ trợ kỹ thuật.**</span>
- [ ] B. Cho phép thay đổi username/password mặc định và yêu cầu mật khẩu mạnh, phức tạp.
- [ ] C. Bật cơ chế khóa tài khoản (`account lockout`), triển khai xác thực hai yếu tố (`two-factor authentication`) và đảm bảo cơ chế khôi phục mật khẩu an toàn.
- [ ] D. Thực hiện đánh giá an ninh ứng dụng web (`Conduct web application assessments`).

> **Giải thích:** Slide 15 (`I1`) và Slide 16 (`I2`) Chương 4 liệt kê tổng cộng 6 giải pháp (`Solutions`) nhằm loại bỏ mật khẩu yếu/mặc định và bảo vệ quá trình xác thực.
> - **A (Đúng):** Cố tình giữ một mật khẩu mặc định không thể đổi đi ngược hoàn toàn giải pháp `Allow default usernames and password to be changed` của I1.
> - **B (Sai):** Đây là giải pháp chuẩn được nêu ở cả Slide 15 (`Allow default... to be changed`) và Slide 16 (`Require strong, complex passwords`).
> - **C (Sai):** Khóa tài khoản thuộc I1 (Slide 15), còn 2FA và kiểm tra khôi phục mật khẩu an toàn thuộc I2 (Slide 16).
> - **D (Sai):** `Conduct web application assessments` là giải pháp thứ ba nằm ở Slide 15 (`I1`).

---
### Câu 118
Theo Slide 17 Chương 4 về **I3 – Insecure Network Services** (bao phủ dịch vụ mạng trên thiết bị, cloud, web và mobile), giao thức nào bị cảnh báo rõ trong mục `Obstacles` là khiến các cổng nội bộ bị phơi bày ra Internet và được khuyến nghị không sử dụng (`Do not utilize ...`)?


- [ ] A. Giao thức MQTT qua TLS.
- [x] <span style="color: red;">**B. Giao thức UPnP (Universal Plug and Play).**</span>
- [ ] C. Giao thức NTP đồng bộ thời gian.
- [ ] D. Giao thức I2C giữa cảm biến và vi điều khiển.

> **Giải thích:** Infographic mục 3 (`I3 – Insecure Network Services`, Slide 17 Chương 4) cảnh báo nguy cơ từ các cổng mạng mở và giao thức tự động mở cổng.
> - **A (Sai):** MQTT qua TLS là giao thức truyền thông có mã hóa, không phải nguyên nhân phơi bày cổng nội bộ trong I3.
> - **B (Đúng):** Slide 17 ghi rõ `Obstacle: Ports exposed to the internet via UPnP` và `Solution: Do not utilize UPnP`.
> - **C (Sai):** NTP dùng đồng bộ thời gian, không phải giao thức bị liệt kê cảnh báo trong Slide 17.
> - **D (Sai):** I2C là bus truyền thông phần cứng nội mạch giữa chip và cảm biến, không phơi bày cổng ra Internet.

---
### Câu 119
Một nhà sản xuất thiết bị nhà thông minh quyết định tự sáng chế một thuật toán mã hóa riêng bí mật ("proprietary encryption") thay vì dùng `SSL/TLS` chuẩn vì cho rằng hacker không biết thuật toán sẽ an toàn hơn. Theo Slide 18 Chương 4 về **I4 – Lack of Transport Encryption**, quan điểm này vi phạm khuyến nghị nào?


- [ ] A. Vi phạm yêu cầu phải mở thêm cổng USB để người dùng tự cấu hình mật mã.
- [ ] B. Không sai, vì OWASP khuyến nghị sử dụng mã hóa độc quyền thay thế hoàn toàn cho SSL/TLS.
- [x] <span style="color: red;">**C. Vi phạm trực tiếp giải pháp `Do not use proprietary encryption solutions` và `Maintain SSL/TLS implementations` của hạng mục I4.**</span>
- [ ] D. Chỉ vi phạm khi thiết bị dùng Wi-Fi 5.0 GHz, còn nếu dùng Bluetooth 2.4 GHz thì được phép dùng mã hóa độc quyền.

> **Giải thích:** Infographic mục 4 (`I4 – Lack of Transport Encryption`, Slide 18 Chương 4) bác bỏ việc tự chế giao thức mã hóa không chuẩn.
> - **A (Sai):** Mở thêm cổng USB làm tăng rủi ro vật lý (`I10`), hoàn toàn không phải khuyến nghị của `I4`.
> - **B (Sai):** OWASP phản đối mã hóa độc quyền (`proprietary encryption`) vì thiếu kiểm chứng công khai và dễ chứa điểm yếu.
> - **C (Đúng):** Slide 18 nêu rõ rào cản `Proprietary encryption protocols are used` cùng hai giải pháp `Do not use proprietary encryption solutions` và `Maintain SSL/TLS implementations`.
> - **D (Sai):** Nguyên tắc tránh mã hóa độc quyền áp dụng cho mọi dịch vụ mạng của hệ thống (device, cloud, web, mobile), không phân biệt Wi-Fi hay Bluetooth.

---
### Câu 120
Trong hạng mục **I5 – Privacy Concerns** (Các vấn đề về quyền riêng tư, Slide 19 Chương 4), bộ ba giải pháp (`Solutions`) chuẩn mực được OWASP đề xuất là gì?


- [ ] A. Thu thập toàn bộ dữ liệu cá nhân ở dạng thô, lưu trữ trên server không khóa và ẩn nút cài đặt quyền riêng tư.
- [ ] B. Yêu cầu người dùng chụp ảnh căn cước công dân mỗi lần bật đèn LED và tắt chức năng ghi nhật ký.
- [ ] C. Cho phép ứng dụng di động tự động chia sẻ vị trí GPS lên mạng xã hội mà không cần thông báo.
- [x] <span style="color: red;">**D. Giảm thiểu thu thập dữ liệu (`Minimize data collection`), ẩn danh hóa dữ liệu đã thu thập (`Anonymize collected data`) và trao quyền cho người dùng cuối quyết định loại dữ liệu nào được thu thập.**</span>

> **Giải thích:** Infographic mục 5 (`I5 – Privacy Concerns`, Slide 19 Chương 4) bao gồm 3 giải pháp bảo vệ dữ liệu cá nhân xuyên suốt toàn bộ hệ thống IoT.
> - **A (Sai):** Thu thập toàn bộ dữ liệu thô và ẩn tùy chọn người dùng chính là 3 rào cản (`Obstacles`) gây vi phạm quyền riêng tư ở Slide 19.
> - **B (Sai):** Thu thập ảnh căn cước mỗi lần bật đèn vi phạm nghiêm trọng nguyên tắc tối thiểu hóa dữ liệu.
> - **C (Sai):** Chia sẻ GPS tự động không thông báo vi phạm quyền quyết định của người dùng cuối.
> - **D (Đúng):** Khớp nguyên văn 3 `Solutions` trên Slide 19: `Minimize data collection`, `Anonymize collected data` và `Give end users the ability to decide what data is collected`.

---
### Câu 121
So sánh ba hạng mục **I2 (Authentication/Authorization)**, **I6 (Insecure Cloud Interface)** và **I7 (Insecure Mobile Interface)** trong Slide 16, 20, 21 Chương 4, cặp giải pháp bảo mật cốt lõi nào xuất hiện xuyên suốt ở cả giao diện Cloud lẫn giao diện Mobile?


- [x] <span style="color: red;">**A. Yêu cầu mật khẩu mạnh/phức tạp (`strong, complex passwords`) và triển khai xác thực hai yếu tố (`two-factor authentication`).**</span>
- [ ] B. Ký số firmware bằng chứng chỉ số và đóng cổng cắm thẻ nhớ SD.
- [ ] C. Bật UPnP trên router gia đình và vô hiệu hóa hoàn toàn giao thức SSL/TLS.
- [ ] D. Xóa toàn bộ mật khẩu để đăng nhập nhanh bằng địa chỉ MAC của thiết bị.

> **Giải thích:** Đối chiếu cột `Solutions` của Slide 16 (`I2`), Slide 20 (`I6`) và Slide 21 (`I7`) Chương 4.
> - **A (Đúng):** Cả 3 slide đều nhấn mạnh hai giải pháp trùng khớp: `Require strong, complex passwords` và `Implement two-factor authentication`.
> - **B (Sai):** Ký số firmware thuộc `I9`, còn bảo vệ cổng/thẻ tháo lắp thuộc `I10`.
> - **C (Sai):** Bật UPnP (`I3`) và tắt SSL/TLS (`I4`) là những lỗi bảo mật nghiêm trọng chứ không phải giải pháp.
> - **D (Sai):** Đăng nhập không mật khẩu chỉ bằng địa chỉ MAC rất dễ bị giả mạo (MAC spoofing).

---
### Câu 122
Một doanh nghiệp kiểm thử ứng dụng Cloud quản trị IoT (Slide 20) và ứng dụng Mobile điều khiển thiết bị (Slide 21). Sự khác biệt cụ thể trong khuyến nghị `Solutions` của **I6 (Insecure Cloud Interface)** so với **I7 (Insecure Mobile Interface)** theo hai slide này là gì?


- [ ] A. I6 cấm sử dụng 2FA trên Cloud, còn I7 cấm dùng mật khẩu phức tạp trên Mobile.
- [x] <span style="color: red;">**B. I6 nhấn mạnh đánh giá bảo mật toàn bộ giao diện/API Cloud (`Security assessments of all cloud interfaces`), còn I7 nhấn mạnh cơ chế khóa tài khoản sau nhiều lần đăng nhập sai (`Account lockout after failed login attempts`).**</span>
- [ ] C. I6 chỉ tập trung vào cổng vật lý USB trên điện thoại, còn I7 tập trung vào máy chủ cập nhật firmware.
- [ ] D. I6 yêu cầu dùng giao thức mã hóa độc quyền, còn I7 yêu cầu truyền thông tin đăng nhập dưới dạng clear text.

> **Giải thích:** So sánh chi tiết 3 `Solutions` của `I6` (Slide 20) và `I7` (Slide 21) Chương 4 cho thấy điểm nhấn đặc thù của từng bề mặt giao diện.
> - **A (Sai):** Cả `I6` và `I7` đều khuyến nghị bật 2FA và yêu cầu mật khẩu mạnh, phức tạp.
> - **B (Đúng):** Ngoài 2FA và mật khẩu mạnh, Slide 20 (`I6`) yêu cầu `Security assessments of all cloud interfaces`, còn Slide 21 (`I7`) yêu cầu `Implement account lockout after failed login attempts`.
> - **C (Sai):** Cổng USB thuộc `I10`, còn máy chủ cập nhật firmware thuộc `I9`.
> - **D (Sai):** OWASP luôn yêu cầu dùng SSL/TLS chuẩn (`I4`), không dùng mã hóa độc quyền hay clear text.

---
### Câu 123
Theo Slide 22 Chương 4 về **I8 – Insufficient Security Configurability** (trên thiết bị IoT), đâu là một rào cản (`Obstacle`) và một giải pháp (`Solution`) đặc trưng chỉ có ở nhóm cấu hình bảo mật này?


- [ ] A. Rào cản: mở quá nhiều cổng USB; Giải pháp: hàn kín bo mạch bằng keo epoxy.
- [ ] B. Rào cản: bản cập nhật không được ký số; Giải pháp: bảo mật máy chủ cập nhật OTA.
- [x] <span style="color: red;">**C. Rào cản: không có tùy chọn bật ghi nhật ký bảo mật (`No option to enable security logging`) hay tùy chọn mã hóa/mật khẩu; Giải pháp: cung cấp `security logging`, cho phép chọn tùy chọn mã hóa và gửi cảnh báo bảo mật (`security alerts`) tới người dùng cuối.**</span>
- [ ] D. Rào cản: thu thập quá nhiều dữ liệu cá nhân; Giải pháp: ẩn danh hóa dữ liệu trên Cloud.

> **Giải thích:** Infographic mục 8 (`I8 – Insufficient Security Configurability`, Slide 22 Chương 4) tập trung vào các tùy chọn cấu hình an ninh ngay trên thiết bị IoT.
> - **A (Sai):** Cổng USB thuộc bảo mật tầng vật lý `I10` (Slide 24).
> - **B (Sai):** Ký số bản cập nhật và bảo mật máy chủ cập nhật thuộc `I9` (Slide 23).
> - **C (Đúng):** Khớp nguyên văn `Obstacles` và `Solutions` trên Slide 22: thiếu tùy chọn mật khẩu/mã hóa/security logging → bật `security logging`, cho chọn tùy chọn mã hóa và gửi `security alerts`.
> - **D (Sai):** Thu thập quá nhiều dữ liệu cá nhân và ẩn danh hóa thuộc mục `I5` (Slide 19).

---
### Câu 124
Một đội ngũ phát triển tính năng cập nhật phần mềm từ xa cho thiết bị IoT đã triển khai đường truyền HTTPS nhưng vẫn bỏ qua bước tạo và kiểm tra chữ ký số cho gói firmware tải về. Theo Slide 23 Chương 4 về **I9 – Insecure Software/Firmware**, họ đang vi phạm những điểm nào trong bộ giải pháp chuẩn?


- [ ] A. Chỉ vi phạm I5 vì firmware chứa thông tin vị trí GPS của người dùng.
- [ ] B. Không vi phạm vì chỉ cần bật HTTPS là đã thay thế được toàn bộ khâu bảo mật firmware.
- [ ] C. Vi phạm quy định phải mở cổng UART và USB để nạp firmware thủ công.
- [x] <span style="color: red;">**D. Thiếu bước ký số bản cập nhật (`Sign updates`) và xác minh chữ ký/tính toàn vẹn bản cập nhật trước khi cài đặt (`Verify updates before install`), dù máy chủ cập nhật cần được bảo vệ đồng thời (`Secure update servers`).**</span>

> **Giải thích:** Infographic mục 9 (`I9 – Insecure Software/Firmware`, Slide 23 Chương 4) nêu bộ 3 biện pháp bảo vệ quy trình cập nhật phần mềm thiết bị.
> - **A (Sai):** `I5` chỉ xử lý quyền riêng tư dữ liệu cá nhân, không điều chỉnh quy trình ký số firmware.
> - **B (Sai):** HTTPS chỉ mã hóa đường truyền, không chứng minh được bản cập nhật thực sự do nhà sản xuất ký phát hành (nếu máy chủ hoặc tài khoản bị xâm nhập).
> - **C (Sai):** Mở cổng UART/USB đi ngược `I10`; `I9` bảo vệ tính toàn vẹn và nguồn gốc bản cập nhật phần mềm.
> - **D (Đúng):** Slide 23 quy định đủ 3 giải pháp cho `I9`: `Sign updates`, `Verify updates before install` và `Secure update servers`.

---
### Câu 125
Quan sát Slide 24 Chương 4 về **I10 – Poor Physical Security** (Thiếu bảo mật tầng vật lý trên thiết bị IoT), ba lỗ hổng/rào cản (`Obstacles`) và các biện pháp khắc phục tương ứng là gì?


- [x] <span style="color: red;">**A. Giảm thiểu cổng giao tiếp ngoài không cần thiết như `USB ports`, bảo vệ hệ điều hành tránh truy cập qua phương tiện tháo lắp (`removable media`), và bổ sung khả năng giới hạn quyền quản trị (`limit administrative capabilities`).**</span>
- [ ] B. Bật tính năng UPnP trên mọi cổng mạng và lưu mật khẩu mặc định ở dạng văn bản rõ trong bộ nhớ ngoài.
- [ ] C. Mở khóa giao diện Web quản trị không cần mật khẩu để kỹ thuật viên dễ bảo trì từ xa.
- [ ] D. Tăng công suất phát Wi-Fi lên mức tối đa và vô hiệu hóa cơ chế ghi nhật ký sự kiện bảo mật.

> **Giải thích:** Infographic mục 10 (`I10 – Poor Physical Security`, Slide 24 Chương 4) đưa ra 3 cặp `Obstacles` ↔ `Solutions` về an toàn phần cứng thiết bị.
> - **A (Đúng):** Khớp nguyên văn 3 giải pháp trên Slide 24: `Minimize external ports like USB ports`, `Properly protect operating system` (tránh truy cập qua `remove media`) và `Include ability to limit administrative capabilities`.
> - **B (Sai):** Bật UPnP (`I3`) và lưu mật khẩu văn bản rõ (`I4`/`I2`) đều là các thực hành mất an toàn.
> - **C (Sai):** Giao diện web không mật khẩu vi phạm nghiêm trọng `I1` và `I2`.
> - **D (Sai):** Tắt ghi nhật ký vi phạm `I8`, không giải quyết bất kỳ lỗ hổng vật lý nào của `I10`.

---
### Câu 126
Một camera IP gắn ngoài trời có khe cắm thẻ nhớ/cổng USB bảo trì hở, dùng mật khẩu mặc định `admin/admin` trên giao diện web cấu hình và gửi luồng video kèm thông tin tài khoản qua HTTP không mã hóa. Tổ hợp lỗ hổng theo thứ tự OWASP IoT Top 10 (Slide 14–24 Chương 4) mà thiết bị này đang mắc phải là gì?


- [ ] A. I5 (Privacy), I6 (Cloud Interface) và I7 (Mobile Interface).
- [x] <span style="color: red;">**B. I10 (Poor Physical Security), I1 (Insecure Web Interface) và I4 (Lack of Transport Encryption).**</span>
- [ ] C. I3 (UPnP), I8 (Security Logging) và I9 (Firmware Signing).
- [ ] D. Chỉ duy nhất I2 (Two-factor authentication) trên ứng dụng di động.

> **Giải thích:** Ánh xạ từng dấu hiệu thực tế của camera IP vào đúng hạng mục tương ứng trong OWASP IoT Top 10 (Slide 14–24 Chương 4).
> - **A (Sai):** Đề bài không nêu lỗi giao diện Cloud API (`I6`), Mobile app (`I7`) hay thu thập dư thừa dữ liệu (`I5`).
> - **B (Đúng):** Khe cắm thẻ nhớ/cổng USB bảo trì hở thuộc `I10`; mật khẩu mặc định `admin/admin` trên giao diện web thuộc `I1`; truyền video và tài khoản qua HTTP không mã hóa thuộc `I4`.
> - **C (Sai):** Các hành vi mô tả không liên quan đến UPnP (`I3`), thiếu logging (`I8`) hay cập nhật firmware (`I9`).
> - **D (Sai):** Thiếu 2FA trên ứng dụng di động thuộc `I7`/`I2`, không bao quát cả 3 lỗ hổng phần cứng, web và truyền dẫn.

---
### Câu 127
Trong bối cảnh kiểm toán an ninh một hệ thống nhà thông minh theo OWASP (Slide 17–18 & 23 Chương 4), kiểm toán viên phát hiện router tự động mở cổng dịch vụ Telnet ra Internet qua UPnP, thiết bị chấp nhận gói firmware không chữ ký qua giao thức truyền tệp không mã hóa. Ba hạng mục OWASP nào cần được gắn cờ ưu tiên xử lý ngay?


- [ ] A. I1, I5 và I7.
- [ ] B. I2, I6 và I10.
- [x] <span style="color: red;">**C. I3 (Insecure Network Services), I4 (Lack of Transport Encryption) và I9 (Insecure Software/Firmware).**</span>
- [ ] D. I1, I7 và I8.

> **Giải thích:** Đối chiếu 3 lỗ hổng kiểm toán phát hiện được với đúng 3 hạng mục OWASP ở Slide 17, 18 và 23 Chương 4.
> - **A (Sai):** `I1` (Web interface), `I5` (Privacy) và `I7` (Mobile interface) không phải các lỗ hổng được mô tả trong tình huống.
> - **B (Sai):** `I2` (AuthN/AuthZ), `I6` (Cloud) và `I10` (Physical) không khớp với UPnP, thiếu mã hóa và firmware không chữ ký.
> - **C (Đúng):** Mở cổng qua UPnP thuộc `I3` (Slide 17); truyền tệp không mã hóa thuộc `I4` (Slide 18); chấp nhận firmware không chữ ký thuộc `I9` (Slide 23).
> - **D (Sai):** `I1`, `I7`, `I8` đều không trực tiếp đại diện cho bộ 3 lỗi UPnP – Clear text – Unsigned firmware.

---
### Câu 128
Nếu một thiết bị IoT chỉ chạy trong mạng nội bộ doanh nghiệp (`Private network`) và đội ngũ phát triển cho rằng "mạng nội bộ đã cách ly nên không cần SSL/TLS hay kiểm tra chứng thực gói cập nhật firmware", lập luận này bị bác bỏ bởi hai minh chứng nào ngay trong Chương 4?


- [ ] A. Bởi vì mạng nội bộ luôn tự động kích hoạt mã hóa lượng tử nên SSL/TLS bị thừa.
- [ ] B. Bởi vì thiết bị IoT không có cổng mạng IP nên không thể bị nghe lén hay tiêm mã độc.
- [ ] C. Bởi vì chỉ các thiết bị di động dùng 4G mới có thể kết nối vào `Private network`.
- [x] <span style="color: red;">**D. Kẻ tấn công vẫn có thể nghe lén dữ liệu ngay trên mạng riêng (`Sniff data on private network`, Slide 13) hoặc giả mạo `Configuration App` tiêm cấu hình/firmware độc hại trực tiếp vào thiết bị (Slide 12, I4 & I9).**</span>

> **Giải thích:** Mô hình tấn công Chương 4 cho thấy vùng `Private Internet` nội bộ không miễn nhiễm trước kẻ tấn công nếu thiếu phòng vệ chiều sâu.
> - **A (Sai):** Mạng nội bộ không tự động kích hoạt mã hóa lượng tử hay SSL/TLS nếu thiết bị không cấu hình.
> - **B (Sai):** Hạ tầng IoT thông dụng vẫn giao tiếp bằng mạng IP giữa `IoT Device` và `Control Server` (Slide 7).
> - **C (Sai):** Kẻ tấn công có thể xâm nhập trực tiếp vào phân đoạn mạng nội bộ hoặc qua thiết bị bị chiếm quyền, không chỉ qua 4G.
> - **D (Đúng):** Slide 13 minh họa `Sniff data on private network` (nghe lén ngay trên mạng riêng nếu thiếu `I4`), còn Slide 12 & `I9` cảnh báo tiêm firmware/cấu hình độc hại nếu không ký số và xác minh.

---
### Câu 129
Theo bảng phân loại của OWASP ở Slide 15–24 Chương 4, bốn hạng mục cuối cùng từ **I8 đến I10** khác biệt với các hạng mục liên quan đến Cloud/Web/Mobile (I1, I6, I7) ở phạm vi bảo vệ trọng tâm nào?


- [x] <span style="color: red;">**A. Cả I8 (Security Configurability), I9 (Software/Firmware) và I10 (Poor Physical Security) đều tập trung trực tiếp vào bản thân thiết bị IoT (`covers the IoT device`).**</span>
- [ ] B. Cả I8, I9 và I10 chỉ áp dụng cho máy chủ cơ sở dữ liệu đám mây chứ không áp dụng cho phần cứng thiết bị.
- [ ] C. I8, I9 và I10 chỉ liên quan đến lỗ hổng SQL Injection và XSS trên trình duyệt web.
- [ ] D. Cả ba hạng mục này chỉ xuất hiện trên thiết bị đeo tay không có kết nối mạng.

> **Giải thích:** Quan sát dòng phụ đề dưới tên từng hạng mục trong bộ infographic OWASP từ Slide 15 đến Slide 24 Chương 4.
> - **A (Đúng):** Trên Slide 22 (`I8`), Slide 23 (`I9`) và Slide 24 (`I10`), phụ đề đều ghi rõ phạm vi áp dụng trực tiếp là `covers the IoT device` (trong khi I1 là web admin, I6 là cloud APIs, I7 là mobile app).
> - **B (Sai):** Cả I8, I9 và I10 đều nằm trên bản thân thiết bị phần cứng/firmware IoT chứ không chỉ ở máy chủ Cloud.
> - **C (Sai):** XSS và SQL Injection là lỗ hổng web nằm ở hạng mục `I1` (Slide 15).
> - **D (Sai):** I8 và I9 liên quan chặt chẽ đến bảo mật nhật ký, mã hóa và cập nhật phần mềm của thiết bị IoT có kết nối.

---
### Câu 130
Khi thiết kế quy trình vá lỗi an toàn (`Firmware Update`) cho hệ thống ESP32 điều khiển từ xa (liên hệ Chương 3 & Chương 4), biện pháp nào giải quyết đồng thời nguy cơ `Inject bad configuration or firmware` (Slide 12) và cả 3 rào cản của `I9` (Slide 23)?


- [ ] A. Tải tệp `.bin` qua HTTP thường từ bất kỳ địa chỉ IP nào, bỏ qua kiểm tra chữ ký để giảm thời gian khởi động lại.
- [x] <span style="color: red;">**B. Bảo vệ máy chủ cập nhật (`Secure update servers`), truyền gói cập nhật qua kênh mã hóa SSL/TLS, đồng thời ký số bản cập nhật và bắt buộc bootloader/thiết bị xác minh chữ ký hợp lệ trước khi cài đặt.**</span>
- [ ] C. Gửi bản cập nhật qua cổng USB hở bằng thẻ nhớ không kiểm tra và tắt toàn bộ chức năng ghi nhật ký bảo mật (I8).
- [ ] D. Đặt mật khẩu mặc định đơn giản cho trang quản trị web để nhân viên dễ upload firmware thủ công qua Wi-Fi công cộng.

> **Giải thích:** Kết hợp phòng chống kịch bản `Inject bad configuration or firmware` (Slide 12) với bộ 3 giải pháp `I9` (Slide 23 Chương 4).
> - **A (Sai):** Dùng HTTP không mã hóa và bỏ qua kiểm tra chữ ký cho phép kẻ tấn công chèn firmware giả mạo dễ dàng.
> - **B (Đúng):** Kết hợp đủ 3 lớp phòng thủ của `I9`: `Secure update servers` + truyền qua `SSL/TLS` (`I4`) + `Sign updates` và `Verify updates before install`.
> - **C (Sai):** Cài đặt qua USB hở và tắt logging vi phạm cả `I10` lẫn `I8`.
> - **D (Sai):** Mật khẩu mặc định trên web qua Wi-Fi công cộng vi phạm nghiêm trọng `I1`, `I2` và `I4`.

---
### Câu 131
Theo Slide 3–4 Chương 5, phương pháp học tập `Project-Based Learning (PBL)` trong môn Xây dựng ứng dụng IoT quy định quy trình triển khai chuẩn gồm 5 bước chính theo thứ tự nào?


- [ ] A. Thuyết trình báo cáo → Mua linh kiện ngẫu nhiên → Lập nhóm → Cài đặt LAMP Server → Xác định bài toán.
- [ ] B. Xác định bài toán → Viết code firmware ngay → Lập nhóm → Chọn cảm biến → Thiết kế kiến trúc tổng quan.
- [x] <span style="color: red;">**C. Lập nhóm dự án (3–5 thành viên) → Xác định bài toán ứng dụng IoT → Phân tích và thiết kế hệ thống IoT → Xây dựng hệ thống → Thuyết trình và báo cáo.**</span>
- [ ] D. Lập nhóm dự án → Xây dựng hệ thống → Thuyết trình báo cáo → Phân tích thiết kế phần cứng → Xác định bài toán.

> **Giải thích:** Slide 3–4 Chương 5 xác định phương pháp `Project-Based Learning` và quy trình 5 giai đoạn thực hiện một dự án IoT hoàn chỉnh.
> - **A (Sai):** Thuyết trình báo cáo là bước tổng kết cuối cùng, không thể đứng trước bước lập nhóm và xác định bài toán.
> - **B (Sai):** Không thể viết code firmware trước khi lập nhóm, xác định bài toán và thiết kế kiến trúc tổng quan.
> - **C (Đúng):** Khớp đúng thứ tự 5 bước trên Slide 4: Lập nhóm (3–5 thành viên) → Xác định bài toán → Phân tích và thiết kế → Xây dựng hệ thống → Thuyết trình và báo cáo.
> - **D (Sai):** Xây dựng hệ thống và thuyết trình chỉ diễn ra sau khi đã xác định bài toán và hoàn tất phân tích thiết kế.

---
### Câu 132
Trong giai đoạn **Phân tích và thiết kế hệ thống IoT** (Slide 4 Chương 5), bốn công việc chi tiết mà nhóm dự án cần hoàn thiện trước khi bước vào lập trình triển khai là gì?


- [x] <span style="color: red;">**A. Thiết kế kiến trúc tổng quan, thiết kế chi tiết các thành phần, lựa chọn thiết bị phần cứng (máy tính nhúng, sensors) và lựa chọn giải pháp phần mềm/công nghệ IoT.**</span>
- [ ] B. Chỉ chọn bo mạch ESP32, viết CSS cho trang web, cấu hình UPnP và xuất bản ứng dụng lên cửa hàng di động.
- [ ] C. Phân tích tài chính doanh nghiệp, thiết kế bao bì thương mại, đăng ký băng tần GSM và viết tài liệu hướng dẫn người dùng.
- [ ] D. Nạp firmware có sẵn từ Internet, mở tất cả cổng USB bảo trì, bỏ qua thiết kế kiến trúc tổng quan và thử nghiệm trực tiếp.

> **Giải thích:** Mục `Phân tích và thiết kế hệ thống IoT` ở Slide 4 Chương 5 gồm 4 gạch đầu dòng con đi từ kiến trúc tổng thể đến lựa chọn công nghệ.
> - **A (Đúng):** Khớp nguyên văn 4 công việc con ở Slide 4: thiết kế kiến trúc tổng quan, thiết kế chi tiết thành phần, chọn thiết bị phần cứng (máy tính nhúng, sensors) và chọn giải pháp phần mềm/công nghệ IoT.
> - **B (Sai):** Cấu hình UPnP là lỗ hổng bảo mật cần tránh (I3), còn viết CSS chỉ là tiểu tiết giao diện.
> - **C (Sai):** Đăng ký băng tần GSM hay thiết kế bao bì không thuộc 4 nội dung phân tích kỹ thuật trong Slide 4.
> - **D (Sai):** Nạp firmware trôi nổi và mở cổng USB vi phạm bảo mật (I9, I10) và đi ngược quy trình thiết kế.

---
### Câu 133
Quan sát sơ đồ kiến trúc `P1. Smart Agriculture` (*Digital Agriculture Business*, Slide 6 Chương 5), dữ liệu từ `Controller`, `Ventilation`, `Irrigation & Fertilizer` (dùng nguồn `Solar Power`) đi qua `IOT Gateway` lên `Cloud Innovation Services` để kết nối tới hai nhánh dịch vụ đám mây nào?


- [ ] A. Nhánh RabbitMQ Broker tại địa phương và nhánh trình biên dịch Arduino IDE.
- [x] <span style="color: red;">**B. Nhánh `Software Platform on IDC Cloud` (Virtual Server & VMWare, Big Data Collection & Analytics) và nhánh `Services Management` (Devices & Users, Business Rule, Alerts & Events) cùng `Dashboard & Report`.**</span>
- [ ] C. Nhánh mạng truyền thông cố định X-10 và nhánh hệ điều hành Windows 10 IoT.
- [ ] D. Nhánh máy chủ FTP công cộng và nhánh lưu trữ tệp văn bản trên thẻ NFC.

> **Giải thích:** Sơ đồ `P1. Smart Agriculture` (Slide 6 Chương 5) minh họa đầy đủ chuỗi từ cảm biến/chấp hành ngoài đồng qua `IOT Gateway` lên các dịch vụ đám mây.
> - **A (Sai):** RabbitMQ Broker và Arduino IDE không xuất hiện trên sơ đồ kiến trúc đám mây của Slide 6.
> - **B (Đúng):** Khớp chính xác các khối trên Slide 6: `Software Platform on IDC Cloud` (Virtual Server & VM Ware, Data Collection & Analytics) và `Services Management` (Devices & Users, Business Rule, Alerts & Events) cùng `Dashboard & Report`.
> - **C (Sai):** Sơ đồ không dùng chuẩn X-10 hay hệ điều hành Windows 10 IoT.
> - **D (Sai):** Hệ thống dùng Big Data trên IDC Cloud chứ không dùng máy chủ FTP hay thẻ NFC.

---
### Câu 134
Trong ví dụ hệ thống nhà thông minh `BKAV SmartHome` (Slide 10–11 Chương 5), kiến trúc kết nối các thiết bị an ninh và tiện ích trong nhà được tổ chức như thế nào?


- [ ] A. Mỗi cảm biến khói, cảm biến cửa cuốn và còi hú tự kết nối trực tiếp lên mạng di động GSM 4G không cần bộ điều phối cục bộ.
- [ ] B. Chỉ dùng duy nhất cảm biến mở cửa có dây nối thẳng tới màn hình tivi trong phòng ngủ mà không hỗ trợ không dây.
- [ ] C. Toàn bộ camera IP và đèn chiếu sáng dùng giao thức UDP CoAP gửi thẳng lên vệ tinh.
- [x] <span style="color: red;">**D. Kết nối thông qua `Thiết bị trung tâm` để quản lý tập trung các khu vực (Living Room, Kitchen, Bedroom, Bathroom, Staircase, Yard, Security) cùng hệ thống cảm biến (chuyển động, khói, mở cửa có/không dây, cửa cuốn, an ninh sân vườn, hàng rào điện tử, camera IP, còi hú báo động).**</span>

> **Giải thích:** Hai sơ đồ `BKAV SmartHome` ở Slide 10–11 Chương 5 trình bày cấu trúc kết nối tập trung qua bộ điều khiển trung tâm cho mọi khu vực trong nhà.
> - **A (Sai):** Slide 11 đặt `Thiết bị trung tâm` ở bên trái kết nối và điều phối toàn bộ các cảm biến, không để từng cảm biến dùng 4G riêng lẻ.
> - **B (Sai):** Slide 11 liệt kê cả `Cảm biến mở cửa không dây` lẫn `Cảm biến mở cửa` có dây và kết nối vào hệ sinh thái chung.
> - **C (Sai):** Sơ đồ không mô tả camera IP kết nối vệ tinh bằng CoAP/UDP.
> - **D (Đúng):** Khớp chính xác cấu trúc Slide 10 (các phòng/khu vực) và Slide 11 (`Thiết bị trung tâm` cùng 9 nhóm cảm biến/camera/còi hú an ninh).

---
### Câu 135
Theo mô hình `Smart Utilities (Electrical power, Water)` ở Slide 12–13 Chương 5, ba thiết bị hiện trường chủ lực kết nối trực tiếp vào `IOT Gateway` để giám sát và điều tiết hệ thống cấp nước thông minh (`P3`) gồm những gì?


- [x] <span style="color: red;">**A. `Water Meter` (đồng hồ nước), `Flow Meter` (cảm biến lưu lượng) và `Actuator` (van/cơ cấu chấp hành).**</span>
- [ ] B. `EC/TDS sensor`, `pH sensor` và `Bluetooth OBD II`.
- [ ] C. `PM2.5 sensor`, `NO2 sensor` và `GPS module`.
- [ ] D. `Heartbeat sensor`, `Joystick` và `Buzzer`.

> **Giải thích:** Sơ đồ `Smart Utilities (Electrical power, Water)` ở Slide 13 Chương 5 hiển thị rõ 3 thiết bị hiện trường kết nối vào `IOT Gateway`.
> - **A (Đúng):** Góc trên bên trái Slide 13 ghi rõ 3 thiết bị: `Water Meter`, `Flow Meter` và `Actuator`.
> - **B (Sai):** `EC/TDS` và `pH` thuộc bài toán thủy canh (Slide 7), còn `Bluetooth OBD II` thuộc giao thông (Slide 18).
> - **C (Sai):** `PM2.5`, `NO2` và `GPS` thuộc hệ thống quan trắc không khí (Slide 20).
> - **D (Sai):** `Heartbeat`, `Joystick` và `Buzzer` là các module thí nghiệm rời trong Chương 1.

---
### Câu 136
Phân tích sơ đồ tổng quan `The paradigm of IoT in smart electrical grids` (Slide 14 Chương 5): hệ thống lưới điện thông minh tích hợp hạ tầng IoT và đường truyền thông (`Communication lines`) song song với đường dây điện (`Electrical power lines`) xuyên suốt 4 khâu nào, và kết nối với hai thực thể điều tiết thị trường/nguồn phân tán nào?


- [ ] A. Chỉ kết nối khâu Phát điện với hộ gia đình, không có khâu Lưu trữ năng lượng hay Truyền tải.
- [x] <span style="color: red;">**B. Bốn khâu `Generation` (cùng `Energy storage`) → `Transmission` → `Distribution` → `Consumption` (`Industrial/IIoT`, `Smart Buildings`, `Smart Homes`), kết nối với `Power market` (thị trường điện) và `Virtual Power Plants (VPPs)`.**</span>
- [ ] C. Hai khâu Thủy canh → Đóng gói bán lẻ, kết nối với `Amazon Go` và `Smart Locker`.
- [ ] D. Ba khâu Cảm biến khói → Thiết bị trung tâm → Còi hú, kết nối với `LAMP Server` và `MQTTBox`.

> **Giải thích:** Sơ đồ tổng quan `IoT in smart electrical grids` ở Slide 14 Chương 5 bao quát toàn bộ chuỗi cung ứng điện năng từ phát điện tới hộ tiêu thụ.
> - **A (Sai):** Sơ đồ thể hiện đủ cả `Energy storage`, `Transmission` và `Distribution` nối giữa `Generation` và `Consumption`.
> - **B (Đúng):** Khớp hoàn toàn các khối chú thích trên Slide 14: `Generation` (+ `Energy storage`) → `Transmission` → `Distribution` → `Consumption` (`Industrial/IIoT`, `Smart Buildings`, `Smart Homes`), liên kết với `Power market` và `Virtual power plants (VPPs)`.
> - **C (Sai):** Amazon Go và Smart Locker là các ví dụ bán lẻ và tủ đồ ở Chương 1 và Chương 2.
> - **D (Sai):** BKAV SmartHome, LAMP Server và MQTTBox không phải thành phần trong sơ đồ Smart Grid Slide 14.

---
### Câu 137
Quan sát sơ đồ `Real-time generation monitoring from an IoT-based control center` (Slide 15 Chương 5), trung tâm điều khiển (`Control center`) thu thập dữ liệu thời gian thực từ các nguồn phát điện (`Wind farm`, `Thermal`, `Hydropower`, `Solar`, `Nuclear power plant`) và `Power Grid` để thực hiện ba bài toán dự báo cốt lõi nào?


- [ ] A. Dự báo thời tiết nông nghiệp, dự báo tắc đường đô thị và dự báo chất lượng nước sinh hoạt.
- [ ] B. Dự báo độ pH thủy canh, dự báo lỗi phần cứng USB và dự báo tuổi thọ pin đồng hồ thông minh.
- [x] <span style="color: red;">**C. `Demand forecast` (dự báo phụ tải/nhu cầu), `Generation forecast` (dự báo sản lượng phát) và `Power price forecast` (dự báo giá điện).**</span>
- [ ] D. Dự báo lưu lượng gói tin MQTT, dự báo xung đột địa chỉ MAC và dự báo tốc độ quay của quạt tản nhiệt.

> **Giải thích:** Sơ đồ giám sát phát điện thời gian thực ở Slide 15 Chương 5 đặt 3 vòng tròn chức năng dự báo ngay dưới `Control center`.
> - **A (Sai):** Dự báo tắc đường hay chất lượng nước không nằm trong trung tâm điều độ phát điện lưới Smart Grid.
> - **B (Sai):** Các thông số thủy canh, USB hay pin đồng hồ không thuộc bài toán Smart Grid ở Slide 15.
> - **C (Đúng):** Khớp nguyên văn 3 nhãn phía dưới `Control center` trên Slide 15: `Demand forecast`, `Generation forecast` và `Power price forecast`.
> - **D (Sai):** Lưu lượng MQTT hay địa chỉ MAC là thông số kỹ thuật mạng, không phải 3 dự báo nghiệp vụ điện lực ở Slide 15.

---
### Câu 138
Dựa vào sơ đồ 4 lớp tích hợp IoT ở cấp độ phân phối (`Different layers of integration of IoT in distribution level`, Slide 16 Chương 5), khối `Substation` và `DMS (Distribution Management System)` quản lý lưới điện siêu nhỏ (`Microgrid`) dựa trên bộ chuẩn truyền thông nào?


- [ ] A. `HTTP/HTML` và `Python Flask` trên cổng 5000.
- [ ] B. `NFC 13.56 MHz` và `Bluetooth OBD II`.
- [ ] C. `WiMax` và `X-10 Powerline` trên băng tần 120 kHz.
- [x] <span style="color: red;">**D. Chuẩn `IEC 61850` với các giao thức `MMS`, `GOOSE` và `GSSE`.**</span>

> **Giải thích:** Khối góc dưới trái (`Substation`, `Distribution Management System DMS`, `Microgrid`) trên Slide 16 Chương 5 ghi rõ chuẩn truyền thông công nghiệp điện lực.
> - **A (Sai):** Flask/HTML trên cổng 5000 là ví dụ web server đơn giản cho Raspberry Pi ở Chương 3.
> - **B (Sai):** NFC và Bluetooth OBD II là công nghệ tầm ngắn và chẩn đoán ô tô, không dùng trong trạm biến áp phân phối.
> - **C (Sai):** WiMax và X-10 không phải chuẩn truyền thông của `Substation / DMS` trên sơ đồ Slide 16.
> - **D (Đúng):** Tiêu đề khối dưới bên trái của Slide 16 ghi nguyên văn: `IEC 61850: MMS, GOOSE & GSSE`.

---
### Câu 139
Cũng trong sơ đồ Slide 16 Chương 5, phân hệ biên lưới điện (`Grid Edge`) áp dụng khung chuẩn `Open FMB` sử dụng bộ ba giao thức IoT nào để kết nối `Controller (Optimizer)`, `Forecasting`, `Historian Server` với các nguồn năng lượng phân tán (`DER`: Solar, Wind, Energy Storage, EV, Genset)?


- [x] <span style="color: red;">**A. `AMQP`, `DDS` và `MQTT`.**</span>
- [ ] B. `SMTP`, `POP3` và `FTP`.
- [ ] C. `UPnP`, `Telnet` và `ICMP`.
- [ ] D. `SPI`, `I2C` và `UART`.

> **Giải thích:** Khối góc dưới phải (`Open FMB ... Grid Edge`) trên Slide 16 Chương 5 liệt kê rõ chồng giao thức bản tin IoT dành cho biên lưới điện.
> - **A (Đúng):** Tiêu đề khối dưới bên phải của Slide 16 ghi chính xác: `Open FMB: AMQP, DDS, MQTT Grid Edge`.
> - **B (Sai):** SMTP/POP3 là giao thức email và FTP dùng truyền tệp, không thuộc khung `Open FMB`.
> - **C (Sai):** UPnP, Telnet, ICMP không phải giao thức nhắn tin IoT của Open FMB.
> - **D (Sai):** SPI, I2C, UART là giao tiếp bus phần cứng trên bo mạch vi điều khiển.

---
### Câu 140
Trong phân hệ `Grid Edge` của sơ đồ tích hợp Smart Grid (Slide 16 Chương 5), bộ điều khiển `MPPT` gắn ở nhánh nguồn năng lượng mặt trời (`Solar`) và điện gió (`Wind`), cùng phân hệ `AMI (Advanced Metering Infrastructure)` ở phía trên đóng vai trò gì?


- [ ] A. `MPPT` là giao thức bảo mật tầng vật lý khóa cổng USB; `AMI` là ngôn ngữ lập trình thay thế C++ trên Arduino.
- [x] <span style="color: red;">**B. `MPPT` tối ưu hóa công suất cực đại từ pin mặt trời/tuabin gió trước khi đưa lên lưới/lưu trữ; `AMI` là hạ tầng đo đếm tiên tiến kết nối `Smart Meter` về cơ sở dữ liệu đám mây với kiểm soát truy cập bảo mật.**</span>
- [ ] C. `MPPT` dùng để đo chỉ số bụi mịn PM2.5; `AMI` dùng để điều khiển đèn LED trên Raspberry Pi qua HTML.
- [ ] D. Cả `MPPT` và `AMI` đều chỉ là tên hai loại cảm biến nhiệt độ dùng trong hệ thống thủy canh.

> **Giải thích:** Đối chiếu hai khối `AMI` (góc trên trái) và các bộ `MPPT` gắn ở `Solar`/`Wind` trong khối `Grid Edge` (góc dưới phải) ở Slide 16 Chương 5.
> - **A (Sai):** MPPT là thuật toán/bộ điều khiển điện tử công suất (Maximum Power Point Tracking), không phải khóa cổng USB; AMI là hạ tầng đo đếm chứ không phải ngôn ngữ lập trình.
> - **B (Đúng):** `MPPT` theo dõi điểm công suất cực đại cho Solar/Wind trong nhánh `DER`, còn `AMI` (`Advanced Metering Infrastructure`) kết nối `Smart Meter` với `Database`, `Access Control` và `Secure`.
> - **C (Sai):** Bụi mịn PM2.5 thuộc P6 (Slide 20) và điều khiển LED qua HTML thuộc Chương 3.
> - **D (Sai):** Cả hai khái niệm đều thuộc hệ thống lưới điện thông minh Smart Grid, không phải cảm biến thủy canh.

---
### Câu 141
Nếu một kỹ sư muốn tích hợp hệ thống ngôi nhà thông minh (`Smart Home`) vào mạng lưới phân phối điện Smart Grid theo mô hình Slide 16 Chương 5, hai tương tác hai chiều chính giữa `Smart Home` và các lớp còn lại là gì?


- [ ] A. Smart Home chỉ ngắt toàn bộ nguồn điện lưới và tự phát điện hạt nhân tại chỗ.
- [ ] B. Smart Home gửi trực tiếp dữ liệu thẻ tín dụng của chủ nhà qua đường dây điện tới nhà máy nhiệt điện.
- [ ] C. Smart Home truyền trực tiếp các gói tin `GOOSE` từ tủ lạnh sang trạm biến áp `Substation` mà không cần `Smart Meter`.
- [x] <span style="color: red;">**D. Trao đổi dữ liệu đo đếm tiêu thụ/nạp xả với hạ tầng `AMI` thông qua `Smart Meter` và phối hợp nguồn năng lượng phân tán/xe điện (`EV`) với tầng `Open FMB Grid Edge` để tối ưu hóa năng lượng gia đình.**</span>

> **Giải thích:** Quan sát các mũi tên liên kết vào và ra khỏi khối ngôi nhà (`Smart Home` ở góc trên phải) trong sơ đồ 4 khối ở Slide 16 Chương 5.
> - **A (Sai):** Ngôi nhà thông minh vẫn nối lưới điện phân phối và sử dụng `Energy Storage` / `Solar` / `EV` chứ không tự phát điện hạt nhân.
> - **B (Sai):** Smart Meter chỉ trao đổi dữ liệu đo đếm và điều khiển năng lượng, không truyền thông tin thẻ tín dụng qua đường dây điện.
> - **C (Sai):** Giao thức `GOOSE` thuộc tầng trạm biến áp `Substation` (`IEC 61850`), không đi trực tiếp từ tủ lạnh tới trạm biến áp.
> - **D (Đúng):** Sơ đồ Slide 16 thể hiện mũi tên hai chiều từ `Smart Home` (`Smart Meter`) sang `AMI` và mũi tên liên kết với tầng `Open FMB Grid Edge` (nơi quản lý `EV`, `Solar`, `Energy Storage`).

---
### Câu 142
Trong bài toán `P5. Smart Transportation` (Giám sát giao thông và phương tiện vận tải thông minh, Slide 18 Chương 5), bốn thiết bị thu thập dữ liệu đặc trưng gắn trên phương tiện để đẩy qua `IOT Gateway` lên `Cloud Innovation Services` gồm những gì?


- [x] <span style="color: red;">**A. `Motion Sensor`, `CO2 Sensor`, `Camera` và `Bluetooth OBD II`.**</span>
- [ ] B. `pH Sensor`, `EC/TDS Sensor`, `Relay` và `Water Meter`.
- [ ] C. `RFID Card`, `Reed Switch`, `Buzzer` và `ECG Sensor`.
- [ ] D. `NO2 Sensor`, `SO2 Sensor`, `O3 Sensor` và `NH3 Sensor`.

> **Giải thích:** Góc trên bên trái của sơ đồ `P5. Smart Transportation` (Slide 18 Chương 5) minh họa rõ 4 cảm biến/thiết bị gắn trên phương tiện.
> - **A (Đúng):** Khớp nguyên văn 4 nhãn thiết bị trên Slide 18: `Motion Sensor`, `CO2 Sensor`, `Camera` và `Bluetooth OBD II`.
> - **B (Sai):** `pH` và `EC/TDS` là cảm biến thủy canh, còn `Water Meter` thuộc `Smart Utilities`.
> - **C (Sai):** `ECG Sensor` dùng trong theo dõi y tế/nhịp tim ở Chương 1.
> - **D (Sai):** `NO2, SO2, O3, NH3` là các cảm biến khí trong trạm quan trắc không khí `P6` (Slide 20).

---
### Câu 143
Thiết bị `Bluetooth OBD II` xuất hiện trong kiến trúc `P5. Smart Transportation` (Slide 18 Chương 5) mang lại giá trị kỹ thuật nào cho hệ thống quản lý đội xe (`Digital Transportation Business`)?


- [ ] A. Thu thập nhiệt độ dung dịch thủy canh trong khoang hành lý.
- [x] <span style="color: red;">**B. Đọc các thông số vận hành và chẩn đoán nội bộ của động cơ/xe (qua cổng OBD II) rồi truyền không dây qua Bluetooth tới Gateway để phân tích và cảnh báo.**</span>
- [ ] C. Phát sóng WiFi 5.0 GHz thay thế cho mạng 4G LTE trên toàn bộ tuyến đường cao tốc.
- [ ] D. Đo nồng độ khí SO2 và bụi mịn PM2.5 bên ngoài trạm quan trắc cố định.

> **Giải thích:** Cổng `OBD II` (On-Board Diagnostics II) là chuẩn cổng chẩn đoán trên ô tô/xe tải kết hợp giao tiếp Bluetooth để trích xuất dữ liệu vận hành theo thời gian thực.
> - **A (Sai):** Thủy canh không phải chức năng của cổng chẩn đoán phương tiện OBD II.
> - **B (Đúng):** Bộ chuyển đổi `Bluetooth OBD II` đọc các thông số chẩn đoán động cơ/vận hành xe gửi qua `IOT Gateway` lên đám mây phục vụ `Digital Transportation Business`.
> - **C (Sai):** Bluetooth chỉ là kết nối tầm ngắn trên xe tới `IOT Gateway`, không thay thế mạng 4G LTE đường dài.
> - **D (Sai):** Đo khí SO2 và PM2.5 ngoài môi trường thuộc chức năng của trạm đo `P6` (Slide 20).

---
### Câu 144
Trong kiến trúc hệ thống `P6. Smart Air Quality Monitoring` (Slide 20 Chương 5), một `Measuring Station` đặt ngoài hiện trường (*Field Measurement*) tích hợp ba khối thành phần phần cứng nào?


- [ ] A. Cảm biến pH/TDS, bộ điều khiển ATmega2560 và cổng Bluetooth OBD II.
- [ ] B. Đồng hồ đo nước Water Meter, van điện từ Actuator và cảm biến chuyển động PIR.
- [x] <span style="color: red;">**C. Nhóm 7 cảm biến (`NO2, CO2, CO, SO2, O3, NH3, PM2.5`), mô-đun truyền thông `GSM 4G/Wifi Module` và mô-đun định vị `GPS`.**</span>
- [ ] D. Máy chủ Apache, cơ sở dữ liệu MySQL và trình duyệt Chromium.

> **Giải thích:** Khối `Measuring Station` trong sơ đồ `P6. Smart Air Quality Monitoring` (Slide 20 Chương 5) gồm 3 ngăn thành phần chính.
> - **A (Sai):** pH/TDS thuộc thủy canh, ATmega2560 thuộc Smart Locker, Bluetooth OBD II thuộc giao thông.
> - **B (Sai):** Water Meter và Actuator thuộc cấp nước thông minh `P3`.
> - **C (Đúng):** Khớp nguyên văn 3 ô bên trong `Measuring Station` trên Slide 20: `Sensors (NO2, CO2, CO, SO2, O3, NH3, PM2.5)`, `GSM 4G/Wifi Module` và `GPS`.
> - **D (Sai):** Apache, MySQL và trình duyệt là thành phần của `Server` và `Clients`, không nằm trong trạm đo hiện trường.

---
### Câu 145
Quan sát luồng giao thức và chức năng xử lý trong sơ đồ `P6. Smart Air Quality Monitoring` (Slide 20 Chương 5), nhận định nào mô tả chính xác nhất cấu trúc truyền thông và ba module chức năng của `Server`?


- [ ] A. Trạm đo gửi dữ liệu về Server qua NFC; Server chạy một chức năng duy nhất là hiển thị bảng HTML tĩnh.
- [x] <span style="color: red;">**B. Trạm đo kết nối Server qua `TCP/IP`, còn Server giao tiếp với `Monitoring Station` và `Clients` qua `HTTP, TCP/IP`; Server gồm Database + Webserver thực hiện: (1) `Sensors Data Collecting`, (2) `Environment Monitoring and Warning` và (3) `AI-based Data Analyzing`.**</span>
- [ ] C. Monitoring Station kết nối trực tiếp tới cảm biến PM2.5 bằng sóng ZigBee bỏ qua Server; Server chỉ lưu dữ liệu vào file CSS.
- [ ] D. Clients gửi lệnh HTTP để điều khiển vệ tinh GPS đo nồng độ khí CO2 tại chỗ.

> **Giải thích:** Sơ đồ Slide 20 Chương 5 ghi rõ giao thức trên từng đường nối giữa `Measuring Station` – `Server` – `Monitoring Station` – `Clients` cùng 3 khối nghiệp vụ của Server.
> - **A (Sai):** Trạm đo truyền về Server qua `TCP/IP` (không phải NFC tầm <0.2 m) và Server tích hợp cả AI phân tích dữ liệu.
> - **B (Đúng):** Khớp chính xác sơ đồ Slide 20: nhánh Measuring Station–Server dùng `TCP/IP`, nhánh Server tới `Monitoring Station` và `Clients` dùng `HTTP, TCP/IP`, và Server có đủ 3 khối `1. Sensors Data Collecting`, `2. Environment Monitoring and Warning`, `3. AI-based Data Analyzing`.
> - **C (Sai):** Monitoring Station kết nối với `Server` qua `HTTP, TCP/IP`, không kết nối trực tiếp bỏ qua Server bằng ZigBee.
> - **D (Sai):** `GPS` nhận tín hiệu định vị tọa độ cho trạm đo; Clients xem dữ liệu qua HTTP từ Webserver.

---
### Câu 146
Trong kiến trúc `P6. Smart Air Quality Monitoring` (Slide 20 Chương 5), vì sao mỗi `Measuring Station` ngoài các cảm biến khí/bụi mịn lại cần tích hợp thêm mô-đun `GPS` và hai tùy chọn kết nối `GSM 4G/Wifi`?


- [ ] A. `GPS` dùng để đo áp suất khí quyển thay cho BME280, còn `GSM 4G` dùng để cấp nguồn 5V cho cảm biến.
- [ ] B. `GPS` dùng để ký số bản cập nhật firmware (I9), còn `Wifi` dùng để đóng mở relay bơm nước.
- [ ] C. `GPS` bắt buộc để chạy hệ điều hành FreeRTOS, còn `GSM 4G` dùng để đọc thẻ RFID trong nhà kho.
- [x] <span style="color: red;">**D. `GPS` gắn tọa độ địa lý chính xác cho từng điểm đo (đặc biệt khi trạm đo đặt lưu động hoặc phân tán), còn `GSM 4G/Wifi` đảm bảo khả năng truyền dữ liệu linh hoạt về Server từ hiện trường ngoài trời hoặc khu vực có sẵn Wi-Fi.**</span>

> **Giải thích:** Từ đặc tả phần cứng `Measuring Station` trên Slide 20 Chương 5, hai module `GPS` và `GSM 4G/Wifi` giải quyết hai bài toán định vị và truyền thông hiện trường.
> - **A (Sai):** `GPS` xác định tọa độ địa lý chứ không đo áp suất khí quyển, và `GSM 4G` là module truyền thông di động chứ không phải bộ nguồn 5V.
> - **B (Sai):** Ký số bản cập nhật (`I9`) dùng mật mã khóa bí mật/công khai chứ không dùng GPS.
> - **C (Sai):** FreeRTOS chạy trên vi điều khiển không phụ thuộc GPS, và GSM 4G truyền dữ liệu diện rộng chứ không đọc thẻ RFID nhà kho.
> - **D (Đúng):** `GPS` gắn tọa độ vị trí cho bản ghi chất lượng không khí tại điểm đo, còn `GSM 4G/Wifi Module` cho phép trạm đo kết nối Internet linh hoạt ở cả ngoài trời lẫn nơi có Wi-Fi.

---
### Câu 147
Dựa trên danh sách 10 dự án IoT gợi ý ở Chương 5 (Slide 5–21), cặp ghép nối nào chính xác giữa tên dự án và bài toán/lĩnh vực ứng dụng của nó?


- [x] <span style="color: red;">**A. `P7. Smart Garbaging` (thu gom rác thông minh), `P8. Smart Parking` (đỗ xe thông minh), `P9. Smart Health Monitoring` (giám sát sức khỏe thông minh), `P10. Smart Robotic Warehouse` (nhà kho robot thông minh).**</span>
- [ ] B. `P7. Smart Garbaging` (lưới điện thông minh), `P8. Smart Parking` (thủy canh thông minh), `P9. Smart Health Monitoring` (bán lẻ thông minh), `P10. Smart Robotic Warehouse` (điều khiển LED Flask).
- [ ] C. `P7` dùng cảm biến pH/EC, `P8` dùng cảm biến ECG, `P9` dùng cảm biến mức đầy thùng rác, `P10` dùng đồng hồ nước Water Meter.
- [ ] D. Cả bốn dự án P7–P10 đều chỉ sử dụng duy nhất giao thức NFC < 0.2 m để kết nối trực tiếp với vệ tinh.

> **Giải thích:** Slide 21 Chương 5 liệt kê tên tiếng Anh và mô tả tiếng Việt tương ứng cho các đề tài dự án từ `P7` đến `P10`.
> - **A (Đúng):** Khớp chính xác 4 mục ở Slide 21: `7. Smart Garbaging` (thu gom rác), `8. Smart Parking` (đỗ xe), `9. Smart Health Monitoring` (giám sát sức khỏe) và `10. Smart Robotic Warehouse` (nhà kho thông minh).
> - **B (Sai):** Hoán đổi sai hoàn toàn các lĩnh vực điện, thủy canh, bán lẻ và Flask vào P7–P10.
> - **C (Sai):** Gắn sai cảm biến đặc thù giữa P7 (rác thải), P8 (bãi đỗ xe), P9 (sức khỏe) và P10 (kho robot).
> - **D (Sai):** Các hệ thống giám sát bãi xe, thu gom rác hay nhà kho không thể vận hành chỉ với giao thức NFC < 0.2 m nối trực tiếp vệ tinh.

---
### Câu 148
So sánh dự án mẫu `Smart Hydroponic Farming` (Slide 7 Chương 5 / Slide 65 Chương 3) với dự án `Smart Air Quality Monitoring` (Slide 20 Chương 5), điểm khác biệt lớn nhất về mô hình giao tiếp tầng ứng dụng giữa thiết bị hiện trường và máy chủ là gì?


- [ ] A. Hệ thống thủy canh dùng `HTTP` một chiều, còn hệ thống quan trắc không khí dùng `AMQP RabbitMQ`.
- [x] <span style="color: red;">**B. Hệ thống thủy canh sử dụng `MQTT` qua Broker (`iot.eclipse.org`) với 4 nhóm topic hai chiều (vừa gửi dữ liệu vừa nhận lệnh điều khiển bơm/đèn/quạt/sưởi), trong khi hệ thống quan trắc không khí thiết kế luồng thu thập dữ liệu từ trạm đo về Server qua `TCP/IP` phục vụ giám sát, cảnh báo và phân tích AI.**</span>
- [ ] C. Hệ thống thủy canh không dùng cơ sở dữ liệu MySQL, còn hệ thống quan trắc không khí không có Webserver.
- [ ] D. Cả hai hệ thống đều bắt buộc sử dụng chuẩn `IEC 61850 (MMS, GOOSE & GSSE)` của trạm biến áp điện lực.

> **Giải thích:** Đối chiếu kiến trúc giao tiếp ở Slide 7 Chương 5 (`Smart Hydroponic Farming`) với Slide 20 Chương 5 (`Smart Air Quality Monitoring`).
> - **A (Sai):** Thủy canh dùng `MQTT Broker (iot.eclipse.org)` hai chiều (không phải HTTP một chiều), còn quan trắc không khí dùng `TCP/IP` và `HTTP` (không phải RabbitMQ).
> - **B (Đúng):** Thủy canh có thêm khâu `Control service` / `control topic` điều khiển bơm, đèn, quạt, sưởi hai chiều qua MQTT Broker; còn quan trắc không khí tập trung thu thập thụ động từ trạm đo về Server qua `TCP/IP` để cảnh báo và phân tích AI.
> - **C (Sai):** Hệ thống thủy canh có dùng `Database (MySQL)` (Slide 7) và quan trắc không khí có `Webserver` (Slide 20).
> - **D (Sai):** `IEC 61850` chỉ dùng trong trạm biến áp điện lực của Smart Grid (Slide 16).

---
### Câu 149
Một nhóm sinh viên thực hiện dự án `P7. Smart Garbaging` (thu gom rác thông minh tại các tuyến phố đô thị, liên hệ Chương 1, 2, 3, 4, 5). Thiết kế kiến trúc đầu-cuối nào là hợp lý và an toàn nhất theo toàn bộ 5 chương bài giảng?


- [ ] A. Dùng Arduino Uno kết nối NFC < 0.2 m, gửi dữ liệu văn bản rõ qua giao thức UPnP mở cổng Telnet công cộng và tắt xác thực khi cập nhật firmware.
- [ ] B. Dùng nút bấm Polling không `sleep` trên Raspberry Pi kết nối trực tiếp mạng GSM 9.6 kbps để truyền video 4K từ bên trong thùng rác.
- [x] <span style="color: red;">**C. Dùng cảm biến siêu âm (`Ultrasonic`) đo mức đầy + `GPS` định vị trên vi điều khiển tiết kiệm năng lượng (như `ESP32` chế độ light sleep/power save), truyền bản tin nhẹ qua `MQTT/TCP` hoặc mạng di động (kèm `SSL/TLS` chống nghe lén `I4`, ký số firmware `I9`, ẩn danh/bảo vệ cổng vật lý `I10`) về Server/Dashboard để tối ưu lộ trình xe thu gom.**</span>
- [ ] D. Dùng cảm biến nhịp tim ECG và Bluetooth OBD II gắn trên nắp thùng rác, gửi HTTP POST mỗi 0.075 giây tới `http://127.0.0.1:5000/` bằng mật khẩu mặc định `admin/admin`.

> **Giải thích:** Tổng hợp kiến thức 5 chương: chọn cảm biến siêu âm đo mức đầy (Ch.1), MQTT/mạng di động (Ch.2), ESP32 tiết kiệm điện (Ch.3), phòng thủ OWASP I4/I9/I10 (Ch.4) và mô hình Smart Garbaging (Ch.1/Ch.5).
> - **A (Sai):** NFC < 0.2 m không truyền được từ thùng rác ngoài phố, bật UPnP/Telnet vi phạm `I3` và tắt xác thực firmware vi phạm `I9`.
> - **B (Sai):** Polling không `sleep` gây ngốn 100% CPU và GSM 9.6 kbps hoàn toàn không đủ băng thông truyền video 4K.
> - **C (Đúng):** Phối hợp đúng công nghệ từng tầng: `Ultrasonic` + `GPS`, `ESP32` chế độ `light sleep/power save`, giao thức nhẹ `MQTT` qua `SSL/TLS` (`I4`), ký số firmware (`I9`) và bảo vệ cổng vật lý (`I10`).
> - **D (Sai):** Cảm biến ECG và OBD II sai mục đích bài toán, `127.0.0.1` không truy cập được từ ngoài phố và `admin/admin` vi phạm `I1`.

---
### Câu 150
Tổng kết xuyên suốt 5 chương bài giảng (*Tổng quan IoT → Hệ thống & Công nghệ → Lập trình IoT → An toàn & Bảo mật → Xây dựng ứng dụng IoT*), nhận định nào phản ánh đúng nhất tư duy kỹ thuật hệ thống khi xây dựng một sản phẩm IoT thực tế?


- [ ] A. Chỉ cần tập trung viết code đọc cảm biến chạy được trên bo mạch mẫu, các yếu tố về kiến trúc phân tầng, lựa chọn giao thức, bảo mật OWASP (I1–I10) và quy trình quản trị dữ liệu Server có thể bỏ qua hoàn toàn.
- [ ] B. Luôn chọn giao thức nặng nhất (như XMPP/XML hoặc HTTP không tối ưu) và mở mọi cổng dịch vụ UPnP để dễ kết nối mọi thiết bị trên Internet.
- [ ] C. Mọi ứng dụng IoT từ nhà thông minh, nông nghiệp thủy canh đến lưới điện Smart Grid đều phải sử dụng chung một loại cảm biến duy nhất là DHT22 và chạy trên Arduino Uno không hệ điều hành.
- [x] <span style="color: red;">**D. Phải thiết kế đồng bộ từ phần cứng cảm biến/chấp hành và vi điều khiển phù hợp (Arduino/ESP32/RPi), lựa chọn công nghệ truyền thông và giao thức nhẹ tối ưu (MQTT/CoAP/HTTP/AMQP/Open FMB), xây dựng dịch vụ lưu trữ–trực quan–phân tích AI trên Server/Cloud, đồng thời bảo đảm an toàn xuyên suốt theo các nguyên tắc phòng thủ hạ tầng và OWASP IoT Top 10.**</span>

> **Giải thích:** Bài học cốt lõi xuyên suốt từ Chương 1 đến Chương 5 của môn học `IT4735 – IoT and Applications` là tư duy thiết kế hệ thống đồng bộ đầu-cuối.
> - **A (Sai):** Bỏ qua kiến trúc, lựa chọn giao thức và bảo mật OWASP sẽ tạo ra sản phẩm thiếu ổn định và dễ bị tấn công khi triển khai thực tế.
> - **B (Sai):** Chọn giao thức nặng và mở UPnP làm lãng phí tài nguyên vi điều khiển và phơi bày lỗ hổng `I3`.
> - **C (Sai):** Mỗi bài toán yêu cầu cảm biến, phần cứng và chuẩn truyền thông đặc thù (ví dụ pH/EC cho thủy canh, PM2.5 cho không khí, IEC 61850 cho Smart Grid).
> - **D (Đúng):** Tổng hợp chuẩn xác phương pháp tiếp cận toàn diện qua 5 chương: Phần cứng & cảm biến phù hợp → Giao thức tối ưu → Dịch vụ Server/Cloud & AI → An toàn bảo mật xuyên suốt.

---
