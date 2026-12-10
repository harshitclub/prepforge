import { dArrow, dBox, dLabel, dWrapSvg } from "./diagram-helpers";
import type { FullGuide } from "./guides";

export const GIT_GUIDE: FullGuide = {
  meta: {
    slug: "git",
    title: "Git",
    badge: "Full + OSS",
    color: "orange",
    description:
      "Complete Git guide: origin story, internals, branching, rebasing, undoing mistakes, and open-source contributor workflows."
  },
  heroEyebrow: "Complete Version Control & Open-Source Reference",
  heroTitle: "Git Mastery — Story, Internals, Diagrams & Every Command",
  heroSubtitle:
    "Everything a software developer, backend engineer, or open-source contributor needs—from how Linus Torvalds built Git in 10 days to branching, rebasing, reflog recovery, bisect, and fork/upstream PR workflows.",
  sections: [
    {
      id: "story-of-git",
      number: 1,
      title: "The Story of Git: Why Linus Torvalds Built It in 10 Days",
      color: "orange",
      summary: "How a 2005 licensing breakup over the Linux kernel sparked the world's most popular version control system",
      explanation:
        "From 2002 to 2005, **Linus Torvalds** and thousands of Linux kernel contributors coordinated patches using a proprietary distributed tool called **BitKeeper**. In April 2005, after a licensing dispute between BitMover and a kernel developer, BitKeeper's free license was revoked overnight. Existing open-source tools like **CVS** and **Subversion (SVN)** were centralized—meaning every developer had to talk to one slow central server over the internet just to check history or create a branch, and merging thousands of concurrent kernel patches was a nightmare.\n\nInstead of settling for slow centralized tools, Linus Torvalds stepped back from kernel work and wrote the first working version of **Git** in roughly **10 days** in April 2005. He designed it around four non-negotiable rules: **fully distributed** (every clone has the entire history offline), **blazing fast** (branching and diffing in milliseconds), **integrity-checked with cryptographic hashes** (SHA-1, with SHA-256 support in newer Git, so corruption or silent tampering is detected), and **effortless non-linear branching**. As for the name, Linus famously joked: *'I'm an egotistical bastard, and I name all my projects after myself. First Linux, now Git.'*",
      keyTakeaway:
        "Git was born in 10 days to let thousands of distributed engineers work offline, branch in milliseconds, and merge safely without a central bottleneck."
    },
    {
      id: "four-zones-git",
      number: 2,
      title: "How Git Works: The 4 Zones & Core Setup Commands",
      color: "blue",
      summary: "Working Directory, Staging Area (Index), Local Repository (.git), and Remote Repository",
      explanation:
        "Think of Git as packing boxes before shipping them. Your **Working Directory** is your messy desk where you edit files. When you run `git add`, you place only the finished items you want into a cardboard box—this is the **Staging Area (Index)**. When you run `git commit`, you tape the box shut, stamp it with a unique SHA hash and message, and store it permanently in your **Local Repository (`.git` folder)**.\n\nOnly when you run `git push` does that sealed box travel over the network to a **Remote Repository** (like GitHub or GitLab). Having that middle **Staging Area** is Git's secret superpower: you can edit 5 files, stage only 2 related ones for a clean commit, and commit the other 3 separately.",
      keyTakeaway:
        "Files move from Working Directory (`git add`) -> Staging Area (`git commit`) -> Local `.git` Repo (`git push`) -> Remote.",
      diagram: {
        title: "Git's 4 Zones: Working Tree, Staging Index, Local Repo & Remote",
        svg: dWrapSvg(
          760,
          225,
          `
          ${dBox(16, 36, 148, 108, "Working Directory", "Your edited files on disk", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
          ${dBox(212, 36, 148, 108, "Staging Area (Index)", ".git/index snapshot", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
          ${dBox(408, 36, 148, 108, "Local Repo (.git)", "Committed SHA history", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
          ${dBox(604, 36, 140, 108, "Remote (GitHub)", "origin / upstream", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}

          ${dArrow(164, 90, 212, 90, "git add", "var(--c-yellow)")}
          ${dArrow(360, 90, 408, 90, "git commit", "var(--c-green)")}
          ${dArrow(556, 70, 604, 70, "git push", "var(--c-purple)")}
          ${dArrow(604, 114, 556, 114, "git fetch", "var(--c-blue)")}

          <path d="M 482 144 L 482 186 L 90 186 L 90 144" fill="none" stroke="var(--c-red)" stroke-width="1.6" marker-end="url(#darr)"/>
          <rect x="218" y="177" width="136" height="17" rx="4" fill="var(--bg-code)" fill-opacity="0.96" stroke="var(--border)" stroke-width="0.7"/>
          <text x="286" y="189" text-anchor="middle" fill="var(--c-red)" font-size="9.5" font-weight="600" font-family="var(--font-sans), Inter, sans-serif">git restore / checkout</text>
          `
        )
      },
      commands: [
        {
          cmd: "git config --global user.name \"Your Name\" && git config --global user.email \"you@example.com\"",
          desc: "Set your author name and email attached to every commit.",
          useCase: "Run once on a new laptop so GitHub links your commits to your GitHub profile.",
          flags: ["`--global`: Writes to `~/.gitconfig` for all repos on your machine (omit for repo-only)."],
          example: "git config --list --show-origin"
        },
        {
          cmd: "git init -b main",
          desc: "Initialize a brand-new empty Git repository in the current folder.",
          useCase: "Use when starting a new project locally before connecting it to GitHub.",
          flags: ["`-b main`: Names the initial branch `main` instead of legacy `master`."],
          example: "git init -b main"
        },
        {
          cmd: "git clone <url>",
          desc: "Download an entire repository (all files, branches, and full history) from GitHub.",
          useCase: "Use to start working on an existing company or open-source repo.",
          flags: ["`--depth 1`: Optional shallow clone downloading only the latest commit (great for huge repos in CI)."],
          example: "git clone https://github.com/harshitclub/prepforge.git"
        },
        {
          cmd: "git status -s",
          desc: "Show which files are modified, staged, or untracked.",
          useCase: "Your most-used sanity check before staging or committing.",
          flags: ["`-s`: Compact short format (`M` modified, `A` staged, `??` untracked)."],
          example: "git status"
        },
        {
          cmd: "git add <file|.>",
          desc: "Move changes from Working Directory into the Staging Area.",
          useCase: "Stage specific files (`git add src/auth.ts`) or everything (`git add .`) before committing.",
          flags: ["`-p` (patch): Interactively choose specific code hunks inside a file to stage while leaving debug logs unstaged!"],
          example: "git add -p src/app.ts"
        },
        {
          cmd: "git commit -m \"feat: add jwt auth\"",
          desc: "Record staged snapshot permanently in local history with a descriptive message.",
          useCase: "Use Conventional Commits (`feat:`, `fix:`, `docs:`, `refactor:`) so changelogs and teammates stay clear.",
          flags: [
            "`-m`: Pass commit message inline.",
            "`-am`: Stage all *already-tracked* modified files and commit in one step (ignores new untracked files)."
          ],
          example: "git commit -m \"fix: handle expired refresh token\""
        }
      ]
    },
    {
      id: "history-diffs",
      number: 3,
      title: "Inspecting History, Diffs & Blame",
      color: "cyan",
      summary: "Reading commit graphs, comparing branches, finding who changed a line, and checking reflog",
      explanation:
        "Every commit in Git is a **complete snapshot** of your project pointing back to its parent commit(s), forming a one-way branching timeline (known as a Directed Acyclic Graph, or **DAG**—meaning commits point backward in history and never loop). Because Git stores all history locally in `.git`, searching 50,000 commits or comparing two branches from two years ago happens instantaneously without internet.\n\nWhether you're reviewing what you changed before committing (`git diff`), checking a PR's changes (`git diff main..feature`), or tracking down which commit introduced a subtle bug (`git log -S` or `git blame`), these inspection commands give you X-ray vision over your codebase.",
      keyTakeaway:
        "Always check `git diff --staged` before running `git commit` so you never accidentally commit `console.log`s or `.env` secrets.",
      commands: [
        {
          cmd: "git log --oneline --graph --decorate -n 20",
          desc: "Show a compact visual ASCII branch tree of the last 20 commits.",
          useCase: "Quickly see where branches split, merged, and where `HEAD` and `origin/main` point.",
          flags: [
            "`--oneline`: 1 line per commit (short SHA + title).",
            "`--graph`: Draws ASCII branch/merge lines.",
            "`--decorate`: Shows branch/tag names next to commits."
          ],
          example: "git log --oneline --graph --all -n 15"
        },
        {
          cmd: "git diff",
          desc: "Show exact line-by-line unstaged changes in your Working Directory.",
          useCase: "Review your edits before staging them.",
          flags: [
            "`--staged` (or `--cached`): Show changes already staged for the next commit.",
            "`main..feature`: Compare two branches."
          ],
          example: "git diff --staged"
        },
        {
          cmd: "git show <commit-sha>",
          desc: "Display commit author, message, and full diff for one specific commit.",
          useCase: "Inspect what a teammate or open-source commit actually changed.",
          example: "git show HEAD"
        },
        {
          cmd: "git blame <file>",
          desc: "Annotate every line of a file with the commit SHA and author who last touched it.",
          useCase: "Understand *why* a weird line of code exists by finding its original commit/PR.",
          flags: ["`-L 10,30`: Limit blame output to lines 10–30."],
          example: "git blame -L 1,40 src/auth.ts"
        },
        {
          cmd: "git log -S \"searchTerm\" --oneline",
          desc: "Pickaxe search: find the exact commit(s) that added or deleted a specific string.",
          useCase: "Track down when a function, config flag, or bug was introduced or removed.",
          example: "git log -S \"JWT_SECRET\" --oneline"
        }
      ]
    },
    {
      id: "branching-merging",
      number: 4,
      title: "Branching, Merging & Conflict Resolution",
      color: "green",
      summary: "Fast-forward merges vs 3-way merge commits and how to resolve conflicts cleanly",
      explanation:
        "In Git, a **branch** is not a heavy folder copy—it is literally a **41-byte file** containing the 40-character SHA hash of one commit! That is why creating or switching branches takes milliseconds. `HEAD` is simply a pointer telling Git which branch you currently have checked out.\n\nWhen you merge a feature branch back into `main`, Git does one of two things: if `main` hasn't moved since you branched, Git performs a **Fast-Forward merge** (just slides the `main` pointer forward). If both branches have new commits, Git performs a **3-Way Merge** using their common ancestor and creates a new **Merge Commit** with two parents.",
      keyTakeaway:
        "Branches in Git are cheap pointers—always create a new branch per feature or bugfix (`git switch -c feat/xyz`) instead of committing straight to `main`.",
      diagram: {
        title: "Fast-Forward Merge vs 3-Way Merge Commit",
        svg: dWrapSvg(
          760,
          235,
          `
          <rect x="18" y="18" width="350" height="198" rx="8" fill="var(--bg-card)" stroke="var(--c-green)" stroke-width="1.5"/>
          ${dLabel(193, 40, "Fast-Forward Merge (main didn't move)", "var(--c-green)", 11)}
          ${dBox(35, 65, 68, 38, "C1", "base", "var(--border)", "var(--bg-muted)")}
          ${dBox(135, 65, 68, 38, "C2", "feat", "var(--c-blue)", "var(--c-blue-soft)")}
          ${dBox(235, 65, 95, 38, "C3 (main)", "pointer moves", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
          ${dArrow(103, 84, 135, 84, "", "var(--c-blue)")}
          ${dArrow(203, 84, 235, 84, "", "var(--c-green)")}
          ${dLabel(193, 148, "No merge commit needed; linear history", "var(--text-muted)", 10)}

          <rect x="392" y="18" width="350" height="198" rx="8" fill="var(--bg-card)" stroke="var(--c-purple)" stroke-width="1.5"/>
          ${dLabel(567, 40, "3-Way Merge (Both branches diverged)", "var(--c-purple)", 11)}
          ${dBox(408, 92, 62, 38, "C1", "base", "var(--border)", "var(--bg-muted)")}
          ${dBox(505, 58, 72, 36, "C2", "main", "var(--c-orange)", "var(--c-orange-soft)")}
          ${dBox(505, 132, 72, 36, "C3", "feat", "var(--c-blue)", "var(--c-blue-soft)")}
          ${dBox(622, 92, 102, 42, "M1 (Merge)", "2 parents", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
          ${dArrow(470, 102, 505, 76, "", "var(--c-orange)")}
          ${dArrow(470, 120, 505, 150, "", "var(--c-blue)")}
          ${dArrow(577, 76, 622, 106, "", "var(--c-purple)")}
          ${dArrow(577, 150, 622, 122, "", "var(--c-purple)")}
          `
        )
      },
      commands: [
        {
          cmd: "git branch -a",
          desc: "List all local and remote-tracking branches.",
          useCase: "See all branches in your repo (`-d` deletes merged branch, `-D` force-deletes unmerged branch).",
          example: "git branch -d feat/old-ui"
        },
        {
          cmd: "git switch -c feat/payments",
          desc: "Create a new branch and switch to it immediately (modern replacement for `git checkout -b`).",
          useCase: "Always start a new feature or bugfix on its own clean branch.",
          flags: ["`git switch main`: Switch back to an existing branch safely."],
          example: "git switch -c fix/rate-limit"
        },
        {
          cmd: "git merge feat/payments",
          desc: "Merge `feat/payments` into your currently checked-out branch.",
          useCase: "Combine finished feature work back into `main`.",
          flags: [
            "`--no-ff`: Always create a merge commit even if fast-forward is possible (preserves feature history).",
            "`--abort`: Cancel an in-progress conflicted merge and restore pre-merge state."
          ],
          example: "git merge --no-ff feat/payments"
        }
      ]
    },
    {
      id: "rebase-cherrypick",
      number: 5,
      title: "Rebasing, Squashing & Cherry-Picking",
      color: "purple",
      summary: "Keeping PR history linear, squashing messy WIP commits, and copying single fixes across branches",
      explanation:
        "While `git merge` preserves the exact messy timeline with merge commits, **`git rebase`** replays your feature commits one by one on top of the latest `main`—as if you wrote your feature today on fresh code! This creates a clean, linear commit history with zero noisy merge commits.\n\n**Golden Rule of Rebasing:** Never rebase commits that you have already pushed to a shared public branch (like `main`) where other teammates are basing work on them, because rebasing rewrites commits with brand-new IDs (SHAs)—if teammates already pulled the old commits, Git will think the histories diverged and force everyone through messy duplicate conflicts. On your own personal feature/PR branch, rebasing and interactive squashing (`git rebase -i HEAD~3`, where `HEAD~3` means the last 3 commits) are encouraged before merging!",
      keyTakeaway:
        "Use `git rebase main` to update your personal PR branch cleanly, and `git rebase -i HEAD~N` to squash messy 'wip' commits before asking for review.",
      diagram: {
        title: "Git Rebase: Replaying Commits onto Latest main",
        svg: dWrapSvg(
          760,
          210,
          `
          <rect x="18" y="18" width="340" height="172" rx="8" fill="var(--bg-card)" stroke="var(--c-orange)" stroke-width="1.5"/>
          ${dLabel(188, 40, "Before Rebase (Diverged)", "var(--c-orange)", 11)}
          ${dBox(34, 65, 65, 36, "C1", "base", "var(--border)", "var(--bg-muted)")}
          ${dBox(130, 65, 80, 36, "C2", "new main", "var(--c-green)", "var(--c-green-soft)")}
          ${dBox(130, 125, 70, 36, "F1", "feat", "var(--c-blue)", "var(--c-blue-soft)")}
          ${dBox(225, 125, 70, 36, "F2", "feat", "var(--c-blue)", "var(--c-blue-soft)")}
          ${dArrow(99, 83, 130, 83, "", "var(--c-green)")}
          ${dArrow(99, 92, 130, 140, "", "var(--c-blue)")}
          ${dArrow(200, 143, 225, 143, "", "var(--c-blue)")}

          ${dArrow(358, 104, 412, 104, "rebase", "var(--c-purple)")}

          <rect x="412" y="18" width="330" height="172" rx="8" fill="var(--bg-card)" stroke="var(--c-purple)" stroke-width="1.5"/>
          ${dLabel(577, 40, "After Rebase (Clean Linear History)", "var(--c-purple)", 11)}
          ${dBox(426, 78, 56, 36, "C1", "", "var(--border)", "var(--bg-muted)")}
          ${dBox(498, 78, 62, 36, "C2", "main", "var(--c-green)", "var(--c-green-soft)")}
          ${dBox(576, 78, 64, 36, "F1'", "new SHA", "var(--c-purple)", "var(--c-purple-soft)")}
          ${dBox(656, 78, 68, 36, "F2'", "feat", "var(--c-purple)", "var(--c-purple-soft)")}
          ${dArrow(482, 96, 498, 96, "", "var(--c-green)")}
          ${dArrow(560, 96, 576, 96, "", "var(--c-purple)")}
          ${dArrow(640, 96, 656, 96, "", "var(--c-purple)")}
          ${dLabel(577, 152, "Never rebase shared public branches!", "var(--c-red)", 10)}
          `
        )
      },
      commands: [
        {
          cmd: "git rebase main",
          desc: "Replay your current branch's commits on top of the latest `main`.",
          useCase: "Sync your feature branch with `main` without creating merge commits.",
          flags: [
            "`--continue`: Resume rebase after resolving a conflict.",
            "`--abort`: Cancel rebase completely and return to original state."
          ],
          example: "git rebase main"
        },
        {
          cmd: "git rebase -i HEAD~3",
          desc: "Interactive rebase for the last 3 commits (`pick`, `squash`, `fixup`, `reword`, `drop`).",
          useCase: "Clean up 'wip', 'typo', and 'fix lint' commits into one clean commit before opening a PR.",
          example: "git rebase -i HEAD~4"
        },
        {
          cmd: "git cherry-pick <commit-sha>",
          desc: "Copy one specific commit from another branch onto your current branch.",
          useCase: "Apply an urgent production hotfix commit from `dev` straight onto `release/v1.2` without merging the whole branch.",
          example: "git cherry-pick a1b2c3d"
        },
        {
          cmd: "git commit --amend --no-edit",
          desc: "Fold newly staged changes into your previous commit without changing its message.",
          useCase: "Fix a forgotten file or typo in your very last local commit (omit `--no-edit` to edit the commit message).",
          example: "git commit --amend -m \"feat: complete auth flow\""
        }
      ]
    },
    {
      id: "undoing-mistakes-stash",
      number: 6,
      title: "Undoing Mistakes, Stash & Reflog Recovery",
      color: "red",
      summary: "When to use restore, reset (--soft/--mixed/--hard), revert, stash, and reflog to rescue lost work",
      explanation:
        "Almost nothing in Git is truly lost for 30+ days once it has been committed. Choosing the right undo command depends on **where the mistake lives**:\n\n- **Not committed yet?** Use `git restore` to discard unstaged file edits, or `git stash` to temporarily tuck them away while you switch branches.\n- **Committed locally, not pushed yet?** Use `git reset --soft HEAD~1` (keeps your changes staged!), `--mixed` (unstages them), or `--hard` (wipes them—be careful!).\n- **Already pushed to a shared branch?** NEVER reset/force-push `main`. Use **`git revert <sha>`**, which creates a brand-new commit that cleanly applies the exact opposite changes without rewriting history.",
      keyTakeaway:
        "Use `git reset` only for local unpushed commits, `git revert` for shared pushed commits, and `git reflog` as your ultimate time machine if you ever `reset --hard` by accident.",
      diagram: {
        title: "git reset (--soft / --mixed / --hard) vs git revert",
        svg: dWrapSvg(
          760,
          230,
          `
          ${dBox(20, 26, 220, 56, "git reset --soft HEAD~1", "Moves HEAD back; keeps Staging & Files", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
          ${dBox(20, 92, 220, 56, "git reset --mixed HEAD~1", "Default: unstages changes; keeps Files", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
          ${dBox(20, 158, 220, 56, "git reset --hard HEAD~1", "DANGER: wipes Staging AND Files", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}

          ${dBox(285, 26, 455, 88, "When to use git reset (Private Local History Only)", "Moves branch pointer backward — rewrites history!", "var(--c-orange)", "var(--bg-card)", "var(--c-orange)")}
          ${dBox(285, 126, 455, 88, "git revert <sha> (Safe for Shared / Pushed Branches)", "Adds a NEW inverse commit C4 = -C3 (history stays intact)", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
          `
        )
      },
      commands: [
        {
          cmd: "git restore <file>",
          desc: "Discard uncommitted changes in your Working Directory.",
          useCase: "Throw away broken local edits in a file and revert it to the last committed version.",
          flags: ["`--staged <file>`: Unstage a file without losing your edits in the file."],
          example: "git restore --staged .env"
        },
        {
          cmd: "git reset --soft HEAD~1",
          desc: "Undo the last commit (`HEAD~1` = 1 commit before current `HEAD`) while keeping all its changes staged.",
          useCase: "Committed too early or on the wrong branch? Soft-reset, switch branch, and commit cleanly.",
          flags: [
            "`--mixed` (default): Undoes commit and unstages files, keeping edits in Working Directory.",
            "`--hard`: Permanently discards uncommitted/unpushed edits (recoverable via `reflog` only if committed!)."
          ],
          example: "git reset --soft HEAD~1"
        },
        {
          cmd: "git revert <commit-sha>",
          desc: "Create a new commit that cleanly reverses an older commit.",
          useCase: "Safely roll back a buggy commit that is already live on `main` without breaking teammates' repos.",
          example: "git revert a1b2c3d"
        },
        {
          cmd: "git stash push -m \"wip: navbar\" && git stash pop",
          desc: "Temporarily shelve uncommitted work so you have a clean working tree, then restore it later.",
          useCase: "Urgent bugfix came in while you're mid-way through a feature? Stash, fix bug, then `pop` back.",
          flags: [
            "`-u`: Include new untracked files in the stash.",
            "`git stash list`: View all saved stashes.",
            "`git stash apply`: Re-apply stash without deleting it from the stash stack."
          ],
          example: "git stash push -u -m \"wip auth\""
        },
        {
          cmd: "git reflog",
          desc: "Show a log of EVERY movement of `HEAD` (even deleted branches and `reset --hard` commits!).",
          useCase: "Your emergency rescue tool: find the lost commit SHA in `reflog` and `git switch -c rescue <sha>`.",
          example: "git reflog -n 20"
        },
        {
          cmd: "git clean -fd",
          desc: "Delete all untracked files and folders from the Working Directory (use `-nd` first for dry-run!).",
          useCase: "Wipe generated build clutter or scratch files cleanly.",
          flags: ["`-n`: Dry-run preview (ALWAYS run `-nd` before `-fd`!)."]
        }
      ]
    },
    {
      id: "remotes-open-source",
      number: 7,
      title: "Remotes & Open-Source Contributor Workflow (Fork + PR)",
      color: "indigo",
      summary: "Syncing with origin, adding upstream remotes for open source, and safe force-pushing",
      explanation:
        "When you contribute to an **open-source project** (like Next.js, Express, or LangChain), you don't have write permission to their main repo. Instead, you **Fork** their repo on GitHub to your own account (`origin`), clone your fork, and add the original project repo as a second remote named **`upstream`**.\n\nBefore starting any PR, you always `git fetch upstream` and sync your local `main` with `upstream/main`. Then you create a feature branch, commit, push to **`origin`** (your fork), and open a Pull Request back to **`upstream`**. If maintainers ask for changes and you rebase your PR branch, use **`git push --force-with-lease`**—never raw `--force`!",
      keyTakeaway:
        "In open source: `upstream` = original maintainer repo (read/fetch), `origin` = your GitHub fork (push). Always use `--force-with-lease` after rebasing a PR.",
      diagram: {
        title: "Open-Source Contributor Workflow (Upstream <-> Fork <-> Local)",
        svg: dWrapSvg(
          760,
          230,
          `
          ${dBox(25, 28, 220, 74, "Upstream Repo (Maintainer)", "github.com/org/project", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
          ${dBox(515, 28, 220, 74, "Origin (Your GitHub Fork)", "github.com/you/project", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
          ${dBox(265, 140, 230, 72, "Your Local Machine", "branch: feat/my-pr", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}

          ${dArrow(245, 65, 515, 65, "Open Pull Request", "var(--c-purple)")}
          ${dArrow(135, 102, 265, 174, "git fetch upstream", "var(--c-orange)")}
          ${dArrow(495, 174, 625, 102, "git push -u origin feat/my-pr", "var(--c-blue)")}
          `
        )
      },
      commands: [
        {
          cmd: "git remote -v",
          desc: "List all configured remote names and their fetch/push URLs.",
          useCase: "Verify whether `origin` and `upstream` point to the right GitHub URLs.",
          example: "git remote -v"
        },
        {
          cmd: "git remote add upstream https://github.com/ORG/REPO.git",
          desc: "Connect your local clone to the original open-source repository as `upstream`.",
          useCase: "Step 1 after cloning your fork for any open-source contribution.",
          example: "git remote add upstream https://github.com/vercel/next.js.git"
        },
        {
          cmd: "git fetch upstream && git rebase upstream/main",
          desc: "Download the latest commits from the original repo and update your branch cleanly.",
          useCase: "Keep your fork's `main` or PR branch up to date with open-source maintainers.",
          example: "git fetch --all --prune"
        },
        {
          cmd: "git pull --rebase origin main",
          desc: "Fetch remote commits and replay your local unpushed commits cleanly on top (avoids ugly merge commits).",
          useCase: "Best default way to pull teammate changes on an active branch."
        },
        {
          cmd: "git push -u origin feat/my-pr",
          desc: "Push your new branch to your fork and set upstream tracking (`-u`) for future `git push`.",
          example: "git push -u origin feat/docs-fix"
        },
        {
          cmd: "git push --force-with-lease origin feat/my-pr",
          desc: "Safely update a rebased PR branch on GitHub.",
          useCase: "Unlike dangerous `--force`, `--force-with-lease` aborts if someone else pushed new commits to that branch while you weren't looking."
        },
        {
          cmd: "git push origin --delete old-branch",
          desc: "Delete a merged branch from the remote GitHub repository.",
          useCase: "Clean up stale remote branches after a PR is merged."
        }
      ]
    },
    {
      id: "tags-bisect-worktree",
      number: 8,
      title: "Tags, Releases, gitignore & Pro Debugging (bisect, worktree)",
      color: "lime",
      summary: "Semantic versioning tags, stopping tracked .env leaks, binary-search debugging, and parallel worktrees",
      explanation:
        "Beyond daily commits and PRs, three power-user tools separate senior engineers from beginners:\n\n1. **`git bisect`**: Imagine an app worked 200 commits ago (`v1.0.0`) and is broken today, and you have no idea which commit broke it. `git bisect` performs a **binary search**—you test just ~8 commits (`log2(200)`) and Git pinpoints the exact offending commit.\n2. **`git worktree`**: Need to review a colleague's PR or fix an urgent hotfix without stashing your messy 12-file refactor? `git worktree add ../hotfix main` checks out `main` in a sibling folder sharing the same `.git` history!\n3. **`git rm --cached`**: Added `.env` to `.gitignore` *after* accidentally committing it? Git keeps tracking it until you untrack it from the index with `git rm --cached .env`.",
      keyTakeaway:
        "Use `git bisect` to find mystery regressions in O(log n) steps, `git worktree` to work on two branches simultaneously, and `git tag -a` for production releases.",
      commands: [
        {
          cmd: "git tag -a v1.2.0 -m \"Release v1.2.0\" && git push origin v1.2.0",
          desc: "Create an annotated release tag and push it to trigger CI/CD releases.",
          useCase: "Mark production deployment milestones (`git push --tags` pushes all local tags).",
          example: "git tag -l"
        },
        {
          cmd: "git rm --cached .env",
          desc: "Stop Git from tracking a file without deleting it from your disk.",
          useCase: "Essential when you committed a file (like `.env` or `dist/`) before adding it to `.gitignore`.",
          example: "git rm -r --cached node_modules"
        },
        {
          cmd: "git bisect start && git bisect bad && git bisect good v1.0.0",
          desc: "Start a binary search between a known good commit and broken HEAD to locate the exact bug-introducing commit.",
          useCase: "Find regressions across hundreds of commits in ~7–10 steps (`git bisect reset` when done).",
          example: "git bisect reset"
        },
        {
          cmd: "git worktree add -b hotfix ../hotfix main",
          desc: "Create a new `hotfix` branch from `main` in a separate sibling folder simultaneously without stashing your current work.",
          useCase: "Run tests or fix a production bug in `../hotfix` while your main folder stays untouched (note: Git doesn't allow the exact same branch to be checked out in two worktrees at once; run `git worktree remove ../hotfix` when done).",
          example: "git worktree list"
        }
      ]
    }
  ]
};
