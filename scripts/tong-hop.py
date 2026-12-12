from collections import Counter
from pathlib import Path
import base64
import json
import re

ROOT = Path(__file__).resolve().parent.parent
REPORTS = ROOT / "reports"
FEATURES = {"FR04": 13, "FR08": 13, "FR17": 12}
ENGINES = ("chromium", "firefox", "webkit")

def read(path):
    return json.loads(path.read_text(encoding="utf-8-sig"))

def save(path, lines):
    path.write_text("\n".join(lines) + "\n", encoding="utf-8")

def specs(group):
    yield from group.get("specs", [])
    for inner in group.get("suites", []):
        yield from specs(inner)

results = {}
table = ["# Tổng hợp thực thi", "",
         "| FR | Trình duyệt | Đạt | Thất bại | Bỏ qua | Bị gián đoạn | Báo cáo |",
         "|---|---|---:|---:|---:|---:|---|"]
states = {"passed": "Đạt", "failed": "Thất bại", "skipped": "Bỏ qua",
          "timedOut": "Hết thời gian", "interrupted": "Gián đoạn"}
all_counts = Counter()
versions = {(r["feature"],r["browser"]):r["browserVersion"] for r in read(REPORTS/"HTML_Verification.json")}
for fr, count in FEATURES.items():
    for browser in ENGINES:
        folder = REPORTS / "execution" / fr / browser
        raw = read(folder / "raw.json")
        meta = read(folder / "run.json")
        assert raw["config"]["metadata"]["Run by"] == "23120127"
        assert raw["config"]["metadata"]["Thời điểm ISO"] == meta["start"]
        counts = Counter()
        for group in raw["suites"]:
            for spec in specs(group):
                case_id = spec["title"].split()[0]
                test, = spec["tests"]
                result, = test["results"]
                assert test["projectName"] == browser
                results[case_id,browser] = result
                counts[result["status"]] += 1
        assert sum(counts.values()) == count, (fr,browser,counts)
        all_counts.update(counts)
        table.append(f"| {fr} | {browser} {versions[fr,browser]} | {counts['passed']} | "
                     f"{counts['failed']} | {counts['skipped']} | {counts['interrupted']+counts['timedOut']} | "
                     f"[HTML](execution/{fr}/{browser}/html/index.html) |")
assert len(results) == 114
table.append(f"| **Tổng** | **9 lượt chạy** | **{all_counts['passed']}** | **{all_counts['failed']}** | "
             f"**{all_counts['skipped']}** | **{all_counts['interrupted']+all_counts['timedOut']}** | **114 lượt ca** |")
save(REPORTS / "Test_Summary.md", table)

trace = ["# Truy vết HW02 đến HW04", "",
         "EXE được định danh trong từng báo cáo FR của bài nộp HW02. Các ca bổ sung có nguồn là đặc tả hoặc phân tích biên.",
         "", "| ID | Nguồn HW02 | Kịch bản | Tệp dữ liệu | Kịch bản | Chromium | Firefox | WebKit |",
         "|---|---|---|---|---|---|---|---|"]
for prefix, name in [("FR04","profile"),("FR08","checkout-summary"),("FR08","checkout-flow"),("FR17","coupons")]:
    for case in read(ROOT/"test-data"/(name+".json")):
        case_id = case["id"]
        entries = [f"[{states[results[case_id,b]['status']]}](../reports/execution/{prefix}/{b}/html/index.html)" for b in ENGINES]
        trace.append("| "+" | ".join([case_id,case["source"],case["title"],f"[JSON](../test-data/{name}.json)",
                                      f"[TypeScript](../tests/{name}.spec.ts)",*entries])+" |")
save(ROOT/"docs"/"HW02_Traceability_Matrix.md", trace)

