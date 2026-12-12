# Nhật ký sử dụng AI

**Dương Trọng Hòa · MSSV 23120127 · 23CLC01 · HW04-AI**

Bài làm sử dụng Codex Main và Subagent thật để phân tích, sinh kịch bản, kiểm duyệt kỹ thuật, thực thi và biên soạn tài liệu. Đây là khai báo có AI hỗ trợ. Việc kiểm duyệt trực tiếp của sinh viên đang chờ.

Khuôn trình bày tham chiếu mẫu AI-02 gồm prompt, phản hồi, đánh giá, căn cứ và chỉnh sửa. Xem [đánh giá theo lượt](interactions/Danh_gia.md), [bản yêu cầu ban đầu](raw/master-prompt.txt) và [yêu cầu ngôn ngữ](raw/yeu-cau-bo-sung.txt).

Thời gian UTC được lấy ngay trước khi gửi. Múi giờ trình bày tại Việt Nam là UTC+07:00. Hai agent cùng phiên Codex. Tên mô hình tại mỗi lần gọi không có trong bản ghi giao tiếp. Lượt cuối giữ nguyên thông báo lỗi công cụ.

## INT-0001 — Phân tích oracle, locator và trạng thái lưu bền

Kiến thức và khảo sát · FR-04 · 2026-12-12T13:34:53.0365353Z

### Yêu cầu nguyên văn

~~~~text
Bạn là AI_AUTOMATION_ASSISTANT. Với FR-04, hãy đọc .work/FR04_Domain_Testing_Report.md và mã giao diện hồ sơ. Đề xuất nhóm ca HW02 qua UI, phân biệt oracle đặc tả và giả định HW02, chiến lược định vị khi label thiếu liên kết, cách xác minh lưu bền và xử lý hộp thoại âm tính. Chỉ phân tích, chưa viết mã. Không thử hành vi khai thác. Trả lời bằng tiếng Việt trong một phản hồi cuối.
~~~~

### Phản hồi nguyên văn

~~~~text
`FR04/EXE-01` kiểm tra email bị khóa. `EXE-02`, `03`, `10`, `11`, `12`, `13` lần lượt bao phủ điện thoại 10 số, 11 số, 9 số, 12 số, sai tiền tố và chứa chữ. Các kỳ vọng này có căn cứ trực tiếp ở FR-04. Với `EXE-01`, cần ghi rõ chỉ chuyển phần email nếu chưa kiểm tra các yêu cầu giao diện khác trong cùng ca.

`EXE-04` đến `09` có thể thao tác qua UI. Tuy nhiên, giới hạn 255 ký tự và yêu cầu địa chỉ bắt buộc là giả định thiết kế của HW02. FR-04 cũng thiếu quy định rõ về việc được phép bỏ trống điện thoại. Hãy ghi nguồn oracle riêng cho từng ca. Khi thử tên hoặc địa chỉ bằng số điện thoại hợp lệ, nếu ứng dụng dừng ở bước kiểm tra điện thoại, kết quả đánh giá biên khác bị che khuất. Hai ca có cùng thông báo lỗi chưa đủ chứng minh hai lỗi sản phẩm độc lập. `EXE-14` đến `16` là các ca ở tầng API, nên ghi lý do loại khỏi nhóm chuyển đổi UI.

Giới hạn locator trong biểu mẫu chứa nút “Cập nhật”. Có thể tìm điện thoại và địa chỉ theo placeholder, tìm email theo giá trị fixture rồi kiểm tra `toBeDisabled()`. Nhãn “Họ Tên” thiếu liên kết HTML với input. Dùng phần tử bao cùng nhãn chính xác và tìm ô nhập bên trong, sau đó xác minh chỉ khớp một phần tử trên DOM thật.

Trước khi nhấn cập nhật, lưu bộ giá trị ban đầu và dùng dữ liệu mới khác giá trị cũ. Đăng ký bộ xử lý dialog trước thao tác, ghi thông điệp rồi đóng ngay để tránh treo trình duyệt. Sau khi tải lại, đợi email fixture xuất hiện và đối chiếu các trường với bộ giá trị mong đợi. `AuthContext.jsx` đọc lại hồ sơ máy chủ khi khôi phục phiên nên phép kiểm tra này phân biệt dữ liệu đã lưu với dữ liệu chỉ còn trong ô nhập. Với ca trống tên, HTML có thể chặn submit bằng `required`; kiểm tra `validity.valueMissing` và dữ liệu sau tải lại. Với số điện thoại sai, cần xác nhận phản hồi nói về điện thoại và hồ sơ vẫn giữ nguyên. Đây là phân tích mã nguồn và HW02, chưa phải kết quả chạy.
~~~~

