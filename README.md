# Ganoderma AI

Chatbot tiếng Việt tra cứu **chỉ trong kho tài liệu do quản trị viên cung cấp**. Không gọi Gemini để sinh kiến thức ngoài tài liệu; khi không khớp dữ liệu, chatbot trả lời câu từ chối cố định.

## Phân quyền
- Người dùng: chỉ chat, dùng micro và nghe câu trả lời.
- Quản trị viên: mở khu vực quản trị bằng tổ hợp phím **Ctrl + Shift + A**, nhập mật khẩu máy chủ và tải kho JSON lên.
- Mật khẩu không được lưu trong GitHub hoặc HTML; nó được đặt thành Cloudflare Worker secret.

## Cấu hình Cloudflare Worker
1. Tạo KV namespace, ví dụ tên `GANODERMA_KV`.
2. Trong Worker Settings → Bindings, thêm KV namespace binding:
   - Variable name: `KNOWLEDGE_KV`
   - KV namespace: namespace vừa tạo.
3. Trong Worker Settings → Variables and Secrets, tạo secret `ADMIN_PASSWORD` với mật khẩu mạnh do bạn tự chọn.
4. Deploy nội dung `worker/index.js`.
5. Trong `index.html`, thay `API_BASE` bằng URL Worker thật, ví dụ `https://ganoderma-ai-api.ten-ban.workers.dev`.
6. Commit thay đổi. Không lưu mật khẩu hay API key trong repository.

## Định dạng kho tài liệu
Hiện tại công cụ tải lên nhận tệp JSON đã được chuẩn hóa theo cấu trúc sau:
```json
[
  {
    "keywords": ["đặc điểm nấm linh chi", "hình thái linh chi"],
    "answer": "Đoạn nội dung được trích nguyên ý từ tài liệu đã duyệt."
  },
  {
    "keywords": ["quy trình trồng", "trồng nấm linh chi"],
    "answer": "Nội dung quy trình lấy từ tài liệu."
  }
]
```
Mỗi mục cần có ít nhất một từ khóa và một câu trả lời. Tệp được tải lên sẽ thay thế kho kiến thức đang lưu.

## Giới hạn quan trọng
Giao diện hiện hỗ trợ quản trị tải lên **JSON**, chưa tự trích xuất trực tiếp PDF/DOCX/TXT. Cần chuyển tài liệu sang JSON theo mẫu trước khi tải lên. Việc này giúp nội dung trả lời bám sát đoạn tài liệu đã chọn và tránh AI tự suy diễn.
