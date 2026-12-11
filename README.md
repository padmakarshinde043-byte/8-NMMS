# NMMS-ZP-BEED-ONLINE-TEST

इयत्ता 8 वी **NMMS (राष्ट्रीय आर्थिक दुर्बल घटक विद्यार्थ्यांसाठी शिष्यवृत्ती योजना परीक्षा)** सराव चाचणी वेबसाईट — जिल्हा परिषद, बीड (`nmms.savezpschools.in`).

## वैशिष्ट्ये
- 5 NMMS सराव चाचण्या (`test1.json` ते `test5.json`)
- विद्यार्थी लॉगिन: शाळेचा 11 अंकी UDISE कोड, विद्यार्थ्याचे नाव व तालुका
- Firebase Realtime Database (`/nmms/`) मध्ये अत्यल्प डेटा वापरासह (Quota-Safe) नोंदणी व निकाल संकलन
- GitHub Pages (`nmms.savezpschools.in`) वर थेट डिप्लॉयमेंटसाठी सज्ज

## चाचणी JSON फाईल अपडेट कशी करावी?
फक्त `test1.json` ते `test5.json` या फाईल्समध्ये तुमचे प्रश्न (`questions` array) अपडेट करा.