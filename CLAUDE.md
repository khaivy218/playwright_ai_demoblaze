# Demoblaze — quy tắc làm việc

Bộ test automation bằng Playwright + TypeScript cho https://www.demoblaze.com. Trả lời bằng tiếng Việt.

Chỉ chạy trên web desktop, Chromium, viewport 1920x1080.

## Cách làm việc (bắt buộc)

- Mỗi lần chỉ làm đúng một bước được yêu cầu. Không làm trước bước sau, không tạo file ngoài phạm vi.
- Bước thay đổi nhiều file: trình bày kế hoạch (tạo/sửa file nào, để làm gì) và chờ xác nhận.
- Xong một bước thì dừng, tóm tắt và đề xuất bước tiếp theo. Chỉ làm tiếp khi được đồng ý.
- Yêu cầu chưa rõ hoặc có nhiều cách làm thì hỏi lại, không tự đoán.
- Việc đụng đến ổ C hoặc hệ thống Windows: giải thích ảnh hưởng và hỏi xác nhận 2 lần trước khi làm.
- npm cache và trình duyệt của Playwright để ở vị trí mặc định.

## Vibe Coding Log

- Mọi thay đổi, kể cả nhỏ, ghi vào cuối `docs/vibe-coding-log.md` ngay sau mỗi bước, trước khi báo xong.
- Không ghi log vào `README.md`.
- Mẫu:

```
### Bước <số> — <tiêu đề ngắn>

- **Ngày:** YYYY-MM-DD
- **Yêu cầu của mình (prompt):** <tóm tắt yêu cầu>
- **Claude đã làm:** <mô tả ngắn gọn>
- **File thay đổi:** `path/a.ts` (tạo mới), `path/b.ts` (sửa)
- **Vấn đề / chỉnh sửa lại:** <lỗi gặp phải, chỗ được yêu cầu sửa, nếu có>
```

## File test

- File test nằm ngay trong `tests/`, không chia `functional/` và `regression/`.
- `tests/test.spec.ts`: chỉ để chạy thử.
- `tests/tc01.spec.ts`, `tc02.spec.ts`...: test case hoàn chỉnh, chia step bằng `test.step()`.
- Test chỉ import từ `fixtures/index.ts`, chỉ gọi method của page object và assert kết quả.
- Trong `*.spec.ts` không có `page.locator(...)`, `page.getBy...(...)` hay truy cập locator của page object.

## Page Object Model

- Mỗi trang hoặc component dùng chung là một class trong `pages/`, kế thừa `BasePage`.
- Locator là thuộc tính `private readonly`, khởi tạo trong constructor. Chỉ tạo locator trong method khi nó phụ thuộc dữ liệu, ví dụ tên sản phẩm.
- Page class có action method và method lấy dữ liệu. Không dùng `expect` trong page class.

## Locator

- Thứ tự ưu tiên: `getByRole()` kèm `name`, `getByLabel()`, `getByPlaceholder()`, `getByText()`, `getByTestId()`.
- Không dùng CSS selector, XPath hay locator phụ thuộc cấu trúc DOM. Buộc phải dùng thì giải thích và hỏi trước.
- Chữ trong locator lấy từ `locales/<ngôn ngữ>.json`, không viết cứng. JSON chỉ chứa chữ hiển thị.
- Ngoại lệ đã chốt: ô nhập của form Log in và Contact tìm bằng `getByRole('textbox')` theo thứ tự trong form, vì nhãn trên trang gắn sai.

## Fixture

- `pages.fixture.ts`: mỗi page object là một fixture, chỉ khởi tạo object, không gọi `goto()`.
- `locale.fixture.ts`: chọn ngôn ngữ theo option `language` (mặc định `en`), cung cấp `text`.
- `data.fixture.ts`: cung cấp test data.
- `index.ts`: gộp bằng `mergeTests`, export `test` và `expect`.
- Chưa có `tests/auth.setup.ts` vì chưa test nào cần trạng thái đăng nhập sẵn. Khi cần: login một lần trong setup project, lưu `storageState` vào `playwright/.auth/`, các project khác khai báo `dependencies: ['setup']`.

## Lưu ý về trang demoblaze

- Popup khi thêm vào giỏ: "Product added." khi đã đăng nhập, "Product added" (không dấu chấm) khi chưa đăng nhập.
- Test chạy trên trang thật. Mỗi lần chạy tc01 và tc02 tạo một tài khoản, tc01 và tc03 tạo một đơn hàng giả. Không chạy nhiều hơn cần thiết.
- Không đưa mật khẩu hay số thẻ thật vào code.

## CI (GitHub Actions)

- File `.github/workflows/playwright.yml`. Mỗi lần push lên `main` chỉ kiểm tra TypeScript.
- Test chỉ chạy khi bấm **Run workflow** trên GitHub, vì mỗi lần chạy đủ bộ tạo 2 tài khoản và 2 đơn hàng giả. Không tự chuyển sang chạy theo push hay theo lịch.
- Không bật retry, để lỗi chập chờn không bị che.

## Lệnh thường dùng

```
npx playwright test                              # chạy tất cả
npx playwright test tests/test.spec.ts           # chỉ file chạy thử
npx playwright test tests/tc01.spec.ts           # chỉ một test case
npx playwright test --project=chromium-desktop   # chỉ web desktop
npx playwright test --headed                     # có hiện trình duyệt
npx playwright show-report                       # xem report
npx tsc --noEmit                                 # kiểm tra TypeScript
```
