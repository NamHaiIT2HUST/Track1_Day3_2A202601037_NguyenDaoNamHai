# Prototype Feedback Note — Option B Facilitator

## Thông tin phiên test

**Prototype phụ trách:** Option B — Co-diagnosis Tutor / Interactive Tutor

**Facilitator:** Nguyễn Đào Nam Hải

**Case:** AI Tutor — Diagnostic Refresher

**Context test:**

Learner đang xem lại slide bài học AI System trong VLearn và gặp một phần nội dung chưa hiểu rõ, cụ thể là phần:

"Planning — steps / policies"

Learner cần sử dụng ba prototype A/B/C để hiểu nội dung và tiếp tục bài học.

---

# 1. Relevant Context của Tester

**Tester:** Tester 2

**Background:**

Sinh viên đang học các nội dung liên quan tới AI, thường xuyên phải đọc lại slide sau buổi học để hiểu sâu hơn.

**Relevant context:**

Tester chia sẻ rằng khi học trên lớp, họ thường có thể theo kịp flow bài giảng, nhưng khi về nhà đọc lại slide thì dễ gặp tình trạng:

- Nhớ được nội dung chung nhưng không hiểu sâu ý nghĩa.
- Không biết chính xác phần nào trong kiến thức đang khiến mình bị vướng.
- Thường phải tự tìm thêm thông tin hoặc hỏi AI để giải thích.

---

# 2. Task được giao

Tôi giới thiệu:

> "Bạn hãy sử dụng cả ba phương án để xử lý tình huống khi bạn gặp một phần slide chưa hiểu. Hãy thao tác tự nhiên và nói ra suy nghĩ của bạn trong quá trình sử dụng."

Không giải thích trước cách hoạt động của từng option.

---

# 3. Prototype Observation

## Option A — User-led Adaptive Explanation

### OBSERVED

Tester chọn trực tiếp một thuật ngữ trong slide và yêu cầu AI giải thích.

Tester phản hồi:

> "Cách này nhanh, nếu mình biết chính xác từ nào không hiểu thì dùng được luôn."

Tester không gặp khó khăn trong việc hiểu cách hoạt động của Option A.

---

### INTERPRETED

Tester hiểu rõ giá trị của việc được giải thích trực tiếp khi đã xác định được knowledge gap.

Tuy nhiên, tester cũng nhận ra hạn chế:

Nếu không biết chính xác vấn đề nằm ở đâu, việc chọn một đoạn cụ thể có thể chưa giải quyết được khó khăn thực sự.

---

## Option B — Co-diagnosis Tutor

### OBSERVED

Tester bắt đầu bằng việc mô tả:

> "Mình chưa hiểu phần Planning này."

Khi AI hỏi thêm:

> "Bạn đang chưa rõ vai trò của Planning, mối liên hệ với Orchestrator hay vấn đề looping?"

Tester suy nghĩ và chọn:

> "Mình hiểu Planning là chia bước, nhưng chưa hiểu tại sao nó có thể gây looping."

Sau đó AI đưa ra explanation tập trung vào failure mode của Planning.

Tester phản hồi:

> "Cách này giống như AI hỏi để hiểu mình đang thiếu gì trước, nên câu trả lời sau đó sát hơn."

---

### INTERPRETED

Option B phù hợp với trường hợp learner:

- Biết mình đang gặp khó khăn.
- Nhưng chưa xác định được chính xác nguyên nhân.
- Cần AI giúp tái cấu trúc vấn đề trước khi giải thích.

Điểm quan trọng tester nhận thấy là bước hỏi thêm không gây khó chịu nếu câu hỏi thực sự giúp giảm việc đọc explanation không liên quan.

---

## Option C — Proactive Context Support

### OBSERVED

Tester hiểu ý tưởng AI chủ động đề xuất hỗ trợ.

Tuy nhiên tester nói:

> "Nếu đang tập trung học mà AI tự hiện lên nhiều quá thì có thể hơi phiền."

Tester muốn có quyền bỏ qua hoặc tắt gợi ý.

---

### INTERPRETED

Option C có khả năng giảm việc learner phải chủ động tìm hỗ trợ.

