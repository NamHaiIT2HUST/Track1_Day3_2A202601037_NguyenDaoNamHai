# AI Support Log

## Thông tin

**Project:** AI Tutor — Human–AI Design

**Track:** Track 1 - Day 18: Multiple Prototypes - Human–AI Design

**Vai trò của tôi:**

Phụ trách thiết kế và phát triển:
**Option B — Co-diagnosis Tutor / Interactive Tutor**

---

# 1. AI đã giúp tôi ở đâu?

Trong quá trình thực hiện Day 18, tôi sử dụng AI chủ yếu như một công cụ hỗ trợ brainstorming, tổ chức ý tưởng và hỗ trợ triển khai prototype.

Các phần AI hỗ trợ gồm:

## 1. Hỗ trợ phát triển ý tưởng solution

AI giúp nhóm:

- Xem xét lại Problem Hypothesis từ Day 17.
- Gợi ý các hướng phân chia vai trò giữa Human và AI.
- Kiểm tra xem ba option A/B/C có thực sự khác nhau về mechanism hay chỉ khác về giao diện.

Ví dụ:

Ban đầu nhóm có nhiều hướng giải pháp xoay quanh việc "AI giải thích nội dung".

Sau khi trao đổi với AI, nhóm nhận ra cần phân biệt rõ hơn:

- Option A: User xác định vấn đề → AI giải thích.
- Option B: User + AI cùng xác định vấn đề.
- Option C: AI chủ động phát hiện khả năng khó → User quyết định.

Điều này giúp nhóm tập trung hơn vào Human–AI interaction thay vì chỉ thiết kế feature.

---

## 2. Hỗ trợ cấu trúc Human–AI Design

AI giúp tôi rà soát Option B theo bốn nhóm quyết định thiết kế:

### Expectation

Làm rõ rằng learner cần hiểu:

- AI sẽ không trả lời ngay.
- AI có thể hỏi thêm 1–2 câu để hiểu điểm đang vướng.
- AI chỉ đưa ra suy luận, không biết chắc trạng thái kiến thức của learner.

---

### Role and Agency

AI giúp tôi diễn đạt rõ hơn vai trò:

User:

- Báo hiệu đang gặp khó khăn.
- Trả lời câu hỏi làm rõ.
- Xác nhận hoặc sửa suy luận của AI.

AI:

- Đặt câu hỏi.
- Xây dựng giả thuyết về điểm đang vướng.
- Đưa explanation phù hợp.

Từ đó nhóm xác định nguyên tắc:

"AI nên Ask trước, sau đó mới Act."

---

### Evidence and Uncertainty

AI hỗ trợ xác định cách thể hiện uncertainty:

Không nên nói:

"Bạn đang thiếu kiến thức X."

Mà nên dùng:

"Có vẻ bạn đang gặp khó ở phần X, có đúng không?"

Điều này giúp giữ quyền kiểm soát cho learner.

---

### Control and Recovery

AI giúp nhóm kiểm tra các điểm recovery:

- Learner có thể sửa AI.
- Learner có thể bỏ qua diagnostic.
- Learner có thể yêu cầu giải thích trực tiếp.
- Learner có thể quay lại bài học ban đầu.

---

## 3. Hỗ trợ viết và kiểm tra prototype flow

AI hỗ trợ:

- Sắp xếp flow interaction.
- Kiểm tra các trạng thái trong prototype.
- Gợi ý các trường hợp user có thể gặp.

Ví dụ flow Option B được hoàn thiện thành:

Learner signals problem

↓

AI asks clarification

↓

Learner confirms/corrects

↓

AI provides explanation

↓

Learner continues learning

---

# 2. AI sai, hời hợt hoặc làm các options giống nhau ở đâu?

Trong quá trình sử dụng, AI có một số điểm chưa phù hợp:

---

## 1. Ban đầu AI có xu hướng làm các option quá giống nhau

Một số gợi ý ban đầu chỉ khác nhau ở cách trình bày:

