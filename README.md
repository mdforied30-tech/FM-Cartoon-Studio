# 🎬 FM Cartoon Studio

Browser এ চলা 2D cartoon studio। Prompt বা voice দিলে অটো animation video হয়, তারপর ছোট ছোট জিনিস বদলে নিজের মতো করা যায়।

## কী কী আছে (v1)

- **২৮ character**: ছেলে, মেয়ে, বাবা, মা, দাদু, দাদি, শিশু, স্যার, ডাক্তার, পুলিশ, কৃষক, দোকানদার, বাবুর্চি, ছাত্রী, বিড়াল, কুকুর, খরগোশ, ভালুক, পান্ডা, সিংহ, বানর, বাঘ, হাতি, গরু, রোবট, এলিয়েন, মনস্টার, ভূত
- **২৭ background**: ঘর, শোবার ঘর, রান্নাঘর, ক্লাসরুম, স্কুল, বাজার, শহরের রাস্তা, গ্রামের রাস্তা, ধানক্ষেত, নদী, পার্ক, খেলার মাঠ, সমুদ্র, জঙ্গল, পাহাড়, মরুভূমি, বরফের দেশ, মহাকাশ, পানির নিচে, শহর, হাসপাতাল, রেল স্টেশন, খামার, গুহা, রাজবাড়ি, জন্মদিন, মেলা
- **২২ theme** (আলো/আবহাওয়া): ভোর, সন্ধ্যা, রাত, বৃষ্টি, ঝড়, তুষার, কুয়াশা, শরৎ, বসন্ত, পুরনো, সাদা-কালো, নিয়ন, ভুতুড়ে, স্বপ্নময়, কনফেটি, জলের নিচে, জোনাকি ইত্যাদি
- **২৯ prop**: রিকশা, নৌকা, গরু, আম, কেক, বাস, সাইকেল ইত্যাদি
- **৮ action** (হাঁটা, দৌড়, লাফ, নাচ, হাততালি…) ও **৬ মুখের ভাব**
- **Voice**: Record বা file দাও। Character এর মুখ voice এর সাথে নড়ে (lip-sync)
- **AI (Gemini)**: Prompt লিখলে অটো scene সাজায়। Voice দিলে AI সেটা শুনে scene বানায়
- Stage এ character/prop ধরে টেনে সরানো, scene কপি/সরানো/মোছা, ক্যামেরা effect, subtitle, background music
- **Video export**: Chrome এ `.mp4`, অন্য browser এ `.webm`

সব ছবি code দিয়ে আঁকা, তাই copyright সমস্যা নেই।

## GitHub এ আপলোড

Folder এর ভেতরের সব file (index.html, style.css, js/ ফোল্ডার, README.md, netlify.toml) repo এর root এ থাকবে।

```bash
cd cartoon-studio
git init
git add .
git commit -m "FM Cartoon Studio v1"
git branch -M main
git remote add origin https://github.com/<তোমার-username>/<repo-name>.git
git push -u origin main
```

## Netlify এ publish

1. Netlify → Add new site → Import from GitHub → repo বেছে নাও
2. Build command: ফাঁকা রাখো। Publish directory: `.` (root)
3. Deploy

কোনো build বা server লাগে না, এটা পুরো static site।

## APK বানানো (GitHub Actions)

`.github/workflows/android.yml` আছে। Repo তে push করলে GitHub নিজে APK বানায়।

1. Push করার পর repo → **Actions** → **Build Android APK** (প্রায় ৫-১০ মিনিট)
2. সবুজ ✅ হলে ওই run খুলে নিচে **Artifacts** থেকে `FM-Cartoon-Studio-apk` নামাও
3. Zip খুলে `app-debug.apk` ফোনে install করো

নিজে চালাতে: Actions → Build Android APK → **Run workflow**।
APK এ Video export করলে শেষে Share menu আসে, সেখান থেকে Gallery/Drive এ save করা যায়।

## Gemini API key

প্রথমবার app খুলে **⚙ Settings** এ key বসাও। এটা browser এর localStorage এ save হয়, বারবার দিতে হবে না। Key শুধু তোমার browser থেকে Google এ যায়।

## নোট

