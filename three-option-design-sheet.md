# Bảng thiết kế ba phương án - Track 1, Ngày 18

## Giả thuyết về vấn đề (bản cuối)

> Khi đang học và gặp một phần nội dung chưa hiểu đủ sâu hoặc có thuật ngữ chưa quen, học viên gặp khó khăn trong việc nhanh chóng hiểu rõ nội dung để tiếp tục bài học vì phải tự tìm thêm lời giải thích hoặc thông tin bổ sung ngoài bài học. Điều này làm mất thời gian và gián đoạn mạch học.

---

## 1. Danh sách các hướng giải pháp

| # | Hướng giải quyết | AI / Không AI |
|---|---|---|
| 1 | **Ôn tập chẩn đoán** - đặt 2-3 câu hỏi để xác định lỗ hổng kiến thức, ôn lại ngắn gọn rồi đưa người học trở lại bài. | AI |
| 2 | **Giải thích thích ứng** - giải thích lại nội dung theo cách khác (đơn giản hóa, từng bước, ví dụ hoặc phép tương tự khác). | AI |
| 3 | **Đề xuất kiến thức nền chủ động** - phân tích lịch sử học tập/mô hình hành vi để đề xuất ôn trước khi người học mắc kẹt. | AI |
| 4 | **Gợi ý từng bước** - gợi ý theo nhiều cấp độ, không cần cá nhân hóa bằng AI. | Không AI |
| 5 | **Bản đồ kiến thức nền / Bản đồ khái niệm** - gắn mỗi phần với kiến thức nền và liên kết ôn tập. | Không AI |
| 6 | **Ôn tập ngay trong bài** - giảng viên chèn sẵn phần ôn nhanh tại những điểm thường gây khó. | Không AI |
| 7 | **Hỗ trợ từ bạn học / trợ giảng** - hỏi nhanh bạn hỗ trợ, trợ giảng hoặc bạn học trong mạch học. | Không AI |
| 8 | **Trò chuyện với gia sư tương tác** - người học mô tả điểm chưa hiểu và trao đổi nhiều lượt để tìm nguyên nhân. | AI |

Ba phương án được chọn dựa trên #1, #2, #3/#8, đại diện cho ba cách phân chia quyền chủ động khác nhau giữa người dùng và AI.

---

## 2. Những thứ giữ nguyên giữa A / B / C

| Thành phần | Quyết định chung |
|---|---|
| **Người dùng mục tiêu** | Học viên đang học trên VLearn, gặp một phần nội dung chưa hiểu đủ sâu hoặc có thuật ngữ chưa quen |
| **Tình huống** | Đang học một bài/trang chiếu, bị vướng ở một đoạn/khái niệm/thuật ngữ khiến khó tiếp tục |
| **Nhiệm vụ** | Nhanh chóng hiểu rõ phần đang vướng để tiếp tục bài học |
| **Kết quả mong muốn** | Giảm thời gian rời bài đi tìm thông tin, giữ mạch học và tiếp tục bài nhanh hơn |
| **Nội dung/dữ liệu minh họa** | Cùng một trang chiếu/đoạn đang học, cùng phần người học đánh dấu là chưa hiểu và cùng ngữ cảnh của các trang chiếu gần đó |

---

## 3. Ba phương án - Cơ chế giải pháp

