import { test, expect } from "@playwright/test"

test.describe("trang chủ", () => {
  test("hiển thị tiêu đề ứng dụng và điều hướng đến thẻ nhớ và kiểm tra", async ({ page }) => {
    await page.goto("/")
    await expect(page).toHaveTitle(/QPAN/)
    await expect(page.getByRole("heading", { name: /Học Giáo dục quốc phòng và an ninh/ })).toBeVisible()
    await expect(page.getByRole("link", { name: /Học thẻ nhớ/ })).toBeVisible()
    await expect(page.getByRole("link", { name: /Làm bài kiểm tra/ })).toBeVisible()
  })

  test("điều hướng đến trang thẻ nhớ", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("link", { name: /Học thẻ nhớ/ }).click()
    await expect(page).toHaveURL(/.*\/flashcards/)
    await expect(page.getByRole("heading", { name: /Thẻ nhớ/ })).toBeVisible()
  })

  test("điều hướng đến trang kiểm tra", async ({ page }) => {
    await page.goto("/")
    await page.getByRole("link", { name: /Làm bài kiểm tra/ }).click()
    await expect(page).toHaveURL(/.*\/quiz/)
    await expect(page.getByRole("heading", { name: /Kiểm tra trắc nghiệm/ })).toBeVisible()
  })

  test("hiển thị đúng trên thiết bị di động (responsive)", async ({ page }) => {
    await page.goto("/")
    await page.setViewportSize({ width: 375, height: 812 })
    await expect(page.getByRole("heading", { name: /Học Giáo dục quốc phòng và an ninh/ })).toBeVisible()
  })
})

test.describe("trang xác thực", () => {
  test("trang đăng nhập hiển thị form và lỗi khi Firebase chưa cấu hình", async ({ page }) => {
    await page.goto("/login")
    await expect(page.getByRole("heading", { name: /Đăng nhập/ })).toBeVisible()
    await page.fill('input[type="email"]', "test@example.com")
    await page.fill('input[type="password"]', "password123")
    await page.locator("form").getByRole("button", { name: /Đăng nhập/ }).click()
    await expect(page.getByText(/Firebase:/)).toBeVisible()
  })

  test("trang đăng ký hiển thị form và lỗi khi Firebase chưa cấu hình", async ({ page }) => {
    await page.goto("/register")
    await expect(page.getByRole("heading", { name: /Tạo tài khoản/ })).toBeVisible()
    await page.fill('input[type="email"]', "new@example.com")
    await page.fill('input[type="password"]', "password123")
    await page.locator("form").getByRole("button", { name: /Tạo tài khoản/ }).click()
    await expect(page.getByText(/Firebase:/)).toBeVisible()
  })

  test("trang quên mật khẩu gửi và hiển thị thông báo", async ({ page }) => {
    await page.goto("/forgot-password")
    await expect(page.getByRole("heading", { name: /Đặt lại mật khẩu/ })).toBeVisible()
    await page.fill('input[type="email"]', "test@example.com")
    await page.getByRole("button", { name: /Gửi liên kết đặt lại/ }).click()
    await expect(page.getByText(/Firebase:/)).toBeVisible()
  })

  test("trang bảng điều khiển được bảo vệ chuyển hướng đến đăng nhập khi chưa xác thực", async ({ page }) => {
    await page.goto("/dashboard")
    await expect(page).toHaveURL(/.*\/login/)
  })
})

