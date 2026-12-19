# Ganoderma AI

Chatbot tra cứu kiến thức nấm linh chi bằng từ khóa, có giao diện chat và giọng nói tiếng Việt.

## Thành phần
- `index.html`: giao diện GitHub Pages.
- `knowledge.json`: kho từ khóa và câu trả lời.
- `worker/index.js`: API trung gian gọi Gemini; API key được đọc từ secret của Cloudflare Worker, không lưu trong mã nguồn.
- `wrangler.toml`: cấu hình triển khai Worker.

## Cấu hình Gemini an toàn
1. Tạo một Cloudflare Worker tên `ganoderma-ai-api`, triển khai nội dung trong `worker/index.js`.
2. Trong phần **Settings → Variables and Secrets** của Worker, thêm secret tên `GEMINI_API_KEY` và dán Gemini API key vào đó. Không đưa key vào GitHub.
3. Deploy Worker và sao chép địa chỉ dạng `https://ganoderma-ai-api.<ten-tai-khoan>.workers.dev`.
4. Mở `index.html` trên GitHub, tìm dòng `const API_URL` và thay URL mẫu bằng địa chỉ Worker kèm `/chat`.
5. GitHub Pages phục vụ giao diện; Worker xử lý yêu cầu Gemini.

## Thêm kiến thức
Sửa `knowledge.json` theo cấu trúc:
```json
[
  {
    "keywords": ["từ khóa 1", "từ khóa 2"],
    "answer": "Nội dung trả lời đã được kiểm chứng."
  }
]
```
Có thể thêm nhiều mục. Chatbot tìm mục có từ khóa phù hợp trước khi gửi nội dung sang Gemini để diễn đạt lại.

## Lưu ý
- Giọng đọc và nhận diện giọng nói sử dụng tính năng trình duyệt; chất lượng giọng nữ tùy giọng tiếng Việt được cài trên thiết bị.
- Không nhập API key vào giao diện công khai hoặc commit lên repository.
- Cần có Gemini API key hợp lệ; mức sử dụng miễn phí và giới hạn phụ thuộc chính sách hiện hành của Google.
