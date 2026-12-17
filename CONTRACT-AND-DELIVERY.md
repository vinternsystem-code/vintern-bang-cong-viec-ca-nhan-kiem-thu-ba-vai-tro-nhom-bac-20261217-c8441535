# Hợp đồng và bàn giao bảng công việc

`addTask` cắt khoảng trắng ở mã và tiêu đề, chặn mã trùng và luôn đặt trạng thái `todo`. `moveTask` hỗ trợ đi đúng một bước hoặc gửi lặp trạng thái hiện tại. `filterTasks` giữ thứ tự và nhận `null` để lấy tất cả. Cả ba hàm trả mảng mới và không sửa bản ghi đầu vào.

## Chạy kiểm thử

- Chạy `node demo.cjs --run` để tạo một việc, đưa tới `done` rồi lọc các việc đã xong.
- Chạy `node --test test/acceptance.test.cjs test/boundaries.test.cjs` để kiểm hai ca gốc và ba ca bổ sung về chuẩn hóa dữ liệu, thứ tự, tính bất biến và chuyển trạng thái sai.

Module chỉ xử lý mảng trong bộ nhớ. Dữ liệu trong demo là dữ liệu mẫu. Kết quả của runner V-INTERN và điểm chính thức nằm trong hồ sơ bài nộp của phiên.
