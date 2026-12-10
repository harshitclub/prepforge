import { dArrow, dBox, dLabel, dWrapSvg } from "./diagram-helpers";
import type { FullGuide } from "./guides";

export const DOCKER_GUIDE: FullGuide = {
  meta: {
    slug: "docker",
    title: "Docker",
    badge: "Full + CLI",
    color: "blue",
    description:
      "Complete beginner-to-production Docker guide: containers, layers, BuildKit, Compose V2, networking, volumes, and every CLI command."
  },
  heroEyebrow: "Complete Engineering & CLI Reference",
  heroTitle: "Docker Mastery — Concepts, Diagrams & Every Command",
  heroSubtitle:
    "Everything you need to understand Docker from first principles—containers vs VMs, OverlayFS layers, BuildKit multi-stage builds, Compose V2 Watch, networking, volumes, and a complete searchable CLI cheat sheet.",
  sections: [
    {
      id: "story-of-docker",
      number: 1,
      title: "The Story of Docker: Why Solomon Hykes Built It",
      color: "cyan",
      summary: "From a struggling PaaS startup (dotCloud) in 2013 to changing how the entire cloud ships software",
      explanation:
        "In 2008, a French developer named **Solomon Hykes** started **dotCloud**, a Platform-as-a-Service (like Heroku) in Paris and San Francisco. Their dream was simple: let any developer run Python, Node.js, Ruby, PHP, Postgres, and Redis on dotCloud's servers. The reality was a nightmare—**dependency hell**. Upgrading Python on a shared server broke another user's app; a library that worked on a developer's Mac crashed on Ubuntu in production. Booting a separate Virtual Machine for every tiny app was way too slow and expensive.\n\nInstead of giving up, Hykes and his team built an internal tool that combined existing Linux kernel superpowers—**Namespaces**, **cgroups**, and a layered union filesystem—behind one dead-simple command-line interface and image format. In **March 2013**, Solomon Hykes gave a 5-minute lightning talk at **PyCon US** demoing **Docker** and open-sourced it on GitHub. Developers instantly fell in love, dotCloud pivoted its entire company into **Docker, Inc.**, and within a few years Docker became the universal standard for building, shipping, and running software.",
      keyTakeaway:
        "Docker wasn't invented to replace Linux—it was built by dotCloud to solve 'it works on my machine' by wrapping Linux isolation into a portable, 1-command shipping container."
    },
    {
      id: "what-is-docker",
      number: 2,
      title: "What is Docker & Why Containers Beat VMs",
      color: "blue",
      summary: "How containers package apps with OS-level isolation instead of booting a full guest OS",
      explanation:
        "Imagine shipping furniture across the ocean. Before standard shipping containers, workers had to hand-pack odd-shaped crates into every ship, and things broke whenever a port changed. **Docker** is the standard shipping container for software: you bundle your app, its runtime (Node.js, Python, Go), and its exact system libraries into one portable **image** so it runs identically on your laptop, a teammate's Mac, and a Linux production server.\n\nUnlike a **Virtual Machine (VM)**, which boots a heavy guest Operating System with its own kernel, virtual CPU, and gigabytes of RAM, a **Docker container** shares the host machine's Linux kernel. Linux **Namespaces** isolate what a process can see (its own PIDs, network, filesystem), and **Control Groups (cgroups)** limit how much CPU and RAM it can use. That is why containers start in milliseconds instead of minutes.",
      keyTakeaway:
        "A container is just an isolated Linux process sharing the host kernel—giving you VM-like isolation at near-native speed and tiny memory overhead.",
      diagram: {
        title: "Virtual Machines vs Docker Containers & Daemon Architecture",
        svg: dWrapSvg(
          760,
          285,
          `
          <rect x="18" y="18" width="235" height="248" rx="8" fill="var(--bg-card)" stroke="var(--c-orange)" stroke-width="1.5"/>
          ${dLabel(135, 40, "Virtual Machines (Heavy)", "var(--c-orange)", 11.5)}
          ${dBox(35, 55, 92, 52, "App A", "Bins/Libs", "var(--c-orange)", "var(--c-orange-soft)")}
          ${dBox(142, 55, 92, 52, "App B", "Bins/Libs", "var(--c-orange)", "var(--c-orange-soft)")}
          ${dBox(35, 114, 92, 40, "Guest OS", "Full Kernel", "var(--c-red)", "var(--c-red-soft)")}
          ${dBox(142, 114, 92, 40, "Guest OS", "Full Kernel", "var(--c-red)", "var(--c-red-soft)")}
          ${dBox(35, 162, 200, 38, "Hypervisor", "VMware / KVM / VirtualBox", "var(--border)", "var(--bg-muted)")}
          ${dBox(35, 208, 200, 40, "Host OS + Hardware", "GBs RAM, slow boot", "var(--border)", "var(--bg-muted)")}

          <rect x="275" y="18" width="465" height="248" rx="8" fill="var(--bg-card)" stroke="var(--c-blue)" stroke-width="1.5"/>
          ${dLabel(507, 40, "Docker Architecture (Fast & Lightweight)", "var(--c-blue)", 11.5)}
          ${dBox(295, 58, 125, 62, "Docker CLI", "docker run / build", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
          ${dBox(455, 58, 130, 62, "Docker Daemon", "dockerd + containerd", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
          ${dBox(615, 58, 110, 62, "Registry", "Docker Hub / GHCR", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
          ${dArrow(420, 89, 455, 89, "REST", "var(--c-cyan)")}
          ${dArrow(585, 89, 615, 89, "pull/push", "var(--c-purple)")}

          ${dBox(295, 146, 130, 48, "Container A", "App + Libs (Namespaces)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
          ${dBox(445, 146, 130, 48, "Container B", "App + Libs (cgroups)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
          ${dBox(595, 146, 130, 48, "Container C", "Isolated PIDs & Net", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
          ${dArrow(520, 120, 360, 146, "", "var(--c-blue)")}
          ${dArrow(520, 120, 510, 146, "", "var(--c-blue)")}
          ${dArrow(520, 120, 660, 146, "", "var(--c-blue)")}

          ${dBox(295, 208, 430, 40, "Shared Host Linux Kernel", "No guest OS needed — ms startup", "var(--border)", "var(--bg-muted)")}
          `
        )
      },
      commands: [
        { cmd: "docker version", desc: "Show client and daemon engine versions.", example: "docker version" },
        { cmd: "docker info", desc: "Display system-wide info: drivers, running containers, images, CPUs, RAM.", example: "docker info" },
        { cmd: "docker --help", desc: "List all top-level Docker commands and management groups.", example: "docker container --help" }
      ]
    },
    {
      id: "images-layers-containers",
      number: 3,
      title: "Images, Layers, Copy-on-Write & Registries",
      color: "purple",
      summary: "How read-only image layers stack with OverlayFS and how a container adds a thin writable layer",
      explanation:
        "Think of a **Docker Image** as a stack of transparent overhead projector sheets (layers). Every instruction in a `Dockerfile` (`FROM`, `COPY`, `RUN`) creates a **read-only layer** identified by a SHA-256 content hash. If you have 5 different Node.js microservices all starting with `FROM node:22-alpine`, Docker stores that base OS layer **once** on disk and shares it across all 5 images.\n\nWhen you start a **Container** from an image, Docker mounts all those read-only layers together using **OverlayFS** and places one tiny **thin writable layer** on top. If your app edits an existing file from a lower layer, Docker uses **Copy-on-Write (CoW)**: it copies that file up into the writable layer before modifying it, leaving the underlying image untouched. When you delete the container, that writable layer disappears—which is why persistent data belongs in **Volumes**.",
      keyTakeaway:
        "Images are immutable stacks of shared read-only layers; a container is simply those layers plus one ephemeral writable layer on top.",
      diagram: {
        title: "Docker Image Read-Only Layers vs Container Writable Layer (OverlayFS)",
        svg: dWrapSvg(
          760,
          260,
          `
          <rect x="25" y="20" width="320" height="220" rx="8" fill="var(--bg-card)" stroke="var(--c-purple)" stroke-width="1.5"/>
          ${dLabel(185, 42, "Docker Image (Immutable / Shared)", "var(--c-purple)", 11.5)}
          ${dBox(45, 58, 280, 40, "Layer 4: COPY . .", "Your app source code (Read-Only)", "var(--c-blue)", "var(--c-blue-soft)")}
          ${dBox(45, 104, 280, 40, "Layer 3: RUN npm ci", "Dependencies installed (Read-Only)", "var(--c-cyan)", "var(--c-cyan-soft)")}
          ${dBox(45, 150, 280, 40, "Layer 2: FROM node:22-alpine", "Node runtime + Alpine OS (Read-Only)", "var(--c-purple)", "var(--c-purple-soft)")}
          ${dBox(45, 196, 280, 32, "Content-Addressable SHA-256 Store", "Cached & reused across builds", "var(--border)", "var(--bg-muted)")}

          ${dArrow(345, 130, 415, 130, "docker run", "var(--c-green)")}

          <rect x="415" y="20" width="320" height="220" rx="8" fill="var(--bg-card)" stroke="var(--c-green)" stroke-width="1.5"/>
          ${dLabel(575, 42, "Running Container (OverlayFS Union)", "var(--c-green)", 11.5)}
          ${dBox(435, 58, 280, 48, "Thin Writable Container Layer", "New logs, temp files, CoW edits (R/W)", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
          ${dBox(435, 114, 280, 36, "Lowerdir: Image Layers 1..4", "Mounted Read-Only underneath", "var(--c-purple)", "var(--c-purple-soft)")}
          ${dBox(435, 158, 280, 36, "Copy-on-Write (CoW)", "Edits copy file up before writing", "var(--c-yellow)", "var(--c-yellow-soft)")}
          ${dBox(435, 200, 280, 30, "Destroyed on docker rm", "Use Volumes for persistent DB data", "var(--c-red)", "var(--c-red-soft)")}
          `
        )
      }
    },
    {
      id: "container-lifecycle",
      number: 4,
      title: "Container Lifecycle & Every Run/Manage Command",
      color: "green",
      summary: "All container states and every flag you need for docker run, ps, stop, kill, rm, and restart",
      explanation:
        "A container moves through a clear state machine: **Created** (filesystem prepared, not started) → **Running** (main `PID 1` process active) → **Paused** (`SIGSTOP` freezes CPU without killing memory) → **Exited** (`PID 1` stopped, container filesystem still on disk) → **Removed** (writable layer deleted).\n\n`docker run` is the workhorse command that combines `pull` (if missing) + `create` + `start` in one shot. Mastering its flags—like `-d` (background), `-p host:container` (ports), `-v` (volumes), `--env-file`, `--rm` (auto-delete when done), `--restart unless-stopped`, and `--memory`/`--cpus`—covers 90% of daily Docker work.",
      keyTakeaway:
        "A container stays alive only as long as its main PID 1 process stays in the foreground; once PID 1 exits, the container exits.",
      diagram: {
        title: "Docker Container Lifecycle & State Transitions",
        svg: dWrapSvg(
          760,
          230,
          `
          ${dBox(20, 82, 125, 62, "Image", "docker pull", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
          ${dBox(190, 82, 125, 62, "Created", "docker create", "var(--c-cyan)", "var(--c-cyan-soft)", "var(--c-cyan)")}
          ${dBox(365, 82, 145, 62, "Running", "PID 1 active", "var(--c-green)", "var(--c-green-soft)", "var(--c-green)")}
          ${dBox(575, 22, 155, 56, "Paused", "CPU frozen (cgroups)", "var(--c-yellow)", "var(--c-yellow-soft)", "var(--c-yellow)")}
          ${dBox(575, 146, 155, 62, "Exited / Stopped", "Writable layer kept", "var(--c-red)", "var(--c-red-soft)", "var(--c-red)")}

          ${dArrow(145, 113, 190, 113, "create", "var(--c-cyan)")}
          ${dArrow(315, 113, 365, 113, "start", "var(--c-green)")}
          ${dArrow(510, 96, 575, 54, "pause", "var(--c-yellow)")}
          ${dArrow(575, 66, 510, 108, "unpause", "var(--c-green)")}
          ${dArrow(510, 128, 575, 168, "stop / kill", "var(--c-red)")}
          ${dArrow(575, 184, 505, 144, "restart", "var(--c-blue)")}
          ${dLabel(380, 208, "docker rm removes Exited container | docker run = create + start", "var(--text-muted)", 10)}
          `
        )
      },
      commands: [
        { cmd: "docker run -d --name api -p 3000:3000 my-img", desc: "Run container in background (-d), name it, and map host port 3000 to container port 3000.", example: "docker run -d --name web -p 8080:80 nginx:alpine" },
        { cmd: "docker run -it --rm ubuntu bash", desc: "Interactive terminal (-i -t) that auto-deletes container (--rm) when you exit.", example: "docker run -it --rm node:22-alpine sh" },
        { cmd: "docker run -e KEY=val --env-file .env img", desc: "Pass environment variables inline or load them from a .env file." },
        { cmd: "docker run --restart unless-stopped img", desc: "Auto-restart container on crash or reboot unless you manually stopped it (options: no, on-failure, always, unless-stopped)." },
        { cmd: "docker run --memory=512m --cpus=1.5 img", desc: "Limit container RAM to 512 MB and CPU to 1.5 cores." },
        { cmd: "docker run --platform linux/amd64 img", desc: "Force CPU architecture (handy on Apple Silicon M1/M2/M3/M4 Macs)." },
        { cmd: "docker ps", desc: "List currently running containers.", example: "docker ps" },
        { cmd: "docker ps -a", desc: "List ALL containers (running + stopped/exited)." },
        { cmd: "docker ps -q", desc: "Print only container IDs (great for piping into stop/rm)." },
        { cmd: "docker start <name|id>", desc: "Start an existing stopped container." },
        { cmd: "docker stop <name|id>", desc: "Gracefully stop container (sends SIGTERM, waits 10s, then SIGKILL)." },
        { cmd: "docker kill <name|id>", desc: "Immediately force-kill container (sends SIGKILL)." },
        { cmd: "docker restart <name|id>", desc: "Stop and start a container." },
        { cmd: "docker pause / unpause <name|id>", desc: "Freeze or resume all processes in a container using cgroups." },
        { cmd: "docker rm <name|id>", desc: "Remove a stopped container (use -f to force-remove a running one, -v to remove anonymous volumes)." },
        { cmd: "docker rename <old> <new>", desc: "Rename an existing container." },
        { cmd: "docker wait <name|id>", desc: "Block until container stops, then print its exit code." }
      ]
    },
    {
      id: "debugging-inspection",
      number: 5,
      title: "Debugging, Logs, Exec & Everyday DB Containers",
      color: "cyan",
      summary: "Look inside running containers, enter Postgres/Redis/Mongo CLIs, override entrypoints, and inspect CPU/RAM",
      explanation:
        "When a container misbehaves, you never need to SSH into it—Docker gives you direct surgical tools. `docker logs` streams `stdout` and `stderr` from `PID 1`, while `docker exec -it <name> sh` opens a shell inside the container's namespaces so you can inspect files, environment variables, or network connectivity live.\n\nFor deeper diagnostics, `docker inspect` dumps the full JSON configuration (IP addresses, mounts, env vars, restart count), `docker stats` gives a live `htop`-like dashboard of CPU/RAM/Network I/O, and `docker cp` transfers files cleanly between your host and container even when it is stopped.",
      keyTakeaway:
        "Use `docker logs -f --tail 100` first for errors, `docker exec -it` to jump inside, and `docker inspect` to verify IPs, mounts, and env vars.",
      commands: [
        { cmd: "docker logs <name|id>", desc: "Print container stdout/stderr logs." },
        { cmd: "docker logs -f --tail 100 -t <name>", desc: "Follow live logs (-f), show last 100 lines, and include timestamps (-t)." },
        { cmd: "docker logs --since 10m <name>", desc: "Show logs from the last 10 minutes (also supports ISO timestamps)." },
        { cmd: "docker exec -it <name> sh", desc: "Open an interactive shell inside a running container (use bash if installed, sh on Alpine)." },
        { cmd: "docker exec -u 0 -it <name> sh", desc: "Exec into container as root user (UID 0) for debugging permissions." },
        { cmd: "docker inspect <name|id>", desc: "Dump full low-level JSON metadata for a container, image, volume, or network." },
        { cmd: "docker inspect -f '{{range.NetworkSettings.Networks}}{{.IPAddress}}{{end}}' <name>", desc: "Extract just the container's IP address using Go templates." },
        { cmd: "docker stats", desc: "Live stream of CPU %, memory usage, network I/O, and disk I/O across containers (add --no-stream for snapshot)." },
        { cmd: "docker top <name>", desc: "Show running Linux processes inside a container." },
        { cmd: "docker port <name>", desc: "List published port mappings for a container." },
        { cmd: "docker diff <name>", desc: "Show files added (A), changed (C), or deleted (D) in the container's writable layer." },
        { cmd: "docker cp <name>:/app/out.log ./out.log", desc: "Copy files/folders from container to host (or reverse: ./file <name>:/path)." },
        { cmd: "docker attach <name>", desc: "Attach terminal to a running container's PID 1 stdout/stdin (Ctrl+P then Ctrl+Q to detach without stopping)." },
        { cmd: "docker events", desc: "Stream real-time Docker daemon events (create, start, die, OOM)." },
        { cmd: "docker run -d --name pg -e POSTGRES_PASSWORD=secret -p 5432:5432 -v pgdata:/var/lib/postgresql/data postgres:17-alpine", desc: "Start a persistent local PostgreSQL 17 container in 2 seconds." },
        { cmd: "docker exec -it pg psql -U postgres -d postgres", desc: "Open the interactive Postgres psql shell directly inside a running Postgres container (use `docker compose exec db psql ...` for Compose)." },
        { cmd: "docker exec -i pg psql -U postgres -d appdb < backup.sql", desc: "Pipe a local SQL dump file into Postgres (note `-i` without `-t` when redirecting files)." },
        { cmd: "docker run -d --name redis -p 6379:6379 redis:7-alpine", desc: "Start a local Redis 7 container." },
        { cmd: "docker exec -it redis redis-cli", desc: "Open the interactive Redis CLI inside a running Redis container." },
        { cmd: "docker run -d --name mongo -p 27017:27017 -v mongodata:/data/db mongo:8", desc: "Start a persistent local MongoDB 8 container." },
        { cmd: "docker exec -it mongo mongosh", desc: "Open the MongoDB shell (mongosh) inside a running Mongo container." },
        { cmd: "docker run --rm -it --entrypoint sh <image>", desc: "Override an image's ENTRYPOINT with `sh` so you can inspect files even if the app normally crashes on boot." },
        { cmd: "docker debug <container|image>", desc: "Attach a built-in debug shell toolbox into minimal/distroless containers that have no `sh` or `bash` installed (Docker Desktop)." }
      ]
    },
    {
      id: "images-registries-cleanup",
      number: 6,
      title: "Images, Registries & Disk Cleanup Commands",
      color: "orange",
      summary: "Managing local images, pushing to registries, offline .tar backups, and reclaiming gigabytes of disk space",
      explanation:
        "Images live in **Registries** like Docker Hub (`docker.io`), GitHub Container Registry (`ghcr.io`), or AWS ECR. Every image name follows `<registry>/<namespace>/<repo>:<tag>`. When you omit `<registry>`, Docker defaults to Docker Hub; when you omit `<tag>`, it defaults to `:latest`.\n\nOver weeks of building images, unused dangling layers and BuildKit caches silently eat 20–50 GB of SSD space. `docker system df` shows exactly where disk space went, and `docker system prune` safely cleans up stopped containers, unused networks, dangling images, and build cache.",
      keyTakeaway:
        "Check `docker system df` regularly. Run `docker system prune` to remove only dangling clutter, or `docker system prune -af` when you want to wipe ALL unused cached images too (note: `-f` skips confirmation and `-a` forces re-downloading unused images next time).",
      commands: [
        { cmd: "docker images", desc: "List all locally cached images (alias: docker image ls)." },
        { cmd: "docker pull <image>:<tag>", desc: "Download an image from a registry without starting a container.", example: "docker pull postgres:17-alpine" },
        { cmd: "docker tag <src> <registry>/<user>/<repo>:<tag>", desc: "Create a new tag/alias pointing to an existing local image." },
        { cmd: "docker push <registry>/<user>/<repo>:<tag>", desc: "Upload a tagged image to a remote registry." },
        { cmd: "docker login [registry]", desc: "Authenticate CLI with Docker Hub or a private registry (docker logout to sign out)." },
        { cmd: "docker search <term>", desc: "Search Docker Hub images from the terminal." },
        { cmd: "docker history <image>", desc: "Inspect every layer, instruction, and size that built an image." },
        { cmd: "docker rmi <image|id>", desc: "Delete a local image (add -f to force)." },
        { cmd: "docker save -o app.tar <image>", desc: "Export an image (with all layers) to a portable .tar file for air-gapped servers." },
        { cmd: "docker load -i app.tar", desc: "Load an image back from a .tar archive." },
        { cmd: "docker system df", desc: "Show disk usage breakdown for images, containers, volumes, and build cache (add -v for details)." },
        { cmd: "docker system prune -a", desc: "Remove all stopped containers, unused networks, and ALL unused images (add --volumes to also wipe unused volumes!)." },
        { cmd: "docker image prune -a", desc: "Remove all images not used by any existing container." },
        { cmd: "docker container prune", desc: "Remove all stopped/exited containers." },
        { cmd: "docker builder prune", desc: "Clean up BuildKit build cache." }
      ]
    },
    {
      id: "dockerfile-buildkit",
      number: 7,
      title: "Modern Dockerfiles, Multi-Stage Builds & BuildKit",
      color: "yellow",
      summary: "How to write fast, secure, tiny production images with cache mounts, non-root users, and multi-stage builds",
      explanation:
        "A `Dockerfile` is a recipe evaluated top-to-bottom. Because Docker caches each layer, **put things that change rarely at the top** (`FROM`, `package.json`, `npm ci`) and **source code that changes on every edit near the bottom** (`COPY . .`). Always add a `.dockerignore` file (`node_modules`, `.git`, `.next`, `.env`) so those never bloat your build context.\n\nModern **BuildKit** (`# syntax=docker/dockerfile:1`) unlocks two game-changers: **Multi-Stage Builds** (compile TypeScript/Go/Rust in a heavy builder stage, then copy *only* the compiled output into a tiny `alpine` or `distroless` runtime stage—shrinking 1.2 GB images down to 40–120 MB) and **Cache Mounts** (`RUN --mount=type=cache,target=/root/.npm`), which persist package caches across builds even when `package.json` changes.",
      keyTakeaway:
        "Order Dockerfile layers from least-frequently changed to most-frequently changed, use multi-stage builds, add `.dockerignore`, and never run production apps as root.",
      diagram: {
        title: "Multi-Stage Build + BuildKit Cache Mount Pipeline",
        svg: dWrapSvg(
          760,
          245,
          `
          <rect x="18" y="20" width="330" height="205" rx="8" fill="var(--bg-card)" stroke="var(--c-yellow)" stroke-width="1.5"/>
          ${dLabel(183, 42, "Stage 1: Builder (node:22-alpine AS builder)", "var(--c-yellow)", 11)}
          ${dBox(35, 58, 296, 38, "COPY package*.json ./", "Invalidated only on dep change", "var(--c-blue)", "var(--c-blue-soft)")}
          ${dBox(35, 104, 296, 46, "RUN --mount=type=cache,target=/root/.npm npm ci", "Reuses host BuildKit npm cache!", "var(--c-cyan)", "var(--c-cyan-soft)")}
          ${dBox(35, 158, 296, 48, "COPY . . + RUN npm run build", "Produces dist/ (devDeps stay here)", "var(--c-orange)", "var(--c-orange-soft)")}

          ${dArrow(348, 130, 415, 130, "COPY --from=builder", "var(--c-green)")}

          <rect x="415" y="20" width="325" height="205" rx="8" fill="var(--bg-card)" stroke="var(--c-green)" stroke-width="1.5"/>
          ${dLabel(577, 42, "Stage 2: Production Runtime (Tiny & Secure)", "var(--c-green)", 11)}
          ${dBox(432, 58, 290, 42, "FROM node:22-alpine AS runner", "Clean OS without compilers/git", "var(--c-green)", "var(--c-green-soft)")}
          ${dBox(432, 108, 290, 44, "COPY --from=builder /app/dist ./dist", "Only compiled JS + prod deps", "var(--c-purple)", "var(--c-purple-soft)")}
          ${dBox(432, 160, 290, 48, "USER node && CMD [\"node\", \"dist/index.js\"]", "Non-root user + exec-form CMD", "var(--c-indigo)", "var(--c-indigo-soft)")}
          `
        )
      },
      codeBlocks: [
        {
          title: "Production Node.js / TypeScript Dockerfile (BuildKit)",
          lang: "dockerfile",
          code: `# syntax=docker/dockerfile:1

FROM node:22-alpine AS builder
WORKDIR /app

COPY package.json package-lock.json ./
RUN --mount=type=cache,target=/root/.npm \\
    npm ci

COPY . .
RUN npm run build && npm prune --omit=dev

FROM node:22-alpine AS runner
WORKDIR /app
ENV NODE_ENV=production

COPY --from=builder --chown=node:node /app/node_modules ./node_modules
COPY --from=builder --chown=node:node /app/dist ./dist
COPY --from=builder --chown=node:node /app/package.json ./

USER node
EXPOSE 3000
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s \\
  CMD wget -qO- http://localhost:3000/health || exit 1

CMD ["node", "dist/server.js"]`
        },
        {
          title: ".dockerignore",
          lang: "text",
          code: `node_modules
dist
.next
.git
.env
*.log`
        }
      ],
      commands: [
        { cmd: "docker build -t myapp:1.0 .", desc: "Build an image from the Dockerfile in the current directory (.)." },
        { cmd: "docker build -f Dockerfile.prod --no-cache -t myapp:prod .", desc: "Specify custom Dockerfile path and rebuild without layer cache." },
        { cmd: "docker build --target builder -t myapp:dev .", desc: "Stop at a specific named multi-stage build target." },
        { cmd: "docker build --build-arg API_URL=https://api.example.com -t myapp .", desc: "Pass build-time ARG values into the Dockerfile." },
        { cmd: "docker build --progress=plain -t myapp .", desc: "Print full uncollapsed stdout from RUN commands during debugging." }
      ]
    },
    {
      id: "docker-networking",
      number: 8,
      title: "Docker Networking Modes & Commands",
      color: "indigo",
      summary: "How containers talk to each other by service name using Bridge DNS, Host, None, and Overlay networks",
      explanation:
        "By default, Docker attaches containers to a **Bridge Network** (a virtual private switch inside your machine). Each container gets a private IP (like `172.18.0.2`), and **user-defined bridge networks** give you automatic **built-in DNS**: if your API container and Postgres container are on the same custom network, the API can connect to `postgres://db:5432` by container name without hardcoding IP addresses.\n\n**Host Mode** (`--network host`) removes network isolation completely so the container shares the host's network card directly (zero NAT overhead, Linux only). **None Mode** (`--network none`) disables networking entirely for air-gapped batch jobs. **Overlay** spans multiple physical hosts (Docker Swarm).",
      keyTakeaway:
        "Always create a custom user-defined bridge network (or use Docker Compose, which creates one automatically) so containers resolve each other by name.",
      diagram: {
        title: "Docker Networking: User-Defined Bridge DNS vs Host vs None",
        svg: dWrapSvg(
          760,
          240,
          `
          <rect x="18" y="20" width="445" height="200" rx="8" fill="var(--bg-card)" stroke="var(--c-indigo)" stroke-width="1.5"/>
          ${dLabel(240, 42, "User-Defined Bridge Network (app-net)", "var(--c-indigo)", 11.5)}
          ${dBox(36, 62, 130, 58, "API Container", "172.18.0.2:3000", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
          ${dBox(310, 62, 135, 58, "DB Container (db)", "172.18.0.3:5432", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
          ${dArrow(166, 91, 310, 91, "DNS: db:5432", "var(--c-green)")}
          ${dBox(36, 146, 409, 54, "Host Port Mapping (-p 8080:3000)", "Browser hits localhost:8080 -> NAT forwards to API:3000", "var(--c-cyan)", "var(--c-cyan-soft)")}

          <rect x="485" y="20" width="255" height="94" rx="8" fill="var(--bg-card)" stroke="var(--c-green)" stroke-width="1.5"/>
          ${dLabel(612, 42, "Host Mode (--network host)", "var(--c-green)", 11)}
          ${dBox(503, 56, 220, 44, "Shares Host NIC Directly", "No NAT, max throughput (Linux)", "var(--c-green)", "var(--c-green-soft)")}

          <rect x="485" y="126" width="255" height="94" rx="8" fill="var(--bg-card)" stroke="var(--c-red)" stroke-width="1.5"/>
          ${dLabel(612, 148, "None Mode (--network none)", "var(--c-red)", 11)}
          ${dBox(503, 162, 220, 44, "Loopback Only (127.0.0.1)", "Completely isolated, no internet", "var(--c-red)", "var(--c-red-soft)")}
          `
        )
      },
      commands: [
        { cmd: "docker network ls", desc: "List all Docker networks." },
        { cmd: "docker network create app-net", desc: "Create a user-defined bridge network with automatic container DNS resolution." },
        { cmd: "docker network inspect app-net", desc: "Inspect subnet, gateway, and all connected containers with their IPs." },
        { cmd: "docker network connect app-net <container>", desc: "Attach a running container to an additional network." },
        { cmd: "docker network disconnect app-net <container>", desc: "Detach a container from a network." },
        { cmd: "docker network rm <network>", desc: "Delete a custom network." },
        { cmd: "docker network prune", desc: "Remove all unused custom networks." }
      ]
    },
    {
      id: "docker-storage",
      number: 9,
      title: "Storage: Named Volumes, Bind Mounts & tmpfs",
      color: "pink",
      summary: "How to persist database data safely across container restarts and share local code during dev",
      explanation:
        "Because a container's writable layer disappears when you run `docker rm`, you need external storage mounts for anything you want to keep. (Note: `$(pwd)` below works in bash, zsh, and PowerShell; in Windows `cmd.exe`, use `%cd%` instead.) Docker gives you three mount types:\n\n1. **Named Volumes** (`-v pgdata:/var/lib/postgresql/data`): Managed by Docker. Best for databases, Redis persistence, and production state—fast, portable, and safe from accidental deletion.\n2. **Bind Mounts** (`-v $(pwd):/app`): Maps an exact folder on your laptop directly into the container. Best for local development hot-reloading.\n3. **tmpfs Mounts** (`--tmpfs /app/cache`): Stored strictly in host RAM, never written to disk. Ideal for secrets or ephemeral scratch files.",
      keyTakeaway:
        "Use Named Volumes for database state in production, Bind Mounts (or Compose Watch) for local source code, and tmpfs for sensitive in-memory files.",
      diagram: {
        title: "Docker Host Storage: Named Volumes vs Bind Mounts vs tmpfs",
        svg: dWrapSvg(
          760,
          230,
          `
          ${dBox(25, 30, 215, 175, "", "", "var(--c-green)", "var(--bg-card)")}
          ${dLabel(132, 54, "Container Filesystem", "var(--c-green)", 11.5)}
          ${dBox(42, 72, 180, 38, "/var/lib/postgresql/data", "Database files", "var(--c-orange)", "var(--c-orange-soft)")}
          ${dBox(42, 118, 180, 38, "/app/src", "Live source code", "var(--c-blue)", "var(--c-blue-soft)")}
          ${dBox(42, 164, 180, 30, "/run/secrets", "Ephemeral keys", "var(--c-purple)", "var(--c-purple-soft)")}

          ${dArrow(240, 91, 355, 62, "Named Volume", "var(--c-orange)")}
          ${dArrow(240, 137, 355, 132, "Bind Mount", "var(--c-blue)")}
          ${dArrow(240, 179, 355, 192, "tmpfs", "var(--c-purple)")}

          ${dBox(355, 28, 380, 56, "Docker-Managed Volume (pgdata)", "Managed by Docker (Linux: /var/lib/docker/volumes/...)", "var(--c-orange)", "var(--c-orange-soft)", "var(--c-orange)")}
          ${dBox(355, 98, 380, 56, "Host Folder Bind Mount (./src)", "Your laptop project folder (Best for Dev)", "var(--c-blue)", "var(--c-blue-soft)", "var(--c-blue)")}
          ${dBox(355, 168, 380, 48, "Host RAM Only (tmpfs)", "Never hits disk; wiped on container stop", "var(--c-purple)", "var(--c-purple-soft)", "var(--c-purple)")}
          `
        )
      },
      commands: [
        { cmd: "docker volume ls", desc: "List all named volumes." },
        { cmd: "docker volume create pgdata", desc: "Create a named volume explicitly." },
        { cmd: "docker volume inspect pgdata", desc: "See volume mountpoint on host, driver, and labels." },
        { cmd: "docker volume rm pgdata", desc: "Delete a volume (must not be attached to any container)." },
        { cmd: "docker volume prune", desc: "Remove all unused local volumes (careful: deletes unattached DB data!)." },
        { cmd: "docker run --mount type=bind,src=$(pwd),dst=/app,readonly img", desc: "Modern explicit --mount syntax (fails cleanly if host directory is missing)." },
        { cmd: "docker run --rm -v pgdata:/data -v $(pwd):/bak alpine tar czf /bak/pg.tar.gz /data", desc: "One-line volume backup to a local .tar.gz archive." }
      ]
    },
    {
      id: "docker-compose-v2",
      number: 10,
      title: "Docker Compose V2 & Watch Mode",
      color: "lime",
      summary: "Orchestrating multi-container stacks (API + Postgres + Redis) with compose.yaml and compose watch",
      explanation:
        "Real backend projects rarely run one container—you have an API, PostgreSQL, Redis, and maybe a worker. **Docker Compose V2** (`docker compose` with a space, replacing legacy `docker-compose` V1) reads a `compose.yaml` file and boots your entire stack, networks, healthchecks, and volumes with one command.\n\nA standout modern feature is **Compose Watch** (`docker compose up --watch`). Instead of clunky bind-mount performance issues on macOS/Windows, you declare `develop.watch` rules in `compose.yaml`: `sync` copies frontend/config files live, `sync+restart` restarts your server on code edits, and `rebuild` automatically rebuilds the image when `package.json` changes.",
      keyTakeaway:
        "Always use Compose V2 (`docker compose`, no hyphen) with `healthcheck` + `depends_on: condition: service_healthy` and `compose watch` for fast local dev.",
      codeBlocks: [
        {
          title: "Modern compose.yaml (API + Postgres Healthcheck + Redis + Watch)",
          lang: "yaml",
          code: `services:
  api:
    build: .
    ports:
      - "3000:3000"
    env_file: .env
    depends_on:
      db:
        condition: service_healthy
    develop:
      watch:
        - action: sync+restart
          path: ./src
          target: /app/src
        - action: rebuild
          path: package.json

  db:
    image: postgres:17-alpine
    environment:
      POSTGRES_USER: app
      POSTGRES_PASSWORD: secret
      POSTGRES_DB: appdb
    volumes:
      - pgdata:/var/lib/postgresql/data
    healthcheck:
      test: ["CMD-SHELL", "pg_isready -U app -d appdb"]
      interval: 5s
      timeout: 3s
      retries: 5

  redis:
    image: redis:7-alpine

volumes:
  pgdata:`
        }
      ],
      commands: [
        { cmd: "docker compose up -d", desc: "Start all services in the background, creating networks & volumes automatically." },
        { cmd: "docker compose up -d --build", desc: "Rebuild images before starting containers." },
        { cmd: "docker compose up --watch", desc: "Start stack and automatically sync/restart/rebuild on file changes (Compose Watch)." },
        { cmd: "docker compose down", desc: "Stop and remove containers + default network (keeps named volumes safe)." },
        { cmd: "docker compose down -v", desc: "Stop containers AND delete named volumes (full database reset)." },
        { cmd: "docker compose ps", desc: "List running services and their health status." },
        { cmd: "docker compose logs -f api", desc: "Stream live logs from a specific service (omit service name for all logs)." },
        { cmd: "docker compose exec api sh", desc: "Run an interactive shell inside a running Compose service." },
        { cmd: "docker compose run --rm api npm run migrate", desc: "Run a one-off command in a fresh container and auto-remove it." },
        { cmd: "docker compose build --no-cache", desc: "Rebuild all service images from scratch." },
        { cmd: "docker compose pull", desc: "Pull latest images for all services defined in compose.yaml." },
        { cmd: "docker compose restart api", desc: "Restart a single service without touching others." },
        { cmd: "docker compose config", desc: "Validate and print the resolved Compose YAML (after .env substitution)." },
        { cmd: "docker compose up -d --scale worker=3", desc: "Run 3 replicas of a stateless worker service." }
      ]
    },
    {
      id: "modern-docker-cli",
      number: 11,
      title: "Modern Docker CLI: init, buildx, bake, scout & context",
      color: "red",
      summary: "Multi-architecture builds, automated scaffolding, CVE security scanning, and remote contexts",
      explanation:
        "Modern Docker includes powerful built-in tools you no longer need third-party CLIs for:\n\n- **`docker init`**: Scans your Node, Python, Go, or Rust repo and auto-generates a production-ready `Dockerfile`, `compose.yaml`, and `.dockerignore` in seconds.\n- **`docker buildx`**: BuildKit's multi-platform builder—lets you build `linux/amd64` + `linux/arm64` images simultaneously from one laptop.\n- **`docker buildx bake`**: Builds multiple images/targets concurrently from a single `docker-bake.hcl` or `compose.yaml`.\n- **`docker scout`**: Built-in vulnerability scanner that finds CVEs, generates SBOMs, and recommends safer base image upgrades.\n- **`docker context`**: Switch your local CLI between your laptop daemon and a remote SSH server seamlessly.",
      keyTakeaway:
        "Use `docker init` to scaffold new projects, `docker buildx` for ARM64/AMD64 cloud parity, and `docker scout quickview` to catch image vulnerabilities before shipping.",
      commands: [
        { cmd: "docker init", desc: "Interactively generate Dockerfile, compose.yaml, and .dockerignore for your project." },
        { cmd: "docker buildx ls", desc: "List active BuildKit builder instances and supported platforms." },
        { cmd: "docker buildx create --use --name multiarch", desc: "Create and activate a multi-architecture builder." },
        { cmd: "docker buildx build --platform linux/amd64,linux/arm64 -t user/app:1.0 --push .", desc: "Build and push a multi-arch manifest for both Intel/AMD servers and ARM64 (AWS Graviton / Apple Silicon)." },
        { cmd: "docker buildx bake", desc: "Build multiple targets in parallel from docker-bake.hcl or compose.yaml (add --print to dry-run)." },
        { cmd: "docker buildx prune", desc: "Clear Buildx builder cache." },
        { cmd: "docker scout quickview <image>", desc: "Show a fast vulnerability summary and base-image recommendations." },
        { cmd: "docker scout cves <image>", desc: "List detailed CVEs found inside an image." },
        { cmd: "docker scout sbom <image>", desc: "Generate a Software Bill of Materials (SBOM) for an image." },
        { cmd: "docker context ls", desc: "List configured Docker daemon contexts (local, remote SSH, cloud)." },
        { cmd: "docker context use <name>", desc: "Point your local docker CLI at another daemon." }
      ]
    },
    {
      id: "top-20-backend-images",
      number: 12,
      title: "Top 20 Essential Backend Docker Images (Run, Use Cases & Flags Explained)",
      color: "green",
      summary: "Real-world use cases, flag-by-flag command breakdowns, and CLI/UI entry commands for 20 essential backend tools",
      explanation:
        "Instead of installing 20 different databases, brokers, and proxies directly onto your laptop OS (where they clash over ports and leave clutter), backend engineers spin up **official Docker images** on demand. Every command below uses the same core building blocks: **`-d`** runs in the background (detached), **`--name`** gives a friendly name so you can type `docker logs pg` instead of a random hash, **`-p host:container`** forwards a port from your laptop to the container, **`-e KEY=VAL`** injects environment variables (like passwords), **`-v volume:path`** attaches persistent storage (or `:ro` for read-only config files), and **`image:tag`** pins the exact version.\n\nBelow is every one of the **20 most useful backend Docker images**, complete with **when to use it in real projects**, a **flag-by-flag breakdown** of what each part of the command does, and **how to enter its shell or web UI**.",
      keyTakeaway:
        "Once you understand `-d`, `--name`, `-p host:container`, `-e KEY=VAL`, and `-v volume:path`, you can run and debug any backend service on Earth in one command.",
      commands: [
        {
          cmd: "docker run -d --name pg -e POSTGRES_USER=app -e POSTGRES_PASSWORD=secret -e POSTGRES_DB=appdb -p 5432:5432 -v pgdata:/var/lib/postgresql/data postgres:17-alpine",
          desc: "1. PostgreSQL 17 — Primary ACID relational database (SQL, JSONB, transactions).",
          useCase: "Use for user accounts, orders, payments, SaaS multi-tenant data, and any workload needing strict ACID transactions, joins, and foreign keys.",
          flags: [
            "`-d --name pg`: Runs Postgres in background and names the container `pg`.",
            "`-e POSTGRES_USER/PASSWORD/DB`: Official image env vars that auto-create user `app`, password `secret`, and database `appdb` on first boot.",
            "`-p 5432:5432`: Maps laptop port `5432` to Postgres's default port `5432`.",
            "`-v pgdata:/var/lib/postgresql/data`: Persists database files in a named volume `pgdata` so data survives container deletion.",
            "`postgres:17-alpine`: Postgres v17 on tiny Alpine Linux (~80 MB vs ~400 MB)."
          ],
          example: "docker exec -it pg psql -U app -d appdb"
        },
        {
          cmd: "docker run -d --name mysql -e MYSQL_ROOT_PASSWORD=secret -e MYSQL_DATABASE=appdb -p 3306:3306 -v mysqldata:/var/lib/mysql mysql:8.4",
          desc: "2. MySQL 8.4 — Classic relational database used across web, e-commerce, and enterprise stacks.",
          useCase: "Use when working with WordPress, Laravel, Spring Boot, or existing MySQL-backed APIs and legacy schemas.",
          flags: [
            "`-e MYSQL_ROOT_PASSWORD=secret`: Required by MySQL image to set the `root` user password.",
            "`-e MYSQL_DATABASE=appdb`: Automatically creates an empty `appdb` schema on startup.",
            "`-p 3306:3306`: Exposes MySQL's standard port `3306` to localhost.",
            "`-v mysqldata:/var/lib/mysql`: Stores MySQL table files safely in named volume `mysqldata`."
          ],
          example: "docker exec -it mysql mysql -uroot -psecret appdb"
        },
        {
          cmd: "docker run -d --name mongo -e MONGO_INITDB_ROOT_USERNAME=app -e MONGO_INITDB_ROOT_PASSWORD=secret -p 27017:27017 -v mongodata:/data/db mongo:8",
          desc: "3. MongoDB 8 — Document NoSQL database for flexible JSON-like BSON schemas.",
          useCase: "Use for product catalogs with varying attributes, CMS content, activity feeds, or rapid prototyping where schemas evolve frequently.",
          flags: [
            "`-e MONGO_INITDB_ROOT_USERNAME/PASSWORD`: Creates the admin credentials on initial startup.",
            "`-p 27017:27017`: Exposes MongoDB's default wire protocol port `27017`.",
            "`-v mongodata:/data/db`: Persists BSON collections and WiredTiger indexes in `mongodata`."
          ],
          example: "docker exec -it mongo mongosh -u app -p secret"
        },
        {
          cmd: "docker run -d --name pgvec -e POSTGRES_PASSWORD=secret -p 5433:5432 -v pgvecdata:/var/lib/postgresql/data pgvector/pgvector:pg17",
          desc: "4. pgvector (Postgres 17 + Vector Extension) — Relational SQL + AI vector similarity search in one DB.",
          useCase: "Use for AI RAG apps, semantic document search, and recommendation engines when you want vector embeddings stored right next to your SQL tables.",
          flags: [
            "`-p 5433:5432`: Exposes container port `5432` on host port `5433` so it won't clash if regular Postgres is already on `5432`.",
            "`-v pgvecdata:/var/lib/postgresql/data`: Keeps both SQL rows and HNSW/IVFFlat vector indexes persistent."
          ],
          example: "docker exec -it pgvec psql -U postgres -c 'CREATE EXTENSION IF NOT EXISTS vector;'"
        },
        {
          cmd: "docker run -d --name es -e discovery.type=single-node -e xpack.security.enabled=false -e ES_JAVA_OPTS=\"-Xms512m -Xmx512m\" -p 9200:9200 docker.elastic.co/elasticsearch/elasticsearch:8.17.0",
          desc: "5. Elasticsearch 8 — Distributed full-text search and log analytics engine.",
          useCase: "Use for typo-tolerant search bars, faceted e-commerce filtering, autocomplete, and searching millions of application logs.",
          flags: [
            "`-e discovery.type=single-node`: Tells Elasticsearch to run as a standalone dev node instead of waiting for cluster peers.",
            "`-e xpack.security.enabled=false`: Disables TLS/auth locally so you can curl `http://localhost:9200` immediately in dev.",
            "`-e ES_JAVA_OPTS=\"-Xms512m -Xmx512m\"`: Caps JVM heap to 512 MB so it won't OOM-crash on laptops with 2–4 GB Docker RAM.",
            "`-p 9200:9200`: Exposes Elasticsearch's HTTP REST API port."
          ],
          example: "curl http://localhost:9200/_cluster/health"
        },
        {
          cmd: "docker run -d --name qdrant -p 6333:6333 -p 6334:6334 -v qdrant_data:/qdrant/storage qdrant/qdrant",
          desc: "6. Qdrant — Dedicated Rust-based vector database for high-speed semantic search.",
          useCase: "Use for production AI retrieval, image/audio similarity search, and metadata-filtered RAG pipelines.",
          flags: [
            "`-p 6333:6333`: REST API port AND built-in Web Dashboard (`/dashboard`).",
            "`-p 6334:6334`: High-throughput gRPC port for fast vector upserts.",
            "`-v qdrant_data:/qdrant/storage`: Persists vector collections and HNSW graphs on disk."
          ],
          example: "Open http://localhost:6333/dashboard in your browser"
        },
        {
          cmd: "docker run -d --name clickhouse -p 8123:8123 -p 9000:9000 -v ch_data:/var/lib/clickhouse clickhouse/clickhouse-server",
          desc: "7. ClickHouse — Columnar OLAP database for real-time analytics over billions of rows.",
          useCase: "Use for user analytics dashboards, API telemetry, billing usage aggregation, and time-series event queries that would choke Postgres.",
          flags: [
            "`-p 8123:8123`: HTTP interface port (used by web clients, Grafana, and ClickHouse JS/Python SDKs).",
            "`-p 9000:9000`: Native TCP protocol port used by `clickhouse-client`.",
            "`-v ch_data:/var/lib/clickhouse`: Persists compressed columnar data parts."
          ],
          example: "docker exec -it clickhouse clickhouse-client"
        },
        {
          cmd: "docker run -d --name redis -p 6379:6379 -v redisdata:/data redis:7-alpine redis-server --appendonly yes",
          desc: "8. Redis 7 — Ultra-fast in-memory key-value store, cache, and pub/sub engine.",
          useCase: "Use for API response caching, distributed rate limiting, session storage, real-time leaderboards, pub/sub, and BullMQ background job queues.",
          flags: [
            "`-p 6379:6379`: Exposes Redis's default port `6379`.",
            "`-v redisdata:/data`: Persists Redis snapshot/AOF files across restarts.",
            "`redis-server --appendonly yes`: Overrides startup args to turn on AOF (Append-Only File) durability so keys aren't lost on restart."
          ],
          example: "docker exec -it redis redis-cli"
        },
        {
          cmd: "docker run -d --name valkey -p 6380:6379 valkey/valkey:8-alpine",
          desc: "9. Valkey 8 — Open-source Linux Foundation fork of Redis (100% protocol compatible).",
          useCase: "Use as a truly open-source drop-in replacement for Redis in caching, rate limiting, and pub/sub architectures.",
          flags: [
            "`-p 6380:6379`: Maps host port `6380` to Valkey's internal `6379` so it can run side-by-side with Redis."
          ],
          example: "docker exec -it valkey valkey-cli"
        },
        {
          cmd: "docker run -d --name rabbitmq -p 5672:5672 -p 15672:15672 rabbitmq:4-management-alpine",
          desc: "10. RabbitMQ 4 (Management UI) — Reliable AMQP message queue broker.",
          useCase: "Use for background email/PDF workers, order processing pipelines, delayed retries, and Dead Letter Queues (DLQs) with visual queue inspection.",
          flags: [
            "`-p 5672:5672`: AMQP protocol port that your backend workers/producers connect to.",
            "`-p 15672:15672`: Built-in Management Web Dashboard (login: `guest` / `guest`).",
            "`rabbitmq:4-management-alpine`: The `-management` tag includes the web UI plugin pre-enabled."
          ],
          example: "Open http://localhost:15672 in your browser"
        },
        {
          cmd: "docker run -d --name kafka -p 9092:9092 apache/kafka:latest",
          desc: "11. Apache Kafka (KRaft Mode) — Distributed append-only event streaming log.",
          useCase: "Use for event-driven microservices, Change Data Capture (CDC), audit logs, and high-throughput data pipelines where multiple consumers replay events.",
          flags: [
            "`-p 9092:9092`: Kafka broker listener port.",
            "`apache/kafka:latest`: Official Apache image running modern **KRaft** mode (no separate ZooKeeper container required)."
          ],
          example: "docker exec -it kafka /opt/kafka/bin/kafka-topics.sh --bootstrap-server localhost:9092 --list"
        },
        {
          cmd: "docker run -d --name nginx -p 8080:80 -v $(pwd)/nginx.conf:/etc/nginx/conf.d/default.conf:ro nginx:alpine",
          desc: "12. Nginx — High-performance reverse proxy, load balancer, and static file server.",
          useCase: "Use to test reverse proxying `/api` to Node.js, gzip compression, rate limiting, and load balancing multiple backend containers locally.",
          flags: [
            "`-p 8080:80`: Serves Nginx HTTP port `80` on `localhost:8080`.",
            "`-v $(pwd)/nginx.conf:...default.conf:ro`: Bind-mounts your local `nginx.conf` into Nginx (`:ro` = read-only so the container cannot alter your config)."
          ],
          example: "docker exec -it nginx nginx -t"
        },
        {
          cmd: "docker run -d --name caddy -p 80:80 -p 443:443 -v $(pwd)/Caddyfile:/etc/caddy/Caddyfile caddy:2-alpine",
          desc: "13. Caddy 2 — Modern reverse proxy with automatic HTTPS and zero-boilerplate config.",
          useCase: "Use when you want a simple, readable `Caddyfile` reverse proxy or local HTTPS testing without wrestling with OpenSSL.",
          flags: [
            "`-p 80:80 -p 443:443`: Exposes both HTTP and HTTPS ports.",
            "`-v $(pwd)/Caddyfile:/etc/caddy/Caddyfile`: Mounts your local `Caddyfile` routing rules."
          ],
          example: "docker exec -it caddy caddy reload --config /etc/caddy/Caddyfile"
        },
        {
          cmd: "docker run -d --name traefik -p 80:80 -p 8081:8080 -v /var/run/docker.sock:/var/run/docker.sock traefik:v3 --api.insecure=true --providers.docker=true",
          desc: "14. Traefik v3 — Dynamic cloud-native reverse proxy that auto-discovers containers.",
          useCase: "Use when running multiple Docker services locally and routing subdomains (like `api.localhost`, `auth.localhost`) automatically via container labels.",
          flags: [
            "`-p 8081:8080`: Exposes Traefik's live routing dashboard on `localhost:8081`.",
            "`-v /var/run/docker.sock:/var/run/docker.sock`: Lets Traefik listen to Docker events so it sees new containers start/stop automatically.",
            "`--api.insecure=true --providers.docker=true`: Enables the dev dashboard and Docker label provider."
          ],
          example: "Open http://localhost:8081 in your browser"
        },
        {
          cmd: "docker run -d --name minio -p 9000:9000 -p 9001:9001 -e MINIO_ROOT_USER=minioadmin -e MINIO_ROOT_PASSWORD=minioadmin -v miniodata:/data minio/minio server /data --console-address ':9001'",
          desc: "15. MinIO — Self-hosted Amazon S3-compatible object storage.",
          useCase: "Use to test pre-signed upload URLs, user avatar uploads, PDF storage, and AWS S3 SDK code locally without paying for AWS.",
          flags: [
            "`-p 9000:9000`: S3 API endpoint your AWS SDK points to (`http://localhost:9000`).",
            "`-p 9001:9001`: Web Console UI to browse buckets & files visually.",
            "`-e MINIO_ROOT_USER/PASSWORD`: Sets login & S3 access keys.",
            "`server /data --console-address ':9001'`: Starts MinIO storage server and binds the web console to port `9001`."
          ],
          example: "Open http://localhost:9001 in your browser"
        },
        {
          cmd: "docker run -d --name mailpit -p 1025:1025 -p 8025:8025 axllent/mailpit",
          desc: "16. Mailpit — Local fake SMTP email server with a built-in web inbox.",
          useCase: "Use to test user signup verification, OTP codes, and password-reset emails in NodeMailer/Python without spamming real users.",
          flags: [
            "`-p 1025:1025`: Fake SMTP port your backend sends emails to.",
            "`-p 8025:8025`: Web inbox UI showing every captured email, HTML preview, and headers."
          ],
          example: "Open http://localhost:8025 in your browser"
        },
        {
          cmd: "docker run -d --name adminer -p 8082:8080 adminer",
          desc: "17. Adminer — Tiny (~25 MB) instant web SQL client in a single container.",
          useCase: "Use whenever you want a fast browser GUI to inspect tables, run SQL queries, or export CSVs from Postgres, MySQL, or SQLite without installing pgAdmin/DBeaver.",
          flags: [
            "`-p 8082:8080`: Maps Adminer's internal port `8080` to `localhost:8082`."
          ],
          example: "Open http://localhost:8082 in your browser"
        },
        {
          cmd: "docker run -d --name grafana -p 3001:3000 -v grafanadata:/var/lib/grafana grafana/grafana",
          desc: "18. Grafana — Industry-standard observability & metrics dashboard platform.",
          useCase: "Use to build dashboards for API latency (`p99`), error rates, database CPU, and Prometheus/ClickHouse metrics.",
          flags: [
            "`-p 3001:3000`: Maps Grafana's port `3000` to `3001` so it doesn't collide with your Next.js/Node app on `3000` (default login: `admin` / `admin`).",
            "`-v grafanadata:/var/lib/grafana`: Saves your dashboards and data-source configs."
          ],
          example: "Open http://localhost:3001 in your browser"
        },
        {
          cmd: "docker run -d --name prometheus -p 9090:9090 -v $(pwd)/prometheus.yml:/etc/prometheus/prometheus.yml prom/prometheus",
          desc: "19. Prometheus — Time-series metrics scraper and PromQL alerting engine.",
          useCase: "Use to scrape `/metrics` endpoints from your Node.js/Go/Python microservices and power Grafana alerts.",
          flags: [
            "`-p 9090:9090`: Prometheus web UI & PromQL query explorer.",
            "`-v $(pwd)/prometheus.yml:...`: Mounts your scrape-target config file into Prometheus."
          ],
          example: "Open http://localhost:9090 in your browser"
        },
        {
          cmd: "docker run -d --name localstack -p 4566:4566 -v /var/run/docker.sock:/var/run/docker.sock localstack/localstack",
          desc: "20. LocalStack — Full local AWS cloud emulator in a single container.",
          useCase: "Use to test AWS S3, SQS queues, SNS topics, DynamoDB, SES, and Lambda integrations completely offline and free before deploying to AWS.",
          flags: [
            "`-p 4566:4566`: Single unified edge port for all emulated AWS services.",
            "`-v /var/run/docker.sock:/var/run/docker.sock`: Allows LocalStack to spin up Lambda function containers if needed."
          ],
          example: "docker exec -it localstack awslocal s3 ls"
        }
      ]
    }
  ]
};

export function getGuideBySlug(slug: string): FullGuide | null {
  if (slug === "docker") return DOCKER_GUIDE;
  return null;
}