## INT-0002 — Chuyển ca hồ sơ HW02

Sinh kịch bản · FR-04 · 2026-12-12T13:35:55.2398332Z

### Yêu cầu nguyên văn

~~~~text
Từ phân tích INT-0001, viết riêng nhóm FR-04 vào tests/profile.spec.ts và test-data/profile.json với >=12 ca UI, nguồn EXE chính xác, tên tiếng Việt. Fixture chung import { test, expect } from './fixtures', gồm page đã có phiên khách hàng, account có email, name, phone, shipping_address. URL tương đối /profile. Tránh quy kết lỗi biên khác khi phản hồi chỉ nêu điện thoại. Tách các nhóm UI chỉ đọc, kiểm tra số, biên tên/địa chỉ thành spec riêng nếu có ích. Giữ mã dễ kiểm duyệt, không commit. Lưu nguyên bản script sinh ra vào ai-audit/raw/INT-0002/ và trả lời cuối ngắn gọn.
~~~~

### Phản hồi nguyên văn

~~~~text
Đã viết 13 ca A01–A13, ánh xạ tới FR-04/EXE-01–13, trong `tests/profile.spec.ts` và `test-data/profile.json`. Bản gốc nằm tại `ai-audit/raw/INT-0002/`. JSON đã đọc thành công. Các ca chưa được chạy trên trình duyệt.
~~~~

### Tệp gốc `profile.json`

