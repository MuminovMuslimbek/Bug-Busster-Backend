# Bug Buster Backend 🚀

Bu loyiha **Bug Buster** dasturlash eventlari uchun backend API hisoblanadi.  
`Express.js` asosida qurilgan va quyidagi resurslarni boshqaradi:

- 📌 **Slides** — asosiy banner/slayder ma'lumotlari  
- 📌 **Projects** — loyihalar va ularning detallari  
- 📌 **Team** — jamoa a'zolari, ko‘nikmalari va portfolio havolalari  
- 📌 **Contacts** — foydalanuvchilarning yuborgan xabarlarini saqlash  

## Texnologiyalar
- Node.js
- Express.js
- (Keyinchalik) MongoDB

## API Endpointlar

- `GET /api/slides` — barcha slaydlar  
- `GET /api/projects` — barcha loyihalar  
- `GET /api/projects/:id` — loyiha haqida to‘liq ma’lumot  
- `GET /api/team` — barcha jamoa a’zolari  
- `GET /api/team/:id` — bitta jamoa a’zosi haqida ma’lumot  
- `POST /api/contact` — foydalanuvchi murojaatini yuborish  

## Ishga tushirish

```bash
git clone https://github.com/username/bug-buster-backend.git
cd bug-buster-backend
npm install
npm start
