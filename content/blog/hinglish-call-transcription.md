---
title: "Hinglish call transcription: why English-first AI misses what buyers say"
summary: Hinglish transcription turns calls that mix Hindi and English into text without dropping the Hindi half. English-first tools often delete or mishear Hindi words, so test any tool on your own sales calls and check that quantities, prices, dates and promises survive.
category: Agentic CRM
date: 2026-11-29
slug: hinglish-call-transcription
thumb: hinglish-transcript
keyword: Hinglish transcription
---

## Hinglish call transcription: why English-first AI misses what buyers say

Hinglish transcription is turning a call where people switch between Hindi and English, often mid-sentence, into accurate text. Tools built for English tend to drop the Hindi words or hear them as English ones, so the transcript loses the quantity, price or date the buyer actually said. Before you trust any tool with sales calls, **test it on your own recorded calls** and check whether the details that matter come through.

## What is Hinglish transcription?

Hinglish transcription is speech to text for code-mixed Hindi and English. The model has to follow both languages in one sentence, keep each word in the right language and write the result in a script your team can read.

Researchers behind the HiACC Hinglish speech corpus estimate that more than 250 million people in India use code-switched speech, mostly Hindi blended with English ([Singh et al., Data in Brief, 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12329218/)). On a sales call, that is a buyer asking for "best rate" on "do hazaar metre" with "delivery Friday tak": one sentence, three details you cannot lose.

## Why do English-first transcription tools struggle with Hinglish?

They are built to expect one language per call. When Hindi words arrive in what the tool thinks is an English conversation, it either skips them or forces them into English words that sound similar.