~~~~text
[
  {
    "id": "A01",
    "source": "EXE-01",
    "title": "Email của tài khoản đang đăng nhập bị khóa",
    "oracle": "khoa-email",
    "rationale": "FR-04. Chuyển phần email của EXE-01."
  },
  {
    "id": "A02",
    "source": "EXE-02",
    "title": "Lưu số điện thoại 10 chữ số bắt đầu bằng 0",
    "oracle": "luu",
    "rationale": "FR-04 quy định biên dưới 10 chữ số.",
    "name": "Nguyễn Văn A",
    "phone": "0912345678",
    "address": "123 Lê Lợi",
    "feedback": "thành công"
  },
  {
    "id": "A03",
    "source": "EXE-03",
    "title": "Lưu số điện thoại 11 chữ số bắt đầu bằng 0",
    "oracle": "luu",
    "rationale": "FR-04 quy định biên trên 11 chữ số.",
    "name": "Trần Thị B",
    "phone": "01234567890",
    "address": "456 Nguyễn Huệ",
    "feedback": "thành công"
  },
  {
    "id": "A04",
    "source": "EXE-04",
    "title": "Lưu tên và địa chỉ dài một ký tự",
    "oracle": "luu",
    "rationale": "Biên một ký tự lấy từ HW02. Lỗi điện thoại có thể chặn việc đánh giá biên.",
    "name": "A",
    "phone": "0912345678",
    "address": "1",
    "feedback": "thành công"
  },
  {
    "id": "A05",
    "source": "EXE-05",
    "title": "Lưu tên và địa chỉ dài 255 ký tự",
    "oracle": "luu",
    "rationale": "Biên 255 lấy từ HW02. Chỉ đánh giá được độ dài nếu biểu mẫu vượt qua bước kiểm tra điện thoại.",
    "name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    "phone": "0912345678",
    "address": "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
    "feedback": "thành công"
  },
  {
    "id": "A06",
    "source": "EXE-06",
    "title": "Chặn lưu khi để trống họ tên",
    "oracle": "thieu-ten",
    "rationale": "Chuyển phần từ chối cập nhật của EXE-06 theo HW02.",
    "name": "",
    "phone": "0912345678",
    "address": "123 Lê Lợi"
  },
  {
    "id": "A07",
    "source": "EXE-07",
    "title": "Báo thiếu địa chỉ khi bỏ trống",
    "oracle": "tu-choi",
    "rationale": "HW02 giả định địa chỉ bắt buộc. Phản hồi riêng về điện thoại khiến quy tắc địa chỉ chưa thể kết luận.",
    "name": "Nguyễn Văn A",
    "phone": "0912345678",
    "address": "",
    "feedback": "địa chỉ"
  },
  {
    "id": "A08",
    "source": "EXE-08",
    "title": "Chặn lưu tên và địa chỉ dài 256 ký tự",
    "oracle": "tu-choi",
    "rationale": "HW02 giả định giới hạn 255 ký tự. Nếu chỉ nhận lỗi điện thoại thì nguyên nhân độ dài chưa được quan sát.",
    "name": "AAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAAA",
    "phone": "0912345678",
    "address": "BBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBBB",
    "feedback": "dài|255|ký tự"
  },
  {
    "id": "A09",
    "source": "EXE-09",
    "title": "Chặn lưu khi bỏ trống điện thoại",
    "oracle": "tu-choi",
    "rationale": "HW02 giả định điện thoại bắt buộc.",
    "name": "Nguyễn Văn A",
    "phone": "",
    "address": "123 Lê Lợi",
    "feedback": "điện thoại"
  },
  {
    "id": "A10",
    "source": "EXE-10",
    "title": "Từ chối số điện thoại 9 chữ số",
    "oracle": "tu-choi",
    "rationale": "FR-04 yêu cầu ít nhất 10 chữ số.",
    "name": "Nguyễn Văn A",
    "phone": "091234567",
    "address": "123 Lê Lợi",
    "feedback": "điện thoại"
  },
  {
    "id": "A11",
    "source": "EXE-11",
    "title": "Từ chối số điện thoại 12 chữ số",
    "oracle": "tu-choi",
    "rationale": "FR-04 yêu cầu tối đa 11 chữ số.",
    "name": "Nguyễn Văn A",
    "phone": "012345678901",
    "address": "123 Lê Lợi",
    "feedback": "điện thoại"
  },
  {
    "id": "A12",
    "source": "EXE-12",
    "title": "Từ chối số điện thoại bắt đầu bằng 1",
    "oracle": "tu-choi",
    "rationale": "FR-04 yêu cầu tiền tố 0.",
    "name": "Nguyễn Văn A",
    "phone": "1912345678",
    "address": "123 Lê Lợi",
    "feedback": "điện thoại"
  },
  {
    "id": "A13",
    "source": "EXE-13",
    "title": "Từ chối số điện thoại lẫn chữ cái",
    "oracle": "tu-choi",
    "rationale": "FR-04 chỉ cho phép chữ số.",
    "name": "Nguyễn Văn A",
    "phone": "091234567a",
    "address": "123 Lê Lợi",
    "feedback": "điện thoại"
  }
]
~~~~

### Tệp gốc `profile.spec.ts`

~~~~text
import { test, expect } from './fixtures';
import cases from '../test-data/profile.json';

for (const ca of cases) {
  test(`${ca.id} · ${ca.title}`, async ({ page, account }, thongTin) => {
    await page.goto('/profile');
    const luu = page.getByRole('button', { name: 'Cập nhật', exact: true });
    const mau = page.locator('form').filter({ has: luu });
    const email = mau.locator('div').filter({ has: page.getByText('Email (Không đổi)', { exact: true }) }).getByRole('textbox');
    const ten = mau.locator('div').filter({ has: page.getByText('Họ Tên', { exact: true }) }).getByRole('textbox');
    const dienThoai = mau.getByPlaceholder('VD: 0912345678');
    const diaChi = mau.getByPlaceholder('Nhập địa chỉ của bạn');
    await expect(email).toHaveValue(account.email);
    if (ca.oracle === 'khoa-email') {
      await expect(email).toBeDisabled();
      return;
    }
    const truoc = {
      ten: await ten.inputValue(),
      sdt: await dienThoai.inputValue(),
      diaChi: await diaChi.inputValue(),
    };
    await ten.fill(ca.name!);
    await dienThoai.fill(ca.phone!);
    await diaChi.fill(ca.address!);

    if (ca.oracle === 'thieu-ten') {
      await luu.click();
      await expect(ten).toBeFocused();
      expect(await ten.evaluate((o: HTMLInputElement) => o.validity.valueMissing)).toBe(true);
    } else {
      // Đóng hộp thoại ngay trong listener để thao tác bấm có thể kết thúc.
      const phanHoi = new Promise<string>((resolve) => {
        page.once('dialog', async hop => {
          const noiDung = hop.message();
          await hop.accept();
          resolve(noiDung);
        });
      });
      await luu.click();
      const ketQua = await phanHoi;
      await thongTin.attach('Thông tin phản hồi', { body: ketQua, contentType: 'text/plain;charset=utf-8' });
      expect.soft(ketQua, ca.rationale).toMatch(new RegExp(ca.feedback!, 'iu'));
    }
    await page.reload();
    await expect(email).toHaveValue(account.email);
    const hopLe = ca.oracle === 'luu';
    await expect.soft(ten).toHaveValue(hopLe ? ca.name! : truoc.ten);
    await expect.soft(dienThoai).toHaveValue(hopLe ? ca.phone! : truoc.sdt);
    await expect.soft(diaChi).toHaveValue(hopLe ? ca.address! : truoc.diaChi);
  });
}
~~~~

