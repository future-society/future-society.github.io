const sources = [
  {
    "id": "g26",
    "platform": "google",
    "gatekeeper": "Alphabet",
    "year": 2026,
    "title": "Alphabet overview",
    "note": "Covers seven services as of 1 November 2025. Alphabet says Android does not profile consumers under Article 15.",
    "url": "https://storage.googleapis.com/transparencyreport/report-downloads/pdf-report-aa_2025-11-1_2025-11-1_en_GB_v1.pdf"
  },
  {
    "id": "am97",
    "platform": "amazon",
    "gatekeeper": "Amazon",
    "year": 2026,
    "title": "Overview",
    "url": "https://assets.aboutamazon.com/21/bb/6da7410948808d037d73ef5f4b7f/2026-profiling-report.pdf"
  },
  {
    "id": "am98",
    "platform": "amazon",
    "gatekeeper": "Amazon",
    "year": 2026,
    "title": "Store annex",
    "url": "https://assets.aboutamazon.com/a9/31/f219bcb24450adaaf39d2d96e0ee/2026-profiling-report-annex-1.pdf"
  },
  {
    "id": "am99",
    "platform": "amazon",
    "gatekeeper": "Amazon",
    "year": 2026,
    "title": "Ads annex",
    "url": "https://assets.aboutamazon.com/ad/a8/8976f31c4777a8c100ff1933123b/2026-profiling-report-annex-2.pdf"
  },
  {
    "id": "a25",
    "platform": "amazon",
    "gatekeeper": "Amazon",
    "year": 2025,
    "title": "Overview",
    "url": "https://assets.aboutamazon.com/9c/04/6d809ce7489c86e25d5a8755e68b/amazon-profiling-report-2025.pdf"
  },
  {
    "id": "a251",
    "platform": "amazon",
    "gatekeeper": "Amazon",
    "year": 2025,
    "title": "Store annex",
    "url": "https://assets.aboutamazon.com/fd/99/be739fe6492894f5f22af34a6ab6/amazon-profiling-report-2025-annex-1.pdf"
  },
  {
    "id": "a252",
    "platform": "amazon",
    "gatekeeper": "Amazon",
    "year": 2025,
    "title": "Ads annex",
    "url": "https://assets.aboutamazon.com/64/ae/fd140e7e4db9931f27a100ff4071/amazon-profiling-report-2025-annex-2.pdf"
  },
  {
    "id": "apple",
    "platform": "apple",
    "gatekeeper": "Apple",
    "year": null,
    "title": "App Store overview",
    "note": "Apple describes automated personalisation on a public web page. No filing year is shown.",
    "url": "https://www.apple.com/legal/privacy/en-ww/personalized-user-experiences/"
  },
  {
    "id": "b26",
    "platform": "booking",
    "gatekeeper": "Booking Holdings",
    "year": 2026,
    "title": "Booking.com",
    "url": "https://www.bookingholdings.com/wp-content/uploads/2026/11/2026-DMA-Consumer-Profiling-Report-1.pdf"
  },
  {
    "id": "b25",
    "platform": "booking",
    "gatekeeper": "Booking Holdings",
    "year": 2025,
    "title": "Booking.com",
    "url": "https://www.bookingholdings.com/wp-content/uploads/2025/11/2025-DMA-Consumer-Profiling-Report-.pdf"
  },
  {
    "id": "b24",
    "platform": "booking",
    "gatekeeper": "Booking Holdings",
    "year": 2024,
    "title": "Booking.com",
    "url": "https://www.bookingholdings.com/wp-content/uploads/2024/11/DMA-Consumer-Profiling-Report.pdf"
  },
  {
    "id": "tt25",
    "platform": "tiktok",
    "gatekeeper": "ByteDance",
    "year": 2025,
    "title": "TikTok report",
    "url": "https://sf16-va.tiktokcdn.com/obj/eden-va2/uhsllrta/DMA/2025%20DMA/ByteDance%202025%20DMA%20Article%2015%20Public%20Report.pdf"
  },
  {
    "id": "t24",
    "platform": "tiktok",
    "gatekeeper": "ByteDance",
    "year": 2024,
    "title": "TikTok overview",
    "url": "https://sf16-va.tiktokcdn.com/obj/eden-va2/uhkklyeh7othpu/ByteDance%20Consumer%20Profiling%20Techniques%20Public%20Overview.pdf"
  },
  {
    "id": "mm24",
    "platform": "meta",
    "gatekeeper": "Meta",
    "year": 2024,
    "title": "Meta overview",
    "note": "Copy of Meta’s public overview hosted by MLex.",
    "url": "https://content.mlex.com/Attachments/2024-03-06_69K2JU623XIL53ZE%2F430029943_366428169639871_218760110681314413_n.pdf"
  },
  {
    "id": "m26",
    "platform": "linkedin",
    "gatekeeper": "Microsoft",
    "year": 2026,
    "title": "Overview",
    "url": "https://www.microsoft.com/content/dam/microsoft/mscle/documents/presentations/Microsoft_DMA_Consumer_Profiling_Report.pdf"
  },
  {
    "id": "ms19",
    "platform": "linkedin",
    "gatekeeper": "Microsoft",
    "year": 2026,
    "title": "Windows annex",
    "url": "https://www.microsoft.com/content/dam/microsoft/mscle/documents/presentations/Microsoft_DMA_Consumer_Profiling_Report%E2%80%93Windows_Section_2_Annex.pdf"
  },
  {
    "id": "ms21",
    "platform": "linkedin",
    "gatekeeper": "Microsoft",
    "year": 2026,
    "title": "LinkedIn annex",
    "url": "https://www.microsoft.com/content/dam/microsoft/mscle/documents/presentations/Microsoft_DMA_Consumer_Profiling_Report%E2%80%93LinkedIn_Section_2_Annex.pdf"
  },
  {
    "id": "ms29",
    "platform": "linkedin",
    "gatekeeper": "Microsoft",
    "year": 2025,
    "title": "Overview",
    "url": "https://www.microsoft.com/content/dam/microsoft/mscle/documents/presentations/Microsoft%20DMA%20Consumer%20Profiling%20Report.pdf"
  },
  {
    "id": "ms31",
    "platform": "linkedin",
    "gatekeeper": "Microsoft",
    "year": 2025,
    "title": "Windows annex",
    "url": "https://www.microsoft.com/content/dam/microsoft/mscle/documents/presentations/Microsoft_DMA_Consumer_Profiling_Report_Windows_Section_2_Annex.pdf"
  },
  {
    "id": "ms33",
    "platform": "linkedin",
    "gatekeeper": "Microsoft",
    "year": 2025,
    "title": "LinkedIn annex",
    "url": "https://www.microsoft.com/content/dam/microsoft/mscle/documents/presentations/Microsoft_DMA_Consumer_Profiling_Report%20_LinkedIn_Section_2_Annex.pdf"
  },
  {
    "id": "ms41",
    "platform": "linkedin",
    "gatekeeper": "Microsoft",
    "year": 2024,
    "title": "Overview",
    "url": "https://www.microsoft.com/content/dam/microsoft/mscle/documents/presentations/DMA.100160%20-%20Microsoft%20Consumer%20Profiling%20Report%20%28Non-Confidential%29.pdf"
  },
  {
    "id": "ms43",
    "platform": "linkedin",
    "gatekeeper": "Microsoft",
    "year": 2024,
    "title": "Windows annex",
    "url": "https://www.microsoft.com/content/dam/microsoft/mscle/documents/presentations/DMA.100160%20-%20Microsoft%20Consumer%20Profiling%20Report%20-%20Annex%201%20-%20Windows%20%28Non-Confidential%29.pdf"
  },
  {
    "id": "ms45",
    "platform": "linkedin",
    "gatekeeper": "Microsoft",
    "year": 2024,
    "title": "LinkedIn annex",
    "url": "https://www.microsoft.com/content/dam/microsoft/mscle/documents/presentations/DMA.100160%20-%20Microsoft%20Consumer%20Profiling%20Report%20-%20Annex%202%20-%20LinkedIn%20%28Non-Confidential%29.pdf"
  },
  {
    "id": "ms47",
    "platform": "linkedin",
    "gatekeeper": "Microsoft",
    "year": 2024,
    "title": "Windows audit",
    "url": "https://www.microsoft.com/content/dam/microsoft/mscle/documents/presentations/DMA.100160%20-%20Microsoft%20Consumer%20Profiling%20Report%20-%20Annex%203%20-%20Audit%20Report%20Windows%20%28Non-Confidential%29.pdf"
  },
  {
    "id": "ms49",
    "platform": "linkedin",
    "gatekeeper": "Microsoft",
    "year": 2024,
    "title": "LinkedIn audit",
    "url": "https://www.microsoft.com/content/dam/microsoft/mscle/documents/presentations/DMA.100160%20-%20Microsoft%20Consumer%20Profiling%20Report%20-%20Annex%204%20-%20Audit%20Report%20LinkedIn%20%28Non-Confidential%29.pdf"
  }
];
