# Bài giảng E4B đã được KHÓA (mã hóa)

- Ảnh `img/*.jpg` và audio `a/*.mp3` của mọi bài nằm dưới dạng `*.enc` (AES-GCM), chỉ giải mã được sau khi đăng nhập (gate.js → E4B.url).
- `"aud"` trong từng trang = `"a/"` (audio nằm ngay trong bài, không trỏ sang thuchanh).
- `chang-1/bg/bg.js` dùng `data-enc` + `E4B.url(...)` — KHÔNG ghi đè bằng bản bg.js cũ.

**Sau khi build/cập nhật bài mới (hoặc build lại bài cũ) phải chạy lại bước khóa trước khi push:**

    python3 lock_bai_giang.py <e4b-landing> <lec-thuchanh>   # script ở Project NHUNG: claude/e4bkids-kit/lock_bai_giang.py

Không bao giờ commit ảnh/audio gốc, không commit key.

## Tạm thời (15/12/2026, theo yêu cầu cô Lucy): C3 Bài 1–3, C4 Bài 1 đăng KHÔNG mã hóa
- Các trang này có `"plain": true` trong BG_DATA → bg.js dùng `EU()` lấy ảnh/audio thẳng từ thuchanh (không qua E4B.url).
- Khi đủ bài, cô muốn mã hóa + khóa lại: bỏ `plain`/`media`, đặt `"aud"` về URL thuchanh `.../a/`, copy ảnh vào `img/`, rồi chạy lock_bai_giang.py.
