'use strict';

/**
 * Curated knowledge-domain grouping covering all 115 IoT questions.
 * Each group contains non-overlapping question IDs ordered logically by topic.
 */
const QUESTION_GROUPS = [
  {
    id: 'group-1',
    name: 'Nhóm 1: Tổng quan IoT & Kiến trúc tham chiếu ISO/IEC 30141',
    shortName: '1. Tổng quan & ISO 30141',
    description:
      'Khái niệm IoT, 4 trụ cột, đặc trưng liên kết/không đồng nhất, Digital Twin và chuẩn ISO/IEC 30141:2018.',
    questionIds: [11, 12, 13, 14, 15, 16, 17, 18, 19, 20, 21, 22, 23, 24, 25],
  },
  {
    id: 'group-2',
    name: 'Nhóm 2: Kiến trúc phân lớp, Cloud, Edge Computing & TinyML',
    shortName: '2. Kiến trúc, Edge & TinyML',
    description:
      'Mô hình 3/4/5/7 lớp, so sánh Cloud và Edge (độ trễ, băng thông), TinyML, TFLM và kỹ thuật nén mô hình.',
    questionIds: [6, 26, 27, 28, 29, 30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40],
  },
  {
    id: 'group-3',
    name: 'Nhóm 3: Giao thức truyền thông & Quản trị thiết bị (MQTT, CoAP, LwM2M)',
    shortName: '3. MQTT, CoAP & LwM2M',
    description:
      'MQTT (Pub/Sub, QoS, LWT), CoAP (UDP, RESTful, Block-Wise), LwM2M (Bootstrapping, Queue Mode, CBOR/TLV).',
    questionIds: [3, 5, 41, 42, 43, 44, 45, 46, 47, 48, 49, 50, 51, 52, 53, 54, 55],
  },
  {
    id: 'group-4',
    name: 'Nhóm 4: An ninh mạng IoT, Mật mã hạng nhẹ, Zero Trust & FOTA',
    shortName: '4. Bảo mật, ASCON & FOTA',
    description:
      'NIST SP 800-232 (ASCON), tấn công kênh kề & MTD, PUF, Zero Trust & vi phân đoạn, FOTA (A/B, Anti-rollback), PKI & Secure Boot.',
    questionIds: [1, 7, 9, 10, 56, 57, 58, 59, 60, 61, 62, 63, 64, 65, 66, 67, 68, 69, 70],
  },
  {
    id: 'group-5',
    name: 'Nhóm 5: Giao thức vô tuyến & Nhà thông minh (Zigbee, Z-Wave, Thread, Matter)',
    shortName: '5. Zigbee, Z-Wave & Matter',
    description:
      'Zigbee (2.4 GHz Mesh), Z-Wave Classic & Long Range (Sub-GHz, Star, DSSS OQPSK), Thread (IEEE 802.15.4) và Matter (IPv6, DAC, DCL).',
    questionIds: [2, 4, 71, 72, 73, 74, 75, 76, 77, 78, 79, 80, 81, 82, 83, 84, 85],
  },
  {
    id: 'group-6',
    name: 'Nhóm 6: IoT Y tế (IoMT), WBAN & Quy định An ninh mạng FDA',
    shortName: '6. IoMT, WBAN & FDA',
    description:
      'Đặc thù IoMT, mạng WBAN (IEEE 802.15.6, QoS khẩn cấp, SDN) và khung quy định FDA (exploitability, SBOM, QMS, CVD).',
    questionIds: [8, 86, 87, 88, 89, 90, 91, 92, 93, 94, 95, 96, 97, 98, 99, 100],
  },
  {
    id: 'group-7',
    name: 'Nhóm 7: Thực hành IoT (ESP32, DHT22, MQTT & ThingsBoard)',
    shortName: '7. Thực hành ESP32 & ThingsBoard',
    description:
      'Phần cứng ESP32 + DHT22, Arduino C++, PubSubClient/ArduinoJson, ThingsBoard (MQTT 1883, telemetry topic, Protobuf, X.509 mTLS, Rule Engine).',
    questionIds: [101, 102, 103, 104, 105, 106, 107, 108, 109, 110, 111, 112, 113, 114, 115],
  },
];

