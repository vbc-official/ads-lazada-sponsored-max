# Tối ưu Lazada Sponsored Solutions và đấu thầu từ khóa

> **Nhóm chuyên môn:** Quảng cáo Trả phí Đa kênh (Paid Ads & Growth) | **Kho độc lập:** `vbc-official/ads-lazada-sponsored-max` | **Giấy phép:** MIT

Hướng dẫn vận hành bộ giải pháp Lazada Sponsored Solutions (Sponsored Discovery, Sponsored Search, Sponsored Affiliate, Sponsored Max) giúp tăng hiển thị sản phẩm, tối ưu ROI và mở rộng doanh số bền vững.

---

## 1. Chức năng cốt lõi của Skill

Skill này giúp AI Agent và người dùng thực hiện trọn vẹn nghiệp vụ **Tối ưu Lazada Sponsored Solutions và đấu thầu từ khóa** theo quy trình chuẩn hóa:
1. **Kiểm tra & thu thập đủ đầu vào bắt buộc:** Tự động rà soát 4 trường dữ liệu đầu vào trước khi xử lý.
2. **Thực thi theo quy trình 5 bước chuẩn:** Dẫn dắt từng bước từ phân tích điều kiện, áp dụng căn cứ pháp lý đến hoàn thiện hồ sơ/kết quả đầu ra.
3. **Kiểm soát rủi ro & nghiệm thu:** Áp dụng các quy tắc kiểm soát bắt buộc, cảnh báo lỗi thường gặp và xuất checklist nghiệm thu 4 điểm.

## 2. Khi nào kích hoạt & Câu lệnh gọi mẫu

- Gian hàng Lazada cần tăng trưởng lưu lượng truy cập (Traffic) và doanh số cho sản phẩm chủ lực hoặc mùa siêu sale (Birthday, 9.9, 11.11, 12.12).
- Nhà bán hàng chưa biết cách phối hợp giữa Sponsored Discovery (tìm kiếm & gợi ý), Sponsored Max (tự động tối ưu ROI) và Sponsored Affiliate.
- Chiến dịch Lazada Ads có lượng hiển thị thấp, không tiêu hết ngân sách hoặc ROI thấp hơn kỳ vọng.

**Ví dụ câu lệnh gọi AI Agent (Prompt mẫu):**
- *"Áp dụng skill `ads-lazada-sponsored-max` để thực hiện: Tối ưu Lazada Sponsored Solutions và đấu thầu từ khóa."*
- *"Kiểm tra dữ liệu đầu vào và lập checklist nghiệm thu cho nghiệp vụ Tối ưu Lazada Sponsored Solutions và đấu thầu từ khóa."*
- *"Hướng dẫn chi tiết từng bước và cảnh báo lỗi thường gặp khi làm Tối ưu Lazada Sponsored Solutions và đấu thầu từ khóa."*

## 3. Căn cứ pháp lý & Chuẩn nghiệp vụ

- Hệ thống Lazada Sponsored Solutions trong Lazada Seller Center: Sponsored Discovery, Sponsored Max, Sponsored Affiliate và Sponsored Display.
- Cơ chế đấu giá Lazada Ads kết hợp Điểm liên quan sản phẩm (Product Relevance, CTR, Conversion Rate, Seller Rating) và Giá thầu CPC/CPA.
- Quy định về chất lượng gian hàng Lazada (Order Cancellation Rate, Ship-on-Time, Product Content Score >= 80).

## 4. Dữ liệu đầu vào cần chuẩn bị

| Trường dữ liệu | Mô tả & Yêu cầu cụ thể |
| :--- | :--- |
| **Danh mục SKU & Mục tiêu ROI** | Giá bán, giá vốn, phí sàn LazMall/Thường, mức ROI mục tiêu cho từng nhóm sản phẩm. |
| **Điểm nội dung sản phẩm (Content Score)** | Chất lượng ảnh, mô tả, thuộc tính sản phẩm trên Lazada Seller Center. |
| **Lịch sử hiệu suất gian hàng** | Traffic tự nhiên, tỷ lệ chuyển đổi (CR), các từ khóa mang lại doanh thu chính trên Business Advisor. |
| **Ngân sách chiến dịch** | Ngân sách ngày (Daily Budget) và ngân sách dự phòng cho các chiến dịch Mega Campaign. |

**Mẫu JSON đầu vào (`input.json`):**
```json
{
  "Danh mục SKU & Mục tiêu ROI": "<Giá bán, giá vốn, phí sàn LazMall/Thường, mức RO>",
  "Điểm nội dung sản phẩm (Content Score)": "<Chất lượng ảnh, mô tả, thuộc tính sản phẩm trên >",
  "Lịch sử hiệu suất gian hàng": "<Traffic tự nhiên, tỷ lệ chuyển đổi (CR), các từ >",
  "Ngân sách chiến dịch": "<Ngân sách ngày (Daily Budget) và ngân sách dự ph>"
}
```

## 5. Quy trình thực hiện chi tiết từng bước

### Bước 1: Kiểm tra Content Score và điều kiện sẵn sàng của SKU
  - Đảm bảo các SKU chạy Ads đạt Content Score >= 80/100, có ảnh nền sạch/rõ ưu đãi, tiêu đề chứa từ khóa chính và có đánh giá tích cực.
  - Cài đặt sẵn Mã giảm giá tích lũy/Voucher Shop và Flexi Combo để nâng cao tỷ lệ chuyển đổi khi khách bấm vào từ quảng cáo.