| Thành phần | **A - Giải thích do người dùng chủ động** | **B - Gia sư cùng chẩn đoán** | **C - Hỗ trợ ngữ cảnh chủ động** |
|---|---|---|---|
| Cơ chế giải pháp | Học viên chọn nội dung, AI giải thích | Học viên mô tả điểm vướng, AI hỏi lại, rồi chọn cách hỗ trợ | AI chủ động phát hiện và gợi ý hỗ trợ |
| Người dùng làm gì? | Tự chọn phần chưa hiểu | Mô tả vấn đề, trả lời câu hỏi làm rõ | Chủ yếu xem xét/chấp nhận/bỏ qua |
| AI làm gì? | Giải thích lại đúng phần người dùng chọn | Cùng làm rõ nguyên nhân rồi đưa ra hỗ trợ phù hợp | Dự đoán và đưa ra hỗ trợ trước |
| Tác nhân kích hoạt | Người dùng chủ động | Người dùng chủ động | AI chủ động |
| Quyền quyết định | Người dùng chi phối | Chia sẻ giữa người dùng và AI | AI chi phối nhiều hơn, người dùng xem xét |
| Đánh đổi | Nhanh nhưng cần người dùng tự xác định điểm vướng | Linh hoạt hơn nhưng có thêm bước | Ít ma sát hơn nhưng dễ gây phiền hoặc dự đoán sai |

### Kiểm tra khoảng cách

- **A khác B vì:** A giả định học viên đã biết khá rõ phần mình chưa hiểu và chỉ cần được giải thích lại; B giả định học viên chưa xác định rõ nguyên nhân nên dùng hội thoại để cùng làm rõ trước khi hỗ trợ.
- **B khác C vì:** B chỉ bắt đầu khi học viên chủ động yêu cầu; C chủ động phát hiện và đưa ra hỗ trợ trước khi học viên yêu cầu.
- **A khác C vì:** A đặt quyền khởi tạo và chọn nội dung gần như hoàn toàn ở học viên; C chuyển nhiều trách nhiệm phát hiện và khởi tạo sang AI.

### Phổ quyền chủ động

```
Phương án A - NGƯỜI DÙNG KHỞI TẠO / KIỂM SOÁT
   Người học tự chọn phần chưa hiểu -> AI giải thích
        |
Phương án B - NGƯỜI DÙNG + AI CÙNG TẠO
   Người học mô tả điểm vướng -> AI cùng làm rõ -> hỗ trợ
        |
Phương án C - AI KHỞI TẠO / NGƯỜI DÙNG XEM XÉT
   AI chủ động gợi ý hỗ trợ -> người học xem/bỏ qua
```

Ba phương án khác nhau ở cơ chế giải pháp và cách phân chia năng lực/quyền kiểm soát giữa con người và AI, không phải ba giao diện khác nhau của cùng một tính năng (đáp ứng yêu cầu về các phương án có ý nghĩa - Cổng 2).

### Đối chiếu với bằng chứng từ Ngày 17

- **A** kiểm tra tín hiệu "người học biết mình vướng ở đâu".
- **B** kiểm tra khả năng chẩn đoán khi người học chưa rõ.
- **C** kiểm tra tín hiệu "ma sát nằm ở việc phải rời mạch học để tìm hỗ trợ".

---

## 4. Bảng quyết định giữa Con người và AI

