// Tozalash: merge'dan keyin lokal branch va worktree o'chiriladi.
export default {
   kod: "TOZA",
   belgilar: ["PR `dev`ga merge bo'ldi, lokal branch yoki worktree qoldi", "Yordamchi branch'ning commit'i spec branch'iga olindi (BOSH-04)"],
   ijrochi: "PR muallifi yoki yordamchi branch muallifi",
   shart: ["PR merge bo'lgan (MERGE) yoki yordamchi branch'ning commit'i spec branch'ida"],
   bandlar: [
      {
         id: "TOZA-01",
         daraja: "majburiy",
         tekshiruvchi: "muallif",
         matn: "O'chirishdan oldin tekshiriladi: PR GitHub'da merge qilingan va uning oxirgi commit'i lokal branch uchi bilan bir xil (`gh pr view <PR> --json state,headRefOid` va `git rev-parse <branch>`). Yordamchi branch — TOZA-05 bo'yicha.",
      },
      {
         id: "TOZA-02",
         daraja: "majburiy",
         tekshiruvchi: "muallif",
         matn: "Worktree `git worktree remove <papka>` bilan o'chiriladi, `--force`siz; commit qilinmagan o'zgarish bo'lsa, u avval saqlanadi.",
      },
      {
         id: "TOZA-03",
         daraja: "majburiy",
         tekshiruvchi: "muallif",
         matn: "Lokal branch `git branch -d <N>-<slug>` bilan o'chiriladi. Squash- yoki rebase-merge'dan keyin `-d` rad etsa va TOZA-01 (yordamchi branch'da — TOZA-05) o'tgan bo'lsa, odam uni `git branch -D` bilan o'chiradi.",
      },
      {
         id: "TOZA-04",
         daraja: "tavsiya",
         tekshiruvchi: "muallif",
         matn: "Remote branch'ning lokal izi `git fetch --prune` (yoki `fetch.prune`) bilan o'chadi.",
      },
      {
         id: "TOZA-05",
         daraja: "majburiy",
         tekshiruvchi: "muallif",
         matn: "Yordamchi branch (BOSH-04) PR'siz o'chiriladi: avval `git cherry <spec branch'i> <yordamchi branch>` har commit'ni `-` bilan ko'rsatadi, ya'ni har commit spec branch'ida bor. `git cherry` ega cherry-pick qilgandan darhol keyin, spec branch'i qayta yozilishidan oldin yuritiladi; keyin u `-` ko'rsatmasa, o'chirishni release owner hal qiladi. Push qilingan bo'lsa, remote branch ham o'chiriladi.",
      },
      {
         id: "TOZA-T1",
         daraja: "taqiq",
         tekshiruvchi: "hook",
         matn: "Agent branch'ni `git branch -D` bilan o'chirmaydi; buni odam qiladi.",
      },
   ],
   qarorlar: [],
   tugash: ["Merge bo'lgan tiketning yoki topshirilgan yordamchi branch'ning lokal branch'i va worktree'si yo'q"],
   murojaat: "Release owner",
   handbook: ["5", "7"],
};
