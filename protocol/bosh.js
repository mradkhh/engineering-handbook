// Ishni boshlash: tasdiqlangan yakka tiket yoki spec bo'yicha ish branch'i ochiladi.
export default {
   kod: "BOSH",
   belgilar: ["Tasdiqlangan yakka tiket yoki spec bo'yicha ishni boshlash kerak"],
   ijrochi: "Dasturchi yoki agent",
   shart: ["Yakka tiket yoki spec va uning tiketlari tasdiqlangan (YANGI-03)"],
   bandlar: [
      {
         id: "BOSH-01",
         daraja: "majburiy",
         tekshiruvchi: "reviewer",
         matn: "Yakka tiket — bitta branch. Spec — bitta branch: uning hamma tiketlari shu branch'da bajariladi. Bir branch'da boshqa spec yoki yakka tiket bajarilmaydi.",
         manba: ["01#1", "08#2"],
      },
      {
         id: "BOSH-02",
         daraja: "majburiy",
         tekshiruvchi: "muallif",
         matn: "Branch integration branch'ning remote holatidan ochiladi (`git fetch origin`, `git switch -c <N>-<slug> --no-track origin/dev`). Nomi `<N>-<slug>`: `N` — yakka tiket yoki spec raqami, `slug` — inglizcha, kebab-case, 2–5 so'z.",
         manba: ["07#2", "08#1"],
      },
      {
         id: "BOSH-03",
         daraja: "tavsiya",
         tekshiruvchi: "reviewer",
         matn: "Ish boshlangach tiketga ishlayotgan odam assignee qilib biriktiriladi.",
      },
      {
         id: "BOSH-04",
         daraja: "majburiy",
         tekshiruvchi: "reviewer",
         matn: "Spec branch'ining bitta egasi bor — spec'ni bajarayotgan dasturchi. Spec branch'iga faqat egasi commit va push qiladi, uni faqat egasi rebase qiladi. Boshqa odam yoki parallel agent tiketni spec branch'idan ochilgan o'z `<N>-<slug>` branch'ida bajaradi (`N` — tiket raqami); egasi uning commit'ini spec branch'iga oladi.",
      },
      {
         id: "BOSH-T1",
         daraja: "taqiq",
         tekshiruvchi: "reviewer",
         matn: "`<N>-<slug>` shaklida bo'lmagan branch push qilinmaydi.",
         manba: ["08#3"],
      },
   ],
   qarorlar: [
      {
         keyin: "BOSH-02",
         savol: "Tiketda XAVF-01 dagi xavfli turlardan biri bormi?",
         ha: "XAVF",
         yoq: null,
      },
   ],
   tugash: ["Ish branch'i BOSH-02 bo'yicha ochilgan; spec branch'ining egasi ma'lum (BOSH-04)"],
   murojaat: "Release owner",
   handbook: ["5", "7", "8"],
};
