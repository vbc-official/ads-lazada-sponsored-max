import fs from "node:fs";
import path from "node:path";

export interface SkillInputSpec {
  field: string;
  detail: string;
}

export interface WorkflowStepSpec {
  stepTitle: string;
  actions: string[];
}

export interface SkillSpecification {
  id: string;
  slug: string;
  title: string;
  description: string;
  category: string;
  language: string;
  inputsRequired: SkillInputSpec[];
  workflowSteps: WorkflowStepSpec[];
  rules: string[];
  pitfalls: string[];
  checklist: string[];
}

export interface ValidationSummary {
  slug: string;
  ready: boolean;
  readinessPercent: number;
  presentFields: string[];
  missingFields: string[];
}

export const SKILL_SPEC: SkillSpecification = {
  "id": "137",
  "slug": "ads-lazada-sponsored-max",
  "title": "Tối ưu Lazada Sponsored Solutions và đấu thầu từ khóa",
  "description": "Hướng dẫn vận hành bộ giải pháp Lazada Sponsored Solutions (Sponsored Discovery, Sponsored Search, Sponsored Affiliate, Sponsored Max) giúp tăng hiển thị sản phẩm, tối ưu ROI và mở rộng doanh số bền vững.",
  "category": "Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)",
  "language": "vi",
  "nd30Compliant": false,
  "inputsRequired": [
    {
      "field": "Danh mục SKU & Mục tiêu ROI",
      "detail": "Giá bán, giá vốn, phí sàn LazMall/Thường, mức ROI mục tiêu cho từng nhóm sản phẩm."
    },
    {
      "field": "Điểm nội dung sản phẩm (Content Score)",
      "detail": "Chất lượng ảnh, mô tả, thuộc tính sản phẩm trên Lazada Seller Center."
    },
    {
      "field": "Lịch sử hiệu suất gian hàng",
      "detail": "Traffic tự nhiên, tỷ lệ chuyển đổi (CR), các từ khóa mang lại doanh thu chính trên Business Advisor."
    },
    {
      "field": "Ngân sách chiến dịch",
      "detail": "Ngân sách ngày (Daily Budget) và ngân sách dự phòng cho các chiến dịch Mega Campaign."
    }
  ],
  "workflowSteps": [
    {
      "stepTitle": "Kiểm tra Content Score và điều kiện sẵn sàng của SKU",
      "actions": [
        "Đảm bảo các SKU chạy Ads đạt Content Score >= 80/100, có ảnh nền sạch/rõ ưu đãi, tiêu đề chứa từ khóa chính và có đánh giá tích cực.",
        "Cài đặt sẵn Mã giảm giá tích lũy/Voucher Shop và Flexi Combo để nâng cao tỷ lệ chuyển đổi khi khách bấm vào từ quảng cáo."
      ]
    },
    {
      "stepTitle": "Cấu trúc chiến dịch Sponsored Discovery (Tìm kiếm & Gợi ý)",
      "actions": [
        "Chọn chế độ Thủ công (Manual) cho các SKU Hero để kiểm soát chặt danh sách từ khóa tìm kiếm và vị trí Gợi ý (Recommendations).",
        "Sử dụng dữ liệu từ Business Advisor để đưa các từ khóa đang có CR cao vào chiến dịch, đặt giá thầu khởi điểm bằng 80%-100% giá gợi ý."
      ]
    },
    {
      "stepTitle": "Triển khai Sponsored Max và Sponsored Affiliate bổ trợ",
      "actions": [
        "Dùng Sponsored Max (chế độ Automated ROI) cho nhóm sản phẩm đa dạng hoặc khi thiếu nhân lực tối ưu từ khóa thủ công hàng ngày.",
        "Bật Sponsored Affiliate với mức hoa hồng cộng thêm hợp lý (3%-8% tùy ngành) để thu hút mạng lưới publisher/KOL bên ngoài kéo đơn theo mô hình trả phí khi có đơn thành công (CPA)."
      ]
    },
    {
      "stepTitle": "Tối ưu từ khóa và ngân sách theo chu kỳ tuần",
      "actions": [
        "Theo dõi báo cáo Sponsored Discovery mỗi 7 ngày: tăng thầu 10%-15% cho từ khóa có ROI vượt mục tiêu; tạm dừng từ khóa tốn tiền không ra đơn.",
        "Sử dụng tính năng Boost trong ngày chiến dịch lớn (Mega Campaign) để không bị mất hiển thị ở khung giờ vàng (0h-2h, 12h-14h, 20h-24h)."
      ]
    },
    {
      "stepTitle": "Đối soát tổng hiệu quả Ads và Organic Lift",
      "actions": [
        "Đánh giá tác động của Sponsored Solutions lên tổng GMV toàn shop (Total Store Revenue) trên Business Advisor thay vì chỉ nhìn GMV trực tiếp từ Ads.",
        "Điều chỉnh phân bổ ngân sách giữa Discovery, Max và Affiliate theo tỷ trọng đóng góp lợi nhuận ròng."
      ]
    }
  ],
  "rules": [
    "ROI Lazada Ads = Doanh thu từ quảng cáo / Chi phí quảng cáo (Cần đối chiếu với ROI hòa vốn sau phí sàn & voucher).",
    "Phân bổ ngân sách tham khảo: 60% Sponsored Discovery (Manual Hero SKUs) - 25% Sponsored Max - 15% Sponsored Affiliate.",
    "Ngưỡng tối ưu Content Score sản phẩm trước khi chạy Ads: >= 80 điểm trên Lazada Seller Center."
  ],
  "pitfalls": [
    "Chạy song song Sponsored Discovery và Sponsored Max cho cùng một SKU với mục tiêu xung đột nhau.",
    "Đặt hoa hồng Sponsored Affiliate quá thấp (< 2%) khiến publisher không mặn mà đẩy link sản phẩm.",
    "Không chuẩn bị voucher và tồn kho trước ngày Mega Campaign, dẫn đến tốn tiền click nhưng khách thoát ra vì giá kém hấp dẫn."
  ],
  "checklist": [
    "Kế hoạch phối hợp Sponsored Discovery, Sponsored Max và Sponsored Affiliate theo từng nhóm SKU.",
    "Bảng tính ROI mục tiêu và mức hoa hồng Affiliate an toàn theo biên lợi nhuận.",
    "Danh sách từ khóa trọng tâm và quy trình tối ưu giá thầu hàng tuần.",
    "Checklist chuẩn bị Content Score, Voucher và ngân sách Boost cho ngày Mega Sale."
  ]
};