function rangeIds(start, end) {
  const ids = [];
  for (let i = start; i <= end; i += 1) {
    ids.push(i);
  }
  return ids;
}

/**
 * 5-chapter knowledge-domain grouping covering all 120 questions in the advanced IoT bank.
 */
const ADVANCED_QUESTION_GROUPS = [
  {
    id: 'adv-ch1',
    name: 'Chương 1: Tổng quan và kiến trúc hệ thống IoT',
    shortName: 'Ch.1: Tổng quan IoT',
    description:
      'Khái niệm IoT và IoE, yêu cầu cốt lõi, kiến trúc Cloud, Fog, Edge và phân tầng, vi điều khiển, máy tính nhúng, cảm biến và mạng PAN đến WAN.',
    questionIds: rangeIds(1, 20),
  },
  {
    id: 'adv-ch2',
    name: 'Chương 2: Công nghệ truyền thông và giao thức IoT',
    shortName: 'Ch.2: Truyền thông và giao thức',
    description:
      'Mô hình Data Push và Data Pull, chuẩn vô tuyến RFID, NFC, BLE, Wi-Fi, Zigbee, Z-Wave, mạng di động, so sánh CoAP, MQTT, HTTP, XMPP và AMQP.',
    questionIds: rangeIds(21, 45),
  },
  {
    id: 'adv-ch3',
    name: 'Chương 3: Lập trình thiết bị và dịch vụ IoT',
    shortName: 'Ch.3: Lập trình IoT',
    description:
      'Arduino Uno, ESP32 và FreeRTOS, Raspberry Pi với RPi.GPIO (BCM, BOARD, PWM, Interrupt), dịch vụ web Flask và mô hình LAMP cùng cảm biến BME280.',
    questionIds: rangeIds(46, 80),
  },
  {
    id: 'adv-ch4',
    name: 'Chương 4: An toàn và bảo mật IoT',
    shortName: 'Ch.4: An toàn và bảo mật',
    description:
      'Mối đe dọa Capture, Disrupt, Manipulate, yêu cầu bảo mật, kịch bản tấn công hạ tầng IoT và cơ chế phòng thủ theo khung OWASP.',
    questionIds: rangeIds(81, 100),
  },
  {
    id: 'adv-ch5',
    name: 'Chương 5: Thiết kế và xây dựng ứng dụng IoT',
    shortName: 'Ch.5: Xây dựng ứng dụng',
    description:
      'Quy trình thiết kế hệ thống, nông nghiệp thủy canh, nhà thông minh, Smart Grid (AMI, DMS, Microgrid, IEC 61850, OpenFMB), giao thông OBD-II và quan trắc không khí.',
    questionIds: rangeIds(101, 120),
  },
];

/**
 * 5-CLO knowledge-domain grouping covering all 240 questions in Liem's IoT bank.
 */
const LIEM_QUESTION_GROUPS = [
  {
    id: 'liem-clo1',
    name: 'CLO1: Tổng quan, kiến trúc cơ bản và tác động xã hội của IoT',
    shortName: 'CLO1: Tổng quan IoT',
    description:
      'Khái niệm IoT, IIoT, IoMT, cảm biến, cơ cấu chấp hành, kiến trúc 3 và 5 lớp, điện toán biên và tác động kinh tế xã hội.',
    questionIds: rangeIds(1, 50),
  },
  {
    id: 'liem-clo2',
    name: 'CLO2: Kiến trúc, mạng truyền thông, giao thức và đám mây IoT',
    shortName: 'CLO2: Mạng và giao thức',
    description:
      'Mạng WPAN, LPWAN (LoRaWAN, NB-IoT, LTE-M), Wi-Fi HaLow, 6LoWPAN, MQTT, CoAP, AMQP, DDS và nền tảng đám mây.',
    questionIds: rangeIds(51, 98),
  },
  {
    id: 'liem-clo3',
    name: 'CLO3: Lập trình, phần cứng và triển khai dịch vụ IoT',
    shortName: 'CLO3: Lập trình và nền tảng',
    description:
      'C/C++, MicroPython, Node.js, ESP32, RP2040, Raspberry Pi, ThingsBoard, AWS IoT, EdgeX Foundry, K3s, mTLS và OTA.',
    questionIds: rangeIds(99, 145),
  },
  {
    id: 'liem-clo4',
    name: 'CLO4: An toàn và bảo mật hệ thống IoT',
    shortName: 'CLO4: An toàn và bảo mật',
    description:
      'OWASP IoT, Mirai, BadBox 2.0, Secure Boot, mTLS, tấn công kênh kề SPA/DPA, tấn công định tuyến, Zero Trust và QCVN 135:2024.',
    questionIds: rangeIds(146, 194),
  },
  {
    id: 'liem-clo5',
    name: 'CLO5: Thiết kế phần cứng, nguồn pin và triển khai hệ thống IoT',
    shortName: 'CLO5: Thiết kế hệ thống',
    description:
      'Quy trình thiết kế, STM32 và ESP32, pin Li-SOCl2, Duty Cycling, FreeRTOS, Watchdog, PCB EMI, anten ngoài trời, Time-series và RS-485.',
    questionIds: rangeIds(195, 240),
  },
];

