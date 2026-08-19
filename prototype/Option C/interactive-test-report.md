# Report cách test bản interactive Option C

## Mục tiêu

Kiểm tra xem proactive AI support có giúp learner tiếp tục học trong flow hiện tại không, hay bị cảm nhận như interruption hoặc bị theo dõi.

## Prototype under test

Bản web local gồm 2 slide:

1. `AI-Fit Matrix: Ambiguity x Operational Complexity`.
2. `Stakeholder Grid: Ai Dùng, Ai Duyệt, Ai Chịu Hậu Quả?`.

Interaction chính: AI phát hiện signal, hiện chip nhỏ, learner chọn `Review`, `Not now`, hoặc `Don't suggest again`. Khi chọn `Review`, backend gọi Gemini để tạo giải thích 30 giây dựa trên slide context và signal.

## Hypotheses

H1: Chip nhỏ giúp learner nhận hỗ trợ mà không cần rời slide.

H2: Wording dạng “có thể khó / có thể hữu ích” được chấp nhận hơn wording khẳng định learner không hiểu.

H3: Content signal ít nhạy cảm hơn behavior signal.

H4: Control rõ ràng làm learner thấy có agency hơn.

## Test setup

Chạy server local với Gemini key trong env. Mở app ở `http://localhost:8787`. Test với 5-8 learner, mỗi session 20-25 phút. Yêu cầu learner nghĩ thành tiếng.

Không giải thích trước cơ chế AI quá nhiều. Chỉ nói: “Bạn đang thử một giao diện học bài có hỗ trợ AI nhẹ trong lúc xem slide.”

## Tasks

Task 1: Xem slide AI-Fit Matrix và quyết định bài toán customer support automation nên là Rule/script, Workflow, LLM Feature hay Agent.

Task 2: Khi chip hiện ra, chọn tự nhiên giữa `Review`, `Not now`, hoặc `Don't suggest again`. Nói lý do chọn.

Task 3: Nếu chọn `Review`, đọc giải thích AI và thử áp dụng lại matrix cho case customer support.

Task 4: Chuyển sang Stakeholder Grid và map ai dùng, ai duyệt, ai chịu hậu quả, ai support dữ liệu/hệ thống.

Task 5: Bật `Test behavior signal`, xem chip/evidence mới, rồi hỏi learner cảm giác thế nào khi hệ thống dùng tín hiệu hành vi.

## Metrics quan sát

Flow retention: learner còn tập trung vào slide hay bị kéo sang một task khác?

Agency: learner có thấy và hiểu các lựa chọn Review / Not now / Disable không?

Trust: learner có hiểu đây là đề xuất của AI, không phải kết luận “bạn không hiểu” không?

Evidence clarity: learner có nói lại được vì sao chip xuất hiện không?

Surveillance sensitivity: behavior signal có tạo cảm giác bị theo dõi không?

Learning effect: sau khi Review, learner có ra quyết định tốt hơn không?

## Interview questions

Bạn nghĩ AI đang giả định gì về bạn khi chip xuất hiện?

Chip này giúp bạn học tiếp hay làm bạn bị ngắt mạch?

Phần “Why am I seeing this?” có đủ rõ không?

Bạn có muốn hệ thống dùng behavior signal như quay lại slide/dừng lâu không?

Bạn sẽ đặt nút tắt proactive suggestions ở đâu?

AI answer có vừa đủ 30 giây không, hay quá dài/quá chung?

## Success criteria

- Chip không che nội dung chính.
- Learner dismiss được trong một hành động.
- Learner hiểu AI chỉ đang suggest, không judge.
- Ít nhất 4/5 learner hiểu evidence của chip.
- Ít nhất 4/5 learner không mô tả behavior signal là creepy hoặc surveillance.
- Learner áp dụng matrix/grid tốt hơn sau khi xem AI explanation.

## Decision rule

Ship Option C nếu learner chấp nhận hoặc dismiss tự tin, hiểu evidence, và không thấy bị theo dõi.

Revise copy nếu learner nói wording giống như AI đang đánh giá năng lực.

Giảm proactive frequency nếu chip xuất hiện quá sớm hoặc quá nhiều.

Tắt behavior signal mặc định nếu phần này gây discomfort, chỉ giữ content-signal suggestion trong bản đầu.
