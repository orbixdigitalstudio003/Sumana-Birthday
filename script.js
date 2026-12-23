const ASSET = 'assets/';
const app = document.getElementById('app');

// Change these three values for the person receiving the gift.
const config = {
  name: 'My Dear',
  birthdayMessage: 'Wishing you a day filled with love, laughter and happiness. Thank you for making every day a little more special. ❤️',
  songTitle: 'Until I Found You',
  songArtist: 'Stephen Sanchez'
};

let history = [];
let current = 'wish';

function go(screen, save=true){
  if(save && current !== screen) history.push(current);
  current = screen;
  render();
}
function back(){ go(history.pop() || 'gifts', false); }
function btn(text, action, cls=''){ return `<button class="btn ${cls}" onclick="${action}">${text}</button>`; }

function render(){
  const screens = {
    wish: `
      <section class="screen">
        <div class="subtitle">MAKE A WISH!!</div>
        <h1 class="script">Happy Birthday</h1>
        <div class="hero-cake">🎂</div>
        ${btn('✦  BLOW THE CANDLES  ✦', "go('accept')")}
      </section>`,

    accept: `
      <section class="screen">
        <h2 class="accept-title">PLEASE ACCEPT THE GIFT</h2>
        <img class="character" src="${ASSET}cute-yes.jpg" alt="Cute character" />
        <div class="btn-row">
          ${btn('YES', "go('gifts')")}
          ${btn('NO', "go('no')", 'secondary')}
        </div>
      </section>`,

    no: `
      <section class="screen">
        <h2 class="accept-title">WHY DID YOU CLICK NO!</h2>
        <img class="character" src="${ASSET}crying.jpg" alt="Crying cute character" />
        ${btn('TRY AGAIN', "go('accept')")}
      </section>`,

    gifts: `
      <section class="screen">
        <h2>Choose Your Gifts</h2>
        <div class="gifts">
          <button class="gift-card" onclick="go('letter')"><img src="${ASSET}envelope.jpg" alt="Envelope"/><span class="gift-label">A letter 💌</span></button>
          <button class="gift-card" onclick="go('flowers')"><img src="${ASSET}roses.jpg" alt="Roses"/><span class="gift-label">Flowers 🌹</span></button>
          <button class="gift-card" onclick="go('final')"><img src="${ASSET}gift.jpg" alt="Gift box"/><span class="gift-label">One more surprise 🎁</span></button>
        </div>
      </section>`,

    letter: `
      <section class="screen">
        ${btn('← Back', 'back()', 'secondary back')}
        <div class="letter">
          <h2>Happy Birthday</h2>
          <p>${config.name},</p>
          <p>${config.birthdayMessage}</p>
          <div class="heart">♡</div>
        </div>
      </section>`,

    flowers: `
      <section class="screen">
        ${btn('← Back', 'back()', 'secondary back')}
        <div class="flower-layout">
          <div class="flower-copy">
            <h2>flowers for<br>my sweetheart! ♡</h2>
            <span class="tag">my favorite person</span>
            <br><span class="tag">i'm your #1 fan</span>
            <div style="font-size:54px;margin-top:8px">🥰</div>
          </div>
          <img class="flower-img" src="${ASSET}roses.jpg" alt="Red roses" />
        </div>
      </section>`,

    final: `
      <section class="screen final">
        ${btn('← Back', 'back()', 'secondary back')}
        <div class="final-grid">
          <div class="final-left">
            <div class="final-title">happy<br>birthday</div>
            <div class="record-card">
              <div class="record"></div>
              <div class="record-copy">and suddenly all the love songs were about you</div>
            </div>
            <div class="audio-box">
              <span>♫ ${config.songTitle}<br><small>${config.songArtist}</small></span>
              <audio controls preload="none"><source src="assets/song.mp3" type="audio/mpeg"></audio>
            </div>
          </div>
          <img class="love-card" src="${ASSET}love-card.png" alt="Handmade love card" />
        </div>
      </section>`
  };
  app.innerHTML = screens[current] || screens.wish;
}

render();
