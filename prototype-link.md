# Prototype Link — Option A / Option B / Option C

## Overview

Nhóm xây dựng ba micro-prototype cho cùng một bài toán:

> Khi learner gặp một phần nội dung chưa hiểu đủ sâu hoặc gặp thuật ngữ khó trong quá trình học, learner cần nhận được hỗ trợ phù hợp để tiếp tục bài học mà không bị gián đoạn flow học tập.

Ba prototype sử dụng chung:

- Context học tập.
- Slide bài học.
- Nội dung AI system.
- Task của learner.
- Visual style và component.

Điểm khác biệt nằm ở **critical interaction** và cách phân chia vai trò giữa learner và AI.

---

# Option A — User-led Adaptive Explanation

## Solution mechanism

Learner chủ động xác định phần chưa hiểu.

AI giải thích lại trực tiếp dựa trên nội dung được chọn và context bài học.

## Prototype folder

```text
prototype/
└── OptionA/
```

## Main interaction flow

```text
Common learning context

↓

Learner highlight phần chưa hiểu

↓

AI Explain

↓

Learner nhận explanation và quyết định tiếp tục
```

## Critical interaction được test

Learner có thể tự xác định đúng điểm chưa hiểu hay không.

## Run prototype

Mở file:

```text
prototype/OptionA/index.html
```

---

# Option B — Co-diagnosis Tutor (Main Contribution)

## Solution mechanism

Learner mô tả điểm chưa hiểu.

AI không giải thích ngay mà hỏi thêm 1–2 câu để làm rõ nguyên nhân trước khi đưa ra explanation.

## Prototype folder

```text
prototype/
└── OptionB/
```

## Main interaction flow

```text
Common learning context

↓

Learner chọn phần chưa hiểu

↓

Learner mô tả vấn đề

↓

AI hỏi clarification

↓

AI đưa ra inference

↓

Learner xác nhận / sửa

↓

AI explanation phù hợp

↓

Quay lại bài học
```

## Critical interaction được test

Kiểm tra:

- Learner có hiểu vì sao AI hỏi thêm không.
- Learner có muốn AI diagnostic trước khi giải thích không.
- Learner có nhận ra mình có thể sửa AI khi AI hiểu sai không.
- Learner có giữ được quyền kiểm soát trong interaction không.

## Human–AI principle

```text
User signals

↓

AI asks

↓

User confirms/corrects

↓

AI acts
```

## Run prototype

Mở file:

```text
prototype/OptionB/index.html
```

---

# Option C — AI-initiated Contextual Support

## Solution mechanism

AI chủ động phát hiện những điểm có khả năng gây khó và đề xuất hỗ trợ ngay trong flow học.

## Prototype folder

```text
prototype/
└── Option C/
```

## Main interaction flow

```text
Common learning context

↓

AI detects possible difficulty

↓

AI suggests support

↓

Learner accepts / dismisses

↓

Continue learning
```

## Critical interaction được test

Kiểm tra:

- Learner có thấy proactive support hữu ích không.
- Suggestion có làm gián đoạn flow học không.
- Learner có cảm thấy mất quyền kiểm soát không.

## Run prototype

Mở file:

```text
prototype/Option C/index.html
```

---

# Comparison Summary

| Option | Human–AI mechanism | User control | Main hypothesis |
|---|---|---|---|
| Option A | User identifies → AI explains | Cao | Learner thường biết rõ mình chưa hiểu phần nào |
| Option B | User + AI co-diagnose → AI explains | Cao | Learner biết mình gặp vấn đề nhưng chưa chắc nguyên nhân |
| Option C | AI detects → User accepts/rejects | Trung bình | AI chủ động hỗ trợ giúp giảm context switching |

---

# Testing Context

Các prototype được test trong cùng một context:

**Scenario:**

Learner đang xem slide về một khái niệm AI và gặp một phần chưa hiểu.

**Task:**

> Hãy sử dụng từng phương án để tìm cách hiểu phần nội dung bạn đang gặp khó khăn.

## Observation focus

Quan sát:

- First action.
- Điểm do dự.
- Cách learner hiểu vai trò của AI.
- Evidence learner đọc hoặc bỏ qua.
- Khả năng sửa sai và lấy lại control.
- Trade-off learner nhận thấy giữa các option.

---

# Prototype Status

| Prototype | Status |
|---|---|
| Option A | Completed |
| Option B | Completed |
| Option C | Completed |

Các prototype sử dụng canned AI output và interaction giả lập để kiểm tra concept, không sử dụng model/API thật.

---

# Reset Path

Mỗi prototype có thể quay lại context ban đầu để tester tiếp tục thử option khác.

```text
Prototype interaction

↓

Reset

↓

Common learning context
```
