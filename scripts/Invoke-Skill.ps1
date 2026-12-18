<#
.SYNOPSIS
PowerShell runner for standalone skill repository ads-lazada-sponsored-max.
#>
[CmdletBinding()]
param(
    [ValidateSet('Info', 'Checklist', 'Template', 'Validate', 'InstallLocal')]
    [string]$Mode = 'Info',
    [string]$Path = '',
    [string]$TargetDir = '.agents/skills/ads-lazada-sponsored-max'
)

$ErrorActionPreference = 'Stop'
$SkillId = '137'
$SkillSlug = 'ads-lazada-sponsored-max'
$RepoUrl = 'https://github.com/vbc-official/ads-lazada-sponsored-max.git'

$RequiredInputs = @(
    @{ Field = 'Danh mục SKU & Mục tiêu ROI'; Detail = 'Giá bán, giá vốn, phí sàn LazMall/Thường, mức ROI mục tiêu cho từng nhóm sản phẩm.' },
    @{ Field = 'Điểm nội dung sản phẩm (Content Score)'; Detail = 'Chất lượng ảnh, mô tả, thuộc tính sản phẩm trên Lazada Seller Center.' },
    @{ Field = 'Lịch sử hiệu suất gian hàng'; Detail = 'Traffic tự nhiên, tỷ lệ chuyển đổi (CR), các từ khóa mang lại doanh thu chính trên Business Advisor.' },
    @{ Field = 'Ngân sách chiến dịch'; Detail = 'Ngân sách ngày (Daily Budget) và ngân sách dự phòng cho các chiến dịch Mega Campaign.' }
)
$Checklist = @(
    'Kế hoạch phối hợp Sponsored Discovery, Sponsored Max và Sponsored Affiliate theo từng nhóm SKU.',
    'Bảng tính ROI mục tiêu và mức hoa hồng Affiliate an toàn theo biên lợi nhuận.',
    'Danh sách từ khóa trọng tâm và quy trình tối ưu giá thầu hàng tuần.',
    'Checklist chuẩn bị Content Score, Voucher và ngân sách Boost cho ngày Mega Sale.'
)

switch ($Mode) {
    'Info' {
        [PSCustomObject]@{
            Id = $SkillId
            Slug = $SkillSlug
            Title = 'Tối ưu Lazada Sponsored Solutions và đấu thầu từ khóa'
            Category = 'Quảng cáo Trả phí Đa kênh (Paid Ads & Growth)'
            RequiredInputs = $RequiredInputs.Count
            ChecklistItems = $Checklist.Count
            CloneCommand = "git clone $RepoUrl $TargetDir"
        } | Format-List
    }
    'Checklist' {
        for ($i = 0; $i -lt $Checklist.Count; $i++) {
            Write-Output ("{0}. [ ] {1}" -f ($i + 1), $Checklist[$i])
        }
    }
    'Template' {
        $outPath = if ($Path) { $Path } else { "$SkillSlug-input.json" }
        $tpl = [ordered]@{}
        foreach ($item in $RequiredInputs) { $tpl[$item.Field] = '' }
        $tpl | ConvertTo-Json -Depth 4 | Set-Content -Path $outPath -Encoding UTF8
        Write-Output "Created template at $outPath"
    }
    'Validate' {
        if (-not $Path -or -not (Test-Path $Path)) { throw "Provide an existing JSON file via -Path." }
        $payload = Get-Content -Path $Path -Raw -Encoding UTF8 | ConvertFrom-Json
        $missing = @()
        $present = @()
        foreach ($item in $RequiredInputs) {
            $f = $item.Field
            $val = $payload.$f
            if ($null -eq $val -or [string]::IsNullOrWhiteSpace([string]$val)) { $missing += $f } else { $present += $f }
        }
        [PSCustomObject]@{ Skill = $SkillSlug; Ready = ($missing.Count -eq 0); Present = $present; Missing = $missing } | ConvertTo-Json -Depth 4
        if ($missing.Count -gt 0) { exit 2 }
    }
    'InstallLocal' {
        git clone $RepoUrl $TargetDir
    }
}
