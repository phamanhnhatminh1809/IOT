# 🏛️ SYSTEM ARCHITECTURE SPECIFICATION
> **Project:** `klcn-handmade-backend` — Handmade Store & Workshop Experience Management System  
> **Target Audience:** AI Agents (Cursor, Copilot, Devin, Claude, ChatGPT) & Core Developers  
> **Architecture Style:** Domain-Driven Modular Layered Architecture with Polyglot Persistence & Functional Services  
> **Last Updated:** 2026-10-17  

---

## ⚡ 0. AGENT QUICK-START & CONTEXT CHEATSHEET (TL;DR)

Khi Agent đọc codebase này để tạo mới hoặc chỉnh sửa chức năng, **BẮT BUỘC** ghi nhớ các nguyên tắc cốt lõi sau:

```yaml
Runtime & Module System: Node.js (ESM - "type": "module"), TypeScript 6, NestJS 12.
Import Convention: BẮT BUỘC có đuôi '.js' khi import local file (ví dụ: import { prisma } from '../../core/config/prisma.config.js').
Databases (Dual-DB):
  - Relational (Master Data, Orders, Inventory, Workshop): PostgreSQL 16 via Prisma Client (@prisma/client).
  - Semi-Structured (Cart, Product/Workshop Reviews): MongoDB 7 via Prisma Mongo Client (@prisma/mongo-client).
  - Cache & Revocation: Redis 7 via ioredis.
Service Design Pattern:
  - Controller: NestJS Controller class với Swagger & Auth decorators.
  - Service: PURE ASYNC FUNCTION (Không dùng OOP Class Provider / Dependency Injection cho logic nghiệp vụ, export const myService = async (...) => ...).
  - Database Access: Import trực tiếp singleton 'prisma' hoặc 'prismaMongo' từ 'src/core/config/prisma.config.js'.
Validation Strategy:
  - Sử dụng ZOD (@schemas/*.schema.ts). Controller nhận unknown/any và gọi 'schema.parse(body)' hoặc validate qua middleware.
Security & Auth:
  - Global JwtAuthGuard và RolesGuard (APP_GUARD).
  - Endpoint công khai PHẢI đánh dấu decorator '@Public()'.
  - Lấy thông tin user đăng nhập bằng '@CurrentUser() user: AuthenticatedUser'.
  - Phân quyền động: RolesGuard tự động suy luận quyền từ HTTP Method + URL hoặc kiểm tra DB realtime cho Staff.
Response & Error Handling:
  - Mọi response thành công tự động bọc qua TransformInterceptor: { success: true, statusCode, message, data, timestamp }.
  - Lỗi ném qua Custom Error kế thừa AppError (NotFoundError, BadRequestError, ConflictError,...) hoặc ZodError. HttpExceptionFilter sẽ tự chuẩn hóa và sanitize thông tin nhạy cảm.
Database Integrity:
  - Soft Delete: Dùng 'ngay_xoa (TIMESTAMP, nullable)' trên Master Data.
  - Unique Constraint: KHÔNG đặt @unique trên cột có soft-delete, sử dụng Partial Unique Index trong migration SQL (WHERE ngay_xoa IS NULL).
  - Immutable Ledger: Các bảng chứng từ (DonHang, ChiTietDonHang, DangKyWorkshop, LichSuTonKho) KHÔNG BAO GIỜ xóa mềm.
Test Runner: Vitest (Chạy 'npm run test', 'npm run test:e2e'). Có sẵn mock tokens (mock-admin-token, mock-staff-token, mock-customer-token).
```

---

## 1. TỔNG QUAN HỆ THỐNG (SYSTEM OVERVIEW)

Dự án `klcn-handmade-backend` là hệ thống backend cung cấp toàn bộ API cho giải pháp thương mại điện tử chuyên biệt:
1. **Bán lẻ sản phẩm thủ công (Handmade E-commerce):** Đồ len, đồ da, trang sức, quà lưu niệm thủ công với hệ thống biến thể phức tạp (màu sắc, kích thước, chất liệu), bộ sưu tập, khuyến mãi và preorder (đặt hàng trước).
2. **Dịch vụ trải nghiệm Workshop:** Quản lý mở lớp, giới hạn người tham gia, đăng ký vé, quét mã QR điểm danh thực tế và quản lý gói nguyên vật liệu/set vật tư đi kèm.
3. **Quản trị chuỗi cung ứng & Kho hàng:** Nhà cung cấp, nhập kho, xuất kho, kiểm kê tồn kho và cảnh báo mức dự trữ tối thiểu.
4. **Phân hệ người dùng đa kênh:**
   - **Back-office (Admin Portal & Staff POS):** Quản lý toàn diện cửa hàng, phân quyền vai trò động (RBAC + ABAC).
   - **Customer Client (Mobile App & Web Store):** Khám phá sản phẩm, giỏ hàng realtime, đặt cọc đơn preorder, theo dõi vận đơn và đánh giá phản hồi.

