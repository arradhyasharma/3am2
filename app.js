(() => {
  const hubState = {
    mode: "auction",
    seriesType: "free", // 'free' | 'bo3' | 'bo5'
    scores: { p1: 0, p2: 0 },
    round: 1,
    seriesWinner: null,
    privacyEnabled: true,
    curtainTargetPlayer: "Player 1",
    curtainReason: "Secret values and tactical abilities are concealed until you lift the curtain.",
    curtainPendingAction: null
  };

  const modesState = {
    auction: {
      budget: 50,
      items: [
        { id: "jetpack", name: "1. Jetpack Shoes", color: "#f59e0b", price: 0 },
        { id: "cloak", name: "2. Invisibility Cloak", color: "#14b8a6", price: 0 },
        { id: "stopwatch", name: "3. Time-Freeze Stopwatch", color: "#a78bfa", price: 0 },
        { id: "snacks", name: "4. Infinite Snack Backpack", color: "#fb7185", price: 0 },
        { id: "collar", name: "5. Animal Translator Collar", color: "#38bdf8", price: 0 },
        { id: "shrink", name: "6. Shrink-Ray Gadget", color: "#34d399", price: 0 },
        { id: "bodyguard", name: "7. Robot Bodyguard", color: "#f97316", price: 0 }
      ],
      winner: null
    },
    duel: {
      rangeMax: 1000, // 1000 | 10000 | 100000
      phase: "setup", // 'setup' | 'play' | 'finished'
      setupPlayer: 1,
      secrets: { 1: null, 2: null },
      currentTurn: 1, // Player whose turn it is to GUESS opponent's number
      bounds: {
        1: { min: 1, max: 1000 }, // Bounds for P1's secret (guessed by P2)
        2: { min: 1, max: 1000 }  // Bounds for P2's secret (guessed by P1)
      },
      lastGuessInfo: null,
      radarUsed: { 1: false, 2: false },
      bluffUsed: { 1: false, 2: false },
      pendingBluff: null, // { byPlayer: 1|2, targetPlayer: 1|2, mode: 'hot'|'cold'|'exact_parity', announced: false }
      winner: null,
      roundAwarded: false
    },
    bombchip: {
      phase: "setup", // 'setup' | 'play' | 'finished'
      setupPlayer: 1,
      bombs: { 1: [], 2: [] }, // Indices 0..8 of player's own 3 bombs on their 3x3 grid
      flippedOnGrid: { 1: [], 2: [] }, // Indices flipped by opponent on this grid
      currentTurn: 1, // Player currently choosing a cell on opponent's grid
      radarUsed: { 1: false, 2: false },
      swapUsed: { 1: false, 2: false },
      lastEvent: "Lock in 3 secret bomb chips per player to begin.",
      winner: null,
      roundAwarded: false
    },
    codebreaker: {
      phase: "setup", // 'setup' | 'play' | 'finished'
      setupPlayer: 1,
      pins: { 1: "", 2: "" }, // 4-digit strings '0000'-'9999'
      currentTurn: 1, // Player guessing opponent's 4-digit PIN
      keypadBuffer: "",
      history: { 1: [], 2: [] }, // Guesses made BY player 1 or player 2
      radarUsed: { 1: false, 2: false },
      bluffUsed: { 1: false, 2: false },
      pendingBluff: null, // { byPlayer: 1|2, targetPlayer: 1|2, fakeExact: n, fakeClose: m, announced: false }
      winner: null,
      roundAwarded: false
    }
  };

  // DOM refs
  const stageEl = document.getElementById("game-stage");
  const curtainEl = document.getElementById("privacy-curtain");
  const curtainPlayerEl = document.getElementById("curtain-player-name");
  const curtainSubtextEl = document.getElementById("curtain-subtext");
  const liftCurtainBtn = document.getElementById("lift-curtain-btn");
  const disableCurtainBtn = document.getElementById("disable-curtain-btn");
  const toggleCurtainCb = document.getElementById("toggle-curtain");
  const toggleAudioCb = document.getElementById("toggle-audio");
  const resetSeriesBtn = document.getElementById("reset-series-btn");

  function otherPlayer(p) {
    return p === 1 ? 2 : 1;
  }

  function playerLabel(p) {
    return p === 1 ? "Player 1" : "Player 2";
  }

  function getWinsNeeded() {
    if (hubState.seriesType === "bo3") return 2;
    if (hubState.seriesType === "bo5") return 3;
    return Infinity;
  }

  function requestPrivacyCurtain(targetPlayer, subtext, onLift) {
    if (!hubState.privacyEnabled) {
      if (typeof onLift === "function") onLift();
      return;
    }
    hubState.curtainTargetPlayer = targetPlayer;
    hubState.curtainReason = subtext;
    hubState.curtainPendingAction = onLift || null;
    curtainPlayerEl.textContent = targetPlayer;
    curtainSubtextEl.textContent = subtext;
    curtainEl.classList.remove("hidden");
  }

  liftCurtainBtn.addEventListener("click", () => {
    SoundFX.click();
    curtainEl.classList.add("hidden");
    const fn = hubState.curtainPendingAction;
    hubState.curtainPendingAction = null;
    if (typeof fn === "function") fn();
  });

  disableCurtainBtn.addEventListener("click", () => {
    SoundFX.click();
    hubState.privacyEnabled = false;
    toggleCurtainCb.checked = false;
    curtainEl.classList.add("hidden");
    const fn = hubState.curtainPendingAction;
    hubState.curtainPendingAction = null;
    if (typeof fn === "function") fn();
  });

  toggleCurtainCb.addEventListener("change", (e) => {
    hubState.privacyEnabled = e.target.checked;
    SoundFX.click();
  });

  toggleAudioCb.addEventListener("change", (e) => {
    SoundFX.setEnabled(e.target.checked);
    if (e.target.checked) SoundFX.click();
  });

  function awardRoundWin(winnerPlayer) {
    if (hubState.seriesWinner) return;
    hubState.scores[winnerPlayer === 1 ? "p1" : "p2"] += 1;
    const needed = getWinsNeeded();
    if (hubState.scores.p1 >= needed) {
      hubState.seriesWinner = 1;
      SoundFX.victory();
    } else if (hubState.scores.p2 >= needed) {
      hubState.seriesWinner = 2;
      SoundFX.victory();
    } else {
      hubState.round += 1;
      SoundFX.safeHit();
    }
    renderScoreboard();
  }

  function resetCurrentModeState() {
    if (hubState.mode === "auction") {
      modesState.auction.items.forEach((it) => (it.price = 0));
      modesState.auction.budget = 50;
      modesState.auction.winner = null;
    } else if (hubState.mode === "duel") {
      const maxVal = modesState.duel.rangeMax;
      modesState.duel = {
        rangeMax: maxVal,
        phase: "setup",
        setupPlayer: 1,
        secrets: { 1: null, 2: null },
        currentTurn: 1,
        bounds: {
          1: { min: 1, max: maxVal },
          2: { min: 1, max: maxVal }
        },
        lastGuessInfo: null,
        radarUsed: { 1: false, 2: false },
        bluffUsed: { 1: false, 2: false },
        pendingBluff: null,
        winner: null,
        roundAwarded: false
      };
    } else if (hubState.mode === "bombchip") {
      modesState.bombchip = {
        phase: "setup",
        setupPlayer: 1,
        bombs: { 1: [], 2: [] },
        flippedOnGrid: { 1: [], 2: [] },
        currentTurn: 1,
        radarUsed: { 1: false, 2: false },
        swapUsed: { 1: false, 2: false },
        lastEvent: "Lock in 3 secret bomb chips per player to begin.",
        winner: null,
        roundAwarded: false
      };
    } else if (hubState.mode === "codebreaker") {
      modesState.codebreaker = {
        phase: "setup",
        setupPlayer: 1,
        pins: { 1: "", 2: "" },
        currentTurn: 1,
        keypadBuffer: "",
        history: { 1: [], 2: [] },
        radarUsed: { 1: false, 2: false },
        bluffUsed: { 1: false, 2: false },
        pendingBluff: null,
        winner: null,
        roundAwarded: false
      };
    }
  }

  resetSeriesBtn.addEventListener("click", () => {
    SoundFX.click();
    hubState.scores = { p1: 0, p2: 0 };
    hubState.round = 1;
    hubState.seriesWinner = null;
    resetCurrentModeState();
    renderScoreboard();
    renderStage();
  });

  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      SoundFX.click();
      hubState.mode = btn.dataset.mode;
      document.querySelectorAll(".mode-btn").forEach((b) => b.classList.toggle("active", b === btn));
      renderStage();
    });
  });

  document.querySelectorAll(".seg-btn[data-series]").forEach((btn) => {
    btn.addEventListener("click", () => {
      SoundFX.click();
      hubState.seriesType = btn.dataset.series;
      hubState.scores = { p1: 0, p2: 0 };
      hubState.round = 1;
      hubState.seriesWinner = null;
      document.querySelectorAll(".seg-btn[data-series]").forEach((b) => b.classList.toggle("active", b === btn));
      renderScoreboard();
    });
  });

  function renderScoreboard() {
    document.getElementById("score-p1").textContent = hubState.scores.p1;
    document.getElementById("score-p2").textContent = hubState.scores.p2;

    const roundLabelEl = document.getElementById("series-round-label");
    const leaderEl = document.getElementById("series-leader-text");

    const seriesText =
      hubState.seriesType === "free"
        ? "Free Play"
        : hubState.seriesType === "bo3"
        ? "Best of 3"
        : "Best of 5";

    if (hubState.seriesWinner) {
      roundLabelEl.textContent = `${seriesText} Complete`;
      leaderEl.textContent = `${playerLabel(hubState.seriesWinner)} Wins the Series!`;
    } else {
      roundLabelEl.textContent = `Round ${hubState.round} • ${seriesText}`;
      if (hubState.scores.p1 === hubState.scores.p2) {
        leaderEl.textContent = "Tied Series";
      } else if (hubState.scores.p1 > hubState.scores.p2) {
        leaderEl.textContent = `Player 1 leads ${hubState.scores.p1}–${hubState.scores.p2}`;
      } else {
        leaderEl.textContent = `Player 2 leads ${hubState.scores.p2}–${hubState.scores.p1}`;
      }
    }
  }

  function renderStage() {
    if (hubState.mode === "auction") renderSpokenAuction();
    else if (hubState.mode === "duel") renderSecretNumberDuel();
    else if (hubState.mode === "bombchip") renderBombChip();
    else if (hubState.mode === "codebreaker") renderCodeBreaker();
  }

  // =========================================================================
  // 01. SPOKEN AUCTION
  // =========================================================================
  function renderSpokenAuction() {
    const st = modesState.auction;
    const totalSpent = st.items.reduce((acc, item) => acc + item.price, 0);
    const remaining = st.budget - totalSpent;
    const isOver = remaining < 0;

    stageEl.innerHTML = `
      <div class="mode-banner">
        <div>
          <h2>Spoken Auction</h2>
          <p>Set agreed spoken prices across items within your budget. Going over budget turns remaining red.</p>
        </div>
        <div class="field-row" style="margin:0;">
          <label class="meta-label" for="auction-budget-input">Budget (₹)</label>
          <input type="number" id="auction-budget-input" min="0" step="5" value="${st.budget}" style="width:105px;" />
          <button id="auction-reset-btn" class="btn btn-subtle btn-sm">Clear Bids</button>
        </div>
      </div>

      <div class="two-col">
        <div class="panel-card">
          <h3>Item Price Sliders</h3>
          ${st.items
            .map(
              (item) => `
            <div style="margin-bottom:14px;">
              <div style="display:flex;justify-content:space-between;margin-bottom:4px;font-size:0.92rem;">
                <span>${item.name}</span>
                <strong style="color:${item.color};">₹${item.price}</strong>
              </div>
              <input type="range" min="0" max="${Math.max(st.budget, 100)}" step="5" value="${item.price}" data-auction-id="${item.id}" />
            </div>
          `
            )
            .join("")}
        </div>

        <div class="panel-card">
          <h3>Auction Ledger</h3>
          <div style="display:grid;grid-template-columns:1fr 1fr;gap:10px;margin-bottom:14px;">
            <div class="score-box">
              <span class="player-tag">Remaining</span>
              <strong class="score-num ${isOver ? "over-budget-text" : ""}">₹${remaining}</strong>
            </div>
            <div class="score-box">
              <span class="player-tag">Total Spent</span>
              <strong class="score-num">₹${totalSpent}</strong>
            </div>
          </div>

          ${
            isOver
              ? `<div class="callout alert">Over budget by ₹${Math.abs(remaining)}! Lower an item slider to get back inside ₹${st.budget}.</div>`
              : `<div class="callout good">Within budget. Award this round when a player wins the spoken auction:</div>`
          }

          <div class="field-row" style="margin-top:14px;">
            <button id="award-p1-btn" class="btn btn-teal" ${isOver ? "disabled" : ""}>Award Round to Player 1</button>
            <button id="award-p2-btn" class="btn btn-coral" ${isOver ? "disabled" : ""}>Award Round to Player 2</button>
          </div>
        </div>
      </div>
    `;

    document.getElementById("auction-budget-input").addEventListener("input", (e) => {
      st.budget = Math.max(0, Number(e.target.value) || 0);
      renderSpokenAuction();
    });

    document.getElementById("auction-reset-btn").addEventListener("click", () => {
      SoundFX.click();
      st.items.forEach((it) => (it.price = 0));
      renderSpokenAuction();
    });

    stageEl.querySelectorAll("input[data-auction-id]").forEach((slider) => {
      slider.addEventListener("input", (e) => {
        const target = st.items.find((x) => x.id === e.target.dataset.auctionId);
        if (target) {
          target.price = Number(e.target.value);
          renderSpokenAuction();
        }
      });
    });

    document.getElementById("award-p1-btn")?.addEventListener("click", () => {
      awardRoundWin(1);
      renderSpokenAuction();
    });

    document.getElementById("award-p2-btn")?.addEventListener("click", () => {
      awardRoundWin(2);
      renderSpokenAuction();
    });
  }

  // =========================================================================
  // 02. SECRET NUMBER DUEL
  // =========================================================================
  function getTemperatureLabel(guess, secret, maxVal) {
    const diff = Math.abs(guess - secret);
    const ratio = diff / maxVal;
    if (ratio <= 0.02) return "Blazing Hot 🔥";
    if (ratio <= 0.08) return "Warm ☀️";
    if (ratio <= 0.22) return "Cool 🌤️";
    return "Ice Cold ❄️";
  }

  function renderSecretNumberDuel() {
    const st = modesState.duel;

    stageEl.innerHTML = `
      <div class="mode-banner">
        <div>
          <h2>Secret Number Duel</h2>
          <p>Lock a secret number in your chosen range, narrow bounds with temperature cues, and deploy 1× Radar Scan or 1× Bluff Shield.</p>
        </div>
        <div class="field-row" style="margin:0;">
          <label class="meta-label" for="duel-range-select">Range</label>
          <select id="duel-range-select" ${st.phase !== "setup" ? "disabled" : ""}>
            <option value="1000" ${st.rangeMax === 1000 ? "selected" : ""}>1 – 1,000</option>
            <option value="10000" ${st.rangeMax === 10000 ? "selected" : ""}>1 – 10,000</option>
            <option value="100000" ${st.rangeMax === 100000 ? "selected" : ""}>1 – 100,000</option>
          </select>
          <button id="duel-new-round-btn" class="btn btn-subtle btn-sm">New Duel</button>
        </div>
      </div>

      ${st.phase === "setup" ? renderDuelSetup(st) : renderDuelPlay(st)}
    `;

    document.getElementById("duel-range-select").addEventListener("change", (e) => {
      SoundFX.click();
      const nextMax = Number(e.target.value);
      st.rangeMax = nextMax;
      st.bounds = {
        1: { min: 1, max: nextMax },
        2: { min: 1, max: nextMax }
      };
      renderSecretNumberDuel();
    });

    document.getElementById("duel-new-round-btn").addEventListener("click", () => {
      SoundFX.click();
      const maxVal = st.rangeMax;
      modesState.duel = {
        rangeMax: maxVal,
        phase: "setup",
        setupPlayer: 1,
        secrets: { 1: null, 2: null },
        currentTurn: 1,
        bounds: {
          1: { min: 1, max: maxVal },
          2: { min: 1, max: maxVal }
        },
        lastGuessInfo: null,
        radarUsed: { 1: false, 2: false },
        bluffUsed: { 1: false, 2: false },
        pendingBluff: null,
        winner: null,
        roundAwarded: false
      };
      renderSecretNumberDuel();
    });

    if (st.phase === "setup") {
      bindDuelSetup(st);
    } else {
      bindDuelPlay(st);
    }
  }

  function renderDuelSetup(st) {
    const p = st.setupPlayer;
    const lockedVal = st.secrets[p];

    return `
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;flex-wrap:wrap;gap:10px;margin-bottom:12px;">
          <h3>Secret Lock-In: ${playerLabel(p)}</h3>
          <span class="turn-badge ${p === 2 ? "p2" : ""}">Range 1 – ${st.rangeMax.toLocaleString()}</span>
        </div>

        <div class="field-row">
          <input type="number" id="duel-secret-input" min="1" max="${st.rangeMax}" placeholder="Enter 1..${st.rangeMax}" value="${lockedVal ?? ""}" />
          <button id="duel-random-btn" class="btn btn-subtle">Random Number</button>
          <button id="duel-lock-btn" class="btn btn-primary">Lock Secret</button>
        </div>

        <div class="peek-box" id="duel-hold-peek" title="Press and hold to view your locked secret">
          <span class="meta-label">Hold to Peek:</span>
          <span class="peek-secret" id="duel-peek-readout">••••••</span>
        </div>

        <div class="callout">
          Status: Player 1 is ${st.secrets[1] !== null ? "Locked ✓" : "Pending"} • Player 2 is ${st.secrets[2] !== null ? "Locked ✓" : "Pending"}
        </div>
      </div>
    `;
  }

  function bindDuelSetup(st) {
    const p = st.setupPlayer;
    const inputEl = document.getElementById("duel-secret-input");
    const peekBox = document.getElementById("duel-hold-peek");
    const peekReadout = document.getElementById("duel-peek-readout");

    document.getElementById("duel-random-btn").addEventListener("click", () => {
      SoundFX.click();
      const rand = Math.floor(Math.random() * st.rangeMax) + 1;
      inputEl.value = rand;
      st.secrets[p] = rand;
    });

    const showPeek = () => {
      const val = st.secrets[p] ?? (Number(inputEl.value) || "None");
      peekReadout.textContent = String(val);
    };
    const hidePeek = () => {
      peekReadout.textContent = "••••••";
    };

    peekBox.addEventListener("pointerdown", showPeek);
    peekBox.addEventListener("pointerup", hidePeek);
    peekBox.addEventListener("pointerleave", hidePeek);
    peekBox.addEventListener("pointercancel", hidePeek);

    document.getElementById("duel-lock-btn").addEventListener("click", () => {
      const num = Number(inputEl.value);
      if (!Number.isInteger(num) || num < 1 || num > st.rangeMax) {
        SoundFX.alertBomb();
        alert(`Please enter a whole number between 1 and ${st.rangeMax}.`);
        return;
      }
      SoundFX.lock();
      st.secrets[p] = num;

      if (p === 1) {
        st.setupPlayer = 2;
        requestPrivacyCurtain(
          "Player 2",
          "Pass the device to Player 2 to lock in their secret number.",
          () => renderSecretNumberDuel()
        );
      } else {
        st.phase = "play";
        st.currentTurn = 1;
        requestPrivacyCurtain(
          "Player 1",
          "Both secret numbers are locked! Pass the device to Player 1 to take the first guess.",
          () => renderSecretNumberDuel()
        );
      }
    });
  }

  function renderDuelPlay(st) {
    const guesser = st.currentTurn;
    const defender = otherPlayer(guesser);
    const bounds = st.bounds[defender]; // Range of defender's secret number

    let disclosureHtml = "";
    if (st.pendingBluff && st.pendingBluff.targetPlayer === guesser && !st.pendingBluff.announced) {
      const b = st.pendingBluff;
      disclosureHtml = `<div class="callout amber"><strong>Bluff Shield Disclosure:</strong> On the previous exchange, ${playerLabel(b.byPlayer)} used a Bluff Shield (${b.detail})!</div>`;
      b.announced = true;
    }

    return `
      <div class="two-col">
        <div class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
            <h3>${playerLabel(guesser)}'s Guess Turn</h3>
            <span class="turn-badge ${guesser === 2 ? "p2" : ""}">Guessing ${playerLabel(defender)}'s Secret</span>
          </div>

          <p style="color:var(--ink-secondary);font-size:0.9rem;margin-top:0;">
            Known range for ${playerLabel(defender)}'s number: <strong>${bounds.min.toLocaleString()} – ${bounds.max.toLocaleString()}</strong>
          </p>

          <div class="field-row">
            <input type="number" id="duel-guess-input" min="${bounds.min}" max="${bounds.max}" placeholder="${bounds.min}..${bounds.max}" ${st.winner ? "disabled" : ""} />
            <button id="duel-guess-btn" class="btn btn-primary" ${st.winner ? "disabled" : ""}>Submit Guess</button>
          </div>

          <div class="field-row">
            <button id="duel-radar-btn" class="btn btn-teal btn-sm" ${st.winner || st.radarUsed[guesser] ? "disabled" : ""}>
              Radar Scan (${st.radarUsed[guesser] ? "Used" : "1/game"})
            </button>
            <button id="duel-bluff-btn" class="btn btn-subtle btn-sm" ${st.winner || st.bluffUsed[guesser] ? "disabled" : ""}>
              Bluff Shield (${st.bluffUsed[guesser] ? "Used" : "1/game"})
            </button>
          </div>

          ${disclosureHtml}

          ${
            st.lastGuessInfo
              ? `<div class="callout">${st.lastGuessInfo}</div>`
              : `<div class="callout">No guesses made yet. Hit the exact number to win the round!</div>`
          }

          ${
            st.winner
              ? `<div class="callout good"><strong>Round Won by ${playerLabel(st.winner)}!</strong> Secret numbers were P1: ${st.secrets[1]} • P2: ${st.secrets[2]}.</div>`
              : ""
          }
        </div>

        <div class="panel-card">
          <h3>Your Locked Secret &amp; Bounds</h3>
          <div class="peek-box" id="duel-play-peek" style="margin-bottom:12px;">
            <span class="meta-label">Hold Your Secret (${playerLabel(guesser)}):</span>
            <span class="peek-secret" id="duel-play-peek-val">••••••</span>
          </div>
          <div class="callout">
            <strong>Opponent's Remaining Range on Your Secret:</strong><br/>
            ${st.bounds[guesser].min.toLocaleString()} – ${st.bounds[guesser].max.toLocaleString()}
          </div>
          <div class="callout">
            <strong>Tactical Abilities:</strong><br/>
            • <em>Radar Scan (1/game):</em> Reveals whether ${playerLabel(defender)}'s secret is in the lower or upper half of its current range.<br/>
            • <em>Bluff Shield (1/game):</em> Throws a decoy cue on your turn and discloses the bluff at the start of the opponent's next turn.
          </div>
        </div>
      </div>
    `;
  }

  function bindDuelPlay(st) {
    const guesser = st.currentTurn;
    const defender = otherPlayer(guesser);
    const secretTarget = st.secrets[defender];
    const bounds = st.bounds[defender];

    const peekBox = document.getElementById("duel-play-peek");
    const peekVal = document.getElementById("duel-play-peek-val");
    if (peekBox && peekVal) {
      peekBox.addEventListener("pointerdown", () => (peekVal.textContent = String(st.secrets[guesser])));
      peekBox.addEventListener("pointerup", () => (peekVal.textContent = "••••••"));
      peekBox.addEventListener("pointerleave", () => (peekVal.textContent = "••••••"));
    }

    document.getElementById("duel-guess-btn")?.addEventListener("click", () => {
      if (st.winner) return;
      const g = Number(document.getElementById("duel-guess-input").value);
      if (!Number.isInteger(g) || g < 1 || g > st.rangeMax) {
        alert(`Enter a valid integer between 1 and ${st.rangeMax}.`);
        return;
      }

      if (g === secretTarget) {
        st.winner = guesser;
        st.lastGuessInfo = `${playerLabel(guesser)} guessed ${g} and cracked ${playerLabel(defender)}'s secret!`;
        if (!st.roundAwarded) {
          st.roundAwarded = true;
          awardRoundWin(guesser);
        }
        renderSecretNumberDuel();
        return;
      }

      SoundFX.click();
      if (g < secretTarget) {
        bounds.min = Math.max(bounds.min, g + 1);
      } else {
        bounds.max = Math.min(bounds.max, g - 1);
      }

      const temp = getTemperatureLabel(g, secretTarget, st.rangeMax);
      st.lastGuessInfo = `${playerLabel(guesser)} guessed <strong>${g}</strong> → ${g < secretTarget ? "Higher" : "Lower"} (${temp}). Range now <strong>${bounds.min}–${bounds.max}</strong>.`;

      st.currentTurn = defender;
      requestPrivacyCurtain(
        playerLabel(defender),
        `Pass the device to ${playerLabel(defender)} for their guess.`,
        () => renderSecretNumberDuel()
      );
    });

    document.getElementById("duel-radar-btn")?.addEventListener("click", () => {
      if (st.winner || st.radarUsed[guesser]) return;
      SoundFX.scan();
      st.radarUsed[guesser] = true;
      const mid = Math.floor((bounds.min + bounds.max) / 2);
      const halfHint = secretTarget <= mid ? `Lower half (${bounds.min}–${mid})` : `Upper half (${mid + 1}–${bounds.max})`;
      st.lastGuessInfo = `<strong>Radar Scan:</strong> ${playerLabel(defender)}'s secret lies in the <strong>${halfHint}</strong>.`;
      renderSecretNumberDuel();
    });

    document.getElementById("duel-bluff-btn")?.addEventListener("click", () => {
      if (st.winner || st.bluffUsed[guesser]) return;
      SoundFX.scan();
      st.bluffUsed[guesser] = true;
      const fakeTemp = secretTarget > st.rangeMax / 2 ? "Ice Cold ❄️ (Decoy)" : "Blazing Hot 🔥 (Decoy)";
      st.pendingBluff = {
        byPlayer: guesser,
        targetPlayer: defender,
        detail: `claimed ${fakeTemp}`,
        announced: false
      };
      st.lastGuessInfo = `<strong>Bluff Shield Activated:</strong> ${playerLabel(guesser)} projected a ${fakeTemp} signal! Disclosed on ${playerLabel(defender)}'s next turn.`;
      st.currentTurn = defender;
      requestPrivacyCurtain(
        playerLabel(defender),
        `Pass the device to ${playerLabel(defender)}—a Bluff Shield was triggered.`,
        () => renderSecretNumberDuel()
      );
    });
  }

  // =========================================================================
  // 03. BOMB CHIP (3x3)
  // =========================================================================
  function renderBombChip() {
    const st = modesState.bombchip;

    stageEl.innerHTML = `
      <div class="mode-banner">
        <div>
          <h2>Bomb Chip (3×3)</h2>
          <p>Arm 3 secret bomb chips on your 3×3 grid, flip opponent chips in turns, and avoid 3 bomb hits while hunting 6 safe chips for a Clean Sweep.</p>
        </div>
        <button id="bomb-reset-btn" class="btn btn-subtle btn-sm">Reset Match</button>
      </div>

      ${st.phase === "setup" ? renderBombSetup(st) : renderBombPlay(st)}
    `;

    document.getElementById("bomb-reset-btn").addEventListener("click", () => {
      SoundFX.click();
      modesState.bombchip = {
        phase: "setup",
        setupPlayer: 1,
        bombs: { 1: [], 2: [] },
        flippedOnGrid: { 1: [], 2: [] },
        currentTurn: 1,
        radarUsed: { 1: false, 2: false },
        swapUsed: { 1: false, 2: false },
        lastEvent: "Lock in 3 secret bomb chips per player to begin.",
        winner: null,
        roundAwarded: false
      };
      renderBombChip();
    });

    if (st.phase === "setup") bindBombSetup(st);
    else bindBombPlay(st);
  }

  function renderBombSetup(st) {
    const p = st.setupPlayer;
    const chosen = st.bombs[p];

    return `
      <div class="panel-card">
        <div style="display:flex;justify-content:space-between;align-items:center;gap:10px;">
          <h3>${playerLabel(p)}: Select 3 Secret Bomb Chips</h3>
          <span class="turn-badge ${p === 2 ? "p2" : ""}">${chosen.length} / 3 Armed</span>
        </div>
        <p style="color:var(--ink-secondary);font-size:0.9rem;">Click 3 squares on your 3×3 board to hide bombs. The other 6 chips are safe.</p>

        <div class="chip-grid">
          ${Array.from({ length: 9 }, (_, idx) => {
            const isArmed = chosen.includes(idx);
            return `<button type="button" class="chip-cell ${isArmed ? "armed" : ""}" data-bomb-setup="${idx}">
              <span>C${idx + 1}</span>
              <small>${isArmed ? "💣 BOMB" : "Safe"}</small>
            </button>`;
          }).join("")}
        </div>

        <button id="bomb-lock-btn" class="btn btn-primary" ${chosen.length !== 3 ? "disabled" : ""}>
          Lock 3 Bombs for ${playerLabel(p)}
        </button>
      </div>
    `;
  }

  function bindBombSetup(st) {
    const p = st.setupPlayer;
    stageEl.querySelectorAll("[data-bomb-setup]").forEach((btn) => {
      btn.addEventListener("click", () => {
        SoundFX.click();
        const idx = Number(btn.dataset.bombSetup);
        const arr = st.bombs[p];
        if (arr.includes(idx)) {
          st.bombs[p] = arr.filter((x) => x !== idx);
        } else if (arr.length < 3) {
          st.bombs[p] = [...arr, idx];
        }
        renderBombChip();
      });
    });

    document.getElementById("bomb-lock-btn")?.addEventListener("click", () => {
      if (st.bombs[p].length !== 3) return;
      SoundFX.lock();
      if (p === 1) {
        st.setupPlayer = 2;
        requestPrivacyCurtain(
          "Player 2",
          "Pass the device to Player 2 to arm their 3 secret bombs.",
          () => renderBombChip()
        );
      } else {
        st.phase = "play";
        st.currentTurn = 1;
        st.lastEvent = "Match started! Player 1 flips a chip on Player 2's 3×3 grid.";
        requestPrivacyCurtain(
          "Player 1",
          "Both 3×3 grids are armed! Pass the device to Player 1.",
          () => renderBombChip()
        );
      }
    });
  }

  function countStatsOnGrid(gridOwner, st) {
    const flipped = st.flippedOnGrid[gridOwner];
    const bombs = st.bombs[gridOwner];
    const bombsHit = flipped.filter((idx) => bombs.includes(idx)).length;
    const safeFlipped = flipped.filter((idx) => !bombs.includes(idx)).length;
    return { bombsHit, safeFlipped };
  }

  function renderBombPlay(st) {
    const attacker = st.currentTurn;
    const targetGridOwner = otherPlayer(attacker); // Flipping chips on targetGridOwner's grid
    const p1Stats = countStatsOnGrid(1, st);
    const p2Stats = countStatsOnGrid(2, st);

    return `
      <div class="two-col">
        <div class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:8px;">
            <h3>${playerLabel(targetGridOwner)}'s 3×3 Grid (Target)</h3>
            <span class="turn-badge ${attacker === 2 ? "p2" : ""}">${playerLabel(attacker)}'s Flip Turn</span>
          </div>

          <div class="field-row">
            <button id="bomb-radar-btn" class="btn btn-teal btn-sm" ${st.winner || st.radarUsed[attacker] ? "disabled" : ""}>
              Radar Ping (${st.radarUsed[attacker] ? "Used" : "1/match"})
            </button>
            <button id="bomb-swap-btn" class="btn btn-subtle btn-sm" ${st.winner || st.swapUsed[attacker] ? "disabled" : ""}>
              Swap Trap (${st.swapUsed[attacker] ? "Used" : "1/match"})
            </button>
          </div>

          <div class="chip-grid">
            ${Array.from({ length: 9 }, (_, idx) => {
              const isFlipped = st.flippedOnGrid[targetGridOwner].includes(idx);
              const isBomb = st.bombs[targetGridOwner].includes(idx);
              let cls = "chip-cell";
              let label = "?";
              if (isFlipped) {
                if (isBomb) {
                  cls += " bomb-hit";
                  label = "💥 BOMB";
                } else {
                  cls += " safe-hit";
                  label = "✓ SAFE";
                }
              }
              return `<button type="button" class="${cls}" data-flip-idx="${idx}" ${st.winner || isFlipped ? "disabled" : ""}>
                <span>C${idx + 1}</span>
                <small>${label}</small>
              </button>`;
            }).join("")}
          </div>

          <div class="callout">${st.lastEvent}</div>
          ${
            st.winner
              ? `<div class="callout good"><strong>Match Over — ${playerLabel(st.winner)} Wins!</strong></div>`
              : ""
          }
        </div>

        <div class="panel-card">
          <h3>Match &amp; Loss Conditions</h3>
          <div class="callout">
            <strong>Player 1's Grid:</strong> ${p1Stats.bombsHit}/3 Bombs Triggered • ${p1Stats.safeFlipped}/6 Safe Chips Flipped<br/>
            <strong>Player 2's Grid:</strong> ${p2Stats.bombsHit}/3 Bombs Triggered • ${p2Stats.safeFlipped}/6 Safe Chips Flipped
          </div>
          <div class="callout">
            • <strong>3-Bomb Loss:</strong> Triggering 3 bombs on an opponent's grid eliminates you (opponent wins).<br/>
            • <strong>6-Safe Clean Sweep Win:</strong> Flipping all 6 safe chips on the opponent's grid wins immediately!<br/>
            • <strong>Radar Ping (1/match):</strong> Counts unflipped bombs in the top row (C1–C3) or bottom row (C7–C9).<br/>
            • <strong>Swap Trap (1/match):</strong> Swaps one unflipped bomb with one unflipped safe chip on your own grid.
          </div>
        </div>
      </div>
    `;
  }

  function evaluateBombOutcome(st) {
    // Check Clean Sweep (6 safe chips flipped on target grid -> attacker wins)
    // Or 3-Bomb Loss (3 bombs triggered on target grid -> attacker loses, targetGridOwner wins)
    for (const gridOwner of [1, 2]) {
      const stats = countStatsOnGrid(gridOwner, st);
      const flipper = otherPlayer(gridOwner);
      if (stats.bombsHit >= 3) {
        st.winner = gridOwner;
        st.lastEvent = `💥 3rd bomb triggered on ${playerLabel(gridOwner)}'s grid! ${playerLabel(flipper)} is out — ${playerLabel(gridOwner)} wins!`;
        SoundFX.alertBomb();
        if (!st.roundAwarded) {
          st.roundAwarded = true;
          awardRoundWin(st.winner);
        }
        return true;
      }
      if (stats.safeFlipped >= 6) {
        st.winner = flipper;
        st.lastEvent = `🌟 Clean Sweep! ${playerLabel(flipper)} flipped all 6 safe chips on ${playerLabel(gridOwner)}'s grid and wins!`;
        SoundFX.victory();
        if (!st.roundAwarded) {
          st.roundAwarded = true;
          awardRoundWin(st.winner);
        }
        return true;
      }
    }
    return false;
  }

  function bindBombPlay(st) {
    const attacker = st.currentTurn;
    const targetGridOwner = otherPlayer(attacker);

    stageEl.querySelectorAll("[data-flip-idx]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (st.winner) return;
        const idx = Number(btn.dataset.flipIdx);
        if (st.flippedOnGrid[targetGridOwner].includes(idx)) return;

        st.flippedOnGrid[targetGridOwner].push(idx);
        const hitBomb = st.bombs[targetGridOwner].includes(idx);

        if (hitBomb) {
          SoundFX.alertBomb();
          st.lastEvent = `${playerLabel(attacker)} flipped C${idx + 1} and hit a BOMB!`;
        } else {
          SoundFX.safeHit();
          st.lastEvent = `${playerLabel(attacker)} flipped C${idx + 1} — Safe chip!`;
        }

        const ended = evaluateBombOutcome(st);
        if (!ended) {
          st.currentTurn = targetGridOwner;
          requestPrivacyCurtain(
            playerLabel(targetGridOwner),
            `Pass the device to ${playerLabel(targetGridOwner)} for their flip turn.`,
            () => renderBombChip()
          );
        } else {
          renderBombChip();
        }
      });
    });

    document.getElementById("bomb-radar-btn")?.addEventListener("click", () => {
      if (st.winner || st.radarUsed[attacker]) return;
      SoundFX.scan();
      st.radarUsed[attacker] = true;
      const unflipped = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter((i) => !st.flippedOnGrid[targetGridOwner].includes(i));
      const topBombs = unflipped.filter((i) => i < 3 && st.bombs[targetGridOwner].includes(i)).length;
      const botBombs = unflipped.filter((i) => i >= 6 && st.bombs[targetGridOwner].includes(i)).length;
      st.lastEvent = `📡 Radar Ping on ${playerLabel(targetGridOwner)}'s grid: ${topBombs} unflipped bomb(s) in Top Row (C1–C3), ${botBombs} in Bottom Row (C7–C9).`;
      renderBombChip();
    });

    document.getElementById("bomb-swap-btn")?.addEventListener("click", () => {
      if (st.winner || st.swapUsed[attacker]) return;
      const myUnflippedBombs = st.bombs[attacker].filter((i) => !st.flippedOnGrid[attacker].includes(i));
      const myUnflippedSafe = [0, 1, 2, 3, 4, 5, 6, 7, 8].filter(
        (i) => !st.bombs[attacker].includes(i) && !st.flippedOnGrid[attacker].includes(i)
      );

      if (myUnflippedBombs.length === 0 || myUnflippedSafe.length === 0) {
        alert("Need at least one unflipped bomb and one unflipped safe chip on your own grid to swap.");
        return;
      }

      SoundFX.lock();
      st.swapUsed[attacker] = true;
      const bombIdx = myUnflippedBombs[0];
      const safeIdx = myUnflippedSafe[0];
      st.bombs[attacker] = st.bombs[attacker].filter((x) => x !== bombIdx).concat(safeIdx);
      st.lastEvent = `🔄 ${playerLabel(attacker)} used Swap Trap on their own grid (moved a hidden bomb to C${safeIdx + 1})!`;
      renderBombChip();
    });
  }

  // =========================================================================
  // 04. CODE BREAKER (0000 - 9999)
  // =========================================================================
  function scorePinGuess(guessStr, secretStr) {
    let exact = 0;
    const secretCounts = {};
    const guessCounts = {};

    for (let i = 0; i < 4; i++) {
      if (guessStr[i] === secretStr[i]) {
        exact += 1;
      } else {
        secretCounts[secretStr[i]] = (secretCounts[secretStr[i]] || 0) + 1;
        guessCounts[guessStr[i]] = (guessCounts[guessStr[i]] || 0) + 1;
      }
    }

    let close = 0;
    for (const digit of Object.keys(guessCounts)) {
      if (secretCounts[digit]) {
        close += Math.min(secretCounts[digit], guessCounts[digit]);
      }
    }

    return { exact, close };
  }

  function renderCodeBreaker() {
    const st = modesState.codebreaker;

    stageEl.innerHTML = `
      <div class="mode-banner">
        <div>
          <h2>Code Breaker</h2>
          <p>Lock a secret 4-digit PIN (0000–9999), crack the opponent's PIN via Exact &amp; Close hits, and deploy Digit Radar or Bluff Shield.</p>
        </div>
        <button id="cb-reset-btn" class="btn btn-subtle btn-sm">Reset Code Match</button>
      </div>

      ${st.phase === "setup" ? renderCbSetup(st) : renderCbPlay(st)}
    `;

    document.getElementById("cb-reset-btn").addEventListener("click", () => {
      SoundFX.click();
      modesState.codebreaker = {
        phase: "setup",
        setupPlayer: 1,
        pins: { 1: "", 2: "" },
        currentTurn: 1,
        keypadBuffer: "",
        history: { 1: [], 2: [] },
        radarUsed: { 1: false, 2: false },
        bluffUsed: { 1: false, 2: false },
        pendingBluff: null,
        winner: null,
        roundAwarded: false
      };
      renderCodeBreaker();
    });

    if (st.phase === "setup") bindCbSetup(st);
    else bindCbPlay(st);
  }

  function renderCbSetup(st) {
    const p = st.setupPlayer;
    return `
      <div class="panel-card">
        <h3>${playerLabel(p)}: Lock Secret 4-Digit PIN (0000–9999)</h3>
        <p style="color:var(--ink-secondary);font-size:0.9rem;">Enter a 4-digit code (leading zeros allowed, e.g. 0429).</p>
        <div class="field-row">
          <input type="password" id="cb-secret-pin" maxlength="4" inputmode="numeric" pattern="[0-9]{4}" placeholder="0000" value="${st.pins[p]}" style="letter-spacing:0.25em;width:130px;font-family:monospace;" />
          <button id="cb-random-pin-btn" class="btn btn-subtle">Random PIN</button>
          <button id="cb-lock-pin-btn" class="btn btn-primary">Lock PIN</button>
        </div>
        <div class="callout">
          PIN Status: Player 1 is ${st.pins[1].length === 4 ? "Locked ✓" : "Pending"} • Player 2 is ${st.pins[2].length === 4 ? "Locked ✓" : "Pending"}
        </div>
      </div>
    `;
  }

  function bindCbSetup(st) {
    const p = st.setupPlayer;
    const pinInput = document.getElementById("cb-secret-pin");

    document.getElementById("cb-random-pin-btn").addEventListener("click", () => {
      SoundFX.click();
      const randPin = String(Math.floor(Math.random() * 10000)).padStart(4, "0");
      pinInput.value = randPin;
      st.pins[p] = randPin;
    });

    document.getElementById("cb-lock-pin-btn").addEventListener("click", () => {
      const cleaned = (pinInput.value || "").trim();
      if (!/^\d{4}$/.test(cleaned)) {
        SoundFX.alertBomb();
        alert("Please enter exactly 4 digits (0000–9999).");
        return;
      }
      SoundFX.lock();
      st.pins[p] = cleaned;

      if (p === 1) {
        st.setupPlayer = 2;
        requestPrivacyCurtain(
          "Player 2",
          "Pass the device to Player 2 to lock their 4-digit PIN.",
          () => renderCodeBreaker()
        );
      } else {
        st.phase = "play";
        st.currentTurn = 1;
        st.keypadBuffer = "";
        requestPrivacyCurtain(
          "Player 1",
          "Both 4-digit PINs are locked! Pass the device to Player 1 to guess first.",
          () => renderCodeBreaker()
        );
      }
    });
  }

  function renderCbPlay(st) {
    const guesser = st.currentTurn;
    const defender = otherPlayer(guesser);
    const bufDisplay = st.keypadBuffer.padEnd(4, "•");

    let bluffBanner = "";
    if (st.pendingBluff && st.pendingBluff.targetPlayer === guesser && !st.pendingBluff.announced) {
      bluffBanner = `<div class="callout amber"><strong>Bluff Shield Disclosure:</strong> On the previous turn, ${playerLabel(st.pendingBluff.byPlayer)} faked a hit report of <strong>${st.pendingBluff.fakeExact} Exact / ${st.pendingBluff.fakeClose} Close</strong>!</div>`;
      st.pendingBluff.announced = true;
    }

    const recentGuesses = st.history[guesser];

    return `
      <div class="two-col">
        <div class="panel-card">
          <div style="display:flex;justify-content:space-between;align-items:center;gap:8px;margin-bottom:10px;">
            <h3>${playerLabel(guesser)}'s Code Guess</h3>
            <span class="turn-badge ${guesser === 2 ? "p2" : ""}">Target: ${playerLabel(defender)}'s PIN</span>
          </div>

          <div class="field-row">
            <div class="pin-display" id="cb-pin-readout">${bufDisplay}</div>
            <input type="text" id="cb-text-guess" maxlength="4" inputmode="numeric" placeholder="Type 4 digits" value="${st.keypadBuffer}" style="width:130px;font-family:monospace;" ${st.winner ? "disabled" : ""} />
          </div>

          <div class="keypad-grid">
            ${["1","2","3","4","5","6","7","8","9","CLR","0","DEL"]
              .map((k) => `<button type="button" class="key-btn" data-cb-key="${k}" ${st.winner ? "disabled" : ""}>${k}</button>`)
              .join("")}
          </div>

          <div class="field-row" style="margin-top:12px;">
            <button id="cb-submit-btn" class="btn btn-primary" ${st.winner ? "disabled" : ""}>Crack Guess</button>
            <button id="cb-radar-btn" class="btn btn-teal btn-sm" ${st.winner || st.radarUsed[guesser] ? "disabled" : ""}>
              Digit Radar (${st.radarUsed[guesser] ? "Used" : "1/match"})
            </button>
            <button id="cb-bluff-btn" class="btn btn-subtle btn-sm" ${st.winner || st.bluffUsed[guesser] ? "disabled" : ""}>
              Bluff Shield (${st.bluffUsed[guesser] ? "Used" : "1/match"})
            </button>
          </div>

          ${bluffBanner}
          ${
            st.winner
              ? `<div class="callout good"><strong>${playerLabel(st.winner)} Cracked the PIN!</strong> Target PIN was <strong>${st.pins[defender]}</strong>.</div>`
              : ""
          }
        </div>

        <div class="panel-card">
          <h3>${playerLabel(guesser)}'s Hit Log</h3>
          <p style="color:var(--ink-secondary);font-size:0.86rem;margin-top:0;">
            <strong>Exact</strong> = right digit in right spot • <strong>Close</strong> = right digit in wrong spot.
          </p>
          <div class="history-list">
            ${
              recentGuesses.length === 0
                ? `<div class="callout">No guesses logged yet.</div>`
                : recentGuesses
                    .slice()
                    .reverse()
                    .map(
                      (entry) => `
                  <div class="history-item">
                    <strong style="font-family:monospace;font-size:1rem;letter-spacing:0.14em;">${entry.guess}</strong>
                    <div style="display:flex;gap:6px;">
                      <span class="badge-tag badge-exact">${entry.exact} Exact</span>
                      <span class="badge-tag badge-close">${entry.close} Close</span>
                    </div>
                  </div>
                `
                    )
                    .join("")
            }
          </div>
        </div>
      </div>
    `;
  }

  function bindCbPlay(st) {
    const guesser = st.currentTurn;
    const defender = otherPlayer(guesser);
    const targetPin = st.pins[defender];

    const textInput = document.getElementById("cb-text-guess");
    textInput?.addEventListener("input", (e) => {
      st.keypadBuffer = e.target.value.replace(/\D/g, "").slice(0, 4);
      document.getElementById("cb-pin-readout").textContent = st.keypadBuffer.padEnd(4, "•");
    });

    stageEl.querySelectorAll("[data-cb-key]").forEach((btn) => {
      btn.addEventListener("click", () => {
        if (st.winner) return;
        SoundFX.click();
        const key = btn.dataset.cbKey;
        if (key === "CLR") {
          st.keypadBuffer = "";
        } else if (key === "DEL") {
          st.keypadBuffer = st.keypadBuffer.slice(0, -1);
        } else if (st.keypadBuffer.length < 4) {
          st.keypadBuffer += key;
        }
        renderCodeBreaker();
      });
    });

    document.getElementById("cb-submit-btn")?.addEventListener("click", () => {
      if (st.winner) return;
      const guess = (textInput?.value || st.keypadBuffer || "").trim();
      if (!/^\d{4}$/.test(guess)) {
        SoundFX.alertBomb();
        alert("Enter a 4-digit guess (0000–9999).");
        return;
      }

      const { exact, close } = scorePinGuess(guess, targetPin);
      st.history[guesser].push({ guess, exact, close });
      st.keypadBuffer = "";

      if (exact === 4) {
        st.winner = guesser;
        SoundFX.victory();
        if (!st.roundAwarded) {
          st.roundAwarded = true;
          awardRoundWin(guesser);
        }
        renderCodeBreaker();
        return;
      }

      SoundFX.safeHit();
      st.currentTurn = defender;
      requestPrivacyCurtain(
        playerLabel(defender),
        `Pass the device to ${playerLabel(defender)} for their turn.`,
        () => renderCodeBreaker()
      );
    });

    document.getElementById("cb-radar-btn")?.addEventListener("click", () => {
      if (st.winner || st.radarUsed[guesser]) return;
      SoundFX.scan();
      st.radarUsed[guesser] = true;
      const sumDigits = targetPin.split("").reduce((acc, ch) => acc + Number(ch), 0);
      const parity = sumDigits % 2 === 0 ? "Even" : "Odd";
      const firstDigit = targetPin[0];
      alert(`📡 Digit Radar on ${playerLabel(defender)}'s PIN:
• First digit is ${firstDigit}
• Sum of all 4 digits is ${parity} (${sumDigits})`);
      renderCodeBreaker();
    });

    document.getElementById("cb-bluff-btn")?.addEventListener("click", () => {
      if (st.winner || st.bluffUsed[guesser]) return;
      SoundFX.scan();
      st.bluffUsed[guesser] = true;
      const fakeExact = Math.floor(Math.random() * 3) + 1;
      const fakeClose = Math.max(0, 4 - fakeExact);
      st.pendingBluff = {
        byPlayer: guesser,
        targetPlayer: defender,
        fakeExact,
        fakeClose,
        announced: false
      };
      st.history[guesser].push({ guess: "BLUFF", exact: fakeExact, close: fakeClose });
      st.currentTurn = defender;
      requestPrivacyCurtain(
        playerLabel(defender),
        `Pass the device to ${playerLabel(defender)}—a Bluff Shield was deployed!`,
        () => renderCodeBreaker()
      );
    });
  }

  // Initial mount
  renderScoreboard();
  renderStage();
})();
