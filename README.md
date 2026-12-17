# Bảng công việc cá nhân

Bài nộp tổng hợp cho đề MINI-TASKS-V1 phiên bản 2. Dùng Node.js 22 trở lên. Module chạy trên mảng trong bộ nhớ. Kéo thả bằng giao diện, phân quyền, deadline, thông báo và lưu qua SQL nằm ngoài đề.

## Hợp đồng

| Hàm | Ví dụ hợp lệ | Ví dụ bị từ chối |
| --- | --- | --- |
| addTask(tasks, {id, title}) | Mã và tiêu đề được trim. Thêm mã " t2 " và tiêu đề " Git " sẽ sinh bản ghi t2, Git và trạng thái todo. Status từ input được bỏ qua. | Mã trùng sau trim, mã không phải chuỗi và tiêu đề rỗng. |
| moveTask(tasks, id, status) | todo → doing → done. Yêu cầu lại trạng thái hiện tại trả mảng mới với nội dung giữ nguyên. | Bước nhảy todo → done, bước lùi done → doing, trạng thái lạ và mã không tồn tại. |
| filterTasks(tasks, status hoặc null) | done trả các việc đã xong theo thứ tự gốc. null trả toàn bộ danh sách trong một mảng mới. | Trạng thái lạ hoặc giá trị khác những trạng thái đã định và null. |

Cả ba hàm không sửa mảng hay bản ghi đầu vào. Mã được coi là trùng sau khi loại bỏ khoảng trắng ở hai đầu. Việc mới luôn bắt đầu ở todo.

## Kết quả chạy trên Node.js 22

| Lệnh | Starter nguyên gốc | Bản hoàn chỉnh |
| --- | --- | --- |
| node demo.cjs | Exit 0. In mẫu t1 đang ở todo. | Exit 0. In mẫu và cách chạy demo. |
| node demo.cjs --run | Exit 2. filterTasks báo TODO như trạng thái ban đầu của đề. | Exit 0. Mẫu mới t2 bắt đầu ở todo, sau đó chuyển qua doing và xuất hiện trong kết quả lọc done. |
| node --test test/acceptance.test.cjs | Exit 1. Bộ kiểm thử công khai báo lỗi ở những hàm TODO. | Exit 0. Cả hai ca công khai qua. |
| node --test test/acceptance.test.cjs test/boundaries.test.cjs | Chạy trên bản hoàn chỉnh. | Exit 0. Cả sáu ca qua, gồm bốn ca dữ liệu biên. |

Kết quả chi tiết từng lệnh và mã thoát được ghi trong [commands.json](commands.json). Đây là bản ghi lần chạy tại máy làm bài. Kết quả runner độc lập của V-INTERN được gắn với commit trong hồ sơ bài nộp.

## Commit bàn giao

Commit triển khai module và các ca biên trong PR #1: e21466b81bc11c90b7a168a4b20af0788d35d72b. V-INTERN ghi nhận commit hiện hành của PR cho từng lần nộp.
