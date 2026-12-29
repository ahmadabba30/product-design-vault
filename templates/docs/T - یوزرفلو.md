---
title: "یوزرفلو - {{title}}"
description: قالب یوزرفلو.
type: user-flow
product: ""
feature: ""
status: draft
owner: ""
created: {{date:YYYY-MM-DD}}
tags: [design, flow]
direction: rtl
---

# یوزرفلو - {{title}}

## نقطهٔ شروع و هدف کاربر

## فلوی اصلی

```mermaid
flowchart TD
    A[شروع] --> B{تصمیم}
    B -->|بله| C[اقدام]
    B -->|خیر| D[مسیر جایگزین]
    C --> E[پایان]
```

## مسیرهای جایگزین

## نقاط شکست
*هر جایی که کاربر می‌تواند گیر کند، باید مسیر خروج داشته باشد.*

## وضعیت‌ها

```mermaid
stateDiagram-v2
    [*] --> پیش‌نویس
    پیش‌نویس --> فعال
    فعال --> [*]
```
