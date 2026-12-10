# Bài giảng E4B đã được KHÓA (mã hóa)

- Ảnh `img/*.jpg` và audio `a/*.mp3` của mọi bài nằm dưới dạng `*.enc` (AES-GCM), chỉ giải mã được sau khi đăng nhập (gate.js → E4B.url).
- `"aud"` trong từng trang = `"a/"` (audio nằm ngay trong bài, không trỏ sang thuchanh).
- `chang-1/bg/bg.js` dùng `data-enc` + `E4B.url(...)` — KHÔNG ghi đè bằng bản bg.js cũ.

**Sau khi build/cập nhật bài mới (hoặc build lại bài cũ) phải chạy lại bước khóa trước khi push:**

    python3 lock_bai_giang.py <e4b-landing> <lec-thuchanh>   # script ở Project NHUNG: claude/e4bkids-kit/lock_bai_giang.py

Không bao giờ commit ảnh/audio gốc, không commit key.