Tuy nhiên cần kiểm chứng thêm về:
- thời điểm AI xuất hiện;
- mức độ thường xuyên;
- learner có cảm thấy bị làm phiền hay không.

---

# 4. So sánh cảm nhận của Tester

| Tiêu chí | Option A | Option B | Option C |
|---|---|---|---|
| Tốc độ | Cao nhất | Trung bình | Cao |
| Cá nhân hóa | Thấp | Cao nhất | Trung bình |
| Dễ hiểu khi mới dùng | Cao | Cần thêm một bước | Cao |
| Khi learner chưa biết mình thiếu gì | Hạn chế | Phù hợp nhất | Có tiềm năng |
| Quyền kiểm soát | Cao | Cao | Cao nếu có dismiss |

---

# 5. Feedback chính từ Tester

## Điều tester đánh giá cao

- AI không trả lời ngay khi chưa hiểu vấn đề.
- Câu hỏi làm rõ giúp explanation sau đó đúng trọng tâm hơn.
- Learner có quyền sửa suy luận của AI.

---

## Điều tester chưa thoải mái

- Nếu AI hỏi quá nhiều câu sẽ tạo cảm giác mất thời gian.
- Cần giới hạn số lượng câu hỏi trước khi đưa explanation.
- AI cần thể hiện rõ tại sao đang hỏi thêm.

---

# 6. Tách bốn lớp Learning

## OBSERVED

Tester sử dụng Option B bằng cách:

- Mô tả phần chưa hiểu.
- Trả lời câu hỏi diagnostic.
- Xác nhận hoặc sửa suy luận của AI.
- Sau đó nhận explanation.

Tester đánh giá cao việc AI cố hiểu nguyên nhân trước khi giải thích.

---

## INTERPRETED

Nhóm diễn giải:

Learner không phải lúc nào cũng cần câu trả lời ngay.

Trong nhiều trường hợp, vấn đề đầu tiên không phải thiếu explanation mà là chưa xác định đúng knowledge gap.

Option B có thể phù hợp khi learner:
- cảm thấy bị mắc kẹt;
- chưa biết nguyên nhân;
- cần AI hỗ trợ tái tạo context.

---

## DECIDED — NEXT CHANGE

Sau feedback này, nhóm đề xuất thay đổi:

### 1. Giữ cơ chế Ask → Confirm → Act

Không bỏ bước diagnostic vì đây là điểm tạo khác biệt của Option B.

Flow:

Learner signal

↓

AI hỏi 1–2 câu

↓

Learner xác nhận

↓

AI giải thích


---

### 2. Giới hạn số câu hỏi diagnostic

Thay vì hỏi nhiều bước:

AI chỉ nên hỏi tối đa 1–2 câu trước khi đưa ra hỗ trợ.

---

### 3. Kết hợp với Option A

Nếu learner đã biết rõ vấn đề:

Cho phép bỏ qua diagnostic và giải thích trực tiếp.

Flow mới:

Biết rõ vấn đề?
→ Option A

Chưa rõ vấn đề?
→ Option B

---

## STILL UNPROVEN

Sau phiên test này, nhóm vẫn chưa thể kết luận:

- Option B có thực sự hiệu quả hơn Option A trong mọi context hay không.
- Learner có sẵn sàng chấp nhận thêm bước diagnostic trong quá trình học nhanh hay không.
- AI có thể xác định knowledge gap chính xác đến mức nào.
- Khi scale cho nhiều môn học khác nhau, số lượng câu hỏi cần thiết có thay đổi không.

---

# 7. Kết luận cá nhân sau khi facilitate

Qua phiên test, tôi nhận thấy điểm quan trọng nhất của Option B không nằm ở việc AI hỏi nhiều hơn, mà nằm ở việc AI không vội đưa ra câu trả lời khi chưa hiểu learner đang cần gì.

Tuy nhiên, để tránh làm gián đoạn quá trình học, Option B cần được thiết kế như một lớp hỗ trợ linh hoạt:

- Khi learner biết vấn đề → chuyển sang giải thích nhanh.
- Khi learner chưa rõ → sử dụng diagnostic conversation.
- Luôn giữ quyền kiểm soát cho learner.