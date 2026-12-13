# Thet Paing Recap Studio

ဒီ Project မှာ Website နဲ့ Windows Desktop app အတွက် အခြေခံဗားရှင်း ပါဝင်ပါတယ်။

## ပါဝင်ပြီးသား
- RecapKit-inspired dark dashboard
- Gemini API မှတစ်ဆင့် အင်္ဂလိပ်စာသားကို မြန်မာ Movie Recap ဟန်ဖြင့် ဘာသာပြန်ခြင်း
- Character Dialogue mode
- မြန်မာရလဒ် Copy / TXT Download
- Local Draft သိမ်းခြင်း
- Video ဖိုင်ရွေးပြီး Local Preview ကြည့်ခြင်း
- Windows Desktop app အတွက် Electron project

## လိုအပ်ချက်
Node.js 20 သို့မဟုတ် ပိုသစ်သောဗားရှင်း၊ Gemini API Key။

## ပထမဆုံး စတင်ရန်
1. ဒီ ZIP ကို ဖြည်ပါ။
2. Project folder ထဲက `.env.example` ကို `.env` အဖြစ် ကူး/အမည်ပြောင်းပါ။
3. `.env` ကိုဖွင့်ပြီး `GEMINI_API_KEY=` နောက်မှာ ကိုယ့် Gemini API Key ထည့်ပါ။
4. Terminal မှာ `npm install` လုပ်ပါ။
5. Website အတွက် `npm start` လုပ်ပြီး `http://localhost:3210` ကိုဖွင့်ပါ။
6. Windows app အတွက် `npm run desktop` လုပ်ပါ။
7. Windows installer ထုတ်ရန် `npm run desktop:build` လုပ်ပါ။ ထွက်လာသော installer ကို `dist` သို့မဟုတ် `release` folder ထဲမှာ ရှာပါ။

## လုံခြုံရေး
- `.env` ဖိုင်ကို GitHub သို့ မတင်ပါနှင့်။
- Gemini API Key ကို HTML/JavaScript ထဲ မထည့်ပါနှင့်။
- Server ကို အများသုံး Internet ပေါ်တင်မည်ဆိုလျှင် HTTPS၊ login/rate limiting နှင့် သင့်လျော်သော hosting configuration ထပ်ထည့်ပါ။

## လက်ရှိကန့်သတ်ချက်
ဒီဗားရှင်းမှာ Gemini စာသားဘာသာပြန်ခြင်း အလုပ်လုပ်ရန် backend ပါဝင်ပါတယ်။ ဗီဒီယိုမှ အလိုအလျောက် transcript ထုတ်ခြင်း၊ AI voiceover၊ subtitle timing နှင့် MP4 video rendering/export တို့ မပါသေးပါ။ အဲဒီလုပ်ဆောင်ချက်တွေကို နောက်အဆင့်မှာ ထပ်တိုးရပါမယ်။