| Quyết định giữa Con người và AI | **A - Giải thích do người dùng chủ động** | **B - Gia sư cùng chẩn đoán** | **C - Hỗ trợ ngữ cảnh chủ động** |
|---|---|---|---|
| **Người dùng làm gì? AI làm gì?** | Người dùng: đánh dấu/chọn đoạn hoặc thuật ngữ chưa hiểu, yêu cầu giải thích. AI: dùng đoạn được chọn và ngữ cảnh trang chiếu gần đó để giải thích lại dễ hiểu hơn. | Người dùng: mô tả điểm vướng, trả lời 1-2 câu hỏi làm rõ. AI: xác định khả năng thiếu thuật ngữ, kiến thức nền, ngữ cảnh hoặc cần giải thích sâu hơn, rồi đưa ra hỗ trợ phù hợp. | Người dùng: tiếp tục học, xem gợi ý khi AI xuất hiện, mở hoặc bỏ qua. AI: dựa trên nội dung và tín hiệu tương tác để dự đoán điểm người học có thể gặp khó và đề xuất hỗ trợ. |
| **AI hành động, hỏi hay không hành động?** | **Hành động**, chỉ sau khi người dùng kích hoạt. Rủi ro thấp vì học viên đã chỉ rõ phần cần hỗ trợ; AI không tự đổi bài hay quyết định học viên phải học gì. | **Hỏi rồi hành động**. AI hỏi khi chưa đủ thông tin để biết người học mắc ở đâu, tránh đoán sai nguyên nhân và trả lời dài nhưng không đúng điểm vướng. | **Hỏi/Đề xuất**, không tự hành động mạnh. Hiện gợi ý dưới dạng câu hỏi, không tự mở bài hướng dẫn hoặc ngắt mạch học vì dự đoán sai sẽ gây ma sát. |
| **Người dùng hiểu khả năng và giới hạn bằng cách nào?** | Giao diện nói rõ: "AI sẽ giải thích phần bạn chọn dựa trên nội dung bài và ngữ cảnh gần đó"; AI có thể sai hoặc thiếu sắc thái và không thay thế nội dung chính thức. | Nội dung trước tương tác: "AI sẽ hỏi vài câu ngắn để xác định bạn đang vướng ở đâu rồi đề xuất cách giải thích." Nêu rõ AI đang suy luận từ câu trả lời nên có thể chẩn đoán chưa chính xác. | Gợi ý thể hiện đây là đề xuất, không phải kết luận: "Bạn có thể cần ôn lại khái niệm X." Không nói như thể AI chắc chắn người học không hiểu. |
| **Bằng chứng và mức độ chưa chắc chắn được thể hiện thế nào?** | "Giải thích dựa trên trang chiếu hiện tại và trang chiếu 4-5." Nếu thiếu ngữ cảnh: "Phần bài hiện tại chưa đủ thông tin để kết luận..." | "Có vẻ bạn đã biết X nhưng đang chưa rõ mối liên hệ với Y." Có nút "Đúng" / "Không phải vấn đề này" trước khi tiếp tục. | Gợi ý kèm lý do ngắn: "Khái niệm này lần đầu xuất hiện trong bài" hoặc "Bạn đã dừng lâu tại đoạn này." Khi độ tin cậy thấp thì không ngắt mạch, dùng cách diễn đạt nhẹ như "Có thể hữu ích". |
| **Người dùng kiểm soát và khôi phục thế nào?** | Tạo lại / Giải thích đơn giản hơn / Ví dụ khác / Đóng để quay lại đúng vị trí trang chiếu. | Sửa câu trả lời, bỏ qua chẩn đoán, nói "Không phải ý này", chuyển sang giải thích trực tiếp mà không phải bắt đầu lại nhiệm vụ. | Luôn có Bỏ qua / Không hữu ích / Không gợi ý lại; không che nội dung chính, bỏ qua không làm mất vị trí học và có thể tắt hoàn toàn hỗ trợ chủ động. |

---

## 5. Kiểm tra phản hồi và dữ liệu

| | **A** | **B** | **C** |
|---|---|---|---|
| Phản hồi trong phiên hiện tại | "Đơn giản hơn", "Vẫn chưa hiểu" để yêu cầu lần giải thích tiếp theo | Người dùng sửa chẩn đoán ngay | Bỏ qua khiến gợi ý hiện tại biến mất |
| Có học cho lần sau không? | Nguyên mẫu ban đầu chưa cần | Nguyên mẫu ban đầu chưa cần | Chỉ cá nhân hóa dài hạn nếu người học được thông báo |
| Dữ liệu cần dùng | Nội dung được chọn và trang chiếu gần đó | A cùng với câu trả lời của người học | Ngữ cảnh khóa học cùng các tín hiệu tương tác học tập có thể sử dụng |
| Rút quyền | Dừng hỗ trợ AI | Bỏ chẩn đoán | Tắt các gợi ý chủ động hoặc không dùng tín hiệu hành vi |

> Bản thử nghiệm tối thiểu không cam kết rằng phản hồi sẽ dùng để huấn luyện AI hoặc được ghi nhớ lâu dài. Trước mắt, phản hồi chỉ điều chỉnh tương tác hiện tại, giảm rủi ro về quyền riêng tư và kỳ vọng của người dùng.

