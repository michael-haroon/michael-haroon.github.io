---
title: "MSTR-MSTU Pairs Trading Analysis"
description: "Rigorous analysis of the MSTR-MSTU pairs trade. YFinance data made it look extremely profitable, but real quotes, borrowing costs, and wide bid-ask spreads told a different story."
category: "Trading"
technologies:
  - Python
  - Pandas
  - YFinance
githubUrl: "https://github.com/michael-haroon/MSTR-MSTU-tracking-error-analysis"
liveUrl: ""
featured: true
order: 5
image: "https://static.stocktitan.net/company-logo/mstr-lg.webp"
blogSlug: "MSTR-MSTU"
---

Pairs trading analysis on MSTR and its 2x leveraged ETF MSTU. The key finding was that free data sources made the strategy look extremely profitable, but real-world frictions (borrowing costs, bid-ask spread on MSTU) reduced returns to nearly nothing on $1000 capital.
