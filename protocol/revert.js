// Revert: himoyalangan branch'ga kirgan xato commit qaytariladi.
export default {
   kod: "REVERT",
   belgilar: [
      "`dev`, `beta` yoki `main`ga xato commit kirgan va uni qaytarish kerak",
      "Beta qizil va tuzatish bir soatdan ko'p vaqt oladi (BETA)",
   ],
   ijrochi: "Sababchi tiket muallifi yoki release owner",
   shart: ["Xato commit hash'i va u tegishli tiket ma'lum", "Release owner'ga aytilgan (UM-11)"],
   bandlar: [
      {
         id: "REVERT-01",
         daraja: "majburiy",
         tekshiruvchi: "reviewer",
         matn: "Himoyalangan branch'dagi xato faqat revert bilan qaytariladi (UM-T2). Revert asl tiket bilan: integration branch'dan `<N>-revert-<qisqa-nom>` branch, `N` — xato commit'ning tiket raqami; butun spec qaytarilsa — spec raqami.",
      },
      {
         id: "REVERT-02",
         daraja: "majburiy",
         tekshiruvchi: "reviewer",
         matn: "Commit `git revert <hash>` bilan yaratiladi: har tiket commit'i — bitta revert. Bitta tiket revert PR'i squash bilan qo'shiladi, sarlavhasi PR-03 shaklida, turi `revert`: `revert(<scope>): <asl sarlavha> (#N)`. Butun spec qaytarilsa, uning tiket commit'lari teskari tartibda revert qilinadi, hammasi bitta revert PR'ida: sarlavhasi `revert: <Spec nomi> (#P)`, har commit — `Revert \"<asl sarlavha>\"` (COMMIT-01 istisnosi), PR «Rebase and merge» bilan qo'shiladi; PR-10 unga qo'llanmaydi.",
      },
      {
         id: "REVERT-03",
         daraja: "majburiy",
         tekshiruvchi: "reviewer",
         matn: "Revert PR orqali `dev`ga boradi (PR protocol'i); matnida `Tiket: #N` (butun spec — `Spec: #P`) va revert sababi. Keyin promote qilinadi.",
      },
      {
         id: "REVERT-04",
         daraja: "majburiy",
         tekshiruvchi: "release owner",
         matn: "Revert merge bo'lgach har qaytarilgan tiket ochiq turadi (yopilgan bo'lsa, izoh bilan qayta ochiladi), «Tayyor» bosqichiga qaytadi va `beta-ok` label'i olinadi.",
      },
      {
         id: "REVERT-05",
         daraja: "majburiy",
         tekshiruvchi: "release owner",
         matn: "Xatoning tuzatishi yangi tiket: spec bo'lsa o'sha spec ostida, yakka tiket bo'lsa yangi yakka tiket matnida `Bog'liq: #N`.",
      },
   ],
   qarorlar: [],
   tugash: [
      "Revert `dev`da va promote qilingan; beta deploy statusi yashil",
      "Har qaytarilgan tiket «Tayyor»da, `beta-ok`siz; tuzatish tiketi ochilgan",
      "Qisqa tahlil yozilgan (UM-08)",
   ],
   murojaat: "Release owner",
   handbook: ["12"],
};