## INT-0003 — Kiểm tra tóm tắt thanh toán

Sinh kịch bản · FR-08 · 2026-12-12T13:37:40.1633357Z

### Yêu cầu nguyên văn

~~~~text
Ở FR-08, hãy viết nhóm ca kiểm tra tóm tắt giỏ bằng UI trước khi đặt hàng (tổng chỉ đọc, danh sách hai sản phẩm và thành tiền, biên số lượng x2, tiêu đề h1, địa chỉ mặc định hoặc trường địa chỉ). Dùng .work/FR08_Domain_Testing_Report.md và đặc tả, ghi nguồn theo từng ca, ID B01–B05. Tạo tests/checkout-summary.spec.ts, test-data/checkout-summary.json. Dùng helper từ './cart' do Main viết: openCheckout(page, items) nhận mảng {name:string,price:number,quantity:number}, vào trang qua nút giỏ; các giá trị fixture trong JSON. Page đã đăng nhập. Không thử sửa giá hay API. Lưu bản gốc trong ai-audit/raw/INT-0003/. Kiểm tra giúp việc phủ h1/tổng có thể trùng nguồn như thế nào. Trả lời bằng tiếng Việt.
~~~~

### Phản hồi nguyên văn

~~~~text
Đã viết B01–B05 trong `tests/checkout-summary.spec.ts` và `test-data/checkout-summary.json`, lưu bản gốc tại `ai-audit/raw/INT-0003/`. B01 và B04 kiểm tra hai kỳ vọng của cùng EXE-01. Năm ca có ba mã EXE nguồn độc lập và một ca bổ sung từ phân tích biên. B05 dùng kỳ vọng của HW02, cần đối chiếu trước khi ghi lỗi sản phẩm. JSON đã đọc thành công, các ca chưa chạy trên trình duyệt.
~~~~

### Tệp gốc `checkout-summary.json`

~~~~text
[
  {
    "id": "B01",
    "title": "Tổng tiền từ giỏ hiển thị bằng đồng và chỉ đọc",
    "source": "EXE-01",
    "rationale": "Phần tổng tiền của EXE-01 theo FR-08 và FR-21.",
    "oracle": "tong-chi-doc",
    "items": [
      {
        "name": "iPhone 15 Pro Max",
        "price": 30000000,
        "quantity": 1
      }
    ],
    "total": 30000000
  },
  {
    "id": "B02",
    "title": "Liệt kê đúng hai sản phẩm cùng số lượng và thành tiền",
    "source": "EXE-02",
    "rationale": "FR-08 yêu cầu hiển thị đủ sản phẩm đặt mua. EXE-02 nêu số lượng và thành tiền.",
    "oracle": "danh-sach",
    "items": [
      {
        "name": "iPhone 15 Pro Max",
        "price": 30000000,
        "quantity": 1
      },
      {
        "name": "Tai nghe AirPods Pro 2",
        "price": 6000000,
        "quantity": 1
      }
    ],
    "total": 36000000
  },
  {
    "id": "B03",
    "title": "Tính tổng khi một dòng hàng có số lượng hai",
    "source": "Bổ sung",
    "rationale": "Bảng BVA của HW02 phân tích số lượng tại Min+1. FR-08 quy định tự tính tổng từ giỏ.",
    "oracle": "so-luong",
    "items": [
      {
        "name": "Tai nghe AirPods Pro 2",
        "price": 6000000,
        "quantity": 2
      }
    ],
    "total": 12000000
  },
  {
    "id": "B04",
    "title": "Trang xác nhận có đúng một tiêu đề cấp một mô tả việc đặt hàng",
    "source": "EXE-01",
    "rationale": "Phần tiêu đề của EXE-01 theo FR-21; không tính thành nguồn HW02 riêng.",
    "oracle": "tieu-de",
    "items": [
      {
        "name": "iPhone 15 Pro Max",
        "price": 30000000,
        "quantity": 1
      }
    ]
  },
  {
    "id": "B05",
    "title": "Khách xem địa chỉ mặc định hoặc nhập địa chỉ giao hàng khi xác nhận",
    "source": "EXE-03",
    "rationale": "Kỳ vọng giao diện của HW02; FR-04 mô tả địa chỉ mặc định, FR-08 chưa xác định rõ cách hiển thị địa chỉ ở Checkout.",
    "oracle": "dia-chi",
    "items": [
      {
        "name": "Tai nghe AirPods Pro 2",
        "price": 6000000,
        "quantity": 1
      }
    ]
  }
]
~~~~

