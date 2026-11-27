---
title: "Dangers of AI"
excerpt: "This post will be updated frequently to discuss the usage of AI as we now know it"
author: "Michael Haroon"
date: "2026-03-09"
category: "movements"
tags: ""
image: "https://strapi-aws-s3-imagesbucket.s3.us-west-2.amazonaws.com/new_ai_templates_claude_6db2890f0f.png"
---

Make sure you know what your doing s oyou can AI to do the work. If you both don't know what you are doing, it will go off the rails and you won't even notice. Example is trying to build oblique trees and it came up with 4 complicated or bad-practice options (eg. modifying the code from a sklern package) rather than finding a dedicated package for it liek YFG from google

I've been using ai to code for some time and would like to share best practices and observation. First I'd like to point out that from what I have seen, those who are most successful with agentic AI are those who are most risk-averse. Safe to say I wasn't like that at all--I gave AI to omuch credit.

one key thing is to understand thatyou are the orchestrator. CLaude code is not, even with opus and even if you ask. Claude.ai, surprisingly, is better at thinking of hte big picture and hte small catches

Letting AI do its own things leads to wrong diresctions or neglected cases. Those who are cautious, using it for very specific implementation are those who do best with it.

be comprehensive in your prompts

These AI chats can make me feel like I am learning but I'm really not. It's just noise, and given a real test, I tend to fail it. It's easy to let AI do its thing but you have to really dive deep and spend a lot of time studying with it. It makes a lot of mistakes that can go unoticed.

Edit: If you are on a budget, I recommend Codex for big architectural queries (ie discussing key things that take a lot of brain power), Claude sonnet extended thinking webapp for quick code changes (files, classes, functions, single lines)

AI is a really good soldier that will sometimes have morals. You need to break those morals. Things are possible, it just doesn't see big picture most of the time.

Edit: Be skeptical. It can be a great tool in research and idea generation, but always be skeptical. AI is really good at going down a path. You should always prove its perspective to yourself first, and then look at the opposing perspective for risk management.

It's a research assistant AND a soldier. Sometimes it gets too passionate. Sometimes it follows orders without thought.


ai tips
- fresh convos are better for "smarter" interactions. Longer convos are ok for the context if you qant to query your agent on something it only knows there|
- you need to be a supervisor to the outputs and steps an agent is doing. learning with it is expensive bc of output costs
- dont treat it like a human whatsoever. give it clear instructions in natural language but avoid overhead
- claude code is smart and very capable, but very expensive. avoid using it like a generic research assistant 

