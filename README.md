# Ganoderma AI

Chatbot tiếng Việt tra cứu kiến thức nấm linh chi, chạy trực tiếp trên **GitHub Pages**. Không sử dụng Cloudflare Worker, Gemini API hoặc máy chủ bên ngoài.

## Cách hoạt động

- Trang web đọc dữ liệu từ tệp `knowledge.json` trong repository.
- Chatbot so khớp câu hỏi với các từ khóa đã khai báo.
- Nếu tìm thấy mục phù hợp, chatbot hiển thị câu trả lời được lưu sẵn.
- Nếu không tìm thấy, chatbot từ chối trả lời ngoài phạm vi dữ liệu.
- Âm thanh chỉ phát từ các file MP3 do quản trị viên chuẩn bị và gắn vào từng mục trong `knowledge.json`.
- Chatbot không dùng giọng đọc tự động của trình duyệt. Nếu câu trả lời chưa có file MP3, nội dung vẫn hiển thị nhưng không phát âm thanh.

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
    "answer": "Nội dung trả lời được biên soạn từ tài liệu đã được quản trị viên kiểm duyệt.",
    "audio": "audio/dac-diem-linh-chi.mp3"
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
- Trường `audio` là tùy chọn. Nếu có, điền đường dẫn MP3 tương đối bắt đầu bằng `audio/`, ví dụ `audio/dac-diem-linh-chi.mp3`.
- Tên file trong `audio` phải trùng chính xác với tên file MP3 đã tải lên repository. Không có trường `audio` hoặc file chưa tồn tại thì chatbot không phát âm thanh.
- Dùng dấu phẩy giữa các phần tử trong mảng; không thêm dấu phẩy sau phần tử cuối.
- Câu trả lời nên bám sát tài liệu gốc. Chatbot không tự tạo kiến thức mới.
- Sau khi commit, GitHub Pages có thể cần một khoảng thời gian để cập nhật website.

## Triển khai GitHub Pages

Trong repository, mở **Settings → Pages** và kiểm tra:
- **Build and deployment**: Deploy from a branch.
- Branch: nhánh đang sử dụng (thường là `main`).
- Folder: `/ (root)`.

Lưu lại nếu có thay đổi. Trang web sẽ được triển khai từ `index.html` và đọc `knowledge.json` cùng thư mục.

## Thêm file đọc MP3

1. Tạo file MP3 bằng giọng **Thùy Tiên – Trò chuyện (Nữ miền Nam)** trên EverAI.
2. Mở thư mục `audio/` trong repository và tải file MP3 lên bằng **Add file → Upload files**. Nếu thư mục chưa có, tạo `audio/README.md` trước.
3. Mở `knowledge.json`, tìm đúng mục câu trả lời và thêm trường `audio`, ví dụ:

```json
{
  "keywords": ["đặc điểm nấm linh chi", "linh chi là gì"],
  "answer": "Nội dung trả lời đã được duyệt.",
  "audio": "audio/dac-diem-linh-chi.mp3"
}
```

4. Commit cả file MP3 và thay đổi `knowledge.json`.
5. Mở website, đặt câu hỏi tương ứng. Trình phát MP3 sẽ xuất hiện ngay dưới câu trả lời. Nếu chưa gắn file, chatbot chỉ hiển thị câu trả lời và không tự đọc.

**Lưu ý:** GitHub Pages chỉ phát file MP3 đã được tải lên repository; file âm thanh trong repository công khai cũng có thể được người khác truy cập. Không cần EverAI API Key hoặc máy chủ trung gian cho phương án này.
