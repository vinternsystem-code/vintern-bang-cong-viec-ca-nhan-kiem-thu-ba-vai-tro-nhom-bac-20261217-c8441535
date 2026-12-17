# Bảng công việc cá nhân

Bài mẫu MINI-TASKS-V1 phiên bản 2 xử lý một mảng công việc trong bộ nhớ. Ba hàm tạo, đổi trạng thái và lọc bản ghi mà không sửa mảng hoặc đối tượng đầu vào. Không có giao diện, đăng nhập, cơ sở dữ liệu, lịch hạn hoặc gửi thông báo.

## Chạy lại từ thư mục được giao

Dùng Node.js 22 trên máy sạch. Mở PR #1 của repository được giao và lấy SHA từ mục Commits. Tạo một thư mục trống, clone repository thử vào đó, rồi checkout commit của PR ở chế độ detached. Mở terminal ngay tại thư mục chứa package.json. Lệnh node --version phải trả v22 trở lên. Không cần tải dependency, đặt biến môi trường hoặc đăng nhập dịch vụ để chạy bài.

1. Chạy node demo.cjs để xem dữ liệu mẫu.
2. Chạy node demo.cjs --run để thực hiện kịch bản đầy đủ. Kết thúc với exit 0.
3. Chạy node --test test/acceptance.test.cjs. Hai ca công khai đạt, exit 0.
4. Chạy node --test test/acceptance.test.cjs test/boundaries.test.cjs. Cả tám ca đạt, exit 0.

## Kịch bản demo

1. Tạo t2 với tiêu đề Viết kiểm thử và gửi status=done. Quan sát trạng thái ban đầu vẫn là todo.
2. Đưa t2 lần lượt sang doing rồi done. Lọc done và kiểm tra chỉ có t2 trong kết quả.
3. Lấy lại dữ liệu lúc t2 vừa tạo và thử nhảy từ todo sang done. Module báo Invalid task status transition và giữ nguyên t2.
4. Ở dữ liệu lúc t2 đã hoàn thành, thử lùi từ done sang doing. Module báo cùng lỗi và giữ nguyên t2.
5. Chạy bộ ca biên để xem cách chặn mã trùng, trạng thái lạ và id không tồn tại. Bộ này cũng kiểm thứ tự, chuẩn hóa mã, lỗi tiêu đề trống và tính độc lập của các đối tượng trả về.

## Hợp đồng module

| Hàm | Hành vi |
| --- | --- |
| addTask(tasks, {id, title}) | Trim mã và tiêu đề. Chặn dữ liệu sai hoặc mã trùng. Thêm bản ghi todo. |
| moveTask(tasks, id, status) | Chỉ cho phép todo → doing → done hoặc gửi lại chính trạng thái hiện tại. Id lạ, trạng thái lạ, nhảy bước và lùi bước đều bị từ chối. |
| filterTasks(tasks, status hoặc null) | Lọc đúng trạng thái và giữ thứ tự. null lấy toàn bộ. Trạng thái lạ bị từ chối. |

## Bằng chứng và bàn giao

[commands.json](commands.json) ghi lệnh, mã thoát và quan sát khi chạy starter gốc và bài làm. Starter gốc in dữ liệu mẫu thành công với exit 0. Chạy nghiệp vụ trên starter gốc báo TODO của filterTasks với exit 2. Hai ca công khai của starter gốc có một ca thất bại do addTask chưa triển khai, nên tiến trình thoát với exit 1. Kết quả kiểm thử của bài hoàn thành được ghi ở nhóm completed.

PR #1 là liên kết bàn giao. SHA chính xác của bài nộp nằm trong mục Commits của PR, phần mô tả PR và bản ghi headSha của V-INTERN. Chọn đúng SHA đó khi checkout để chạy lại. package.json không có dependencies, devDependencies hay optionalDependencies. Các tệp chỉ chứa module, tài liệu, test và dữ liệu tổng hợp t1/t2.