bugs = [
    ("FR04-01","FR04","A02","Hồ sơ từ chối số điện thoại hợp lệ",
     "Mở Hồ sơ bằng tài khoản thử nghiệm. Nhập số bắt đầu bằng 0 và có 10 chữ số, rồi bấm Cập nhật.",
     "Lưu số điện thoại đúng định dạng theo FR-04.",
     "Trang báo số không hợp lệ và giữ dữ liệu cũ. A03 cho cùng hiện tượng ở biên 11 chữ số. A12 cho thấy chiều ngược lại của cùng bộ kiểm tra.", "Cao / P2"),
    ("FR08-01","FR08","B01","Trường tổng tiền thanh toán có thể chỉnh trực tiếp",
     "Mở màn hình xác nhận thanh toán với một sản phẩm trong giỏ. Kiểm tra trạng thái trường tổng tiền hiển thị.",
     "Tổng lấy từ giỏ và ở trạng thái chỉ đọc theo FR-08.",
     "Playwright xác nhận ô số vẫn có trạng thái editable.", "Cao / P1"),
    ("FR08-02","FR08","B07","Giỏ hàng giữ sản phẩm sau khi xác nhận thành công",
     "Đăng nhập bằng tài khoản thử nghiệm, đặt một sản phẩm và chọn Giỏ hàng sau thông báo thành công.",
     "Giỏ hàng trống theo FR-08.",
     "Màn hình giỏ vẫn hiển thị sản phẩm vừa đặt.", "Cao / P2"),
    ("FR08-03","FR08","B04","Trang xác nhận thiếu tiêu đề cấp một",
     "Mở màn hình xác nhận với giỏ có sản phẩm và kiểm tra cây tiêu đề trang.",
     "Đúng một tiêu đề cấp một mô tả trang theo FR-21.",
     "Cây trợ năng có tiêu đề xác nhận cấp hai. Số tiêu đề cấp một là 0.", "Thấp / P3"),
    ("FR17-01","FR17","C04","Mã giảm giá trùng làm phản hồi lưu lỗi máy chủ",
     "Trên trang quản trị cục bộ, dùng biểu mẫu tạo một mã rồi gửi lại cùng mã.",
     "Mã duy nhất theo FR-17. HW02 kỳ vọng phản hồi lỗi dữ liệu đầu vào và giữ bản ghi cũ.",
     "Phản hồi của giao diện có mã 500. Sau tải lại vẫn có đúng một bản ghi ban đầu.", "Trung bình / P2"),
    ("FR17-02","FR17","C05","Quản trị chấp nhận mức giảm bằng không hoặc âm",
     "Trong biểu mẫu quản trị cục bộ, điền một mã mới và đặt mức giảm cố định bằng 0.",
     "Mức giảm phải dương theo FR-17.",
     "Hàng có mức giảm 0 vẫn xuất hiện sau tải lại. C06 cũng quan sát kết quả tương ứng với giá trị âm.", "Trung bình / P2"),
    ("FR17-03","FR17","C08","Quản trị lưu ngưỡng đơn tối thiểu âm",
     "Điền một mã mới với mức giảm hợp lệ và đơn tối thiểu âm trong biểu mẫu quản trị cục bộ.",
     "Đơn tối thiểu phải lớn hơn hoặc bằng 0 theo FR-17.",
     "Mã và ngưỡng âm được lưu, hiển thị lại trong bảng.", "Trung bình / P2"),
]
bug_dir = ROOT / "bugs"
image_dir = bug_dir / "screenshots"
image_dir.mkdir(parents=True, exist_ok=True)
repo = "https://github.com/duongtronghoa/23120127-HW04-Automation"
index = ["# Báo cáo lỗi EShop", "", "Môi trường Windows và EShop cục bộ theo bản ghim trong README. Ảnh lấy từ tệp gốc của Playwright trên Chromium.", ""]
issue_map = ROOT/".work/issues.json"
links = read(issue_map) if issue_map.exists() else {}
for slug, fr, case, title, steps, expected, actual, severity in bugs:
    a = next(a for a in results[case,"chromium"]["attachments"] if a["contentType"] == "image/png")
    if "body" in a:
        contents = base64.b64decode(a["body"])
    else:
        f = Path(a["path"])
        contents = f.read_bytes() if f.exists() else next((REPORTS/"execution"/fr/"chromium"/"artifacts").glob(f"*{case}*/test-failed-1.png")).read_bytes()
    (image_dir/(slug+".png")).write_bytes(contents)
    body = [f"Ca **{case}** · Mức độ/ưu tiên **{severity}**.", "",
            f"**Thao tác.** {steps}", "", f"**Mong đợi.** {expected}", "",
            f"**Quan sát.** {actual}", "",
            f"[Báo cáo Playwright](../reports/execution/{fr}/chromium/html/index.html) · [Ảnh kiểm thử](screenshots/{slug}.png)"]
    index.extend([f"## {slug} — {title}", "", *body, ""])
    if slug in links:
        index.extend([f"[GitHub Issue]({links[slug]})", ""])
    issue = [*body[:-1], f"![Ảnh lỗi {case}]({repo}/raw/refs/heads/main/bugs/screenshots/{slug}.png)",
             "", f"[Báo cáo HTML và dữ liệu chạy]({repo}/tree/main/reports/execution/{fr}/chromium)"]
    save(ROOT/".work"/("issue-"+slug+".md"), issue)
    save(ROOT/".work"/("issue-"+slug+".txt"), [f"[{slug}] {title}"])
index.extend(["## Ca thất bại cần đối chiếu thêm", "",
              "A04, A05, A07, A08 bị quy tắc điện thoại chặn trước khi đến điều kiện đang khảo sát. "
              "B05 và C07 dùng oracle được ghi riêng từ HW02. Xem ma trận và kiểm duyệt để đối chiếu."])
save(bug_dir/"Bug_Report.md", index)
print(dict(all_counts))