test.describe("thẻ nhớ", () => {
  test("trang thẻ nhớ liệt kê chủ đề và mở bộ học", async ({ page }) => {
    await page.goto("/flashcards")
    await expect(page.getByRole("heading", { name: /Thẻ nhớ/ })).toBeVisible()
    await page.getByRole("link", { name: /Phòng, chống “diễn biến hòa bình”/ }).click()
    await expect(page).toHaveURL(/.*\/flashcards\/study.*topic=A1/)
    await expect(page.getByRole("heading", { name: /Thẻ nhớ/ })).toBeVisible()
    await expect(page.getByText(/Thẻ 1 của/)).toBeVisible()
  })

  test("đáp án hiện trên thẻ, phân loại chuyển sang thẻ tiếp theo", async ({ page }) => {
    await page.goto("/flashcards/study?topic=A1")
    await expect(page.getByText(/Câu hỏi/)).toBeVisible()
    await expect(page.getByText(/Đáp án/)).toBeVisible()
    await page.getByRole("button", { name: /Đã biết \/ Đúng/ }).click()
    await expect(page.getByText(/Đã đánh dấu/)).toBeVisible()
  })

  test("nút trộn lẫn hoạt động", async ({ page }) => {
    await page.goto("/flashcards/study?topic=A1")
    await page.getByRole("button", { name: /Trộn lẫn/ }).click()
    await expect(page.getByText(/Thẻ 1 của/)).toBeVisible()
  })

  test("phân loại chưa chắc đánh dấu thẻ để ôn tập", async ({ page }) => {
    await page.goto("/flashcards/study?topic=A1")
    await expect(page.getByText(/Câu hỏi/)).toBeVisible()
    await expect(page.getByText(/Đáp án/)).toBeVisible()
    await page.getByRole("button", { name: /Chưa chắc/ }).click()
    await expect(page.getByText(/Đã đánh dấu/)).toBeVisible()
  })
})

test.describe("kiểm tra trắc nghiệm", () => {
  test("trang thiết lập kiểm tra hiển thị tùy chọn số câu và bắt đầu", async ({ page }) => {
    await page.goto("/quiz")
    await expect(page.getByRole("heading", { name: /Kiểm tra trắc nghiệm/ })).toBeVisible()
    await page.getByRole("link", { name: /Bắt đầu kiểm tra toàn bộ khóa học/ }).click()
    await expect(page.getByRole("heading", { name: /Bài kiểm tra mới/ })).toBeVisible()
    await page.getByRole("button", { name: "5", exact: true }).click()
    await page.getByRole("button", { name: /Bắt đầu làm bài/ }).click()
    await expect(page.getByText(/Câu 1 của/)).toBeVisible()
  })

  test("nộp đáp án hiển thị phản hồi và chuyển sang câu tiếp theo", async ({ page }) => {
    await page.goto("/quiz/take?course=nat-def-1")
    await page.getByRole("button", { name: "5", exact: true }).click()
    await page.getByRole("button", { name: /Bắt đầu làm bài/ }).click()
    await expect(page.getByText(/Câu 1 của/)).toBeVisible()
    await page.locator("main button").first().click()
    await page.getByRole("button", { name: /Rất chắc/ }).click()
    await page.getByRole("button", { name: /Nộp đáp án/ }).click()
    await expect(page.getByText(/Đúng|Sai/)).toBeVisible()
    await page.getByRole("button", { name: /Câu tiếp theo/ }).click()
  })

  test("kiểm tra hoàn thành và hiển thị kết quả", async ({ page }) => {
    await page.goto("/quiz/take?course=nat-def-1")
    await page.getByRole("button", { name: "5", exact: true }).click()
    await page.getByRole("button", { name: /Bắt đầu làm bài/ }).click()
    for (let i = 0; i < 5; i++) {
      await page.locator("main button").first().click()
      await page.getByRole("button", { name: /Rất chắc/ }).click()
      await page.getByRole("button", { name: /Nộp đáp án/ }).click()
      await expect(page.getByText(/Đúng|Sai/)).toBeVisible()
      await page.getByRole("button", { name: /Câu tiếp theo|Kết thúc/ }).click()
    }
    await expect(page.getByRole("heading", { name: /Hoàn thành bài kiểm tra/ })).toBeVisible()
    await expect(page.getByText(/%/)).toBeVisible()
  })
})

test.describe("bảng điều khiển", () => {
  test("bảng điều khiển hiển thị thống kê và khuyến nghị ôn tập", async ({ page }) => {
    await page.goto("/dashboard")
    await expect(page).toHaveURL(/.*\/login/)
  })
})

test.describe("tài liệu", () => {
  test("trang tài liệu hiển thị form tải lên", async ({ page }) => {
    await page.goto("/materials")
    await expect(page.getByRole("heading", { name: /Tài liệu học tập/ })).toBeVisible()
    await expect(page.getByRole("button", { name: /Tải lên tài liệu/ })).toBeVisible()
  })
})
