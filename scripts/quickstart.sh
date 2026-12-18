#!/usr/bin/env bash
set -euo pipefail

SKILL_ID="137"
SKILL_SLUG="ads-lazada-sponsored-max"
REPO_URL="https://github.com/vbc-official/ads-lazada-sponsored-max.git"
SCRIPT_DIR="$(cd "$(dirname "${BASH_SOURCE[0]}")" && pwd)"

show_help() {
  cat <<EOF
Usage: bash scripts/quickstart.sh [--info | --inputs | --checklist | --template FILE | --validate FILE | --install DIR]
Skill: [${SKILL_ID}] ${SKILL_SLUG}
EOF
}

show_info() {
  printf 'Skill ID: %s\n' "${SKILL_ID}"
  printf 'Slug:     %s\n' "${SKILL_SLUG}"
  printf 'Repo:     %s\n' "${REPO_URL}"
}

show_inputs() {
  printf 'Required inputs for %s:\n' "${SKILL_SLUG}"
  printf '  - %s: %s\n' "Danh mục SKU & Mục tiêu ROI" "Giá bán, giá vốn, phí sàn LazMall/Thường, mức ROI mục tiêu cho từng nhóm sản phẩm."
  printf '  - %s: %s\n' "Điểm nội dung sản phẩm (Content Score)" "Chất lượng ảnh, mô tả, thuộc tính sản phẩm trên Lazada Seller Center."
  printf '  - %s: %s\n' "Lịch sử hiệu suất gian hàng" "Traffic tự nhiên, tỷ lệ chuyển đổi (CR), các từ khóa mang lại doanh thu chính trên Business Advisor."
  printf '  - %s: %s\n' "Ngân sách chiến dịch" "Ngân sách ngày (Daily Budget) và ngân sách dự phòng cho các chiến dịch Mega Campaign."
}

show_checklist() {
  printf 'Verification checklist for %s:\n' "${SKILL_SLUG}"
  printf '%s\n' "1. [ ] Kế hoạch phối hợp Sponsored Discovery, Sponsored Max và Sponsored Affiliate theo từng nhóm SKU."
  printf '%s\n' "2. [ ] Bảng tính ROI mục tiêu và mức hoa hồng Affiliate an toàn theo biên lợi nhuận."
  printf '%s\n' "3. [ ] Danh sách từ khóa trọng tâm và quy trình tối ưu giá thầu hàng tuần."
  printf '%s\n' "4. [ ] Checklist chuẩn bị Content Score, Voucher và ngân sách Boost cho ngày Mega Sale."
}

MODE="${1:---info}"
case "${MODE}" in
  --help|-h) show_help ;;
  --info) show_info ;;
  --inputs) show_inputs ;;
  --checklist) show_checklist ;;
  --template)
    OUT_FILE="${2:-input-template.json}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --template "${OUT_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --template "${OUT_FILE}"; fi
    ;;
  --validate)
    IN_FILE="${2:?Missing input JSON file path}"
    if command -v python >/dev/null 2>&1; then python "${SCRIPT_DIR}/run_skill.py" --validate "${IN_FILE}"; else node "${SCRIPT_DIR}/validate_skill.js" --validate "${IN_FILE}"; fi
    ;;
  --install)
    TARGET_DIR="${2:-.agents/skills/${SKILL_SLUG}}"
    git clone "${REPO_URL}" "${TARGET_DIR}"
    ;;
  *)
    show_help
    exit 1
    ;;
esac