- Voice/music file শুধু ওই session এ থাকে (reload করলে আবার দিতে হবে)। Scene গুলো auto-save হয়।
- Video export real-time এ চলে (৩০ সেকেন্ডের video = ৩০ সেকেন্ড লাগে)। তখন screen চালু রাখো।
- AI audio শুনতে পারে সর্বোচ্চ ~৮ মিনিট।

## ফাইল গঠন

```
index.html      পেজ
style.css       ডিজাইন
js/draw.js      character আঁকা
js/backgrounds.js  background আঁকা
js/props.js     prop ও theme
js/engine.js    animation, voice, lip-sync, export
js/ai.js        Gemini
js/app.js       editor UI
```

নতুন character/background যোগ করতে `draw.js` এর `FM.CHARS` বা `backgrounds.js` এর `BG` এ এক লাইন যোগ করলেই হয়।


## 🆕 v2 নতুন কী কী

- **৪৯ character** (২১টি ইতিহাসের: রাজা, নবাব, সিপাহী, মুক্তিযোদ্ধা, জেলে, পণ্ডিত…), **৪৭ background** (দরবার, দুর্গ, শহীদ মিনার, যুদ্ধক্ষেত্র, বন্দর, বন্যা, যানজট, খরা…), **৫২ prop** (তলোয়ার, কামান, পতাকা, জাহাজ, ঘোড়া…), **২৮ theme** (পুরনো ফিল্ম, যুদ্ধের ধোঁয়া…)।
- **সব Ratio**: 16:9, 9:16, 1:1, 4:5, 4:3, 21:9 + HD (1.5x)। Stage এর উপরের select থেকে বদলাও।
- **AI Voice-over**: Gemini TTS দিয়ে ৩০টি voice, ১৫টি tone। Character অনুযায়ী অটো voice; Narrator আলাদা। Voice ট্যাব থেকে "সব voice বানাও"। Export এর আগে বাকি voice অটো বানায়।
- **Video এর ধরন**: গল্প / ইতিহাস (ডকুমেন্টারি) / শিক্ষামূলক / সচেতনতা।
- **🪄 AI Asset**: library তে যা নেই, Gemini image model দিয়ে নিজে বানায় (character/background/prop)। AI video বানানোর সময় অটো, আর Asset ট্যাব থেকে হাতেও।
- Settings এ TTS model ও Image model বাছাই করা যায়।

### সীমাবদ্ধতা
- AI voice ও AI asset এর জন্য Gemini API key ও quota লাগে; কিছু model পরিবর্তন হলে Settings এ অন্য model বাছো।
- ইতিহাসের তথ্য AI নিজে লেখে — প্রকাশের আগে অবশ্যই যাচাই করো।

## 🆕 v2.1 — ডকুমেন্টারির জন্য আরও কনটেন্ট
- **৭৩ character** (বিশ্ব ইতিহাস: ফারাও, রোমান, গ্রিক দার্শনিক, ভাইকিং, সামুরাই, চীনা সম্রাট, মঙ্গোল, সুলতান, মহারাজা, মায়া পুরোহিত, অভিযাত্রী, জলদস্যু, প্রত্নতাত্ত্বিক, জাদুকর, গোয়েন্দা, আদিম মানুষ…)।
- **৭৪ background**: বিশ্ব ইতিহাস, রহস্যময় স্থান (বারমুডা, ভুতুড়ে বাড়ি, স্টোনহেঞ্জ, মাচু পিচু…), বাংলাদেশের স্থান (ষাট গম্বুজ, কান্তজিউ, পুরান ঢাকা, ৭ মার্চের জনসভা, সুন্দরবন…)।
- **৮৩ prop**, **৩৩ theme**, নতুন হাতের জিনিস (বর্শা, ধনুক, দূরবীন, জাদুদণ্ড…)।
- AI ট্যাবে **⚡ ডকুমেন্টারি টপিক**: ~৭০টি বিষয় এক ক্লিকে বসে। বড় video (১৫ মিনিট পর্যন্ত লক্ষ্য) দেওয়া যায়।
- দ্রুততা: voice একসাথে ৪টা করে বানায়, scene strip ছবি cache হয়।

## v2.2 – Animation polish
Breathing, squash & stretch, head tilt/nod, soft shadow, eye sparkle, smooth camera ease + soft drift, character pop-in bounce, vignette.