---

## 2. KIẾN TRÚC TỔNG THỂ (HIGH-LEVEL ARCHITECTURE)

Hệ thống được xây dựng theo mô hình **Domain-Driven Modular Monolith** với cơ chế lưu trữ **Polyglot Persistence** (đa cơ sở dữ liệu), giao tiếp qua RESTful APIs chuẩn hóa.

```mermaid
graph TD
    subgraph Clients["Clients Layer"]
        AdminWeb["Admin Web Dashboard (SPA)"]
        StaffPOS["Staff POS / Scanner (Tablet/Web)"]
        CustomerApp["Customer Mobile App (Flutter/React Native)"]
    end

    subgraph Gateway["API Gateway & Presentation (NestJS 12)"]
        Swagger["Swagger OpenAPI (/api/docs)"]
        GlobalInterceptors["Global Logging & Transform Interceptors"]
        GlobalGuards["JwtAuthGuard & RolesGuard (Dynamic RBAC)"]
        GlobalFilter["HttpExceptionFilter & Sensitive Sanitizer"]
    end

    subgraph Modules["Application Domains (Modules Layer)"]
        AuthModule["Auth Module (/api/v1/auth)"]
        AdminModules["Admin Modules (/api/v1/admin/*)<br/>(San Pham, Kho, Don Hang, Workshop, Phân Quyền,...)"]
        CustomerModules["Customer Modules (/api/v1/customer/*)<br/>(San Pham, Gio Hang, Don Hang, Preorder,...)"]
    end

    subgraph ServiceLayer["Business Logic Layer (Functional Services)"]
        FuncServices["Pure Async Functional Services<br/>(Validations, Business Rules, Calculations)"]
        ZodSchemas["Zod Runtime Schemas & Type Inferences"]
    end

    subgraph StorageLayer["Data Storage & Persistence (Polyglot Persistence)"]
        Postgres[(PostgreSQL 16)<br/>Relational Data, Inventory, Ledger]
        Mongo[(MongoDB 7)<br/>Virtual Cart, Reviews & Media]
        Redis[(Redis 7)<br/>Token Blacklist & In-memory Cache]
    end

    Clients -->|HTTPS / JSON Bearer JWT| Gateway
    Gateway --> Modules
    Modules --> ZodSchemas
    Modules --> FuncServices
    FuncServices -->|Prisma ORM Client| Postgres
    FuncServices -->|Prisma Mongo Client / Native| Mongo
    FuncServices -->|ioredis| Redis
```

---

## 3. CÔNG NGHỆ & CÁC QUYẾT ĐỊNH KỸ THUẬT (TECH STACK MATRIX)

