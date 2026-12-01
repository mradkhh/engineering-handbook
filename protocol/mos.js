// Dev bilan moslash: feature branch'i integration branch'ning yangi holatiga olib kelinadi.
export default {
   kod: "MOS",
   belgilar: ["`dev`ga yangi commit'lar kirgan va feature branch'ini yangilash kerak", "PR'da conflict bor"],
   ijrochi: "Feature branch'i muallifi",
   shart: ["Ish papkasi toza: o'zgarishlar commit qilingan"],
   bandlar: [
      {
         id: "MOS-01",
         daraja: "majburiy",
         tekshiruvchi: "reviewer",
         matn: "Feature branch'i faqat `git fetch origin` va `git rebase origin/dev` bilan yangilanadi; integration branch feature branch'iga merge qilinmaydi. Yordamchi branch (BOSH-04) spec branch'iga `git rebase --fork-point origin/<spec branch>` bilan rebase qilinadi: ega spec branch'ini qayta yozgan bo'lsa ham eski spec commit'lari qayta qo'yilmaydi.",
         manba: ["07#5"],
      },
      {
         id: "MOS-02",
         daraja: "tavsiya",
         tekshiruvchi: "muallif",
         matn: "Conflict hal qilingach, push'dan oldin testlar qayta yuritiladi.",
         manba: ["07#7"],
      },
      {
         id: "MOS-03",
         daraja: "tavsiya",
         tekshiruvchi: "muallif",
         matn: "Bir soatdan uzoq turadigan ish stash'da saqlanmaydi: u commit qilinadi yoki boshqa ish alohida worktree'da ochiladi.",
         manba: ["07#10"],
      },
      {
         id: "MOS-04",
         daraja: "tavsiya",
         tekshiruvchi: "muallif",
         matn: "Bir kundan uzoq yashaydigan spec branch'ini egasi kuniga bir marta `origin/dev`ga rebase qiladi (BOSH-04).",
      },
      {
         id: "MOS-T1",
         daraja: "taqiq",
         tekshiruvchi: "reviewer",
         matn: "Boshqa odam ishlayotgan branch rebase qilinmaydi.",
         manba: ["07#6"],
      },
   ],
   qarorlar: [
      {
         keyin: "MOS-02",
         savol: "Rebase chalkashdimi yoki commit yo'qoldimi?",
         ha: "GIT",
         yoq: null,
      },
   ],
   tugash: ["Feature branch'i `origin/dev` ustida (yordamchi branch — spec branch ustida); push qilingan bo'lsa, GIT-06 bo'yicha push qilingan"],
   murojaat: "Release owner",
   handbook: ["7", "12"],
};