### Tệp gốc `checkout-summary.spec.ts`

~~~~text
import { test, expect } from './fixtures';
import { openCheckout } from './cart';
import cases from '../test-data/checkout-summary.json';

// Chấp nhận cách phân nhóm hàng nghìn theo ngôn ngữ trình duyệt.
function tien(giaTri: number) {
  const nhom = giaTri.toLocaleString('en-US').split(',');
  return nhom.join('[.,\\s]') + '\\s*₫';
}

for (const ca of cases) {
  test(`${ca.id} · ${ca.title}`, async ({ page, account }) => {
    await openCheckout(page, ca.items);
    const noiDung = page.getByRole('main');
    await expect(noiDung.getByRole('button', { name: 'Xác Nhận Thanh Toán' })).toBeVisible();

    if (ca.oracle === 'tieu-de') {
      const tieuDe = page.getByRole('heading', { level: 1 });
      await expect(tieuDe).toHaveCount(1);
      await expect(tieuDe).toContainText(/đặt hàng|đơn hàng|thanh toán/i);
      return;
    }
    if (ca.oracle === 'dia-chi') {
      const truong = noiDung.getByRole('textbox', { name: /địa chỉ/i })
        .or(noiDung.getByPlaceholder(/địa chỉ/i));
      const macDinh = noiDung.getByText(account.shipping_address, { exact: false });
      await expect(truong.or(macDinh).first(), ca.rationale).toBeVisible();
      return;
    }
    const tong = noiDung.getByText(/^Tổng thanh toán:/i);
    await expect(tong).toContainText(new RegExp(tien(ca.total!) + '$'));
    if (ca.oracle === 'tong-chi-doc') {
      const oNhapTong = noiDung.getByRole('spinbutton');
      if (await oNhapTong.count()) await expect(oNhapTong).not.toBeEditable();
      return;
    }
    const danhSach = noiDung.getByRole('list').getByRole('listitem');
    await expect(danhSach).toHaveCount(ca.items.length);
    for (const hang of ca.items) {
      const dong = danhSach.filter({ hasText: hang.name });
      await expect(dong).toHaveCount(1);
      await expect(dong).toContainText(new RegExp('x\\s*' + hang.quantity + '\\b'));
      await expect(dong).toContainText(new RegExp(tien(hang.quantity * hang.price) + '$'));
    }
  });
}
~~~~

## INT-0004 — Giá trị biên mã giảm giá

Sinh kịch bản · FR-17 · 2026-12-12T13:38:56.3394706Z

### Yêu cầu nguyên văn

~~~~text
Với FR-17, đối chiếu docs/ui-coupons.txt, .sut/README.md và .work/FR17_Domain_Testing_Report.md. Viết nhóm tạo, xem, xóa và dữ liệu biên bằng adminPage, couponCode trong './fixtures'. Mục tiêu tối thiểu 12 ca UI riêng, ID C01 trở đi, gồm ca trùng mã và giữ nguyên bản ghi, biên giá trị, ngưỡng và lượt, trường bắt buộc. Không kiểm thử vượt quyền, không gửi API. Mọi input và kỳ vọng thay đổi theo ca ở test-data/coupons.json. Chờ kết quả submit trước khi xác nhận không có bản ghi; quan sát phản hồi UI/validity hoặc kết quả POST thụ động. Giữ ảnh bằng testInfo.attach nếu adminPage lỗi (fixture đóng riêng). Lưu tests/coupons.spec.ts và bản gốc trong ai-audit/raw/INT-0004/. Cho biết FR-17 có thật sự yêu cầu Update và giới hạn phần trăm không.
~~~~

