# Changelog

Versiyalar semver bo'yicha: birinchi raqam — qoidaning ma'nosi o'zgardi, o'rta raqam — yangi qoida yoki bob, oxirgi raqam — xato tuzatish.

## v3.0.0 — 2026-12-01

Spec endi bitta branch va bitta PR'da bajariladi; tiket — spec PR'idagi bitta commit (blago-vsem/crm#377). Sabab: har tiketga alohida branch, pre-push, review va merge sikli takrorlanib, spec 5–6 ta mayda PR'ga bo'linib ketardi.

### O'zgardi — qoida ma'nosi (major sababi)

- Yakka tiket yoki spec — bitta branch (BOSH-01); bitta PR — bitta yakka tiket yoki bitta spec (PR-01). Branch nomidagi `N` — yakka tiket yoki spec raqami (BOSH-02).
- Spec bitta tiketga (bitta commit) sig'maydigan ish uchun ochiladi (SPEC-01, YANGI qaror nuqtasi). Oldin: bitta PR'ga sig'maydigan ish.
- Spec PR'i `dev`ga «Rebase and merge» bilan qo'shiladi, yakka tiket — avvalgidek squash (MERGE-02). `dev`da har tiket bitta commit bo'lib qoladi, shuning uchun kuzatuv, promote va revert tiket darajasida ishlaydi.
- Spec PR'ining sarlavhasi `<Spec nomi>: … (#P)`, matni `Spec: #P — …` va `Tiketlar:` ro'yxati bilan (PR-03, PR-04); Merge Danger xavf qaysi tiketda ekanini aytadi (PR-05). PR-08 dagi 400 qator spec PR'ida har tiket commit'iga qo'llanadi.
- Spec PR'i commit-ma-commit, har tiketning qabul mezonlari bilan ko'riladi (REVIEW-02); agent review'i natijani tiket bo'yicha yozadi (MERGE-01).
- Promote qadami faqat yakka tiket commit'ida yoki spec'ning oxirgi commit'ida tugaydi: spec beta'ga yaxlit chiqadi; riskli spec — o'z qadami (PROMOTE-02, PROMOTE-03).
- Revert: tiket commit'i — bitta revert, PR'i squash bilan; butun spec — commit'lari teskari tartibda, bitta revert PR'ida (`revert: <Spec nomi> (#P)`), rebase-merge bilan (REVERT-01 … REVERT-04, MERGE-02).
- Review paytida spec PR'iga tuzatish `fixup!` commit bo'lib qo'shiladi; autosquash approve'dan keyin, bazani o'zgartirmasdan, kod approve qilinganidan farq qilmasligi Evidence'da, tekshiruvchi — release owner; baza o'zgarsa — rebase va qayta review (JAVOB-02, PR-10).
- Yordamchi branch spec branch'idan ochiladi va unga rebase qilinadi (BOSH-02, MOS-01 istisnosi); yordamchi branch uchun TOZA-01 o'rnini TOZA-05 bosadi. TOZA-03: rebase-merge'dan keyin ham `-d` rad etishi mumkin; yordamchi branch'da `-D` TOZA-05 dan keyin.
- PR-04: spec merge qilingandan keyingi tiket PR'i `Tiket:` va `Spec:` qatorlari bilan. REVIEW-03: PR-10 ham tekshiriladi. PROMOTE-03: «yakka tiket yoki riskli spec PR'i».
- Agentga spec tiketi ham bittadan beriladi (AGENT-01). «Tiket branch'i» o'rniga «feature branch» (COMMIT, PUSH, MOS, GIT, AGENT, PR, BOSH); BOSH kartasining nomi «Ishni boshlash».

### Qo'shildi

- BOSH-04: spec branch'ining bitta egasi; boshqa odam yoki parallel agent yordamchi branch'da ishlaydi, ega commit'ni cherry-pick qiladi. TOZA-05: yordamchi branch `git cherry` tekshiruvidan keyin PR'siz o'chiriladi.
- SPEC-06: spec merge qilingandan keyin ochilgan tiket — yakka tiket oqimida. SPEC-07: v3.0.0 dan oldin boshlangan spec eski tartibda tugaydi, chetlanish spec issue'sida bir marta.
- PR-10: spec PR'i merge qilinganda har tiket aniq bitta commit, tiketsiz commit yo'q. PR-11 (tavsiya): har tiket commit'i o'zicha pre-push tekshiruvidan o'tadi.
- SPEC-04 (tavsiya): tiket — vertikal bo'lak. SPEC-05 (tavsiya): spec ~1 haftalik ish yoki 6 tiketdan oshmaydi.
- MOS-04 (tavsiya): uzoq spec branch'i kuniga bir marta rebase qilinadi.
- Lug'atda «rebase-merge», «spec branch», «yordamchi branch», «fixup! commit», «autosquash»; «spec», «ticket», «feature branch», «squash-merge» ta'riflari yangilandi. 3, 4, 5, 6, 7, 8, 9, 11, 12, 15-boblar va Ilova A yangi modelga moslandi.

Handbook — uchinchi nashr, Protocol — ikkinchi nashr.

## v2.0.0 — 2026-11-26

Ikkinchi nashr: **Engineering Protocol** qo'shildi va yagona qoida manbai bo'ldi (blago-vsem/crm#208). Kitob endi darslik: qoidaning sababini tushuntiradi, qoidaning o'zi — protocol bandi.

### Qo'shildi

- **Protocol** — 22 ta vaziyat kartasi, 5 guruh: Umumiy; ish oqimi (Yangi ish, Spec va tiketlar, Tiketni boshlash, Kod va commit, Agent bilan ishlash, Dev bilan moslash, Push, PR ochish, Review, Review'ga javob, Dev'ga merge, Tozalash); chiqarish (Xavfli o'zgarish, Promote, Release); favqulodda (Beta qizil, Prod buzildi, Revert, Sir oshkor bo'ldi, Lokal git xatosi); boshqaruv (Protocol yoki profilni o'zgartirish). 140 band, har birida o'zgarmas raqam, daraja va tekshiruvchi.
- Saralash jadvali («belgi → protocol»), har karta uchun kartadan avtomat chizilgan sxema; protocol kitobi (HTML, PDF) va har protocol alohida Markdown fayl (`pnpm protocol`) — repo'lar shu nusxani oladi.
- `pnpm check`: protocol tekshiruvi (band raqamlari, daraja, tekshiruvchi, qaror nuqtalari, saralash, matndagi havolalar, to'liq ko'chish xaritasi) va handbook tekshiruvi (o'z matnli qoida qutisi yo'q, har band havolasi mavjud bandga).
- Lug'atda «Protocol» toifasi: protocol, band, saralash jadvali, chetlanish, tekshiruvchi, qaror nuqtasi, tugash mezoni, ko'chish xaritasi, lokal band.
- Ilova A profil shablonida §12 Protocol (versiya, nusxa, lokal bandlar) va §13 Kuzatish (kanban, bosqichlar, label'lar).

### O'zgardi — qoida ma'nosi (major sababi)

- Darajalar uchta: taqiq (hech kim, hech qachon), majburiy (chetga chiqish — yozma `Chetlanish:` va release owner roziligi), tavsiya (sababsiz o'tkazib yuborish mumkin). RFC 2119 so'zlari ishlatilmaydi.
- Protocol'da yo'q narsa qoida emas (UM-03).
- PR matnida va commit xabarida `Closes`/`Fixes`/`Resolves` taqiq; o'rniga `Tiket: #N — …` va `Spec: #P — …` qatorlari (PR-04, PR-T1). Issue faqat kod prodga chiqqanda yopiladi (RELIZ-11).
- Hamma ish PR orqali, release owner'ning o'z ishi ham (PR-01).
- Review qarori: approve tugmasi; jamoada muallifdan boshqa odam bo'lmasa — PR'ga yozilgan mustaqil agent review natijasi (MERGE-01). O'z PR'iga approve — taqiq (MERGE-T1).
- Xavfli PR yolg'iz emas, o'z spec'ining riskli tiketlari bilan bitta guruhda promote qilinadi; riskli PR `dev`ga kutib turgan ish promote qilingach merge qilinadi (PROMOTE-02, PROMOTE-03).
- Release yozuvi: milestone «Reliz YYYY-MM-DD», `vYYYY.MM.DD` tag va GitHub Release, `beta-ok`'siz tiketlar va chetlanishlar ro'yxati (RELIZ-04, RELIZ-06, RELIZ-10).
- Issue tasdig'i — release owner izohi va faqat u qo'yadigan `ready-for-*` label'i; spec qisqa nomi, `<Spec nomi>: …` sarlavha, faqat ikki daraja (YANGI-03, SPEC-01, SPEC-02).
- Revert asl tiket raqami bilan; tiket «Tayyor»ga qaytadi, tuzatish — yangi tiket (REVERT-01 … REVERT-05).
- Tozalashda `git branch -d`; squash'dan keyin `-D` ni faqat odam, PR head tekshirilgach; agent `-D` qilmaydi (TOZA-01, TOZA-03, TOZA-T1). `git reset --hard` o'rniga zaxira branch va `git branch -f` (GIT-01, GIT-02).
- Darajasi o'zgargan v1.0.0 qoidalari: 09#9 MUST → taqiq (JAVOB-T1); 14#3 SHOULD → majburiy (UM-13, gapda raqam doim nom bilan); 04#2/08#12 → MERGE-01 va MERGE-T1.

### Olib tashlandi

- `Rule` komponenti va kitobdagi o'z matnli qoida qutilari: v1.0.0 dagi 101 qutining hammasi protocol bandiga ko'chdi (ko'chish xaritasi — `protocol/v1-qoidalar.json` va bandlarning `manba` maydoni).
- 10#4 (MAY: hujjat push'ida `--no-verify`) — protocol'da «ixtiyoriy» daraja yo'q; hujjat push'i tartibi repo profilida.

## v1.0.0 — 2026-11-24

Birinchi nashr.

- 15 bob va Ilova A: kitobni o'qish, git asoslari, `dev → beta → main` modeli, rollar, ish oqimi, agent bilan ishlash oqimi, kundalik git amallari, commit/branch/PR qoidalari, review, tekshiruvlar, xavfli o'zgarishlar, muammo bo'lganda, lug'at, suhbat namunalari, bir sahifalik eslatma, repo profili shabloni.
- Qoida darajalari: RFC 2119 (MUST, MUST NOT, SHOULD, MAY).
- Lug'at: ~90 atama, 7 toifa, to'g'ri va noto'g'ri qo'llanish misollari bilan.
- Chop etish: A4, sahifa raqamlari, mundarijada sahifa raqamlari (Paged.js).