---

## 6. CỔNG 3 - Quyền kiểm soát của con người

- **Phương án A - ĐẠT.** Người dùng chủ động xác định nội dung và khởi tạo AI. AI chỉ giải thích, không thực hiện hành động có hậu quả cao. Người học có thể đổi kiểu giải thích, từ chối, đóng và quay lại bài ngay.
- **Phương án B - ĐẠT.** AI không tự kết luận về lỗ hổng kiến thức mà hỏi trước khi hành động. Người học có quyền xác nhận/sửa chẩn đoán, bỏ qua phần chẩn đoán và quay lại nhiệm vụ nếu AI suy luận sai.
- **Phương án C - ĐẠT CÓ ĐIỀU KIỆN.** AI được quyền chủ động đề xuất nhưng không tự ngắt mạch hoặc quyết định người học cần học lại. Người học có thể bỏ qua/từ chối/tắt hỗ trợ chủ động. Bằng chứng cho đề xuất phải được diễn đạt như tín hiệu hoặc suy luận, không phải sự thật chắc chắn.

### Giả định cần kiểm tra ở mỗi phương án

| Phương án | Giả định đang kiểm tra | Nếu nguyên mẫu thất bại thì học được gì? |
|---|---|---|
| A | Người học biết chính xác mình vướng ở đâu | Nếu người học khó đánh dấu hoặc đặt câu hỏi thì Giả thuyết về nỗi đau B mạnh hơn |
| B | Một luồng chẩn đoán ngắn giúp AI hỗ trợ đúng hơn | Nếu người học thấy việc hỏi lại phiền thì chẩn đoán không phù hợp với ma sát này |
| C | Nỗi đau lớn nằm ở việc phải chủ động rời mạch học để tìm hỗ trợ | Nếu gợi ý bị bỏ qua nhiều thì người học thích tự kiểm soát hơn là AI chủ động |

---

## 7. CỔNG 4 - Sẵn sàng thử nghiệm

Nguyên mẫu (một file HTML chứa cả A/B/C) đáp ứng luồng:

```
NGỮ CẢNH CHUNG -> TƯƠNG TÁC THEN CHỐT -> KẾT QUẢ / QUYẾT ĐỊNH CỦA NGƯỜI DÙNG -> ĐẶT LẠI
```

Ngữ cảnh chung: cùng bài học, cùng trang chiếu **Gradient Descent**, cùng nhiệm vụ: hiểu vì sao tốc độ học quá lớn có thể khiến mô hình không hội tụ. Người không tham gia xây dựng có thể tự chạy cả A/B/C mà không cần người điều phối thuyết minh giao diện.

### Ghi chú cho người nghiên cứu

| Phương án | Chúng ta kỳ vọng người thử nghiệm sẽ | Cần quan sát | Không giải thích |
|---|---|---|---|
| **A** | Tự xác định đoạn đang vướng, chọn đoạn đó, gọi AI và quay lại bài | Người thử nghiệm có biết rõ cần chọn gì không; giải thích trực tiếp có đủ nhanh không | Không nói người thử nghiệm phải bấm câu nào; không tiết lộ đang kiểm tra giả định "người học biết mình vướng ở đâu" |
| **B** | Chủ động xin trợ giúp, trả lời phần chẩn đoán, xác nhận/sửa AI rồi nhận giải thích | Chẩn đoán có giúp "đúng vấn đề" hơn không hay chỉ thêm ma sát; người thử nghiệm có sửa AI khi đoán sai không | Không chỉ đáp án nào đúng; không nói trước rằng AI sẽ hỏi trước khi hành động |
| **C** | Nhận thấy đề xuất và tự quyết định Xem / Để sau | Gợi ý có gây gián đoạn không; người thử nghiệm có cảm giác AI đang "biết chắc" họ không hiểu không | Không giải thích vì sao gợi ý xuất hiện, không khuyến khích người thử nghiệm chọn Xem |