### Phản hồi nguyên văn

~~~~text
Đã viết 12 ca C01–C12 trong `tests/coupons.spec.ts` và `test-data/coupons.json`. Playwright đã liệt kê đủ 12 ca trên Chromium. Bản gốc nằm ở `ai-audit/raw/INT-0004/`.

FR-17 nêu ba thao tác thêm, xem, xóa. Phần mô tả chỉ yêu cầu giá trị giảm dương. Giới hạn 100% của C07 đến từ HW02/EXE-10, nên kết quả của ca này cần được phân loại riêng. C04 kiểm tra cả trạng thái phản hồi khi trùng mã theo HW02 và nội dung bản ghi ban đầu sau khi tải lại.
~~~~

### Tệp gốc `coupons.json`

~~~~text
[
  {
    "id": "C01",
    "title": "Tạo mã phần trăm và đọc lại đủ thông tin",
    "source": "EXE-01",
    "oracle": "tao",
    "type": "percent",
    "value": "20",
    "min": "200000",
    "uses": "1",
    "date": "2099-12-31"
  },
  {
    "id": "C02",
    "title": "Tạo mã cố định cho đơn tối thiểu bằng không",
    "source": "EXE-02",
    "oracle": "tao",
    "type": "fixed",
    "value": "50000",
    "min": "0",
    "uses": "3",
    "date": "2099-12-31"
  },
  {
    "id": "C03",
    "title": "Xóa mã vừa tạo và kiểm tra sau tải lại",
    "source": "EXE-03",
    "oracle": "xoa",
    "type": "fixed",
    "value": "50000",
    "min": "0",
    "uses": "1",
    "date": "2099-12-31"
  },
  {
    "id": "C04",
    "title": "Từ chối mã trùng và giữ nguyên bản ghi ban đầu",
    "source": "EXE-07",
    "oracle": "trung",
    "type": "percent",
    "value": "20",
    "min": "200000",
    "uses": "1",
    "date": "2099-12-31",
    "secondValue": "35",
    "errorStatuses": [
      400,
      409
    ]
  },
  {
    "id": "C05",
    "title": "Từ chối giá trị giảm bằng không",
    "source": "EXE-08",
    "oracle": "tu-choi",
    "type": "fixed",
    "value": "0",
    "min": "100000",
    "uses": "1",
    "date": "2099-12-31"
  },
  {
    "id": "C06",
    "title": "Từ chối giá trị giảm âm",
    "source": "EXE-09",
    "oracle": "tu-choi",
    "type": "fixed",
    "value": "-50000",
    "min": "100000",
    "uses": "1",
    "date": "2099-12-31"
  },
  {
    "id": "C07",
    "title": "Từ chối mức giảm 150 phần trăm theo thiết kế HW02",
    "source": "EXE-10",
    "oracle": "tu-choi",
    "type": "percent",
    "value": "150",
    "min": "100000",
    "uses": "1",
    "date": "2099-12-31"
  },
  {
    "id": "C08",
    "title": "Từ chối giá trị đơn tối thiểu âm",
    "source": "EXE-11",
    "oracle": "tu-choi",
    "type": "fixed",
    "value": "20000",
    "min": "-10000",
    "uses": "1",
    "date": "2099-12-31"
  },
  {
    "id": "C09",
    "title": "Từ chối giới hạn không lượt mỗi người",
    "source": "EXE-12",
    "oracle": "tu-choi",
    "type": "fixed",
    "value": "30000",
    "min": "0",
    "uses": "0",
    "date": "2099-12-31"
  },
  {
    "id": "C10",
    "title": "Chặn tạo khi thiếu mã",
    "source": "Bổ sung",
    "oracle": "trong-ma",
    "type": "percent",
    "value": "10",
    "min": "0",
    "uses": "1",
    "date": "2099-12-31"
  },
  {
    "id": "C11",
    "title": "Chặn tạo khi thiếu giá trị giảm",
    "source": "Bổ sung",
    "oracle": "tu-choi",
    "type": "percent",
    "value": "",
    "min": "0",
    "uses": "1",
    "date": "2099-12-31"
  },
  {
    "id": "C12",
    "title": "Chặn tạo khi thiếu ngày hết hạn",
    "source": "Bổ sung",
    "oracle": "tu-choi",
    "type": "percent",
    "value": "10",
    "min": "0",
    "uses": "1",
    "date": ""
  }
]
~~~~

