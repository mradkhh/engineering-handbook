// Spec va tiketlar: bitta tiketga sig'maydigan ish nomlangan spec va tiketlarga bo'linadi; spec bitta branch va bitta PR'da bajariladi.
export default {
   kod: "SPEC",
   belgilar: ["Ish bitta tiketga (bitta commit, PR-08) sig'maydi yoki bir nechta mustaqil qadamdan iborat"],
   ijrochi: "Spec muallifi (odam yoki agent); tasdiq — release owner",
   shart: ["Ish qarorlari kelishilgan (YANGI-04)"],
   bandlar: [
      {
         id: "SPEC-01",
         daraja: "majburiy",
         tekshiruvchi: "reviewer",
         matn: "Faqat ikki daraja: spec (ota issue, spec label'i — nomi repo profilida) va uning tiketlari. Bitta tiketga sig'adigan ish (bitta commit, PR-08) — spec'siz yakka tiket. Spec butunligicha bitta branch va bitta PR'da bajariladi (BOSH-01, PR-01).",
      },
      {
         id: "SPEC-02",
         daraja: "majburiy",
         tekshiruvchi: "reviewer",
         matn: "Spec 1–3 so'zli qisqa nom oladi; sarlavha `<Spec nomi>: <nima qilinadi>`. Tiket sarlavhasi `<Spec nomi>: …`, yakka tiketniki `<Soha>: …`. Sarlavhada raqam va `3/6` kabi tartib yo'q.",
      },
      {
         id: "SPEC-03",
         daraja: "majburiy",
         tekshiruvchi: "reviewer",
         matn: "Har tiket spec'ning sub-issue'si; tiketlar orasidagi bog'liqlik «blocked by» bog'lanishi bilan.",
      },
      {
         id: "SPEC-04",
         daraja: "tavsiya",
         tekshiruvchi: "reviewer",
         matn: "Tiket — vertikal bo'lak: o'zicha tekshirsa bo'ladigan natija beradi (server, interfeys va test birga). Qatlam bo'yicha bo'lish («server tiketi», «web tiketi») ishlatilmaydi.",
      },
      {
         id: "SPEC-05",
         daraja: "tavsiya",
         tekshiruvchi: "release owner",
         matn: "Spec taxminan bir haftalik ish yoki 6 ta tiketdan oshmaydi; oshsa, u ikkita mustaqil spec'ga bo'linadi.",
      },
      {
         id: "SPEC-06",
         daraja: "majburiy",
         tekshiruvchi: "reviewer",
         matn: "Spec PR'i merge qilingandan keyin spec ostida ochilgan tiket (masalan, REVERT-05 tuzatishi) yakka tiket oqimida bajariladi: o'z branch'i, o'z PR'i, squash-merge. PR matnida `Tiket:` va `Spec:` qatorlari (PR-04); promote'da u yakka tiket.",
      },
      {
         id: "SPEC-07",
         daraja: "majburiy",
         tekshiruvchi: "release owner",
         matn: "v3.0.0 dan oldin boshlangan spec eski tartibda tugatiladi: har tiket — o'z branch'i va o'z PR'i, squash-merge. Promote'da uning har tiketi yakka tiket hisoblanadi. Chetlanish UM-04 dagidek har tiket yoki PR matnida emas, spec issue'sida bir marta yoziladi (`Chetlanish: PR-01, BOSH-01 — v2 spec'i`) va release owner bir marta rozilik beradi. Bu chetlanish UM-09 bo'yicha yangi issue talab qilmaydi.",
      },
   ],
   qarorlar: [],
   tugash: ["Spec label'i va qisqa nomi bilan, tiketlari uning sub-issue'lari", "Spec va tiketlar tasdiqlangan (YANGI-03)"],
   murojaat: "Release owner",
   handbook: ["5", "6"],
};
