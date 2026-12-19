# Ganoderma AI

Chatbot tra cứu kiến thức nấm linh chi bằng từ khóa, có giao diện chat và giọng nói tiếng Việt.

## Nguyên tắc trả lời
- Chỉ trả về nội dung đã có trong `knowledge.json`.
- Không dùng kiến thức nền của Gemini hoặc internet để bổ sung câu trả lời.
- Nếu không tìm thấy từ khóa phù hợp, chatbot thông báo không có thông tin trong tài liệu và không suy đoán.
- Câu trả lời được hiển thị nguyên văn từ mục tài liệu khớp từ khóa.

## Thành phần
- `index.html`: giao diện GitHub Pages, tìm từ khóa và đọc câu trả lời.
- `knowledge.json`: kho từ khóa và nội dung trích từ tài liệu do người quản lý cung cấp.
- `worker/index.js`: mã Worker cũ, hiện không được giao diện gọi trong chế độ trả lời nguyên văn.

## Thêm tài liệu vào kho kiến thức
Hiện tại, chatbot chưa tự đọc trực tiếp tệp Word/PDF. Cần trích nội dung tài liệu thành các mục trong `knowledge.json`, theo cấu trúc:

```json
[
  {
    "keywords": ["từ khóa 1", "từ khóa 2", "cụm từ liên quan"],
    "answer": "Nội dung được lấy từ tài liệu đã cung cấp."
  },
  {
    "keywords": ["từ khóa khác"],
    "answer": "Đoạn nội dung tương ứng trong tài liệu."
  }
]
```

Có thể thêm nhiều mục. Mỗi mục nên có từ khóa cụ thể và câu trả lời đúng theo tài liệu gốc. Sau khi sửa `knowledge.json`, commit thay đổi lên nhánh `main`; GitHub Pages sẽ cập nhật trang.

## Giọng nói
- Nhận diện giọng nói và đọc câu trả lời dùng tính năng của trình duyệt.
- Giọng nữ tiếng Việt phụ thuộc giọng đọc có sẵn trên thiết bị và trình duyệt.

## Lưu ý
Gemini API hiện không được sử dụng để tạo câu trả lời, nhằm tránh việc chatbot tự thêm kiến thức ngoài tài liệu. Vì vậy, không cần nhập Gemini API key để tra cứu theo chế độ này.
