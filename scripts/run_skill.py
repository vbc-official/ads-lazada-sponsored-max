#!/usr/bin/env python3
"""Python runner and input validator for ads-lazada-sponsored-max."""

import argparse
import json
import sys
from pathlib import Path
from typing import Any, Dict, List

SKILL_SPEC: Dict[str, Any] = json.loads(r"""{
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
}""")


def build_template() -> Dict[str, str]:
    """Create starter JSON keyed by every required field."""
    return {item["field"]: "" for item in SKILL_SPEC["inputsRequired"]}


def validate_payload(payload: Dict[str, Any]) -> Dict[str, Any]:
    """Validate input JSON against required fields."""
    missing: List[str] = []
    present: List[str] = []
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        val = payload.get(field)
        if val is None or (isinstance(val, str) and not val.strip()):
            missing.append(field)
        else:
            present.append(field)
    total = len(SKILL_SPEC["inputsRequired"])
    score = round((len(present) / total) * 100, 1) if total else 100.0
    return {
        "skill": SKILL_SPEC["slug"],
        "ready": len(missing) == 0,
        "readinessPercent": score,
        "presentFields": present,
        "missingFields": missing,
    }


def render_runbook(payload: Dict[str, Any]) -> str:
    """Render structured Markdown runbook from supplied inputs."""
    lines = [
        f"# Runbook: [{SKILL_SPEC['id']}] {SKILL_SPEC['title']}",
        f"- Category: {SKILL_SPEC['category']}",
        "",
        "## Provided Inputs",
    ]
    for item in SKILL_SPEC["inputsRequired"]:
        field = item["field"]
        lines.append(f"- **{field}**: {payload.get(field, '<missing>')}")
    lines.append("")
    lines.append("## Workflow Steps")
    for idx, step in enumerate(SKILL_SPEC["workflowSteps"], start=1):
        lines.append(f"{idx}. **{step['stepTitle']}**")
        for act in step["actions"]:
            lines.append(f"   - {act}")
    lines.append("")
    lines.append("## Checklist")
    for chk in SKILL_SPEC["checklist"]:
        lines.append(f"- [ ] {chk}")
    return "\n".join(lines)


def main() -> int:
    parser = argparse.ArgumentParser(description=f"Runner for {SKILL_SPEC['slug']}")
    parser.add_argument("--info", action="store_true")
    parser.add_argument("--checklist", action="store_true")
    parser.add_argument("--template", metavar="FILE")
    parser.add_argument("--validate", metavar="FILE")
    parser.add_argument("--runbook", metavar="FILE")
    args = parser.parse_args()

    if args.template:
        out_path = Path(args.template)
        out_path.write_text(json.dumps(build_template(), indent=2, ensure_ascii=False) + "\n", encoding="utf-8")
        print(f"Wrote starter input template to {out_path}")
        return 0
    if args.validate:
        data = json.loads(Path(args.validate).read_text(encoding="utf-8"))
        report = validate_payload(data)
        print(json.dumps(report, indent=2, ensure_ascii=False))
        return 0 if report["ready"] else 2
    if args.runbook:
        data = json.loads(Path(args.runbook).read_text(encoding="utf-8"))
        print(render_runbook(data))
        return 0
    if args.checklist:
        for idx, chk in enumerate(SKILL_SPEC["checklist"], start=1):
            print(f"{idx}. [ ] {chk}")
        return 0

    print(json.dumps({
        "id": SKILL_SPEC["id"],
        "slug": SKILL_SPEC["slug"],
        "title": SKILL_SPEC["title"],
        "category": SKILL_SPEC["category"],
        "requiredInputCount": len(SKILL_SPEC["inputsRequired"]),
        "workflowStepCount": len(SKILL_SPEC["workflowSteps"]),
    }, indent=2, ensure_ascii=False))
    return 0


if __name__ == "__main__":
    sys.exit(main())
