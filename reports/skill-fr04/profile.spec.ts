// Sinh từ phiếu cấu hình và bộ dữ liệu đã duyệt.
import { test } from "../../tests/fixtures";
import { verifier } from "../../tests/profile-case";
import cases from "../../test-data/profile.json";

for (const ca of cases) {
  test(ca.id + ' · ' + ca.title, async ({ page, account }, info) => {
    await verifier({ page, account }, info, ca);
  });
}
