# Hán Ngữ Hành Trình — bản web có tài khoản (Firebase)

Các bước cài đặt (chi tiết trong tài liệu hướng dẫn trên Claude):
1. Tạo dự án Firebase, bật Authentication (Email/Password + Google), tạo Firestore.
2. Dán cấu hình vào js/firebase-config.js; dán firestore.rules vào Firestore → Rules → Publish.
3. Đưa thư mục này lên mạng (Netlify Drop hoặc `firebase deploy`), thêm tên miền vào Authorized domains.
4. Đăng ký tài khoản của bạn, tạo tài liệu admins/<UID của bạn> trong Firestore để có trang Quản trị.

Lưu ý: không mở được bằng cách bấm đúp index.html — cần chạy qua máy chủ web (VS Code: Live Server).

## Bật bot AI (Firebase AI Logic – Gemini)
1. Firebase Console → AI Services → AI Logic → Get started → chọn **Gemini Developer API** (miễn phí, không cần thẻ).
2. Không cần dán khoá API vào code: Firebase tự lo. Tên model nằm ở hằng `AI_MODELS` trong js/app.js.
3. Mỗi người tối đa 80 tin nhắn AI/ngày (hằng `AI_DAILY`).

## Từ vựng & ngữ pháp HSK 5–6 (chuẩn 3.0, đề cương 2025)
- js/data-hsk56-30.js: HSK 5 (1.600 từ mới) và HSK 6 (1.800 từ mới), mỗi từ có câu ví dụ + nghĩa.
- js/data-nguphap56.js: 8 điểm ngữ pháp HSK 5 và 8 điểm HSK 6.

## Tự động deploy (GitHub → Firebase)
Mỗi lần đẩy code lên nhánh `main`, GitHub Actions (`.github/workflows/firebase-deploy.yml`) tự deploy:
- Web → Firebase Hosting: https://hanyu-1f055.web.app
- `firestore.rules` → luật Firestore (sửa luật trong file này, không sửa trên Console)

Khoá service account của Firebase chỉ nằm trong **GitHub → Settings → Secrets and variables → Actions → `FIREBASE_SERVICE_ACCOUNT`**.

## Shadowing (Luyện tập → 影 Shadowing)
- Dữ liệu bài: `js/data-shadowing.js` (12 bài, HSK 1–6, mỗi bài 7 câu, có pinyin + nghĩa).
- 3 bước: ① Nghe hiểu ② Nhại có chữ ③ Nhại không chữ. Bước ②③ tự chạy: đọc mẫu → bật micro → chấm → câu sau.
- Điểm cao nhất của từng câu lưu ở `shBest` (đồng bộ cùng tiến độ).

## Cập nhật nội dung (Podcast, Thi thử, bổ sung bài)
- `js/data-podcast.js`: 8 tập podcast (2 người dẫn 小美/大伟, 3 trình độ) + 6 bài shadowing mới. Trong tab Shadowing chọn "🎙 Podcast"; có chế độ nhập vai.
- `js/data-thithu.js`: đề thi thử HSK 1–6 (trang `#thithu`). Đáp án được xáo thứ tự mỗi lần làm; "Xem đáp án" từng câu thì câu đó không tính điểm.
- `js/data-nguphap-them.js`: ngữ pháp HSK 1 (13 điểm) + thêm cho HSK 2–6.
- `js/data-luyendich-them.js`, `js/data-luyendoc-them.js`: thêm bài dịch (HSK 3–6) và bài đọc (HSK 1–6).
- Ôn từ có 4 dạng: Chữ → Nghĩa, Nghĩa → Chữ, Nghe → Chọn từ, Điền từ vào câu.

## Bộ gõ Pinyin & phần nghe Thi thử
- Bộ gõ Pinyin (cuối `js/app.js`, mục 14): tự bật ở mọi ô `lang="zh"` và ô phân tích bộ thủ. Gõ pinyin không dấu → chọn bằng số 1–9, phím cách hoặc Enter; gõ tắt chữ cái đầu (nh → 你好); ü gõ v. Có nút 拼 Bật/Tắt (nhớ trong trình duyệt). Từ điển lấy từ từ vựng HSK 1–6 của app.
- Phần nghe Thi thử: mỗi đề HSK 1–4 chỉ còn 2 câu Đúng/Sai, còn lại là câu chọn đáp án.
