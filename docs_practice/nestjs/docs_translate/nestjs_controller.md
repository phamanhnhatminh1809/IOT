# Bộ điều khiển

Nguồn: https://docs.nestjs.com/controllers

Bộ điều khiển chịu trách nhiệm xử lý các **yêu cầu** gửi đến và trả **phản hồi** về cho máy khách.

![Sơ đồ hoạt động của bộ điều khiển trong NestJS](https://docs.nestjs.com/assets/Controllers_1.png)

Mục đích của bộ điều khiển là xử lý các yêu cầu cụ thể trong ứng dụng. Cơ chế **định tuyến** sẽ xác định bộ điều khiển nào chịu trách nhiệm xử lý từng yêu cầu. Một bộ điều khiển thường có nhiều tuyến đường, và mỗi tuyến đường có thể thực hiện một thao tác khác nhau.

Để tạo một bộ điều khiển cơ bản, ta sử dụng các lớp và **decorator**. Các decorator gắn lớp với những siêu dữ liệu cần thiết, giúp Nest xây dựng bản đồ định tuyến kết nối yêu cầu với bộ điều khiển tương ứng.

> **Gợi ý:** Để tạo bộ điều khiển CRUD tích hợp sẵn [xác thực dữ liệu](https://docs.nestjs.com/application/validation), hãy sử dụng [trình tạo mã CRUD](https://docs.nestjs.com/recipes/crud-generator#crud-generator) của CLI: `nest g resource [name]`.

## Định tuyến

Ví dụ sau sử dụng decorator `@Controller()`, vốn là thành phần **bắt buộc** để định nghĩa một bộ điều khiển cơ bản, kèm theo tiền tố đường dẫn tùy chọn là `cats`. Tiền tố đường dẫn trong decorator `@Controller()` giúp nhóm các tuyến đường liên quan lại với nhau và giảm bớt mã nguồn lặp lại. Chẳng hạn, để gom các tuyến đường quản lý thực thể mèo dưới đường dẫn `/cats`, ta khai báo tiền tố `cats` trong decorator `@Controller()`. Khi đó, ta không cần lặp lại phần đường dẫn này ở từng tuyến đường trong tệp.

```typescript
import { Controller, Get } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Get()
  findAll(): string {
    return 'This action returns all cats';
  }
}
```

> **Gợi ý:** Để tạo bộ điều khiển bằng CLI, hãy chạy lệnh `$ nest g controller [name]`.

Decorator phương thức yêu cầu HTTP `@Get()` đặt trước phương thức `findAll()` báo cho Nest tạo một hàm xử lý cho một điểm cuối cụ thể. Một điểm cuối được xác định bởi phương thức yêu cầu HTTP (trong trường hợp này là GET) và đường dẫn tuyến. Đường dẫn tuyến của hàm xử lý là sự kết hợp giữa tiền tố (tùy chọn) khai báo ở bộ điều khiển **và** bất kỳ đường dẫn nào được chỉ định trong decorator của phương thức. Vì ví dụ trên đặt tiền tố là `cats` và không truyền đường dẫn vào decorator của phương thức, Nest sẽ ánh xạ các yêu cầu `GET /cats` tới hàm xử lý này.

Nếu decorator của phương thức cũng chỉ định thêm một đường dẫn, chẳng hạn `@Get('breed')`, thì tuyến đường thu được sẽ là `GET /cats/breed`.

Khi có yêu cầu `GET /cats` gửi tới, Nest định tuyến yêu cầu đó đến phương thức `findAll()` do người phát triển định nghĩa. Tên phương thức có thể đặt tùy ý: ta bắt buộc phải khai báo một phương thức để gắn với tuyến đường, nhưng Nest không gắn ý nghĩa đặc biệt nào cho tên gọi đó.

Phương thức này trả về mã trạng thái 200 cùng với phản hồi tương ứng, trong trường hợp này là một chuỗi ký tự. Để giải thích lý do, ta cần xem xét hai lựa chọn **khác nhau** mà Nest cung cấp để xử lý phản hồi:

| Cách tiếp cận | Mô tả |
| --- | --- |
| Tiêu chuẩn (khuyến nghị) | Với cơ chế tích hợp sẵn này, khi hàm xử lý tuyến trả về một đối tượng hoặc mảng JavaScript, dữ liệu sẽ được **tự động** tuần tự hóa sang JSON. Khi trả về kiểu dữ liệu nguyên thủy của JavaScript (ví dụ: `string`, `number`, `boolean`), Nest sẽ gửi thẳng giá trị mà không tuần tự hóa. Nhờ vậy, việc xử lý phản hồi trở nên đơn giản: chỉ cần trả về giá trị, Nest sẽ đảm nhận phần còn lại.<br><br>**Mã trạng thái** của phản hồi mặc định là 200, ngoại trừ yêu cầu POST mặc định là 201. Ta có thể thay đổi hành vi này bằng cách thêm decorator `@HttpCode(...)` ở cấp hàm xử lý (xem mục [Mã trạng thái](#mã-trạng-thái)). |
| Đặc thù theo thư viện | Ta có thể sử dụng [đối tượng phản hồi](https://expressjs.com/en/api.html#res) đặc thù của thư viện nền (ví dụ: Express), được tiêm vào chữ ký hàm xử lý tuyến thông qua decorator `@Res()` (ví dụ: `findAll(@Res() response)`). Cách này cho phép gọi trực tiếp các phương thức xử lý phản hồi gốc do đối tượng đó cung cấp. Ví dụ, với Express, ta có thể tạo phản hồi bằng câu lệnh `response.status(200).send()`. |

> **Cảnh báo:** Nest sẽ nhận diện khi một hàm xử lý sử dụng `@Res()` hoặc `@Next()`, tức là ta đã chọn cách tiếp cận đặc thù theo thư viện. Nếu sử dụng đồng thời cả hai cách, cách tiếp cận tiêu chuẩn sẽ **tự động bị vô hiệu hóa** đối với tuyến đường đó và không còn hoạt động như mong đợi. Để kết hợp cả hai (chẳng hạn, chỉ tiêm đối tượng phản hồi để thiết lập `cookie` hoặc tiêu đề phản hồi còn các phần khác giao lại cho khung làm việc xử lý), hãy đặt tùy chọn `passthrough` thành `true` trong decorator `@Res({ passthrough: true })`.

## Đối tượng yêu cầu

Các hàm xử lý thường cần truy cập vào thông tin chi tiết của **yêu cầu** từ máy khách. Nest cho phép truy cập [đối tượng yêu cầu](https://expressjs.com/en/api.html#req) của nền tảng bên dưới (mặc định là Express). Để truy cập đối tượng này, hãy thêm decorator `@Req()` vào chữ ký hàm xử lý để yêu cầu Nest tiêm nó vào.

```typescript
import { Controller, Get, Req } from '@nestjs/common';
import type { Request } from 'express';

@Controller('cats')
export class CatsController {
  @Get()
  findAll(@Req() request: Request): string {
    return 'This action returns all cats';
  }
}
```

> **Gợi ý:** Để tận dụng thông tin kiểu dữ liệu của `express` (như ở tham số `request: Request` phía trên), hãy cài đặt gói `@types/express`.

Đối tượng yêu cầu đại diện cho yêu cầu HTTP và chứa các thuộc tính cho chuỗi truy vấn, tham số tuyến, tiêu đề HTTP và phần thân yêu cầu (xem [tài liệu Express](https://expressjs.com/en/api.html#req)). Trong hầu hết trường hợp, ta không cần truy cập thủ công vào các thuộc tính này. Thay vào đó, hãy dùng các decorator chuyên biệt có sẵn như `@Body()` hoặc `@Query()`. Bảng sau liệt kê các decorator được cung cấp và đối tượng nền tảng tương ứng mà chúng đại diện:

| Decorator | Đối tượng tương ứng |
| --- | --- |
| `@Request(), @Req()` | `req` |
| `@Response(), @Res()`* | `res` |
| `@Next()` | `next` |
| `@Session()` | `req.session` |
| `@Param(key?: string)` | `req.params` / `req.params[key]` |
| `@Body(key?: string)` | `req.body` / `req.body[key]` |
| `@Query(key?: string)` | `req.query` / `req.query[key]` |
| `@Headers(name?: string)` | `req.headers` / `req.headers[name]` |
| `@Cookies(name?: string)` | Các `cookie` của yêu cầu / `cookie` có tên `name` (xem [Cookie](https://docs.nestjs.com/techniques/cookies)) |
| `@SignedCookies(name?: string)` | Các `cookie` đã ký và xác minh / `cookie` đã ký có tên `name` |
| `@Ip()` | `req.ip` |
| `@HostParam()` | `req.hosts` |

\* Để tương thích với thông tin kiểu dữ liệu trên nhiều nền tảng HTTP khác nhau (ví dụ: Express và Fastify), Nest cung cấp cả decorator `@Res()` và `@Response()`. Trong đó, `@Res()` là bí danh của `@Response()`. Cả hai đều cung cấp trực tiếp đối tượng `response` gốc của nền tảng bên dưới. Khi sử dụng chúng, ta cũng nên cài đặt gói định nghĩa kiểu của thư viện nền tương ứng (ví dụ: `@types/express`) để khai thác đầy đủ tính năng. Khi tiêm `@Res()` hoặc `@Response()` vào một hàm xử lý tuyến, Nest sẽ chuyển sang **chế độ đặc thù theo thư viện** đối với hàm xử lý đó và người phát triển phải tự chịu trách nhiệm quản lý phản hồi. Khi đó, ta bắt buộc phải gửi phản hồi bằng cách gọi một phương thức trên đối tượng `response` (ví dụ: `res.json(...)` hoặc `res.send(...)`); nếu không, yêu cầu sẽ bị treo.

Các decorator `@Body()`, `@Query()`, `@Param()` và `@RawBody()` cũng chấp nhận một đối tượng tùy chọn chứa các thuộc tính `schema` và `pipes`. Điều này cho phép gắn trực tiếp các lược đồ tương thích với [Standard Schema](https://standardschema.dev/), chẳng hạn như lược đồ được tạo bằng Zod, Valibot hoặc ArkType, vào tham số của tuyến đường.

```typescript
@Post()
create(@Body({ schema: createCatSchema }) createCatDto: CreateCatDto) {
  return this.catsService.create(createCatDto);
}

@Get(':id')
findOne(@Param('id', { schema: z.coerce.number().int().positive() }) id: number) {
  return this.catsService.findOne(id);
}
```

Khi đứng riêng lẻ, các decorator này chỉ gắn lược đồ dưới dạng siêu dữ liệu. Để thực hiện xác thực dữ liệu dựa trên lược đồ đó, ta cần đăng ký `StandardSchemaValidationPipe` tích hợp sẵn hoặc một `pipe` tùy chỉnh có đọc `metadata.schema`.

> **Gợi ý:** Để tìm hiểu cách tự tạo decorator của riêng mình, hãy xem chương [Tự định nghĩa decorator cho tuyến](https://docs.nestjs.com/custom-decorators).

## Tài nguyên

Trước đó, ta đã định nghĩa một điểm cuối để lấy tài nguyên mèo (tuyến **GET**). Thông thường, ta cũng cần một điểm cuối để tạo bản ghi mới. Hãy thêm một hàm xử lý **POST**:

```typescript
import { Controller, Get, Post } from '@nestjs/common';

@Controller('cats')
export class CatsController {
  @Post()
  create(): string {
    return 'This action adds a new cat';
  }

  @Get()
  findAll(): string {
    return 'This action returns all cats';
  }
}
```

Nest cung cấp decorator cho tất cả các phương thức HTTP tiêu chuẩn: `@Get()`, `@Post()`, `@Put()`, `@Delete()`, `@Patch()`, `@Options()`, `@Head()` và `@QueryMethod()`. Decorator cuối cùng ánh xạ tới phương thức `QUERY`; nó được đặt tên là `QueryMethod` để tránh trùng với decorator tham số `@Query()`. Ngoài ra, `@All()` định nghĩa một điểm cuối xử lý tất cả các phương thức HTTP.

## Ký tự đại diện trong tuyến

Nest cũng hỗ trợ các tuyến đường dựa trên mẫu. Ví dụ, một dấu hoa thị (`*`) ở cuối đường dẫn đóng vai trò là ký tự đại diện khớp với bất kỳ tổ hợp ký tự nào. Trong ví dụ sau, phương thức `findAll()` sẽ được thực thi cho mọi tuyến đường bắt đầu bằng `abcd/`, bất kể số lượng ký tự theo sau.

```typescript
@Get('abcd/*')
findAll() {
  return 'This route uses a wildcard';
}
```

Đường dẫn tuyến `'abcd/*'` khớp với `abcd/`, `abcd/123`, `abcd/abc` và các đường dẫn tương tự. Trong các đường dẫn dạng chuỗi, dấu gạch nối (`-`) và dấu chấm (`.`) được hiểu theo đúng nghĩa đen của ký tự đó.

Cách tiếp cận này hoạt động trên cả Express, Fastify và bộ điều hợp Node. Tuy nhiên, Express v5 quy định việc định tuyến chặt chẽ hơn: trong Express thuần túy, ký tự đại diện bắt buộc phải có tên để tuyến đường hoạt động (ví dụ: `abcd/{*splat}`, trong đó `splat` là tên tùy ý của tham số đại diện và không mang ý nghĩa đặc biệt). Vì Nest cung cấp sẵn lớp tương thích cho Express, ta vẫn có thể sử dụng dấu hoa thị không tên (`*`) làm ký tự đại diện.

Đối với dấu hoa thị nằm ở **giữa tuyến đường**, Express yêu cầu sử dụng ký tự đại diện có tên (ví dụ: `ab{*splat}cd`), trong khi Fastify không hỗ trợ trường hợp này. Bộ điều hợp Node tuân theo cú pháp của Express.

## Xung đột tuyến và thứ tự phân giải

Nest đăng ký các tuyến đường theo thứ tự khai báo. Trên những bộ điều hợp phụ thuộc vào thứ tự như bộ điều hợp Express mặc định, một tuyến có tham số có thể âm thầm che khuất một tuyến cụ thể hơn:

```typescript
@Controller('users')
export class UsersController {
  @Get(':id')
  findOne() {}

  @Get('me') // không bao giờ được gọi: `:id` khớp với "me" trước
  findMe() {}
}
```

Lỗi này rất dễ bị bỏ sót: ứng dụng vẫn khởi động mà không có cảnh báo nào, và vấn đề chỉ lộ ra ở thời điểm chạy khi yêu cầu bị chuyển tới sai hàm xử lý. Các `pipe` như `ParseIntPipe` không giải quyết được vấn đề này vì bước định tuyến chọn hàm xử lý *trước khi* bất kỳ `pipe` nào chạy.

NestJS v12 bổ sung hai thuộc tính tùy chọn trong `NestApplicationOptions` để phòng ngừa tình trạng trên. Cả hai đều giữ mặc định theo hành vi cũ, nên các ứng dụng hiện tại không bị ảnh hưởng trừ khi ta chủ động cấu hình chúng.

**`routeConflictPolicy`** bật tính năng chẩn đoán ngay khi khởi động ứng dụng. Với mỗi loại xung đột, thuộc tính này nhận mức độ nghiêm trọng là `'off'` (mặc định), `'warn'` hoặc `'error'`:

```typescript
const app = await NestFactory.create(AppModule, {
  routeConflictPolicy: { duplicate: 'error', shadow: 'warn' },
});
```

| Loại xung đột | Mô tả |
| --- | --- |
| `duplicate` | Hai tuyến đường có cùng phương thức, đường dẫn, tên miền máy chủ và phiên bản. |
| `shadow` | Hai mẫu tuyến đường có thể cùng khớp với một yêu cầu (ví dụ: `/users/me` và `/users/:id`). |

Khi đặt giá trị `'error'`, tất cả các cặp xung đột sẽ được gom lại thành một ngoại lệ `RouteConflictException` duy nhất và ném ra khi ứng dụng khởi tạo (trong `app.init()`, hoặc trong `app.listen()` nếu ta không gọi `init()` tường minh). Nhờ vậy, ta nhìn thấy toàn bộ xung đột cùng lúc thay vì phải khởi động lại để sửa từng lỗi một.

**`routeResolutionStrategy`** điều khiển thứ tự đăng ký tuyến. Khi đặt thành `'specificity'`, các tuyến cụ thể nhất sẽ được đăng ký trước (đoạn tĩnh được ưu tiên hơn đoạn tham số, và đoạn tham số được ưu tiên hơn ký tự đại diện), do đó ví dụ phía trên vẫn hoạt động đúng bất kể thứ tự khai báo:

```typescript
const app = await NestFactory.create(AppModule, {
  routeResolutionStrategy: 'specificity',
});
```

Giá trị mặc định là `'declaration'`, giữ nguyên hành vi trước đây.

> **Gợi ý:** Ngoại trừ chính sách `duplicate`, các tùy chọn này chỉ có ý nghĩa trên những bộ điều hợp mà thứ tự đăng ký ảnh hưởng đến việc so khớp tuyến. `ExpressAdapter` nhạy cảm với thứ tự đăng ký; còn `FastifyAdapter` và `NodeAdapter` thì không, vì bộ định tuyến của chúng vốn đã xếp hạng tuyến theo độ cụ thể. Trên hai bộ điều hợp này, việc sắp xếp `'specificity'` không có tác dụng và chính sách `shadow` chỉ báo cáo những tuyến khác nhau duy nhất ở tên tham số (như `/users/:id` và `/users/:username`), trong khi chính sách `duplicate` được áp dụng trên cả ba bộ điều hợp. Các kiểu `RouteConflictPolicy`, `RouteConflictPolicyLevel` và `RouteResolutionStrategy` được xuất từ `@nestjs/common`.

## Mã trạng thái

Như đã đề cập, **mã trạng thái** phản hồi mặc định là **200**, ngoại trừ yêu cầu POST có mặc định là **201**. Ta có thể thay đổi hành vi này bằng decorator `@HttpCode(...)` ở cấp hàm xử lý.

```typescript
@Post()
@HttpCode(204)
create() {
  return 'This action adds a new cat';
}
```

> **Gợi ý:** Nhập `HttpCode` từ gói `@nestjs/common`.

Trong nhiều trường hợp, mã trạng thái không cố định mà phụ thuộc vào nhiều yếu tố khác nhau. Khi đó, hãy dùng **đối tượng phản hồi** đặc thù của thư viện (tiêm qua `@Res()`), hoặc ném ra một ngoại lệ nếu xảy ra lỗi.

## Tiêu đề phản hồi

Để thiết lập tiêu đề phản hồi tùy chỉnh, ta dùng decorator `@Header()` hoặc đối tượng phản hồi đặc thù của thư viện (và gọi trực tiếp `res.header()`).

```typescript
@Post()
@Header('Cache-Control', 'no-store')
create() {
  return 'This action adds a new cat';
}
```

> **Gợi ý:** Nhập `Header` từ gói `@nestjs/common`.

## Chuyển hướng

Để chuyển hướng phản hồi đến một URL cụ thể, ta dùng decorator `@Redirect()` hoặc đối tượng phản hồi đặc thù của thư viện (và gọi trực tiếp `res.redirect()`).

`@Redirect()` nhận hai đối số tùy chọn là `url` và `statusCode`. Nếu bỏ qua, `statusCode` mặc định là `302` (`Found`).

```typescript
@Get()
@Redirect('https://nestjs.com', 301)
```

> **Gợi ý:** Để xác định mã trạng thái HTTP hoặc URL chuyển hướng một cách linh hoạt tại thời điểm chạy, hãy trả về một đối tượng tuân theo giao diện `HttpRedirectResponse` (được xuất từ `@nestjs/common`).

Giá trị trả về sẽ ghi đè mọi đối số đã truyền vào decorator `@Redirect()`. Ví dụ:

```typescript
@Get('docs')
@Redirect('https://docs.nestjs.com', 302)
getDocs(@Query('version') version) {
  if (version && version === '5') {
    return { url: 'https://docs.nestjs.com/v5/' };
  }
}
```

## Tham số tuyến

Các tuyến đường có đường dẫn tĩnh không đáp ứng được khi ta cần nhận **dữ liệu động** trong yêu cầu (ví dụ: `GET /cats/1` để lấy con mèo có mã `1`). Để định nghĩa một tuyến có tham số, hãy thêm các **ký hiệu tham số tuyến** vào đường dẫn để trích xuất giá trị động từ URL, như minh họa trong decorator `@Get()` dưới đây. Sau đó, ta truy cập các tham số này thông qua decorator `@Param()` đặt trong chữ ký phương thức.

> **Gợi ý:** Hãy khai báo các tuyến có tham số sau các đường dẫn tĩnh, để đường dẫn chứa tham số không chặn mất lưu lượng dành cho đường dẫn tĩnh. Xem mục [Xung đột tuyến và thứ tự phân giải](#xung-đột-tuyến-và-thứ-tự-phân-giải) để biết các tùy chọn phát hiện lỗi này khi khởi động hoặc tự động xử lý.

```typescript
@Get(':id')
findOne(@Param() params: any): string {
  console.log(params.id);
  return `This action returns a #${params.id} cat`;
}
```

Decorator `@Param()` gắn vào một tham số của phương thức (`params` trong ví dụ trên), giúp các tham số **tuyến** xuất hiện dưới dạng thuộc tính của đối tượng đó bên trong phương thức. Như đoạn mã thể hiện, ta truy cập tham số `id` thông qua `params.id`. Ngoài ra, ta cũng có thể truyền trực tiếp tên ký hiệu tham số vào decorator và sử dụng tham số tuyến ngay theo tên trong thân phương thức.

> **Gợi ý:** Nhập `Param` từ gói `@nestjs/common`.

```typescript
@Get(':id')
findOne(@Param('id') id: string): string {
  return `This action returns a #${id} cat`;
}
```

## Định tuyến theo tên miền phụ

Decorator `@Controller()` có thể nhận tùy chọn `host` để yêu cầu trường tên miền máy chủ HTTP của các yêu cầu gửi đến phải khớp với một giá trị cụ thể.

```typescript
@Controller({ host: 'admin.example.com' })
export class AdminController {
  @Get()
  index(): string {
    return 'Admin page';
  }
}
```

> **Cảnh báo:** Do **Fastify** không hỗ trợ bộ định tuyến lồng nhau, hãy sử dụng bộ điều hợp Express mặc định hoặc bộ điều hợp Node nếu ứng dụng cần định tuyến theo tên miền phụ.

Tương tự như `path` của tuyến đường, tùy chọn `host` cũng có thể dùng các ký hiệu tham số để bắt giá trị động tại vị trí tương ứng trong tên miền máy chủ, như trong decorator `@Controller()` dưới đây. Ta truy cập các tham số tên miền được khai báo theo cách này bằng decorator `@HostParam()` đặt trong chữ ký phương thức.

```typescript
@Controller({ host: ':account.example.com' })
export class AccountController {
  @Get()
  getInfo(@HostParam('account') account: string) {
    return account;
  }
}
```

## Chia sẻ trạng thái

Người phát triển chuyển từ các ngôn ngữ lập trình khác sang có thể sẽ ngạc nhiên khi biết rằng trong Nest, gần như mọi thành phần đều được chia sẻ chung giữa các yêu cầu gửi đến. Điều này bao gồm các tài nguyên như nhóm kết nối cơ sở dữ liệu, các dịch vụ dùng chung chứa trạng thái toàn cục và nhiều thành phần khác. Node.js không vận hành theo mô hình đa luồng không lưu trạng thái cho từng yêu cầu và phản hồi, nơi mỗi yêu cầu được một luồng riêng biệt xử lý. Do đó, việc sử dụng thể hiện dùng chung duy nhất trong Nest là hoàn toàn **an toàn**.

Tuy nhiên, một số trường hợp đặc biệt có thể cần vòng đời theo từng yêu cầu cho bộ điều khiển, chẳng hạn như bộ nhớ đệm theo yêu cầu trong ứng dụng GraphQL, theo dõi yêu cầu hoặc kiến trúc đa khách thuê. Để tìm hiểu cách kiểm soát cơ chế này, hãy xem mục [Phạm vi tiêm phụ thuộc](https://docs.nestjs.com/fundamentals/injection-scopes).

## Xử lý bất đồng bộ

JavaScript hiện đại phụ thuộc nhiều vào việc xử lý dữ liệu **bất đồng bộ**, và Nest hỗ trợ đầy đủ các hàm `async`. Một hàm `async` luôn trả về một `Promise`, vì vậy hàm xử lý tuyến có thể trả về một giá trị hoãn lại để Nest tự động phân giải:

```typescript
@Get()
async findAll(): Promise<any[]> {
  return [];
}
```

Hàm xử lý tuyến cũng có thể trả về [luồng dữ liệu quan sát](https://rxjs.dev/guide/observable) của RxJS. Nest sẽ tự đăng ký vào luồng bên trong và phân giải giá trị cuối cùng được phát ra ngay khi luồng hoàn tất.

```typescript
@Get()
findAll(): Observable<any[]> {
  return of([]);
}
```

Cả hai cách đều hợp lệ; hãy chọn cách phù hợp nhất với nhu cầu của ứng dụng.

## Dữ liệu phần thân yêu cầu

Hàm xử lý tuyến POST trong ví dụ trước chưa nhận tham số nào từ máy khách. Ta sẽ khắc phục điều này bằng cách thêm decorator `@Body()`.

Trước khi tiếp tục (nếu đang sử dụng TypeScript), ta cần định nghĩa lược đồ cho đối tượng truyền dữ liệu DTO. Một DTO là đối tượng quy định cấu trúc dữ liệu được gửi qua mạng. Ta có thể định nghĩa lược đồ DTO bằng giao diện **TypeScript** hoặc lớp thông thường, nhưng **lớp** là lựa chọn được khuyến nghị. Lớp thuộc chuẩn JavaScript ES6 nên vẫn được giữ lại dưới dạng thực thể thật trong mã JavaScript sau khi biên dịch. Ngược lại, giao diện TypeScript bị loại bỏ trong quá trình biên dịch mã nguồn, khiến Nest không thể tham chiếu tới chúng ở thời điểm chạy. Điều này rất quan trọng vì các tính năng như **`pipe`** cần truy cập siêu kiểu dữ liệu của biến khi chạy, và điều đó chỉ thực hiện được với lớp.

Tạo lớp `CreateCatDto`:

```typescript
export class CreateCatDto {
  name: string;
  age: number;
  breed: string;
}
```

Lớp này có ba thuộc tính cơ bản. Giờ ta có thể sử dụng DTO mới bên trong `CatsController`:

```typescript
@Post()
async create(@Body() createCatDto: CreateCatDto) {
  return 'This action adds a new cat';
}
```

> **Gợi ý:** `ValidationPipe` có thể lọc bỏ những thuộc tính mà hàm xử lý tuyến không nên nhận. Ta khai báo danh sách thuộc tính cho phép, và mọi thuộc tính không nằm trong danh sách đó sẽ tự động bị loại khỏi đối tượng kết quả. Trong ví dụ `CreateCatDto`, danh sách thuộc tính cho phép gồm `name`, `age` và `breed`. Tìm hiểu thêm tại mục [Loại bỏ thuộc tính không hợp lệ](https://docs.nestjs.com/application/validation#stripping-properties).

## Tham số truy vấn

Để trích xuất tham số truy vấn từ yêu cầu gửi đến, hãy sử dụng decorator `@Query()`.

Xét một tuyến đường lọc danh sách mèo theo các tham số truy vấn như `age` và `breed`. Trước hết, ta khai báo các tham số truy vấn trong `CatsController`:

```typescript
@Get()
async findAll(@Query('age') age: number, @Query('breed') breed: string) {
  return `This action returns all cats filtered by age: ${age} and breed: ${breed}`;
}
```

Trong ví dụ này, decorator `@Query()` trích xuất giá trị của `age` và `breed` từ chuỗi truy vấn. Chẳng hạn, một yêu cầu tới:

```plaintext
GET /cats?age=2&breed=Persian
```

sẽ cho kết quả `age` là `'2'` và `breed` là `'Persian'`. Giá trị tham số truy vấn luôn đến dưới dạng chuỗi ký tự, và riêng phần chú thích kiểu `number` không tự động chuyển đổi chúng. Để nhận đúng giá trị số, hãy áp dụng một `pipe` như `ParseIntPipe` (xem mục [Pipe](https://docs.nestjs.com/pipes)).

Nếu ứng dụng cần xử lý các tham số truy vấn phức tạp hơn, chẳng hạn như đối tượng lồng nhau hoặc mảng:

```plaintext
?filter[where][name]=John&filter[where][age]=30
?item[]=1&item[]=2
```

hãy cấu hình bộ điều hợp HTTP (Express, Fastify hoặc Node) sử dụng trình phân tích chuỗi truy vấn phù hợp. Trong Express, dùng trình phân tích `extended` để hỗ trợ các đối tượng truy vấn phức tạp:

```typescript
const app = await NestFactory.create<NestExpressApplication>(AppModule);
app.set('query parser', 'extended');
```

Trong Fastify, dùng tùy chọn bộ định tuyến `querystringParser`:

```typescript
const app = await NestFactory.create<NestFastifyApplication>(
  AppModule,
  new FastifyAdapter({
    routerOptions: {
      querystringParser: (str) => qs.parse(str),
    },
  }),
);
```

Bộ điều hợp Node nhận trực tiếp tùy chọn `querystringParser`:

```typescript
const app = await NestFactory.create<NestNodeApplication>(
  AppModule,
  new NodeAdapter({
    querystringParser: (str) => qs.parse(str),
  }),
);
```

> **Gợi ý:** `qs` là thư viện phân tích chuỗi truy vấn hỗ trợ cấu trúc lồng nhau và mảng. Cài đặt thư viện bằng lệnh `npm install qs`.

## Xử lý lỗi

Nội dung xử lý lỗi (tức làm việc với ngoại lệ) được trình bày trong chương [Bộ lọc ngoại lệ](https://docs.nestjs.com/exception-filters).

## Giám sát tuyến đường trong môi trường vận hành thực tế

Một bộ điều khiển chạy ổn định trên máy cá nhân có thể hoạt động rất khác khi chịu lưu lượng thực tế. Trong môi trường vận hành thực tế, câu hỏi đặt ra không phải là "tuyến đường này có chạy được không?" mà là "tại sao `GET /cats/:id` tăng từ 40 ms lên 900 ms sau lần triển khai hôm thứ Ba, và tình trạng đó xảy ra với mọi yêu cầu hay chỉ một khách thuê cụ thể?"

Hàm xử lý tuyến là đơn vị tự nhiên để trả lời câu hỏi này, và [NestJS Observe](https://www.observe.nestjs.com/ 'NestJS Observe') báo cáo số liệu chính xác theo đơn vị đó. Do SDK `@nestjs/observe` gắn trực tiếp vào vòng đời yêu cầu của chính Nest thay vì bọc ngoài máy chủ HTTP, mọi số đo đều được gắn nhãn theo mẫu tuyến đường đã khai báo (`GET /cats/:id`, thay vì 10.000 URL riêng lẻ). Nhờ vậy, mỗi tuyến đường là một dòng duy nhất để ta sắp xếp, vẽ biểu đồ và đặt cảnh báo:

```typescript
const app = await NestFactory.create(AppModule, {
  instrument: ObserveInstrument,
});
```

Kết hợp với việc nhập `ObserveModule.forRoot()` vào mô-đun gốc, toàn bộ quá trình tích hợp chỉ gồm hai bước đó. Từ đây, ta có thể tìm ra tuyến đường chậm chỉ sau ba thao tác nhấp chuột: sắp xếp danh sách tuyến theo p95; mở thao tác tương ứng để xem tình trạng suy giảm hiệu năng diễn ra liên tục hay theo từng đợt đột biến và có bắt đầu từ một bản phát hành mới hay không; sau đó mở một lần thực thi chậm và đọc biểu đồ thác nước để biết bộ điều khiển, phương thức dịch vụ hay câu truy vấn nào đang chiếm thời gian. Thời gian được phân bổ theo từng **lớp và phương thức**, đã trừ đi thời gian chờ bất đồng bộ, nên tình huống `CatsService.findOne()` tốn 800 ms trong chính mã nguồn của nó được phân biệt rõ ngay lập tức với tình huống `CatsService.findOne()` phải chờ cơ sở dữ liệu 800 ms.

Xem chương [Tổng quan giám sát](https://docs.nestjs.com/observability/overview) để thiết lập, và mục [Bảng điều khiển](https://docs.nestjs.com/observability/dashboard) để theo dõi toàn bộ quy trình từ khi có cảnh báo đến khi kiểm tra một yêu cầu cụ thể.

## Ví dụ đầy đủ về quản lý tài nguyên

Ví dụ dưới đây kết hợp nhiều decorator có sẵn để tạo một bộ điều khiển cơ bản. Bộ điều khiển cung cấp một số phương thức để truy cập và thao tác dữ liệu bên trong.

```typescript
import { Controller, Get, Query, Post, Body, Put, Param, Delete } from '@nestjs/common';
import { CreateCatDto, UpdateCatDto, ListAllEntities } from './dto.js';

@Controller('cats')
export class CatsController {
  @Post()
  create(@Body() createCatDto: CreateCatDto) {
    return 'This action adds a new cat';
  }

  @Get()
  findAll(@Query() query: ListAllEntities) {
    return `This action returns all cats (limit: ${query.limit} items)`;
  }

  @Get(':id')
  findOne(@Param('id') id: string) {
    return `This action returns a #${id} cat`;
  }

  @Put(':id')
  update(@Param('id') id: string, @Body() updateCatDto: UpdateCatDto) {
    return `This action updates a #${id} cat`;
  }

  @Delete(':id')
  remove(@Param('id') id: string) {
    return `This action removes a #${id} cat`;
  }
}
```

> **Gợi ý:** Nest CLI cung cấp sẵn trình tạo mã tự động sinh **toàn bộ mã khung cơ bản**, giúp ta không phải viết thủ công. Tìm hiểu thêm trong hướng dẫn [Trình tạo mã CRUD](https://docs.nestjs.com/recipes/crud-generator).

## Đăng ký và chạy bộ điều khiển

Ngay cả khi `CatsController` đã được định nghĩa đầy đủ, Nest vẫn chưa biết tới nó và sẽ không tạo thể hiện cho lớp này.

Mọi bộ điều khiển đều phải thuộc về một mô-đun, do đó ta đưa nó vào mảng `controllers` trong decorator `@Module()`. Vì chưa định nghĩa mô-đun nào khác ngoài mô-đun gốc `AppModule`, ta sẽ dùng chính mô-đun này để đăng ký `CatsController`:

```typescript
import { Module } from '@nestjs/common';
import { CatsController } from './cats/cats.controller.js';

@Module({
  controllers: [CatsController],
})
export class AppModule {}
```

Nhờ siêu dữ liệu được gắn vào lớp mô-đun thông qua decorator `@Module()`, Nest có thể xác định những bộ điều khiển nào cần được nạp.

## Cách tiếp cận đặc thù theo thư viện

Đến đây, ta đã tìm hiểu cách xử lý phản hồi tiêu chuẩn trong Nest. Lựa chọn thay thế là sử dụng [đối tượng phản hồi](https://expressjs.com/en/api.html#res) đặc thù của thư viện nền, được tiêm vào bằng decorator `@Res()`. Để làm rõ sự khác biệt, ta viết lại `CatsController` như sau:

```typescript
import { Controller, Get, Post, Res, HttpStatus } from '@nestjs/common';
import type { Response } from 'express';

@Controller('cats')
export class CatsController {
  @Post()
  create(@Res() res: Response) {
    res.status(HttpStatus.CREATED).send();
  }

  @Get()
  findAll(@Res() res: Response) {
    res.status(HttpStatus.OK).json([]);
  }
}
```

Cách này mang lại sự linh hoạt cao hơn vì cho phép kiểm soát toàn bộ đối tượng phản hồi (ví dụ: thao tác tiêu đề phản hồi và sử dụng các tính năng riêng của thư viện nền), nhưng cần dùng một cách thận trọng. Nhìn chung, cách viết này kém rõ ràng hơn và có một số hạn chế. Nhược điểm lớn nhất là mã nguồn bị phụ thuộc vào nền tảng, do các thư viện khác nhau có thể cung cấp API khác nhau trên đối tượng phản hồi. Ngoài ra, việc viết kiểm thử cũng trở nên khó khăn hơn vì ta phải giả lập đối tượng phản hồi cùng nhiều thành phần khác.

Bên cạnh đó, cách tiếp cận này làm mất tính tương thích với các tính năng của Nest vốn dựa trên cơ chế xử lý phản hồi tiêu chuẩn, chẳng hạn như `interceptor` và các decorator `@HttpCode()` / `@Header()`. Để giải quyết vấn đề này, hãy bật tùy chọn `passthrough`:

```typescript
@Get()
findAll(@Res({ passthrough: true }) res: Response) {
  res.status(HttpStatus.OK);
  return [];
}
```

Nhờ vậy, ta vẫn có thể tương tác với đối tượng phản hồi gốc (ví dụ: thiết lập `cookie` hoặc tiêu đề phản hồi theo các điều kiện cụ thể) trong khi vẫn giao phần còn lại cho khung làm việc quản lý.
