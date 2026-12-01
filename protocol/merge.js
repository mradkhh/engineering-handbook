// Dev'ga merge: tasdiqlangan PR integration branch'ga qo'shiladi.
export default {
   kod: "MERGE",
   belgilar: ["PR review qarorini olgan va `dev`ga qo'shish kerak"],
   ijrochi: "PR muallifi; risk label'li PR'ni — release owner",
   shart: ["PR'da `blocking:` thread'lar yopiq (JAVOB-T1)"],
   bandlar: [
      {
         id: "MERGE-01",
         daraja: "majburiy",
         tekshiruvchi: "release owner",
         matn: "PR merge'dan oldin muallifdan boshqa reviewer'ning qarori bor: approve tugmasi (REVIEW-07). Jamoada muallifdan boshqa odam bo'lmasa, qaror — mustaqil agent review'ining natijasi PR'ga izoh bo'lib yozilgani va undagi har `blocking:` yopilgani. Spec PR'ida agent review'i natijani har tiket bo'yicha yozadi; qaror butun PR'ga bitta.",
         manba: ["04#2", "08#12"],
      },
      {
         id: "MERGE-02",
         daraja: "majburiy",
         tekshiruvchi: "release owner",
         matn: "Yakka tiket PR'i `dev`ga «Squash and merge» bilan qo'shiladi; commit sarlavhasi PR sarlavhasi (PR-03). Spec PR'i «Rebase and merge» bilan qo'shiladi: `dev`ga har tiketning bitta commit'i tushadi (PR-10). Revert PR'i — REVERT-02 bo'yicha.",
      },
      {
         id: "MERGE-03",
         daraja: "majburiy",
         tekshiruvchi: "release owner",
         matn: "Risk label'li PR XAVF-03 va PROMOTE-03 bo'yicha merge qilinadi.",
      },
      {
         id: "MERGE-T1",
         daraja: "taqiq",
         tekshiruvchi: "ci",
         matn: "Muallif o'z PR'iga approve bermaydi.",
         manba: ["08#12"],
      },
   ],
   qarorlar: [
      {
         keyin: "MERGE-03",
         savol: "PR risk label'li va `dev`da promote kutayotgan ish bormi?",
         ha: "PROMOTE",
         yoq: null,
      },
   ],
   tugash: ["PR merge qilingan: `dev`da har tiketning bitta commit'i", "Tiketlar ochiq qoladi: ular prodga chiqqanda yopiladi (RELIZ-11)"],
   murojaat: "Release owner",
   handbook: ["4", "8"],
};