### Tệp gốc `coupons.spec.ts`

~~~~text
import type { Page, Locator } from '@playwright/test';
import { test, expect } from './fixtures';
import cases from '../test-data/coupons.json';

type Ca = typeof cases[number];

function dongMa(page: Page, ma: string) {
  return page.getByRole('row').filter({ has: page.getByRole('cell', { name: ma, exact: true }) });
}

async function nhap(page: Page, ma: string, ca: Ca, giaTri = ca.value) {
  const mau = page.locator('form').filter({ has: page.getByRole('button', { name: 'Tạo mã' }) });
  await mau.getByPlaceholder('Mã coupon', { exact: false }).fill(ma);
  await mau.getByRole('combobox').selectOption(ca.type);
  await mau.getByPlaceholder(/Giá trị %|Số tiền/).fill(giaTri);
  await mau.getByPlaceholder(/Đơn tối thiểu/).fill(ca.min);
  await mau.getByPlaceholder('Ngày hết hạn').fill(ca.date);
  await mau.getByPlaceholder(/Số lần dùng tối đa/).fill(ca.uses);
  return mau;
}

async function gui(page: Page, mau: Locator) {
  const nut = mau.getByRole('button', { name: 'Tạo mã' });
  const khongHopLe = mau.locator('input:invalid');
  if (await khongHopLe.count()) {
    await nut.click();
    await expect(khongHopLe.first()).toBeFocused();
    return { html: true, status: 0 };
  }
  const [phanHoi] = await Promise.all([
    page.waitForResponse(r => r.request().method() === 'POST' && new URL(r.url()).pathname === '/api/admin/coupons'),
    nut.click(),
  ]);
  return { html: false, status: phanHoi.status() };
}

async function docLai(page: Page) {
  // Chờ một hàng dữ liệu của danh mục seed để tránh đọc bảng rỗng lúc React đang nạp.
  await page.reload();
  await page.getByText('Mã Giảm Giá', { exact: true }).click();
  await expect(page.getByRole('table').getByRole('button', { name: 'Xóa' }).first()).toBeVisible();
}

function tien(giaTri: string) {
  const tachNhom = Number(giaTri).toLocaleString('en-US').split(',').join('[.,\\s]');
  return new RegExp('^' + tachNhom + '\\s*₫$');
}

async function doiChieu(dong: Locator, ca: Ca) {
  await expect(dong).toHaveCount(1);
  const o = dong.getByRole('cell');
  await expect(o.nth(1)).toHaveText(ca.type === 'percent' ? 'Phần trăm' : 'Cố định');
  await expect(o.nth(2)).toHaveText(ca.type === 'percent' ? ca.value + '%' : tien(ca.value));
  await expect(o.nth(3)).toHaveText(tien(ca.min));
  await expect(o.nth(4)).toHaveText(ca.date);
  await expect(o.nth(5)).toHaveText(ca.uses + ' lần');
}