| Phân hệ / Vai trò | Công nghệ được chọn | Phiên bản | Lý do kỹ thuật & Quyết định thiết kế |
| :--- | :--- | :--- | :--- |
| **Runtime & Language** | Node.js + TypeScript | TS 6.0+ / Node 20+ | Hỗ trợ ES Modules gốc (`"type": "module"`), strict type-checking, hiệu năng cao. |
| **Core Framework** | NestJS | 12.0.1 | Khung chuẩn hóa HTTP handling, Decorators, Guards, Interceptors và kiến trúc module. |
| **Relational Database** | PostgreSQL | 16-alpine | Đảm bảo tính toàn vẹn giao dịch (ACID), hỗ trợ UUID v4, Partial Unique Indexes cho soft-delete. |
| **Relational ORM** | Prisma Client | 6.4.1 | Type-safe query builder, migration tự động hóa theo file `postgreesql_schema.prisma`. |
| **Document Database** | MongoDB | 7.0 (Replica Set) | Lưu giỏ hàng (Cart) với cấu trúc mảng nhúng linh hoạt (`ChiTietGioHangItem`) và Đánh giá đa phương tiện. |
| **Document ORM** | Prisma Mongo Client | 6.4.1 | Sinh riêng tại `@prisma/mongo-client` theo file `mongodb_schema.prisma`. |
| **Cache & Revocation** | Redis (ioredis) | 7-alpine / ioredis 6 | Quản lý token blacklist (thu hồi JWT) và cache dữ liệu đọc nhiều. |
| **Validation Engine** | Zod | 4.6.5 (zod v3/v4) | Khai báo schema tập trung, sinh TypeScript type tự động (`z.infer`), parse dữ liệu an toàn. |
| **Mã hóa & Auth** | Node Crypto (scrypt) / Argon2 | 0.45.1 | Băm mật khẩu đa lớp an toàn chống tấn công GPU/rainbow table; chuẩn JWT HS256. |
| **Tài liệu API** | NestJS Swagger | 12.0.1 | Tự động sinh giao diện UI tương tác và JSON OpenAPI spec phục vụ các AI Agents. |
| **Testing Engine** | Vitest + Supertest | Vitest 4.1.2 | Khởi động cực nhanh, hỗ trợ ESM gốc không cần cấu hình phức tạp như Jest, file parallelism control. |
| **Linter & Formatter** | Oxlint + Prettier | 1.58.0 / 3.4.2 | Linter bằng Rust siêu tốc độ, hỗ trợ type-aware linting. |

---

## 4. TỔ CHỨC CẤU TRÚC THƯ MỤC (DIRECTORY TOPOLOGY)