/**
 * 5-group knowledge-domain mapping covering all 50 questions in "Đề của Hội 50 câu".
 */
const HOI_50_QUESTION_GROUPS = [
  {
    id: 'hoi50-g1',
    name: 'Nhóm 1: Tổng quan, Kiến trúc và Thành phần hệ thống IoT',
    shortName: '1. Tổng quan & Kiến trúc',
    description:
      'Định nghĩa, đặc điểm, mô hình kiến trúc, Cloud, Gateway, Analytics, giao diện người dùng và khối phần cứng IoT.',
    questionIds: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13],
  },
  {
    id: 'hoi50-g2',
    name: 'Nhóm 2: Truyền thông không dây IoT',
    shortName: '2. Truyền thông không dây',
    description:
      'So sánh RFID thụ động, Zigbee, Wi-Fi (IEEE 802.11n) và mạng diện rộng công suất thấp LoRaWAN.',
    questionIds: [14, 15, 16, 17],
  },
  {
    id: 'hoi50-g3',
    name: 'Nhóm 3: Chuẩn giao tiếp nối tiếp và Phần cứng',
    shortName: '3. Giao tiếp & Phần cứng',
    description:
      'SPI, I2C, UART, khung truyền nối tiếp, full-duplex, mức điện áp TTL/RS-232, sơ đồ LED ma trận/LCD I2C, mã Arduino và ESP8266.',
    questionIds: [18, 19, 20, 21, 22, 23, 24, 25, 26, 27, 28, 29, 45, 49],
  },
  {
    id: 'hoi50-g4',
    name: 'Nhóm 4: Địa chỉ IP, Mô hình mạng và Phân loại mạng',
    shortName: '4. Địa chỉ IP & Mạng',
    description:
      'IPv4, Public/Private IP tĩnh và động, thiết bị mạng, Topo vật lý/logic, mạng LAN/SAN/MAN/WAN và mô hình OSI/TCP-IP.',
    questionIds: [30, 31, 32, 33, 34, 35, 36, 37, 38, 39, 40, 41, 43, 47, 48, 50],
  },
  {
    id: 'hoi50-g5',
    name: 'Nhóm 5: Giao thức tầng ứng dụng IoT',
    shortName: '5. Giao thức ứng dụng',
    description: 'Đặc điểm cốt lõi và mô hình hoạt động của MQTT, HTTP và CoAP.',
    questionIds: [42, 44, 46],
  },
];

/**
 * 4-group knowledge-domain mapping covering all 60 questions in "Đề của Hội 60 câu".
 */