### Bước 2: Cấu trúc chiến dịch Sponsored Discovery (Tìm kiếm & Gợi ý)
  - Chọn chế độ Thủ công (Manual) cho các SKU Hero để kiểm soát chặt danh sách từ khóa tìm kiếm và vị trí Gợi ý (Recommendations).
  - Sử dụng dữ liệu từ Business Advisor để đưa các từ khóa đang có CR cao vào chiến dịch, đặt giá thầu khởi điểm bằng 80%-100% giá gợi ý.

### Bước 3: Triển khai Sponsored Max và Sponsored Affiliate bổ trợ
  - Dùng Sponsored Max (chế độ Automated ROI) cho nhóm sản phẩm đa dạng hoặc khi thiếu nhân lực tối ưu từ khóa thủ công hàng ngày.
  - Bật Sponsored Affiliate với mức hoa hồng cộng thêm hợp lý (3%-8% tùy ngành) để thu hút mạng lưới publisher/KOL bên ngoài kéo đơn theo mô hình trả phí khi có đơn thành công (CPA).

### Bước 4: Tối ưu từ khóa và ngân sách theo chu kỳ tuần
  - Theo dõi báo cáo Sponsored Discovery mỗi 7 ngày: tăng thầu 10%-15% cho từ khóa có ROI vượt mục tiêu; tạm dừng từ khóa tốn tiền không ra đơn.
  - Sử dụng tính năng Boost trong ngày chiến dịch lớn (Mega Campaign) để không bị mất hiển thị ở khung giờ vàng (0h-2h, 12h-14h, 20h-24h).

### Bước 5: Đối soát tổng hiệu quả Ads và Organic Lift
  - Đánh giá tác động của Sponsored Solutions lên tổng GMV toàn shop (Total Store Revenue) trên Business Advisor thay vì chỉ nhìn GMV trực tiếp từ Ads.
  - Điều chỉnh phân bổ ngân sách giữa Discovery, Max và Affiliate theo tỷ trọng đóng góp lợi nhuận ròng.

## 6. Công thức, Định mức & Quy tắc kiểm soát

- ROI Lazada Ads = Doanh thu từ quảng cáo / Chi phí quảng cáo (Cần đối chiếu với ROI hòa vốn sau phí sàn & voucher).
- Phân bổ ngân sách tham khảo: 60% Sponsored Discovery (Manual Hero SKUs) - 25% Sponsored Max - 15% Sponsored Affiliate.
- Ngưỡng tối ưu Content Score sản phẩm trước khi chạy Ads: >= 80 điểm trên Lazada Seller Center.

## 7. Lỗi thường gặp & Checklist nghiệm thu

### Lỗi thực tế cần tránh
- [!] Chạy song song Sponsored Discovery và Sponsored Max cho cùng một SKU với mục tiêu xung đột nhau.
- [!] Đặt hoa hồng Sponsored Affiliate quá thấp (< 2%) khiến publisher không mặn mà đẩy link sản phẩm.
- [!] Không chuẩn bị voucher và tồn kho trước ngày Mega Campaign, dẫn đến tốn tiền click nhưng khách thoát ra vì giá kém hấp dẫn.

### Checklist đầu ra bắt buộc
- [ ] Kế hoạch phối hợp Sponsored Discovery, Sponsored Max và Sponsored Affiliate theo từng nhóm SKU.
- [ ] Bảng tính ROI mục tiêu và mức hoa hồng Affiliate an toàn theo biên lợi nhuận.
- [ ] Danh sách từ khóa trọng tâm và quy trình tối ưu giá thầu hàng tuần.
- [ ] Checklist chuẩn bị Content Score, Voucher và ngân sách Boost cho ngày Mega Sale.

## 8. Hướng dẫn Cài đặt & Cấu trúc Kho

### Cài đặt trực tiếp vào dự án / công cụ AI
```bash
git clone https://github.com/vbc-official/ads-lazada-sponsored-max.git
```

- **Antigravity Plugin:** chép thư mục này vào `%USERPROFILE%\.gemini\config\plugins\ads-lazada-sponsored-max` (Windows) hoặc `~/.gemini/config/plugins/ads-lazada-sponsored-max` (macOS/Linux).
- **Standalone Skill (Antigravity / Claude Code / Codex / Cursor / Gemini CLI):** chép `skills/ads-lazada-sponsored-max/` vào `.agents/skills/ads-lazada-sponsored-max` hoặc `.claude/skills/ads-lazada-sponsored-max`.

### Cấu trúc tệp trong Repository
```text
ads-lazada-sponsored-max/
├── SKILL.md                              # Hướng dẫn chuẩn cho AI Agent (YAML + 6 mục)
├── skills/ads-lazada-sponsored-max/SKILL.md         # Bản tương thích Plugin/Agents
├── plugin.json                           # Metadata Antigravity Plugin
├── README.md                             # Tài liệu hướng dẫn đầy đủ
└── assets/icon.svg
```

## Giấy phép

MIT License - Copyright (c) 2026 Vietnam Enterprise Community Development Co., Ltd. (VBC).