```text
klcn-handmade-backend/
├── .agents/                        # AI Agent custom skills & configs
├── docs/                           # Tài liệu đặc tả nghiệp vụ, DB spec, checklists
│   ├── API_SPECIFICATION_ADMIN.md  # Đặc tả chi tiết toàn bộ API Admin
│   ├── Đặc tả cơ sở dữ liệu.md     # Đặc tả chi tiết quan hệ bảng & trường
│   └── Checklist/                  # Tiêu chí hoàn thành chức năng Admin & Customer
├── prisma/                         # Cấu hình CSDL và Seeds
│   ├── postgreesql_schema.prisma   # Prisma schema cho PostgreSQL
│   ├── mongodb_schema.prisma       # Prisma schema cho MongoDB (@prisma/mongo-client)
│   ├── seed-postgreesql.ts         # Script nạp dữ liệu mẫu PostgreSQL
│   ├── seed-mongo.ts               # Script nạp dữ liệu mẫu MongoDB
│   └── partial_indexes_and_constraints.sql # Chỉ mục tối ưu & unique soft-delete
├── src/
│   ├── core/                       # Thành phần lõi (Global Singletons)
│   │   ├── config/                 # App, Prisma, Redis configurations
│   │   │   ├── app.config.ts
│   │   │   ├── prisma.config.ts    # EXPORTS: 'prisma' & 'prismaMongo' singletons
│   │   │   └── redis.config.ts
│   │   ├── prisma/                 # Prisma Module & Service (Lifecycle hooks)
│   │   └── core.module.ts
│   ├── common/                     # Tiện ích & Middleware dùng chung toàn hệ thống
│   │   ├── constants/              # Enums (Role, OrderStatus, SystemRoleNames)
│   │   ├── decorators/             # @Public(), @CurrentUser(), @Roles(), @Permissions()
│   │   ├── errors/                 # AppError, BadRequestError, NotFoundError, ConflictError...
│   │   ├── filters/                # HttpExceptionFilter (bắt Zod, AppError & sanitize)
│   │   ├── guards/                 # JwtAuthGuard, RolesGuard (Dynamic Permissions)
│   │   ├── interceptors/           # LoggingInterceptor, TransformInterceptor (Envelope)
│   │   ├── middlewares/            # Validate & Error handling middlewares
│   │   └── utils/                  # upload.util, hash.util, jwt.util, mail.util, slug.util
│   ├── modules/                    # Tầng nghiệp vụ phân rã theo Domain & Actor
│   │   ├── auth/                   # Đăng nhập, Đăng ký, Refresh Token, Quên mật khẩu
│   │   ├── admin/                  # Phân hệ Quản trị (21 sub-modules)
│   │   │   ├── san_pham/           # Quản lý sản phẩm, hình ảnh, phân trang
│   │   │   ├── bien_the/           # Quản lý biến thể (màu sắc, kích cỡ, SKU)
│   │   │   ├── danh_muc/           # Danh mục sản phẩm đa cấp
│   │   │   ├── bo_suu_tap/         # Bộ sưu tập theo mùa/chiến dịch
│   │   │   ├── don_hang/           # Đơn hàng online & đơn bán tại quầy (POS)
│   │   │   ├── thanh_toan/         # Phương thức thanh toán, giao dịch
│   │   │   ├── ton_kho/            # Theo dõi tồn kho, cảnh báo hàng sắp hết
│   │   │   ├── nhap_kho/           # Phiếu nhập kho từ nhà cung cấp
│   │   │   ├── xuat_kho/           # Phiếu xuất kho / xuất hủy
│   │   │   ├── nha_cung_cap/       # Danh mục nhà cung cấp
│   │   │   ├── set_vat_tu/         # Bộ kit / set nguyên vật liệu tự làm
│   │   │   ├── workshop/           # Lớp học workshop, lịch tổ chức
│   │   │   ├── dang_ky_workshop/   # Vé tham gia workshop của học viên
│   │   │   ├── diem_danh/          # Quét QR code điểm danh buổi học
│   │   │   ├── khach_hang/         # Hồ sơ khách hàng, phân hạng thành viên
│   │   │   ├── nhan_vien/          # Hồ sơ nhân sự, tài khoản nhân viên
│   │   │   ├── phan_quyen/         # Nhóm chức năng, vai trò, maCodeQuyenHan
│   │   │   ├── khuyen_mai/         # Mã giảm giá, voucher, khuyến mãi
│   │   │   ├── danh_gia/           # Phản hồi & kiểm duyệt đánh giá khách hàng
│   │   │   ├── thong_ke/           # Báo cáo doanh thu, sản phẩm bán chạy, tồn kho
│   │   │   └── upload/             # Tiếp nhận file tĩnh (ảnh sản phẩm, banner)
│   │   └── customer/               # Phân hệ Khách hàng / Mobile App (7 sub-modules)
│   │       ├── san_pham/           # Xem danh sách, tìm kiếm, lọc, chi tiết sản phẩm
│   │       ├── xac_thuc/           # Đăng ký tài khoản app, OTP mail xác nhận
│   │       ├── ho_so/              # Thông tin cá nhân, sổ địa chỉ nhận hàng
│   │       ├── gio_hang/           # Giỏ hàng ảo MongoDB (tính toán tồn kho realtime)
│   │       ├── don_hang/           # Đặt hàng checkout, tra cứu tiến trình đơn
│   │       ├── dat_hang_truoc/     # Đặt cọc sản phẩm preorder
│   │       └── thong_bao/          # Hộp thư thông báo cập nhật đơn & ưu đãi
│   ├── app.module.ts               # Root Module tổng hợp toàn bộ Controllers & Guards
│   └── main.ts                     # Entry point: Pipes, Interceptors, Filters, Swagger
├── test/                           # Bộ kiểm thử tự động
│   ├── setup-fixtures.ts           # Khởi tạo dữ liệu giả lập & mock tokens
│   ├── unit/                       # Unit tests cho từng hàm service độc lập
│   └── integration/                # Integration tests (E2E API endpoints qua Supertest)
├── docker-compose.yml              # Cấu hình Postgres, MongoDB, Redis, Adminer, Mongo-Express
└── package.json
```

---

## 5. CÁC QUY ƯỚC THIẾT KẾ MÃ NGUỒN (ARCHITECTURAL PATTERNS)

### 5.1. Pattern 1: NestJS Controller + Pure Functional Service Layer
Khác với mô hình NestJS truyền thống (ép buộc viết Service thành Class `@Injectable()` rồi inject vào Constructor), dự án này áp dụng mô hình:
- **Controller:** Quản lý endpoint, HTTP method, đường dẫn URL, Swagger documentation decorators (`@ApiOperation`, `@ApiResponse`), và trích xuất user context (`@CurrentUser()`).
- **Service:** Là các **Pure Async Functions** độc lập. Logic nghiệp vụ không phụ thuộc vào vòng đời của class.
- **Truy cập Database:** Import trực tiếp client singleton từ `src/core/config/prisma.config.js`.

