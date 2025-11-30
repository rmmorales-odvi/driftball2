# Drift Ball

Simple top down drifting car soccer game built with Node.js, Express, and HTML5 Canvas.

## Project structure

- Server side
  - server.js
- Client side (served from public/)
  - public/index.html
  - public/style.css
  - public/js/input.js
  - public/js/field.js
  - public/js/car.js
  - public/js/ball.js
  - public/js/physics.js
  - public/js/ui.js
  - public/js/main.js

## Local setup

1. Install dependencies:

```bash
npm install
```

2. Start the dev server:

```bash
npm start
```

3. Open the game in your browser:

- http://localhost:3000

## Controls

- W or Up arrow: accelerate forward
- S or Down arrow: brake / reverse
- A or Left arrow: steer left
- D or Right arrow: steer right

Goal: bump the ball into either goal. Score updates in the HUD at the top of the screen.

## Notes on game architecture

- Game logic is split into small modules under public/js instead of a single large file.
- main.js wires modules together and owns the game loop.
- Physics and scoring live in physics.js.
- Rendering of the pitch and goals lives in field.js.

## Deploying to a DigitalOcean Droplet

1. Create a small Ubuntu Droplet (for example 1 vCPU, 1 GB RAM).
2. SSH into the Droplet:

```bash
ssh root@your_droplet_ip
```

3. Install Node.js (LTS) and git (example using Ubuntu with NodeSource):

```bash
curl -fsSL https://deb.nodesource.com/setup_lts.x | bash -
apt-get install -y nodejs git
```

4. Get the project onto the Droplet, either by cloning your repo or copying files. For example, if you push this project to GitHub:

```bash
git clone https://github.com/your-user/driftball.git
cd driftball
npm install
```

5. For a quick test run the server directly:

```bash
npm start
```

6. Open port 3000 on the Droplet firewall so you can reach it from your browser:

```bash
ufw allow 3000/tcp
ufw enable
```

7. Visit the game in your browser using the Droplet IP:

- http://your_droplet_ip:3000

8. (Optional but recommended) Use a process manager like pm2 to keep the server running:

```bash
npm install -g pm2
pm2 start server.js --name driftball
pm2 save
```

With that in place the same npm install and npm start flow you use locally will work on the Droplet, and you can iterate on the game logic by updating the files and restarting the Node process (or letting pm2 reload it).