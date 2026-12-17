# Bảng công việc cá nhân

Module công việc với ba trạng thái todo/doing/done; tạo, chuyển trạng thái đúng thứ tự và lọc danh sách.

## Chuẩn bị
Node.js 22 trở lên. Không cần npm install, database, tài khoản cloud hay secret. Mở terminal ngay thư mục chứa package.json.

## Chạy và hiểu kết quả
- node demo.cjs: xem dữ liệu giả và các hàm phải hoàn thành; lệnh này chưa chạy nghiệp vụ.
- node demo.cjs --run: chạy một tình huống; ban đầu báo TODO và exit 2 là có chủ đích.
- node --test test/acceptance.test.cjs: kiểm tiêu chí công khai; ban đầu đỏ vì src/model.cjs chưa hoàn thành.
- Sau khi làm bài, hai lệnh cuối phải exit 0. Test xanh chưa đồng nghĩa đã được giảng viên chấm đạt.

## Hợp đồng hàm
- addTask(tasks, {id,title}) → mảng mới, status=todo
- moveTask(tasks, id, status) → mảng mới
- filterTasks(tasks, status|null) → mảng kết quả
Mảng đầu vào chứa các bản ghi hợp lệ được tạo theo hợp đồng. Cần kiểm dữ liệu mới đi vào hàm; không đổi thứ tự hoặc ghi vào object gốc.

## Quy tắc
1. id/title là chuỗi đã trim không rỗng; id không trùng. Task mới luôn todo, không nhận status từ input.
2. Chỉ todo→doing→done; giữ nguyên status là idempotent. Từ chối nhảy bước, lùi bước, status lạ hoặc id không tồn tại bằng Error.
3. Lọc trước khi hiển thị; null trả tất cả, giữ thứ tự. Mọi hàm không sửa mảng/object input.

## Demo bàn giao
- Tạo task, chuyển doing rồi done; lọc done thấy đúng task.
- Gửi status=done khi tạo vẫn nhận todo.
- Thử todo→done và done→doing: cả hai bị từ chối.

## Ngoài phạm vi
Kéo thả Kanban; Phân quyền nhóm; Deadline và thông báo. Không mở rộng thành ứng dụng production. Có thể thêm giao diện sau khi core đã đạt, nhưng không thay hợp đồng hàm.

## Nộp bài
Giữ chữ ký export, thêm kiểm thử biên, ghi lệnh/kết quả và giới hạn trong README. Commit code vào repository được giao, gửi link PR và SHA theo luồng nộp bài của V-Intern. Không đưa credential hoặc thông tin sinh viên thật vào bài.

Starter là đề để hoàn thành. P03 sẽ kiểm lời giải, biến thể lỗi và runner riêng; gói này không chứa hidden test/lời giải hay suite binding đã tin cậy.