- Option A: AI giải thích.
- Option B: AI giải thích sâu hơn.
- Option C: AI giải thích chủ động.

Điều này chưa đáp ứng yêu cầu của Day 18 vì chưa khác biệt về:

- mechanism;
- role của user;
- quyền quyết định giữa Human và AI.

Nhóm đã tự chỉnh lại bằng cách tập trung vào:

Ai xác định vấn đề?

Ai đưa ra quyết định?

Khi nào AI được phép hành động?

---

## 2. AI có xu hướng giả định learner luôn cần AI hỗ trợ

Một số đề xuất ban đầu tập trung quá nhiều vào việc thêm AI intervention.

Tuy nhiên từ feedback Day 17, nhóm nhận ra:

Không phải lúc nào learner cũng cần AI hỏi thêm.

Có trường hợp learner chỉ cần:

- highlight một thuật ngữ;
- nhận explanation nhanh;
- tiếp tục học.

Vì vậy nhóm giữ Option A như một hướng đơn giản hơn.

---

## 3. AI đôi khi đưa ra kết luận quá mạnh

Ví dụ:

AI có thể diễn đạt:

"User không hiểu phần này."

Tuy nhiên nhóm nhận ra điều này không phù hợp vì AI không thể biết chính xác trạng thái kiến thức của learner.

Sau khi chỉnh sửa, nhóm sử dụng wording:

- "có vẻ";
- "có thể";
- "có đúng không?"

để thể hiện uncertainty.

---

# 3. Tôi đã tự sửa hoặc quyết định lại điều gì?

Sau khi tham khảo AI, tôi không sử dụng toàn bộ output mà tự đánh giá lại dựa trên:

- Evidence từ Day 17.
- Yêu cầu Human–AI Design của Day 18.
- Feedback từ prototype testing.

Các quyết định tôi tự điều chỉnh:

---

## 1. Giữ Option B không phải vì nó "tốt nhất"

Ban đầu có xu hướng xem Option B là solution chính.

Tuy nhiên sau khi test, tôi nhận ra:

Option B không phù hợp trong mọi tình huống.

Nó phù hợp nhất khi:

- learner biết mình đang gặp khó;
- nhưng chưa biết chính xác nguyên nhân;
- cần AI giúp tái cấu trúc vấn đề.

---

## 2. Kết hợp Option A và Option B trong hướng phát triển tiếp theo

Sau feedback từ tester:

- Khi learner biết rõ vấn đề → dùng Option A để giải thích nhanh.
- Khi learner chưa rõ nguyên nhân → dùng Option B để diagnostic.

Vì vậy hướng tiếp theo không phải chọn một option duy nhất mà là Adaptive AI Tutor.

---

## 3. Giảm mức độ chủ động của AI trong Option C

AI gợi ý rằng AI có thể tự phát hiện và hỗ trợ learner.

Tuy nhiên nhóm nhận ra cần cẩn thận vì:

- AI có thể làm gián đoạn flow.
- Learner có thể cảm thấy bị theo dõi.
- Dự đoán của AI có thể sai.

Do đó Option C được thiết kế theo hướng:

AI Suggest → User Decide

thay vì:

AI Detect → AI Act

---

# Kết luận cá nhân

AI hỗ trợ tốt nhất trong việc:

- mở rộng góc nhìn;
- kiểm tra logic;
- tổ chức ý tưởng;
- hỗ trợ triển khai prototype.

Tuy nhiên, quyết định cuối cùng vẫn cần dựa trên:

- evidence thực tế từ user interview;
- nguyên tắc Human–AI Design;
- phản hồi từ prototype testing.

Qua quá trình này, tôi nhận ra việc thiết kế AI không chỉ là thêm nhiều khả năng cho AI, mà quan trọng hơn là xác định đúng:

AI nên làm gì,
khi nào AI nên hỏi,
và khi nào quyền quyết định cần được giữ lại cho con người.