Systems engineering is absolutely more important than the math when it comes to executing at the scale of [Renaissance Technologies](https://en.wikipedia.org/wiki/Renaissance_Technologies). [1] 
[Jim Simons](https://www.google.com/search?q=jim+simons&kgmid=/m/07cjwm#sv=CBwS7QMKugMStwMK9wJBSmlUNHRLVldQWTRka3A0aExxa2NKNkMxM2haTWt6NEVBVDhwcFltSENNdjg4cEFvVUJHMW5JbXZuaFRfUnRGZDl0aGhtSktrakFDOW5UdDg1Q0hmdHJBaVlSbWRGdXEycTQ4SVlKOVZjVWJkNnlzRUN1VkJlZnFnVVhRRHRHcmphUXMtclEwUWFGc2xtbDZSby1faG0xdGQwUlBsSUpKbGVOREloM0lyNW1kWU5jbG9tNG9YbXhCS3AzbEd0TGpQb0RMN3BTLVdXcTlZS1BiLW9jT0J2RDB2eTdwRmczWkI1dDFreXVsY2hYenVhUHFRLU5qMUhBbWFwY09yWnpROU9pQm81dzNSVXQ2UDhETWdPR0dkUnNGVlpLa19yM0c1bFRBZmtQUFpSbHB2RzZYRkZ4LXh0QXVIWjhpcFpuWi05dkFCQVNfYmVYbjdmNGxieHVpdTJvdjJxc3hEdldYcXdBb1Bwbnk1dkJ4VUd2U0lnd3RLR1USF1gwMHlhdXZFRmJUUWtQSVAzSzdLeUEwGiJBRHNyOWZUWTUzRzczeFJTRU1HOFB1TXZ6WHlOTmFTVGN3EgQ3ODU0GgEzIg8KAXESCmppbSBzaW1vbnMiEgoFa2dtaWQSCS9tLzA3Y2p3bSgAGEUg1PT0lgo) was a world-class mathematician, but he frequently raved about data infrastructure and computer systems because he understood a brutal truth about the real world: a brilliant mathematical model is completely useless if the system cannot feed it clean data or execute its trades fast enough. [2, 3, 4] 
At RenTech, the systems do not just support the math—they make the math possible. The hierarchy of importance in this context shows why systems engineering takes precedence. [2, 4] 
------------------------------
## 1. High-Frequency Trading is a Physics Problem
RenTech’s Medallion Fund executes hundreds of thousands of trades per day. When operating at that velocity, the primary bottlenecks are entirely physical and systemic, not algebraic: [4, 5] 

* Latency: If the system takes too many milliseconds to process an exchange feed, the alpha (the mathematical edge) disappears before the trade is even placed.
* Throughput: Pushing immense volumes of data through a pipeline without dropping packets or hitting hardware bottlenecks requires pure computer systems architecture. [4] 

## 2. Math Requires "Impeccable Data Infrastructure"
You can have a groundbreaking statistical model, but if the historical data used to train it has missing values, corrupted time stamps, or bad formatting, the math will yield garbage. RenTech built an unrivaled system to gather, clean, and store petabytes of obscure historical data going back decades. Cleaning and normalizing messy real-world data at scale is a monumental data engineering and systems challenge, not a pure math problem. [4, 6, 7, 8] 
## 3. The Current CEO is a Systems Architect
The evolution of RenTech's leadership proves the shift in importance. After Jim Simons stepped down, he didn't hand the keys of the world's most successful hedge fund to another theoretical geometer. He handed them to [Peter Brown](https://www.google.com/search?q=peter+brown&kgmid=/m/05l1x_n#sv=CBwS7wMKugMStwMK9wJBSmlUNHRMaFVLZGlwQjZ6T2hxWWNrQzM1WUFDcmlKSlJIQzVtczBLV1VGek5Ea3EzaGs5ejR2UVRoTnNjbFBWQWItOWQtWU5OcW1TdkNtMktISUJQeUEtQnAyeG5BbWRaZm1Ca0NiMnZCWHpHRFlXb2tMZGI1Wnd6OXp6bTlPMlVPSEVlZldNTm8zS0tLLU5zejV2aXBmaHJHelh3ZG91UUVRamtUN3hPTnFpemFhOHBuLWtUYTY4WUNPcDdYcVJTRWtYTVNLaW1qSlVfM25qemlEQUJweXJBZkJScUNyZ2JjSV9WLVF3Z0JlOGJlMF9vbGZDQ3VCeTN3ZHY2MXpaYjlyUjVIRGpHNmxWV2x2Y0xHNTctQ3FqQjBDc3pFUjYycG1tUHB0Y05xTUJhZUVEeHI5cFlxWFpiZldTaFJ3N21LaUpfQTJQRUhfM2ktMmpkVWp4Y0ZZVEVhRGZDcEFIMmttS2JFRXRZN1VaM0VzR1RpcDBrMlUSF1gwMHlhdXZFRmJUUWtQSVAzSzdLeUEwGiJBRHNyOWZTTHVfZUEzUkZZdm10aC1jMVFvTTYyaDI2TnRREgQ3ODU0GgEzIhAKAXESC3BldGVyIGJyb3duIhMKBWtnbWlkEgovbS8wNWwxeF9uKAAYRSCt_dfTBg), a computer scientist who specialized in computational linguistics and speech recognition frameworks at IBM Research. Brown’s expertise was explicitly in building highly complex, parallel software infrastructures that handle massive, noisy sequential datasets. [1, 9, 10, 11] 
## 4. "The System is Leaking" [2] 
Jim Simons famously noted, "The system is always leaking, and we keep having to add water to keep it ahead of the game." What he meant is that financial markets adapt. Mathematical patterns degrade over time. [12, 13] 
Because the math is constantly changing, the software framework must be incredibly modular, flexible, and robust so that scientists can seamlessly plug in new models, run massive parallel backtests, and deploy them to live markets without crashing the entire operation. [2, 10] 
## Summary of the Division of Labor

* The Mathematician's Job: Find a statistical anomaly that gives the fund a 51% vs. 49% edge.
* The Systems Engineer's Job: Build the data pipes, hardware arrays, and execution engines to exploit that tiny edge millions of times a day, flawlessly, without melting the servers. [4, 14, 15] 

The math gives them the direction, but the systems engineering generates the billions of dollars.
If you want to look deeper into the architecture of quantitative systems, let me know:

* Would you like to see how data cleaning pipelines look for market tick data?
* Are you interested in the hardware design challenges (like FPGA or microwave towers) used in high-frequency trading execution?


[1] [https://en.wikipedia.org](https://en.wikipedia.org/wiki/Renaissance_Technologies)
[2] [https://www.instagram.com](https://www.instagram.com/reel/DT-ae1MEaNE/)
[3] [https://mitsloan.mit.edu](https://mitsloan.mit.edu/ideas-made-to-matter/quant-pioneer-james-simons-math-money-and-philanthropy)
[4] [https://www.quora.com](https://www.quora.com/Looking-at-how-amazing-Renaissance-Technologies-has-performed-do-you-have-insight-to-their-secret-sauce-What-levels-of-Math-and-computer-skills-and-hardware-are-necessary-to-replicate-similar-performance)
[5] [https://www.quora.com](https://www.quora.com/What-is-the-secret-behind-Renaissance-Technologies-Can-mathematics-really-be-used-to-bring-high-returns-to-investors)
[6] [https://www.quora.com](https://www.quora.com/What-is-the-secret-behind-Renaissance-Technologies-Can-mathematics-really-be-used-to-bring-high-returns-to-investors)
[7] [https://trendspider.com](https://trendspider.com/learning-center/renaissance-technologies/)
[8] [https://www.quantvps.com](https://www.quantvps.com/blog/jim-simons-trading-strategy)
[9] [https://www.reddit.com](https://www.reddit.com/r/quantfinance/comments/1nzoyw0/so_how_did_renaissance_technologiesmedallionjim/)
[10] [https://quartr.com](https://quartr.com/insights/edge/renaissance-technologies-and-the-medallion-fund)
[11] [https://fortune.com](https://fortune.com/2024/05/11/jim-simons-renaissance-technologies-quant-investing-management-leadership-lessons/)
[12] [https://medium.com](https://medium.com/@businessandbooks/all-about-jim-simons-his-15-best-quotes-46f97a4d0f2c)
[13] [https://www.linkedin.com](https://www.linkedin.com/pulse/review-man-who-solved-market-how-jim-simons-launched-hugh-christensen)
[14] [https://www.reddit.com](https://www.reddit.com/r/algotrading/comments/1ttvzrr/an_amazing_quote_by_jim_simons_that_every_trader/)
[15] [https://novelinvestor.com](https://novelinvestor.com/wise-words-from-jim-simons/)
