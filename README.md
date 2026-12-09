# DRCS Raipur Office — PACS दैनिक धान खरीदी लिमिट वृद्धि (Per Day Limit) पोर्टल

कार्यालय उप पंजीयक, सहकारी संस्थाएं, जिला रायपुर (छ.ग.) के लिए तैयार किया गया नया वेब पोर्टल (खरीफ विपणन वर्ष 2026-27):

- **`index.html`**: PACS / उपार्जन केंद्र दैनिक खरीदी लिमिट वृद्धि प्रपत्र
  - 14 शाखाएँ → 159 उपार्जन केंद्र (PDF सूची अनुसार) कैस्केडिंग ड्रॉपडाउन
  - **14 दिसम्बर 2026 से 15 जनवरी 2027** तक की सभी गणनाएँ स्वतः (Auto-Calculation)
  - उदाहरण सहित सरल बॉक्स (Target, 14 Dec तक खरीदी, वर्तमान Per Day Limit, शेष कार्य दिवस)
  - लाल बोल्ड विशेष नोट एवं प्रभारी की अनिवार्य सहमति (Checkbox) के बाद ही सबमिट
- **`dashboard.html`**: AR Sir 360° Monitoring Dashboard (पासवर्ड: `drcs#2026`)
  - मल्टी-लेवल फ़िल्टर (शाखा, समिति, खोज, प्रविष्टि स्थिति, Limit आवश्यकता, अतिरिक्त Limit रेंज)
  - शाखा वार कार्ड, उपार्जन केंद्र वार कार्ड एवं पूर्ण तालिका
  - **Excel (`.xlsx`)** एवं **PDF** एक्सपोर्ट सभी कॉलम व हेडर के साथ
- **`data.js`**: 14 शाखाओं में मैप किए गए सभी 159 उपार्जन केंद्रों की मास्टर सूची
- **`apps-script/Code.gs`**: Google Sheet लाइव डेटा सिंक के लिए Apps Script कोड

---

## Google Sheet कैसे जोड़ें (2 मिनट का सेटअप)
1. एक नई Google Sheet बनाएं और ऊपर मेनू में **Extensions → Apps Script** पर क्लिक करें।
2. [`apps-script/Code.gs`](apps-script/Code.gs) का पूरा कोड पेस्ट करके Save करें।
3. **Deploy → New deployment → Web app** चुनें (`Execute as: Me`, `Who has access: Anyone`) और Deploy करें।
4. मिलने वाला **Web App URL** कॉपी करके [`config.js`](config.js) के `APPS_SCRIPT_URL` में पेस्ट करें (या वेबसाइट पर **⚙️ Google Sheet Connect** से जोड़ें)।