> **Lợi ích:** Loại bỏ boilerplate dependency injection cồng kềnh, tăng tốc độ thực thi, dễ dàng test mock bằng Vitest mà không cần dựng `Test.createTestingModule` phức tạp.

```typescript
// Ví dụ chuẩn mẫu một Service function:
export const getGioHangCustomerService = async (
  maTaiKhoan: string,
): Promise<GioHangResponse> => {
  const cart = await prismaMongo.gioHang.findFirst({
    where: { maTaiKhoan, trangThai: 'active' },
  });
  // Xử lý nghiệp vụ...
  return formattedCart;
};
```

### 5.2. Pattern 2: Dual Validation Pipeline (Zod + ValidationPipe)
- Khai báo schema tại `schemas/<feature>.schema.ts` bằng thư viện **Zod**.
- Tự động suy luận kiểu dữ liệu TypeScript bằng `z.infer<typeof schema>`.
- Tại Controller, parse dữ liệu trực tiếp: `const payload = mySchema.parse(body);`.
- Khi dữ liệu không hợp lệ, `ZodError` được ném ra và được `HttpExceptionFilter` tự động chuyển đổi thành HTTP 400 Bad Request kèm danh sách `errors` chi tiết đến từng trường.

### 5.3. Pattern 3: Standard Response Envelope (Chuẩn hóa phản hồi)
Mọi phản hồi HTTP thành công được chuyển qua `TransformInterceptor`, đóng gói thống nhất:

```json
{
  "success": true,
  "statusCode": 200,
  "message": "Thao tác thành công",
  "data": { ... },
  "timestamp": "2026-10-17T14:30:00.000Z"
}
```

Nếu một hàm Controller tự trả về object `{ success: true, message: "...", data: ... }`, interceptor sẽ tôn trọng format và không bọc lồng nhau.

### 5.4. Pattern 4: Centralized Error Handling & Data Sanitization
Mọi ngoại lệ chưa được bắt hoặc do `AppError`, `HttpException`, `ZodError` sinh ra đều đi qua `HttpExceptionFilter`:
- Chuyển mã lỗi HTTP tương ứng (400, 401, 403, 404, 409, 500).
- Chuẩn hóa payload trả về: `{ success: false, statusCode, message, errors, path, timestamp }`.
- **Cơ chế Sanitizer an toàn:** Tự động lọc sạch các trường nhạy cảm (`password`, `matKhau`, `tokenHash`, `salt`, `secret`) khỏi thông báo lỗi trước khi gửi về client, ngăn chặn rò rỉ bảo mật.

---

## 6. PHÂN CHIA VÀ QUẢN TRỊ DỮ LIỆU (POLYGLOT PERSISTENCE)

Hệ thống kết hợp 2 hệ quản trị CSDL với phân nhiệm rõ ràng:

### 6.1. PostgreSQL (CSDL Quan hệ chính — `klcn_handmade_store`)
Chịu trách nhiệm cho dữ liệu nghiệp vụ quan trọng, yêu cầu giao dịch chặt chẽ:
- **Tài khoản & Phân quyền:** `LoaiTaiKhoan`, `TaiKhoan`, `NhomChucNang`, `QuyenHan`, `LoaiTaiKhoanQuyenHan`.
- **Sản phẩm & Danh mục:** `SanPham`, `BienTheSanPham`, `DanhMuc`, `BoSuuTap`, `SanPhamDanhMuc`, `SanPhamBoSuuTap`.
- **Đơn hàng & Bán lẻ:** `DonHang`, `ChiTietDonHang`, `PhuongThucThanhToan`, `GiaoDichThanhToan`, `KhuyenMai`, `SuDungKhuyenMai`.
- **Quản lý Kho:** `NhaCungCap`, `PhieuNhapKho`, `ChiTietPhieuNhap`, `PhieuXuatKho`, `ChiTietPhieuXuat`, `LichSuTonKho`.
- **Workshop:** `Workshop`, `LopWorkshop`, `DangKyWorkshop`, `DiemDanhWorkshop`, `SetVatTuWorkshop`.
- **Khách hàng & Tương tác:** `KhachHang`, `DiaChiKhachHang`, `LichSuDiemThuong`, `ThongBao`.