---

## 8. Kỳ vọng / Vai trò và quyền chủ động / Bằng chứng và mức độ chưa chắc chắn / Quyền kiểm soát và khôi phục - chi tiết theo phương án

### Phương án A - Giải thích do người dùng chủ động

- **Kỳ vọng:** Chọn đúng phần chưa hiểu để AI giải thích phần đó, dùng nội dung bài và ngữ cảnh gần đó. Khả năng: giải thích đơn giản hơn, từng bước, bằng ví dụ/phép tương tự và làm rõ thuật ngữ. Giới hạn: AI không bảo đảm luôn chính xác; không biết chắc người học thiếu gì nếu chỉ chọn đoạn mà không có thêm ngữ cảnh cá nhân.
- **Vai trò và quyền chủ động:** Người dùng quyết định vấn đề, AI xử lý -> `Người dùng xác định -> AI hành động`.
- **Tương tác then chốt:** Người học bôi chọn "Gradient Descent" -> bấm *Giải thích* -> AI giải thích kèm ví dụ đơn giản -> các thao tác: *Đơn giản hơn - Cho ví dụ - Giải thích bằng tiếng Việt - Đóng*.
- **Bằng chứng và mức độ chưa chắc chắn:** "Sử dụng: đoạn đã chọn, trang chiếu hiện tại và 2 trang chiếu trước." Nếu thiếu ngữ cảnh: "Đoạn này chưa giải thích đầy đủ X. Tôi có thể giải thích dựa trên kiến thức chung, nhưng có thể không hoàn toàn khớp với cách khóa học đang dùng khái niệm này."
- **Quyền kiểm soát và khôi phục:** Giải thích -> Tạo lại / Đổi cách giải thích / Đóng.
- **Điểm cần thử nghiệm:** Người học có tự xác định đủ tốt điểm mình không hiểu không?

### Phương án B - Gia sư cùng chẩn đoán

- **Kỳ vọng:** Người học được báo trước AI sẽ hỏi 1-2 câu ngắn để hiểu chính xác điểm vướng trước khi giải thích. AI dựa trên nội dung bài và câu trả lời của người học để đề xuất hỗ trợ, nhưng không biết chắc trạng thái kiến thức và có thể suy luận sai.
- **Vai trò và quyền chủ động:** Người học chủ động báo điểm chưa hiểu và trả lời câu hỏi làm rõ. AI nên **hỏi trước, hành động sau**; không tự kết luận người học thiếu gì khi chưa đủ thông tin. Nếu AI đoán sai, người học chỉ mất thêm thời gian và bị gián đoạn mạch học, nhưng có thể nhận ra và sửa.
- **Tương tác then chốt:** `Người dùng báo hiệu -> AI hỏi -> Người dùng xác nhận/sửa -> AI hành động`. Ví dụ: người học nói "Mình hiểu gradient descent là gì nhưng không hiểu tại sao tốc độ học lớn lại khiến mô hình không hội tụ" -> AI hỏi "Bạn đang vướng ở cách tốc độ học ảnh hưởng đến bước cập nhật, hay ở lý do bước cập nhật có thể vượt qua điểm tối ưu?"
- **Bằng chứng và mức độ chưa chắc chắn:** AI cho biết suy luận dựa trên đoạn được chọn, ngữ cảnh bài và câu trả lời của người học; dùng các cách nói "có vẻ", "có thể", "có đúng không?" thay vì phần trăm độ tin cậy.
- **Quyền kiểm soát và khôi phục:** Sửa câu trả lời, chọn "Không phải ý này", bỏ qua chẩn đoán, yêu cầu giải thích trực tiếp hoặc dừng hỗ trợ. Nếu AI sai, người học không phải bắt đầu lại; hệ thống quay lại bước trước và hỏi lại. Dừng hỗ trợ AI luôn đưa người học về đúng vị trí trong bài.
- **Ghi chú:** Chúng ta kỳ vọng người thử nghiệm báo phần chưa hiểu -> trả lời 1-2 câu hỏi -> xác nhận/sửa cách AI hiểu -> nhận giải thích. Cần quan sát người thử nghiệm có hiểu vì sao AI hỏi thêm, thấy hữu ích hay phiền, biết sửa suy luận của AI và quay lại bài dễ dàng không. Không giải thích đang thử bước chẩn đoán, không hướng người thử nghiệm đến đáp án, không giải thích giao diện.