A tester on the Zoom Developer Forum described exactly this in February 2026. In a Hinglish meeting, Hindi words such as "matlab" and "thoda sa" went missing from the transcript, whole Hindi phrases were dropped, and "hota" came out as "hotel" ([Zoom Developer Forum](https://devforum.zoom.us/t/zoom-cloud-recording-transcription-behavior-with-hindi-code-switched-audio/141709)).

![Three ways an English-first tool gets a fictional Hinglish buyer line wrong: Hindi words dropped so the price request and deadline vanish, Hindi heard as similar English words, and the line translated into English instead of transcribed. A code-mixed transcript keeps the rate request, the 2,000 metre quantity and the Friday deadline](/images/blog/hinglish-call-transcription-failures.webp)

The common failure points are:

- **Dropped words.** Short Hindi words carry meaning in a sales line. Lose "kam" or "tak" and a price request or a deadline vanishes.
- **Misheard words.** Hindi gets written as the nearest English word, which reads fine but means something else.
- **Translation instead of transcription.** A June 2026 benchmark by ServiceNow AI found that Whisper Large V3 Turbo, called without a language setting, tends to translate code-switched audio into English rather than transcribe it ([ServiceNow AI on Hugging Face](https://huggingface.co/blog/ServiceNow-AI/code-switching)). You get a tidy English summary, not what the buyer said.
- **Phone audio.** Sarvam's developer docs note that a large share of Indian voice traffic arrives as 8kHz phone audio, and that a mismatched sample rate garbles the output ([Sarvam AI docs](https://docs.sarvam.ai/api/getting-started/building-for-india)). Sales calls are mostly phone calls.

## How accurate is Hinglish speech to text today?

It has improved a lot, but results vary widely by model, and published benchmarks rarely use real Indian sales calls. Treat any accuracy figure as a starting point, not a promise for your calls.

Accuracy is usually measured as word error rate (WER): the share of words a model gets wrong compared with a careful human transcript. Lower is better. A few data points:

- **Monolingual models do badly.** The HiACC authors report that standard models trained on single-language data underperform by roughly 42% WER on their Hinglish test set ([Singh et al., 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12329218/)).
- **Training on code-mixed speech helps.** In the same study, a fine-tuned Whisper medium model reached 16% WER on adult Hinglish speech and 18% on children's ([Singh et al., 2025](https://pmc.ncbi.nlm.nih.gov/articles/PMC12329218/)).
- **Earlier work found similar gaps.** A 2022 Interspeech submission reported 21.77% WER on Hindi-English code-switched speech using a language-identification approach ([Chadha et al., arXiv](https://arxiv.org/abs/2203.16578)).

Even 16% WER means roughly one word in six is wrong. What matters is which words they are.

The ServiceNow benchmark adds two useful findings, although it tested European language pairs, not Hindi, using synthetic audio. The number of language switches in a sentence was the factor most consistently linked to an error appearing. And errors clustered on the English parts of mixed sentences; one explanation the authors give is that those parts often hold technical terms and names ([ServiceNow AI](https://huggingface.co/blog/ServiceNow-AI/code-switching)). In a sales call, the English words are often the product name, the unit or the deadline.

## Which details in a sales call must survive transcription?

The ones that turn into commitments. A transcript can get filler words wrong and still be useful, but not if it changes what the buyer asked for or what your rep promised.

Consider a fictional call. Meera S at Northwind Traders speaks to a buyer at Kaveri Textiles, who says: "2,000 metre chahiye, rate thoda kam karo, aur dispatch Friday tak ho jaana chahiye." Meera replies that she will send a revised quote by Thursday. The details that must come through intact are:

- **Quantity and unit:** 2,000 metres.
- **The ask:** a lower rate.
- **Deadlines:** dispatch by Friday, revised quote by Thursday.
- **Who promised what:** the rep committed to the quote, the buyer to nothing yet.
- **Names:** the company, the contact and any product or grade.

If the transcript turns "kam karo" into silence and "Friday tak" into "Friday", the summary says the buyer wants 2,000 metres on Friday. The price objection is gone, and so is the urgency. Numbers deserve extra care because Hinglish speakers say them both ways, "do hazaar" and "two thousand", sometimes in the same call.

## How do you test a transcription tool on your own Hinglish calls?

Run a small, structured test on your real calls before you roll anything out. The ServiceNow team's advice applies directly: benchmark the languages your customers actually speak, because performance varies a lot by model and language pair ([ServiceNow AI](https://huggingface.co/blog/ServiceNow-AI/code-switching)).

![Five-step test for a Hinglish transcription tool: pick 20 real calls you may use, list the quantities, prices, dates, promises and names that must survive, run the tool on real phone audio, mark each detail kept, changed or missing, and decide on the share of details kept rather than average word error rate](/images/blog/hinglish-call-transcription-test.webp)

1. **Pick 20 recent calls.** Choose calls you have a lawful basis to use, as covered in our [DPDP Act guide for sales teams](https://heigin.com/blog/dpdp-act-for-sales-teams). Include clear calls, noisy ones and calls heavy on Hindi.
2. **List the critical details first.** For each call, write down the quantities, prices, dates, promises and names before you see any transcript.
3. **Use real phone audio.** Test on the same recordings your team produces, not clean studio clips.
4. **Mark each detail.** Kept, changed or missing. This is close to the "answer error rate" idea in the ServiceNow benchmark, which checks whether key details such as names and dates can still be answered from the transcript.
5. **Decide on details kept.** A tool with a slightly worse WER that never loses a price or a date is the better choice for sales.

## Should a Hinglish transcript be in Roman or Devanagari script?

Use the script your team reads and searches in. For most Indian sales teams that type in Roman script, that means Hinglish written in Latin letters, with English words left as English.

Tools differ. Sarvam's speech-to-text API, for example, offers separate output modes for native script, romanised text and code-mixed text where English words stay in English ([Sarvam AI docs](https://docs.sarvam.ai/api/getting-started/building-for-india)). Users notice when the option is missing: an Adobe Premiere user asked for a Hinglish transcript option where the speech is Hindi and the script is English, and said editors were using several AI tools to get the result ([Adobe Community, 2025](https://community.adobe.com/feature-requests-730/hinglish-language-speech-to-text-for-captions-feature-request-indian-creators-1328964)).

Script matters for a CRM too. If a rep searches past calls for "rate kam", a transcript stored only in Devanagari will not match.

## How does HeiGin handle Hinglish sales calls?

HeiGin is an [agentic CRM](https://heigin.com/blog/what-is-an-agentic-crm) built for the way Indian teams sell, which includes calls that switch between Hindi and English. Two agents do this work:

- **Call agent.** Click to call from any lead, contact or deal. HeiGin records the call, transcribes English, Hindi and Hinglish, and writes the summary, intent score and follow-up tasks about a minute after hang-up.
- **Hinglish support.** Understands Hinglish the way India actually talks, so it follows the context of the sale in activity notes and updates the CRM from them.

The output lands where the team already works: on the lead, contact and deal pages, next to email threads on the same customer timeline. Suggested tasks are proposals, and Copilot never commits a change until a person clicks Confirm.

The buyer's price objection feeds [intent scoring](https://heigin.com/blog/ai-lead-scoring-buying-intent), the promised quote becomes a task with a date, and nobody spends the evening typing up calls, which is the problem we cover in [why sales reps don't update the CRM](https://heigin.com/blog/why-sales-reps-dont-update-crm). You can see what each agent reads and does on the [AI agents page](https://heigin.com/ai-agents) and the Hinglish calls scenario on the [use cases page](https://heigin.com/use-cases).

## Frequently asked questions

### What is Hinglish transcription?

Hinglish transcription is converting speech that mixes Hindi and English into text. A good transcript keeps both languages, puts each word in the right language and uses a script the reader understands. It matters for Indian sales calls, where buyers often switch languages mid-sentence.

### Can Whisper transcribe Hinglish?

It can, but results depend on the model size and setup. A 2025 study found a fine-tuned Whisper medium model reached 16% word error rate on adult Hinglish speech. A 2026 benchmark found Whisper Large V3 Turbo, run without a language setting, tends to translate code-switched audio into English instead of transcribing it.

### What is a good word error rate for Hinglish speech to text?

Lower is better, but there is no single safe number. Published Hinglish results range from around 16% to over 20% WER depending on model and data, and none of them used your calls. For sales, check whether quantities, prices, dates and promises survive rather than relying on the average.

### Why does my transcription tool skip Hindi words?

Most tools assume one language per recording. When Hindi words appear in what the tool treats as English, it may drop them or write them as similar-sounding English words. Choose a tool that supports code-mixed Hindi and English, and test it on your own phone recordings.

### Should sales call transcripts be stored in Roman script or Devanagari?

Store them in the script your team reads and searches in. Many Indian sales teams type in Roman script, so a romanised Hinglish transcript with English words kept in English is usually easiest to search and quote. Some transcription APIs let you choose the output script.

## Sources

- [HiACC: Hinglish adult and children code-switched corpus (Singh, Singh and Kadyan, Data in Brief, July 2025)](https://pmc.ncbi.nlm.nih.gov/articles/PMC12329218/)
- [Code Switched and Code Mixed Speech Recognition for Indic languages (Chadha et al., arXiv, 2022)](https://arxiv.org/abs/2203.16578)
- [Can Voice Agents Handle Bilingual Customers? Benchmarking Frontier ASR on Code-Switched Speech (ServiceNow AI on Hugging Face, June 2026)](https://huggingface.co/blog/ServiceNow-AI/code-switching)
- [Zoom Cloud Recording Transcription Behavior with Hindi/Code-Switched Audio (Zoom Developer Forum, February 2026)](https://devforum.zoom.us/t/zoom-cloud-recording-transcription-behavior-with-hindi-code-switched-audio/141709)
- [Building for Indian Languages (Sarvam AI docs)](https://docs.sarvam.ai/api/getting-started/building-for-india)
- [Hinglish language speech to text for Captions, feature request (Adobe Community, September 2025)](https://community.adobe.com/feature-requests-730/hinglish-language-speech-to-text-for-captions-feature-request-indian-creators-1328964)