### 6.2. MongoDB (CSDL Tài liệu phụ — `klcn_handmade_store_mongodb`)
Chịu trách nhiệm cho dữ liệu có tần suất đọc/ghi cao, phi cấu trúc hoặc cấu trúc nhúng sâu:
- **`GioHang` (Carts):**
  - Hỗ trợ cả khách đăng nhập (`maTaiKhoan`) và khách vãng lai (`maPhienTruyCap`).
  - Mảng nhúng `ChiTietGioHangItem` chứa snapshot của sản phẩm (tên, ảnh, biến thể, giá tại thời điểm thêm).
  - Khi đọc giỏ hàng, service đối soát realtime với tồn kho trong PostgreSQL để đưa ra cảnh báo (`coTheMua`, `soLuongTonKho`).
- **`DanhGia` (Reviews):**
  - Lưu đánh giá cho cả sản phẩm (`product`) và buổi học (`workshop`).
  - Chứa mảng hình ảnh thực tế khách đăng tải (`danhSachHinhAnh`) và phản hồi từ cửa hàng.

---

## 7. BẢO MẬT & PHÂN QUYỀN (SECURITY & DYNAMIC RBAC)

```mermaid
sequenceDiagram
    autonumber
    actor Client
    participant Main as HTTP Pipeline
    participant JwtGuard as JwtAuthGuard
    participant RoleGuard as RolesGuard
    participant DB as PostgreSQL
    participant Controller as Controller & Functional Service

    Client->>Main: Request + Bearer Token
    Main->>JwtGuard: Kiểm tra xác thực (Authentication)
    alt Có decorator @Public()
        JwtGuard-->>Main: Cho phép đi tiếp (Bypass)
    else Token là Mock Token (mock-admin-token,...)
        JwtGuard->>Main: Gán user giả lập và Cho phép
    else Verify Token thất bại / hết hạn
        JwtGuard-->>Client: 401 Unauthorized
    else Verify thành công
        JwtGuard->>Main: Gán request.user = payload
    end

    Main->>RoleGuard: Kiểm tra quyền hạn (Authorization)
    alt User là Role ADMIN ('admin')
        RoleGuard-->>Main: Cho phép toàn quyền (Bypass check)
    else Endpoint có @RequirePermissions(...)
        RoleGuard->>DB: Truy vấn quyền thực tế của Loại Tài Khoản
        RoleGuard-->>Main: Cho phép nếu có ít nhất 1 mã quyền phù hợp
    else Endpoint dưới /admin/*
        RoleGuard->>RoleGuard: inferPermissionsFromRequest(method, url)
        RoleGuard->>DB: So khớp mã quyền đã gán trong DB
        alt Khớp quyền
            RoleGuard-->>Main: Cho phép đi tiếp
        else Thiếu quyền
            RoleGuard-->>Client: 403 Forbidden
        end
    end

    Main->>Controller: Thực thi Controller & Service
    Controller-->>Client: Trả về kết quả (qua TransformInterceptor)
```

### 7.1. Cơ chế Dynamic Permission Inference (Suy luận quyền tự động)
Trong `src/common/guards/roles.guard.ts`, hệ thống tích hợp hàm `inferPermissionsFromRequest(method, url)`:
- Nhân viên (`staff`) khi gửi request đến các API `/admin/*` không bắt buộc controller phải gắn decorator cứng nhắc. Guard tự động nhận diện:
  - `POST /admin/san-pham` $\rightarrow$ yêu cầu quyền `product:create` hoặc `san_pham:tao`.
  - `DELETE /admin/san-pham/:id` $\rightarrow$ yêu cầu `product:delete`.
  - `GET /admin/don-hang` $\rightarrow$ yêu cầu `order:read` hoặc `don_hang:xem`.
- **Realtime DB Query:** Khi quyền của một `LoaiTaiKhoan` bị thay đổi trong trang quản trị, nhân viên không cần phải đăng nhập lại để nhận token mới. `RolesGuard` trực tiếp truy vấn bảng `LoaiTaiKhoanQuyenHan` trong database để kiểm tra quyền hạn hiện thời.

---

## 8. NGUYÊN TẮC THIẾT KẾ DỮ LIỆU QUAN TRỌNG (DATABASE CONVENTIONS)