### Phương án C - Hỗ trợ ngữ cảnh chủ động

- **Kỳ vọng:** AI đôi khi chủ động đề xuất hỗ trợ khi hệ thống nhận thấy nội dung có khả năng gây khó. Khả năng: phát hiện tín hiệu nhưng không khẳng định người học chắc chắn không hiểu (ví dụ tốt: "Khái niệm này có thể hơi khó nếu bạn chưa quen với X. Xem giải thích nhanh?" thay vì "Bạn đang không hiểu phần này.").
- **Vai trò và quyền chủ động:** AI phát hiện khả năng có vấn đề, người dùng quyết định có nhận hỗ trợ -> `AI phát hiện -> AI gợi ý -> Người dùng chấp nhận/từ chối`.
- **Tương tác then chốt:** Người học đến trang chiếu lần đầu xuất hiện "Backpropagation" -> chip nhỏ "Khái niệm mới - Backpropagation phụ thuộc vào quy tắc chuỗi. Cần ôn nhanh 30 giây?" -> *Xem - Để sau*. Không dùng cửa sổ bật lên toàn màn hình; chọn Để sau thì chip biến mất và người học tiếp tục bình thường.
- **Bằng chứng và mức độ chưa chắc chắn:** Phân biệt **tín hiệu nội dung** ("Thuật ngữ này chưa được định nghĩa trước đó trong khóa học") và **tín hiệu hành vi** ("Bạn đã quay lại trang chiếu trước nhiều lần"). Tín hiệu hành vi nhạy cảm hơn nên người học cần biết hệ thống đang dùng nó. Không dùng độ chính xác giả tạo kiểu "AI xác suất 83,7%".
- **Quyền kiểm soát và khôi phục:** Gợi ý -> Chấp nhận / Bỏ qua / Tắt gợi ý chủ động.
- **Điểm cần thử nghiệm:** Hỗ trợ chủ động có thực sự giảm việc người học phải rời mạch học hay lại trở thành sự gián đoạn?

---

## 9. Kịch bản thử nghiệm tham khảo (dùng cho cả A/B/C, ví dụ minh họa theo B)

**Câu hỏi về tình huống:** "Gần đây bạn có từng gặp một phần trong bài học mà bạn biết mình chưa hiểu hoặc chưa nắm đủ sâu, nhưng phải dừng lại để tìm cách hiểu rõ hơn không?" - không nói trước về Gia sư AI hay cách giải quyết.

**Nhiệm vụ đầu ra (không dẫn dắt):** "Trong tình huống này, hãy dùng phương án hỗ trợ để làm rõ phần bạn chưa hiểu và tiếp tục bài học theo cách bạn thấy tự nhiên nhất."

**Trọng tâm quan sát (tối đa 5 điểm):** Hành động đầu tiên - Do dự - Bằng chứng được đọc/bỏ qua - Sửa chữa/Khôi phục - Đánh đổi/Sở thích.

**Quy tắc điều phối:** cho người thử nghiệm tự thao tác, dùng cùng một nhiệm vụ cho các phương án, để người thử nghiệm nói to suy nghĩ và chỉ hỏi khi cần làm rõ. Không giải thích AI hoạt động thế nào, không nói "đây là bước AI chẩn đoán", không hỏi "bạn có thích tính năng này không", không gợi ý đáp án.