export function createInputTemplate(): Record<string, string> {
  const template: Record<string, string> = {};
  for (const item of SKILL_SPEC.inputsRequired) {
    template[item.field] = "";
  }
  return template;
}

export function validateSkillInput(payload: Record<string, unknown>): ValidationSummary {
  const presentFields: string[] = [];
  const missingFields: string[] = [];
  for (const item of SKILL_SPEC.inputsRequired) {
    const raw = payload[item.field];
    const hasValue = raw !== undefined && raw !== null && String(raw).trim().length > 0;
    if (hasValue) presentFields.push(item.field);
    else missingFields.push(item.field);
  }
  const total = SKILL_SPEC.inputsRequired.length;
  const readinessPercent = total > 0 ? Math.round((presentFields.length / total) * 1000) / 10 : 100;
  return { slug: SKILL_SPEC.slug, ready: missingFields.length === 0, readinessPercent, presentFields, missingFields };
}

export function buildDetailedAuditReport(payload: Record<string, unknown>): string {
  const summary = validateSkillInput(payload);
  const lines: string[] = [
    `# Audit Report: [${SKILL_SPEC.id}] ${SKILL_SPEC.title}`,
    `- Ready: ${summary.ready}`,
    `- Readiness: ${summary.readinessPercent}%`,
    `- Missing: ${summary.missingFields.join(", ") || "None"}`,
    "",
    "## Workflow Steps",
  ];
  SKILL_SPEC.workflowSteps.forEach((step, idx) => {
    lines.push(`${idx + 1}. **${step.stepTitle}**`);
    step.actions.forEach((a) => lines.push(`   - ${a}`));
  });
  lines.push("", "## Guardrails");
  SKILL_SPEC.rules.forEach((r) => lines.push(`- ${r}`));
  return lines.join("\n");
}

function runCli(): void {
  const args = process.argv.slice(2);
  if (args.includes("--checklist")) {
    console.log(SKILL_SPEC.checklist.map((item, idx) => `${idx + 1}. [ ] ${item}`).join("\n"));
    return;
  }
  const tplIdx = args.indexOf("--template");
  if (tplIdx !== -1 && args[tplIdx + 1]) {
    const outPath = path.resolve(args[tplIdx + 1]);
    fs.writeFileSync(outPath, JSON.stringify(createInputTemplate(), null, 2) + "\n", "utf8");
    console.log("Wrote template:", outPath);
    return;
  }
  const valIdx = args.indexOf("--validate");
  if (valIdx !== -1 && args[valIdx + 1]) {
    const parsed = JSON.parse(fs.readFileSync(path.resolve(args[valIdx + 1]), "utf8")) as Record<string, unknown>;
    const result = validateSkillInput(parsed);
    console.log(JSON.stringify(result, null, 2));
    if (!result.ready) process.exitCode = 2;
    return;
  }
  console.log(JSON.stringify({
    id: SKILL_SPEC.id,
    slug: SKILL_SPEC.slug,
    title: SKILL_SPEC.title,
    category: SKILL_SPEC.category,
    inputs: SKILL_SPEC.inputsRequired.map((x) => x.field),
  }, null, 2));
}

if (process.argv[1] && process.argv[1].endsWith("skill_runner.ts")) {
  runCli();
}