### 8.1. Quy tắc Xóa mềm (Soft Delete) vs Xung đột UNIQUE
- Hầu hết bảng danh mục (Sản phẩm, Biến thể, Danh mục, Bộ sưu tập, Khách hàng,...) sử dụng cột `NgayXoa` (`ngay_xoa TIMESTAMP Nullable`). `ngay_xoa IS NULL` là bản ghi đang hoạt động.
- **CẤM:** Không được khai báo `@unique` trực tiếp trên trường có xóa mềm trong Prisma schema (ví dụ: `maCodeSanPham` hoặc `tenDanhMuc`).
- **GIẢI PHÁP:** Sử dụng **Partial Unique Index** trong PostgreSQL:
  ```sql
  CREATE UNIQUE INDEX idx_sanpham_code_active 
  ON "SanPham" (ma_code_san_pham) WHERE ngay_xoa IS NULL;
  ```
  Điều này cho phép xóa sản phẩm có mã `SP-001`, sau đó tạo lại một sản phẩm mới khác vẫn mang mã `SP-001` mà không vi phạm tính toàn vẹn.

### 8.2. Quy tắc Sổ cái Giao dịch Bất biến (Immutable Transaction Ledger)
- Các bảng liên quan đến chứng từ kế toán, giao dịch tài chính và xuất nhập kho:
  - `DonHang`, `ChiTietDonHang`
  - `GiaoDichThanhToan`
  - `PhieuNhapKho`, `PhieuXuatKho`
  - `DangKyWorkshop`, `DiemDanhWorkshop`
  - `LichSuTonKho`
- **TUYỆT ĐỐI KHÔNG DÙNG SOFT DELETE:** Không có cột `ngay_xoa`. Dữ liệu giao dịch được lưu vết vĩnh viễn, khi hủy chỉ cập nhật trạng thái (ví dụ: `trangThai = 'cancelled'`).

---

## 9. QUY TRÌNH REQUEST LIFECYCLE (VÒNG ĐỜI YÊU CẦU)

```text
[HTTP Request]
       │
       ▼
[app.useStaticAssets: /uploads]
       │
       ▼
[Global Middlewares: Validate & Error Handlers]
       │
       ▼
[Global Interceptor: LoggingInterceptor] (Ghi nhận request vào)
       │
       ▼
[Global Guard: JwtAuthGuard] (Xác thực Bearer Token / Mock Token / @Public)
       │
       ▼
[Global Guard: RolesGuard] (Kiểm tra Role & Dynamic Permission Inference)
       │
       ▼
[Global Pipe: ValidationPipe] (Whitelist, transform, implicit conversion)
       │
       ▼
[Controller Method]
       │
       ├─► [Zod Schema Parsing: schema.parse(body/query/params)]
       │
       ▼
[Pure Functional Service] (Import prisma/prismaMongo, thực thi business logic)
       │
       ▼
[Global Interceptor: TransformInterceptor] (Bọc { success: true, data, ... })
       │
       ▼
[Global Filter: HttpExceptionFilter] (Bắt ZodError, AppError, sanitize & log)
       │
       ▼
[HTTP Response to Client]
```

---

## 10. HƯỚNG DẪN DÀNH CHO AGENT KHI THÊM TÍNH NĂNG MỚI (AGENT PLAYBOOK)

Khi người dùng yêu cầu tạo mới một API hoặc một Module, Agent hãy thực hiện theo đúng 6 bước chuẩn hóa sau:

### Bước 1: Khai báo Module trong `src/modules/<actor>/<ten_module>/`
Tạo file `<ten_module>.module.ts`:
```typescript
import { Module } from '@nestjs/common';
import { MyController } from './controllers/my.controllers.js';

@Module({
  controllers: [MyController],
})
export class MyModule {}
```
Và đăng ký `MyModule` vào `imports` của `src/app.module.ts`.

### Bước 2: Định nghĩa Zod Schema trong `schemas/<ten_module>.schema.ts`
```typescript
import { z } from 'zod';

export const createItemBodySchema = z.object({
  ten: z.string().min(1, 'Tên không được để trống'),
  gia: z.coerce.number().min(0, 'Giá phải lớn hơn hoặc bằng 0'),
});

export type CreateItemBodyInput = z.infer<typeof createItemBodySchema>;
```