const HOI_60_QUESTION_GROUPS = [
  {
    id: 'hoi60-g1',
    name: 'Nhóm 1: Tổng quan IoT, IoE và Ứng dụng',
    shortName: '1. Tổng quan & Ứng dụng',
    description:
      'Khái niệm IoT/IoE của Cisco, tiến hóa IoT, cảm biến, thiết bị đeo Wearables, thách thức và ứng dụng y tế.',
    questionIds: [3, 6, 8, 13, 17, 25, 27, 29, 37, 49, 50, 58],
  },
  {
    id: 'hoi60-g2',
    name: 'Nhóm 2: Công nghệ truyền thông, Giao thức và Cloud IoT',
    shortName: '2. Truyền thông & Cloud',
    description:
      'RFID, NFC (13.56 MHz), Bluetooth (2.4 GHz), GSM, MQTT (Pub/Sub, QoS 2, Broker-Clients), AMQP/RabbitMQ và AWS IoT.',
    questionIds: [1, 5, 14, 18, 22, 33, 36, 38, 45, 46, 51, 59],
  },
  {
    id: 'hoi60-g3',
    name: 'Nhóm 3: Lập trình Phần cứng IoT (Arduino, ESP32, Raspberry Pi, Flask)',
    shortName: '3. Lập trình & Phần cứng',
    description:
      'Arduino Uno (setup/loop), ESP32 (FreeRTOS, MQTT_EVENT_HANDLER), RPi.GPIO (setup/output/PWM/interrupt) và Flask Web Server.',
    questionIds: [4, 15, 19, 24, 26, 28, 30, 31, 35, 40, 42, 47, 48, 53, 55, 60],
  },
  {
    id: 'hoi60-g4',
    name: 'Nhóm 4: An toàn và Bảo mật hệ thống IoT (CIA và OWASP I1-I10)',
    shortName: '4. An toàn & Bảo mật',
    description:
      'Mô hình bảo mật CIA & Authenticity, nguy cơ Capture/Disrupt, kịch bản tấn công và danh mục OWASP IoT I1 đến I10.',
    questionIds: [2, 7, 9, 10, 11, 12, 16, 20, 21, 23, 32, 34, 39, 41, 43, 44, 52, 54, 56, 57],
  },
];

/**
 * Align predefined knowledge groups with the parsed questions list,
 * assigning any extra ungrouped questions to a fallback group so 100% are covered.
 *
 * @param {Array<{ id: number }>} questions
 * @param {string} [bankId='basic']
 */
function buildQuestionGroups(questions, bankId = 'basic') {
  const validIds = new Set(questions.map((q) => q.id));
  const assigned = new Set();
  const questionToGroup = new Map();
  const groups = [];
  // Both 'basic'/'basic-enhanced' and 'liem'/'liem-enhanced' share their respective group mappings.
  const definitions =
    bankId === 'advanced'
      ? ADVANCED_QUESTION_GROUPS
      : bankId === 'liem' || bankId === 'liem-enhanced'
        ? LIEM_QUESTION_GROUPS
        : bankId === 'hoi-50'
          ? HOI_50_QUESTION_GROUPS
          : bankId === 'hoi-60'
            ? HOI_60_QUESTION_GROUPS
            : QUESTION_GROUPS;

  for (const def of definitions) {
    const filteredIds = [];
    for (const qid of def.questionIds) {
      if (validIds.has(qid) && !assigned.has(qid)) {
        filteredIds.push(qid);
        assigned.add(qid);
      }
    }
    if (filteredIds.length > 0) {
      const groupObj = {
        id: def.id,
        name: def.name,
        shortName: def.shortName,
        description: def.description,
        questionIds: filteredIds,
      };
      groups.push(groupObj);
      for (const qid of filteredIds) {
        questionToGroup.set(qid, groupObj);
      }
    }
  }

  const remainingIds = questions.map((q) => q.id).filter((qid) => !assigned.has(qid));
  if (remainingIds.length > 0) {
    const otherGroup = {
      id: 'group-other',
      name: 'Nhóm khác: Câu hỏi bổ sung',
      shortName: 'Câu hỏi bổ sung',
      description: 'Các câu hỏi mới được bổ sung vào ngân hàng.',
      questionIds: remainingIds,
    };
    groups.push(otherGroup);
    for (const qid of remainingIds) {
      questionToGroup.set(qid, otherGroup);
    }
  }

  return { groups, questionToGroup };
}

module.exports = {
  QUESTION_GROUPS,
  ADVANCED_QUESTION_GROUPS,
  LIEM_QUESTION_GROUPS,
  HOI_50_QUESTION_GROUPS,
  HOI_60_QUESTION_GROUPS,
  buildQuestionGroups,
};
