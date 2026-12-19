# Ganoderma AI

Chatbot tiếng Việt tra cứu kiến thức nấm linh chi, chạy trực tiếp trên **GitHub Pages**. Không sử dụng Cloudflare Worker, Gemini API hoặc máy chủ bên ngoài.

## Cách hoạt động

- Trang web đọc dữ liệu từ tệp `knowledge.json` trong repository.
- Chatbot so khớp câu hỏi với các từ khóa đã khai báo.
- Nếu tìm thấy mục phù hợp, chatbot hiển thị câu trả lời được lưu sẵn.
- Nếu không tìm thấy, chatbot từ chối trả lời ngoài phạm vi dữ liệu.
- Nhận diện giọng nói và đọc câu trả lời sử dụng tính năng có sẵn của trình duyệt; mức hỗ trợ tùy trình duyệt và thiết bị.

## Quản trị dữ liệu

Việc thêm, sửa hoặc xóa câu hỏi, từ khóa và câu trả lời được thực hiện trực tiếp trong GitHub:

1. Đăng nhập GitHub bằng tài khoản quản trị.
2. Mở repository `Kaiser-bitcoi/Ganoderma-AI`.
3. Mở tệp `knowledge.json`.
4. Nhấn biểu tượng chỉnh sửa (Edit).
5. Thêm hoặc sửa dữ liệu đúng định dạng JSON.
6. Nhấn **Commit changes** để lưu.

Chỉ cấp quyền ghi (Write) cho tài khoản quản trị viên/cộng tác viên đáng tin cậy. Người truy cập website không có quyền sửa repository chỉ vì họ có thể sử dụng chatbot.

**Lưu ý về quyền riêng tư:** nếu repository là công khai, nội dung `knowledge.json` cũng công khai và người dùng có thể xem dữ liệu. Không đưa tài liệu mật, thông tin cá nhân hoặc nội dung cần bảo mật vào repository công khai. Muốn giữ tài liệu kín cần repository riêng tư và cấu hình triển khai phù hợp.

## Định dạng `knowledge.json`

Tệp phải là một mảng JSON. Mỗi mục gồm `keywords` (mảng từ khóa) và `answer` (câu trả lời):

```json
[
  {
    "keywords": [
      "đặc điểm nấm linh chi",
      "hình thái linh chi",
      "đặc điểm ganoderma"
    ],
    "answer": "Nội dung trả lời được biên soạn từ tài liệu đã được quản trị viên kiểm duyệt."
  },
  {
    "keywords": [
      "quy trình trồng nấm linh chi",
      "kỹ thuật trồng linh chi"
    ],
    "answer": "Nội dung quy trình lấy từ tài liệu đã được quản trị viên kiểm duyệt."
  }
]
```

Lưu ý:
- Mỗi mục phải có ít nhất một từ khóa và một câu trả lời.
- Dùng dấu phẩy giữa các phần tử trong mảng; không thêm dấu phẩy sau phần tử cuối.
- Câu trả lời nên bám sát tài liệu gốc. Chatbot không tự tạo kiến thức mới.
- Sau khi commit, GitHub Pages có thể cần một khoảng thời gian để cập nhật website.

## Triển khai GitHub Pages

Trong repository, mở **Settings → Pages** và kiểm tra:
- **Build and deployment**: Deploy from a branch.
- Branch: nhánh đang sử dụng (thường là `main`).
- Folder: `/ (root)`.

Lưu lại nếu có thay đổi. Trang web sẽ được triển khai từ `index.html` và đọc `knowledge.json` cùng thư mục.