### Bước 3: Viết Logic Nghiệp Vụ trong `services/<ten_module>.service.ts`
- Luôn là **Pure Async Function**.
- Import `prisma` hoặc `prismaMongo` từ `src/core/config/prisma.config.js`.
- Bắn lỗi bằng các lớp lỗi kế thừa `AppError`:
```typescript
import { prisma } from '../../../../core/config/prisma.config.js';
import { NotFoundError } from '../../../../common/errors/not-found.error.js';
import type { CreateItemBodyInput } from '../schemas/my.schema.js';

export const createItemService = async (input: CreateItemBodyInput) => {
  return await prisma.myTable.create({
    data: input,
  });
};
```

### Bước 4: Viết Controller trong `controllers/<ten_module>.controllers.ts`
- Sử dụng đầy đủ Swagger Decorators: `@ApiTags`, `@ApiBearerAuth`, `@ApiOperation`, `@ApiResponse`.
- Gắn Decorator phân quyền nếu cần: `@Roles(Role.ADMIN)`. Nếu là public: `@Public()`.
- Validate input bằng Zod:
```typescript
@ApiTags('Admin - Quản lý ...')
@ApiBearerAuth()
@Controller('admin/my-items')
export class MyController {
  @Post()
  async create(@Body() body: unknown) {
    const validated = createItemBodySchema.parse(body);
    const data = await createItemService(validated);
    return {
      success: true,
      message: 'Tạo mới thành công',
      data,
    };
  }
}
```

### Bước 5: Viết Unit / Integration Test trong `test/`
- Sử dụng Vitest: `describe`, `it`, `expect`.
- Sử dụng mock token nếu cần gọi endpoint bảo mật:
  - Header: `Authorization: Bearer mock-admin-token`

---

## 11. NHỮNG ĐIỀU TUYỆT ĐỐI TRÁNH (CRITICAL ANTI-PATTERNS & GOTCHAS)

> [!CAUTION]
> 1. **KHÔNG import file thiếu đuôi `.js`:** Codebase cấu hình ES Modules (`"type": "module"`). Bất kỳ import file cục bộ nào không có `.js` ở cuối (VD: `from './service'` thay vì `from './service.js'`) sẽ gây lỗi crash runtime khi build hoặc chạy dev.
> 2. **KHÔNG tạo Service dưới dạng NestJS Class Injectable:** Trừ khi có lý do đặc biệt liên quan đến Nest lifecycle, toàn bộ service nghiệp vụ đều là các exported async functions. Không đăng ký service vào mảng `providers` của Module nếu nó không phải là Nest provider.
> 3. **KHÔNG nhầm lẫn giữa 2 Prisma Clients:**
>    - PostgreSQL: `import { prisma } from '.../core/config/prisma.config.js'`
>    - MongoDB: `import { prismaMongo } from '.../core/config/prisma.config.js'`
> 4. **KHÔNG xóa vật lý (Hard Delete) trên các bảng chứng từ:** Tuyệt đối không gọi `prisma.donHang.delete()` hay `prisma.chiTietDonHang.delete()`. Chỉ cập nhật trạng thái `cancelled`.
> 5. **KHÔNG đặt `@unique` trên schema Prisma cho cột áp dụng Soft-delete:** Luôn xử lý qua migration SQL Partial Unique Index để tránh chặn việc tạo lại dữ liệu đã xóa mềm.

---

## 12. DANH MỤC LỆNH VẬN HÀNH DỰ ÁN (CLI CHEATSHEET)

```bash
# Cài đặt thư viện
npm install

# Khởi chạy hạ tầng Docker (Postgres, Mongo, Redis)
docker compose up -d postgres mongodb redis

# Đồng bộ cấu trúc Schema vào Database
npm run prisma:postgree:push     # Cập nhật schema PostgreSQL
npm run prisma:mongo:push        # Cập nhật schema MongoDB
npm run prisma:postgree:generate # Sinh lại Prisma Client PostgreSQL
npm run prisma:mongo:generate    # Sinh lại Prisma Client MongoDB

# Nạp dữ liệu khởi tạo (Seed)
npm run seed:all                 # Nạp seed cho cả Postgres và MongoDB

# Khởi động ứng dụng Backend
npm run start:dev                # Chạy chế độ watch mode (port 3001)

# Kiểm thử & Chất lượng mã nguồn
npm run lint                     # Chạy oxlint kiểm tra cú pháp nhanh
npm run test                     # Chạy toàn bộ Unit Tests với Vitest
npm run test:e2e                 # Chạy toàn bộ Integration Tests
```