for (const ca of cases) {
  test(`${ca.id} · ${ca.title}`, async ({ adminPage: page, couponCode }, thongTin) => {
    try {
      const dong = dongMa(page, couponCode);
      const mau = await nhap(page, ca.oracle === 'trong-ma' ? '' : couponCode, ca);
      const ketQua = await gui(page, mau);
      if (ca.oracle === 'tu-choi' || ca.oracle === 'trong-ma') {
        if (ca.oracle === 'trong-ma') {
          expect(ketQua.html, 'Trình duyệt yêu cầu nhập mã trước khi gửi').toBe(true);
          const oMa = mau.getByPlaceholder('Mã coupon', { exact: false });
          expect(await oMa.evaluate((o: HTMLInputElement) => o.validity.valueMissing)).toBe(true);
        }
        await docLai(page);
        await expect(dong, 'Mã bị từ chối không xuất hiện trong danh sách đã nạp lại').toHaveCount(0);
        expect(ketQua.html || (ketQua.status >= 400 && ketQua.status < 500)).toBe(true);
        return;
      }
      expect(ketQua.status).toBeGreaterThanOrEqual(200);
      expect(ketQua.status).toBeLessThan(300);
      await expect(dong).toBeVisible();
      if (ca.oracle === 'xoa') {
        await dong.getByRole('button', { name: 'Xóa' }).click();
        await expect(dong).toHaveCount(0);
        await docLai(page);
        await expect(dong).toHaveCount(0);
        return;
      }
      if (ca.oracle === 'trung') {
        await nhap(page, couponCode, ca, ca.secondValue);
        const trung = await gui(page, mau);
        await docLai(page);
        await doiChieu(dong, ca);
        expect(ca.errorStatuses, 'HW02 yêu cầu phản hồi lỗi nhập trùng mã').toContain(trung.status);
        return;
      }
      await docLai(page);
      await doiChieu(dong, ca);
    } catch (loi) {
      await thongTin.attach('Ảnh trang quản trị khi lỗi', { body: await page.screenshot(), contentType: 'image/png' });
      throw loi;
    }
  });
}
~~~~

## INT-0005 — Phân loại thất bại Chromium

Phản biện · FR-04, FR-17 · 2026-12-12T13:43:44.3166414Z

### Yêu cầu nguyên văn

~~~~text
Kết quả Chromium ở reports/execution/FR04/chromium/raw.json và .work/pilot/FR17/chromium/raw.json có nhiều ca đỏ. Hãy phân biệt test oracle, lỗi bị che khuất, một lỗi gây nhiều ca fail và khác biệt validation HTML/HTTP qua các trường hợp A04, A07, C04, C07, C09. Đối chiếu đặc tả với HW02. Việc xác minh trình duyệt thực thi bằng báo cáo gốc khác việc xem --list thế nào? Trả lời ngắn bằng tiếng Việt; không chỉnh file.
~~~~

### Phản hồi nguyên văn

~~~~text
Agent errored: You’ve hit your usage limit. Upgrade to Pro (https://chatgpt.com/explore/pro), visit https://chatgpt.com/settings/usage to purchase more credits or try again at Dec 13th, 2026 1:11 AM.

This agent's turn failed. If you still need this agent, use the available collaboration tools to give it another task.
~~~~

## Đánh giá và quyết định

Hai tác nhân là Codex Main và `/root/ai_automation_assistant`. Agent phụ dùng mô hình kế thừa từ phiên gốc, tên cụ thể của model lúc gửi từng yêu cầu không xuất hiện trong kết quả công cụ. Dấu thời gian UTC lưu trước lúc gọi, tương ứng múi giờ Việt Nam UTC+07:00.

| Lượt | Giai đoạn | Đánh giá của Main | Tệp và căn cứ |
|---|---|---|---|
| INT-0001 | Phân tích hồ sơ và học assertion | Chấp nhận phân biệt quy tắc FR-04 và giả định HW02. Dùng lần tải lại để kiểm tra dữ liệu lưu bền. | A01–A13, `docs/ui-profile.txt`, đặc tả FR-04 |
| INT-0002 | Sinh ca hồ sơ | Cần chỉnh phép đọc bộ giá trị gốc. Dùng fixture đã biết để kiểm tra trang trước khi nhập, rồi đối chiếu toàn bộ hồ sơ sau tải lại. | `tests/profile-case.ts`, `git show a9d792f` |
| INT-0003 | Sinh ca tóm tắt thanh toán | Chấp nhận B01/B04 có chung nguồn HW02 và kiểm tra hai yêu cầu khác nhau. B05 giữ oracle HW02 và có giới hạn căn cứ. | `tests/checkout-summary.spec.ts`, `docs/ui-checkout.txt` |
| INT-0004 | Sinh ca mã giảm giá | Cần bổ sung xác minh trường thực sự chặn submit. Dùng validity của đúng trường và kiểm tra lại danh sách đã tải. | `tests/coupons.spec.ts`, C09–C12, dữ liệu C09–C12 |
| INT-0005 | Phản biện kết quả | Công cụ báo hết lượt trong phiên. Main đối chiếu độc lập mã, log và oracle. | `reports/execution`, `docs/Automation_Review.md` |
