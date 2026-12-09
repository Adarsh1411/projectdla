(function () {
  var links = Array.prototype.slice.call(document.querySelectorAll(".nav-link"));
  var pages = Array.prototype.slice.call(document.querySelectorAll(".page-panel"));
  var contentEl = document.querySelector(".content");
  var onSimulationResize = null;

  function showPage(id) {
    var cleanId = (id || "aim").replace(/^#/, "");
    if (!document.getElementById(cleanId)) {
      cleanId = "aim";
    }

    for (var i = 0; i < pages.length; i++) {
      var p = pages[i];
      var match = p.id === cleanId;
      if (match) {
        p.classList.add("active-page");
        p.style.display = "block";
      } else {
        p.classList.remove("active-page");
        p.style.display = "none";
      }
    }

    for (var j = 0; j < links.length; j++) {
      var a = links[j];
      if (a.getAttribute("data-page") === cleanId) {
        a.classList.add("active");
      } else {
        a.classList.remove("active");
      }
    }

    try {
      history.replaceState(null, "", "#" + cleanId);
    } catch (e) {}

    var footerEl = document.querySelector(".site-footer");
    if (footerEl) {
      footerEl.classList.remove("footer-expanded");
    }

    if (contentEl) {
      contentEl.scrollTop = 0;
    }
    window.scrollTo(0, 0);

    if (cleanId === "simulation" && typeof onSimulationResize === "function") {
      requestAnimationFrame(onSimulationResize);
    }

    if (window.innerWidth < 650 && contentEl && contentEl.scrollIntoView) {
      contentEl.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  for (var i = 0; i < links.length; i++) {
    (function (link) {
      link.addEventListener("click", function (e) {
        if (e && e.preventDefault) e.preventDefault();
        showPage(link.getAttribute("data-page"));
      });
    })(links[i]);
  }

  var goBtns = Array.prototype.slice.call(document.querySelectorAll("[data-go]"));
  for (var k = 0; k < goBtns.length; k++) {
    (function (btn) {
      btn.addEventListener("click", function (e) {
        if (e && e.preventDefault) e.preventDefault();
        showPage(btn.getAttribute("data-go"));
      });
    })(goBtns[k]);
  }

  var menuBtn = document.getElementById("menuBtn");
  var sidebar = document.getElementById("sidebar");
  if (menuBtn && sidebar) {
    menuBtn.addEventListener("click", function () {
      sidebar.classList.toggle("collapsed");
      if (typeof onSimulationResize === "function") {
        requestAnimationFrame(onSimulationResize);
      }
    });
  }

  var PRETEST_DATA = {
    questions: [
      {
        question: "What is the full form of DLA?",
        options: [
          "Dynamic Linear Aggregation",
          "Diffusion-Limited Aggregation",
          "Digital Lattice Analysis",
          "Discrete Level Aggregation"
        ],
        answer: 1,
        explanation: "DLA stands for Diffusion-Limited Aggregation, a process in which randomly walking (diffusing) particles aggregate to form a cluster."
      },
      {
        question: "What is the initial element used to start a DLA simulation?",
        options: [
          "Grid boundary",
          "Random cloud",
          "Seed particle",
          "Square region"
        ],
        answer: 2,
        explanation: "A DLA simulation starts with a single stationary seed particle (typically placed at the center) onto which diffusing particles stick."
      },
      {
        question: "How do particles move in the DLA model?",
        options: [
          "In a fixed circular path",
          "Through random walk",
          "Along a straight line",
          "In a periodic pattern"
        ],
        answer: 1,
        explanation: "Free particles move step-by-step in random directions (a stochastic random walk) until they touch the cluster or exit the domain."
      },
      {
        question: "What happens when a moving particle reaches the aggregation condition?",
        options: [
          "It disappears",
          "It changes direction permanently",
          "It becomes attached to the cluster",
          "It restarts from the boundary"
        ],
        answer: 2,
        explanation: "When a random walker reaches a site adjacent to an existing cluster particle, it sticks irreversibly and becomes part of the aggregate."
      },
      {
        question: "What type of structure is generally produced by DLA?",
        options: [
          "Perfect square",
          "Regular circle",
          "Branching and irregular structure",
          "Straight line"
        ],
        answer: 2,
        explanation: "Outer branch tips intercept incoming walkers more often than interior regions (screening effect), producing an irregular, branching fractal structure."
      },
      {
        question: "What does fractal dimension describe?",
        options: [
          "Particle colour",
          "Geometric complexity and space-filling characteristics",
          "Simulation speed",
          "Number of random directions"
        ],
        answer: 1,
        explanation: "Fractal dimension quantifies geometric complexity and indicates how densely a pattern fills space across different measurement scales."
      },
      {
        question: "Which method is used in this experiment to estimate fractal dimension?",
        options: [
          "Newton's method",
          "Euler's method",
          "Box-counting method",
          "Bisection method"
        ],
        answer: 2,
        explanation: "The box-counting method covers the cluster with grids of varying box sizes ε and estimates dimension from the log-log scaling slope."
      },
      {
        question: "In the box-counting method, what is counted?",
        options: [
          "Empty boxes only",
          "Boxes containing at least part of the aggregate",
          "Total grid lines",
          "Random walking steps only"
        ],
        answer: 1,
        explanation: "N(ε) counts only those grid boxes of side length ε that contain at least one occupied particle of the aggregate."
      },
      {
        question: "Why is the DLA growth pattern unpredictable?",
        options: [
          "It contains no particles",
          "Particle movement is random",
          "The seed changes colour",
          "The grid is always moving"
        ],
        answer: 1,
        explanation: "Because particle trajectories follow stochastic random walks, each simulation run generates a unique branching configuration."
      },
      {
        question: "Which is an application of DLA or fractal analysis?",
        options: [
          "Studying branching growth patterns",
          "Measuring temperature only",
          "Calculating voltage only",
          "Converting units"
        ],
        answer: 0,
        explanation: "DLA and fractal analysis are widely used to model natural branching phenomena such as electrodeposition, mineral dendrites, and dielectric breakdown."
      }
    ]
  };

  var POSTTEST_DATA = {
    questions: [
      {
        question: "The growth mechanism in Diffusion-Limited Aggregation is primarily based on:",
        options: [
          "Deterministic particle motion",
          "Random particle movement and aggregation",
          "Uniform expansion",
          "Periodic oscillation"
        ],
        answer: 1,
        explanation: "DLA is governed by stochastic (random) particle diffusion combined with local sticking upon contact with the growing aggregate."
      },
      {
        question: "The DLA cluster develops a branching pattern because:",
        options: [
          "Particles are arranged in a fixed order",
          "Particle movement and attachment are stochastic",
          "The grid forces a circular shape",
          "All particles move in the same direction"
        ],
        answer: 1,
        explanation: "Random walk trajectories are much more likely to hit protruding outer tips than deep inner fjords, amplifying branch growth."
      },
      {
        question: "In the box-counting method, increasing grid resolution generally means:",
        options: [
          "Using larger boxes",
          "Using smaller boxes",
          "Removing occupied particles",
          "Changing the cluster into a regular shape"
        ],
        answer: 1,
        explanation: "Higher grid resolution corresponds to smaller box sizes (ε), allowing finer structural details of the fractal to be resolved."
      },
      {
        question: "The fractal dimension of a structure provides information about:",
        options: [
          "Its colour",
          "Its geometric complexity and space-filling behaviour",
          "Its simulation duration only",
          "The number of grid boundaries"
        ],
        answer: 1,
        explanation: "Fractal dimension measures how the mass or occupied area of an irregular structure scales with length scale, capturing its space-filling complexity."
      },
      {
        question: "Why are multiple box sizes used in box-counting analysis?",
        options: [
          "To change particle movement",
          "To examine the structure at different spatial scales",
          "To remove the seed particle",
          "To make the aggregate circular"
        ],
        answer: 1,
        explanation: "Evaluating N(ε) across multiple box sizes ε reveals the power-law scaling behavior needed to compute the slope log N(ε) / log(1/ε)."
      },
      {
        question: "A DLA aggregate is generally considered:",
        options: [
          "A perfectly regular geometric object",
          "A random branching structure",
          "A uniform solid square",
          "A periodic lattice"
        ],
        answer: 1,
        explanation: "Unlike Euclidean shapes, a DLA cluster is a stochastic, self-similar branching structure with non-integer fractal dimension."
      },
      {
        question: "The estimated fractal dimension of a finite simulated cluster may vary because of:",
        options: [
          "Random growth and finite-size effects",
          "Particle colour",
          "Screen brightness",
          "Font size"
        ],
        answer: 0,
        explanation: "Finite particle counts, lattice discretization, and random walk fluctuations introduce finite-size variations in the estimated slope."
      },
      {
        question: "Which parameter can influence the appearance of the simulated aggregate?",
        options: [
          "Number of particles",
          "Random movement",
          "Growth conditions",
          "All of the above"
        ],
        answer: 3,
        explanation: "Particle count, walk step limits, sticking rules, and boundary conditions all influence the size and branching density of the simulated cluster."
      },
      {
        question: "What is the main purpose of computing fractal dimension in this experiment?",
        options: [
          "To measure screen resolution",
          "To quantify the geometric complexity of the aggregate",
          "To calculate particle colour",
          "To determine display speed"
        ],
        answer: 1,
        explanation: "Computing the fractal dimension provides an objective numerical metric to characterize the irregular branching geometry of the DLA cluster."
      },
      {
        question: "Which statement correctly describes the DLA model?",
        options: [
          "Complex structures can emerge from simple local rules",
          "All particles must follow the same path",
          "Aggregates always form perfect circles",
          "Randomness has no effect on growth"
        ],
        answer: 0,
        explanation: "DLA is a classic example in complex systems showing how simple local rules (random walk + stick on contact) generate intricate global fractals."
      }
    ]
  };

  function renderQuiz(containerId, data, prefix, resultId) {
    var container = document.getElementById(containerId);
    if (!container) return;

    var html = '<div class="quiz-header-bar">';
    html += '<span>Total Questions: ' + data.questions.length + '</span>';
    html += '<span>Select one option per question and click Check Answers</span>';
    html += '</div>';

    for (var qIdx = 0; qIdx < data.questions.length; qIdx++) {
      var q = data.questions[qIdx];
      var name = prefix + "_q" + qIdx;
      html += '<div class="quiz-card" id="' + prefix + '_card_' + qIdx + '">';
      html += '  <div class="quiz-q-header">';
      html += '    <span class="q-badge">Q' + (qIdx + 1) + '</span>';
      html += '    <p class="quiz-q-text">' + q.question + '</p>';
      html += '  </div>';
      html += '  <div class="quiz-options">';
      for (var optIdx = 0; optIdx < q.options.length; optIdx++) {
        html += '<label class="quiz-option" id="' + prefix + '_opt_' + qIdx + '_' + optIdx + '">';
        html += '  <span class="quiz-option-left">';
        html += '    <input type="radio" name="' + name + '" value="' + optIdx + '"> ';
        html += '    <span>' + q.options[optIdx] + '</span>';
        html += '  </span>';
        html += '  <span class="opt-tag" id="' + prefix + '_tag_' + qIdx + '_' + optIdx + '"></span>';
        html += '</label>';
      }
      html += '  </div>';
      html += '  <div class="question-explanation" id="' + prefix + '_exp_' + qIdx + '" style="display:none;"></div>';
      html += '</div>';
    }

    html += '<div class="quiz-actions">';
    html += '  <button type="button" class="primary" id="' + prefix + 'SubmitBtn">Check Answers</button>';
    html += '  <button type="button" class="outline" id="' + prefix + 'ResetBtn">Reset Quiz</button>';
    html += '</div>';
    html += '<div class="quiz-result-box" id="' + resultId + '"></div>';
    container.innerHTML = html;

    var submitBtn = document.getElementById(prefix + "SubmitBtn");
    var resetQuizBtn = document.getElementById(prefix + "ResetBtn");

    if (submitBtn) {
      submitBtn.addEventListener("click", function () {
        var score = 0;
        var unanswered = 0;

        for (var idx = 0; idx < data.questions.length; idx++) {
          var questionObj = data.questions[idx];
          var selected = document.querySelector('input[name="' + prefix + '_q' + idx + '"]:checked');
          var cardEl = document.getElementById(prefix + "_card_" + idx);
          var expEl = document.getElementById(prefix + "_exp_" + idx);
          var chosenVal = selected ? Number(selected.value) : -1;
          var isCorrect = selected && chosenVal === questionObj.answer;

          if (!selected) {
            unanswered++;
          } else if (isCorrect) {
            score++;
          }

          if (cardEl) {
            cardEl.classList.remove("card-correct", "card-wrong");
            cardEl.classList.add(isCorrect ? "card-correct" : "card-wrong");
          }

          for (var oIdx = 0; oIdx < questionObj.options.length; oIdx++) {
            var optLabel = document.getElementById(prefix + "_opt_" + idx + "_" + oIdx);
            var tagEl = document.getElementById(prefix + "_tag_" + idx + "_" + oIdx);
            if (!optLabel || !tagEl) continue;

            optLabel.classList.remove("opt-correct", "opt-wrong");
            tagEl.textContent = "";

            if (oIdx === questionObj.answer) {
              optLabel.classList.add("opt-correct");
              tagEl.textContent = "✓ Correct Answer";
            } else if (oIdx === chosenVal && !isCorrect) {
              optLabel.classList.add("opt-wrong");
              tagEl.textContent = "✗ Your Choice";
            }
          }

          if (expEl) {
            expEl.innerHTML = "<strong>Explanation:</strong> " + questionObj.explanation;
            expEl.style.display = "block";
          }
        }

        var resEl = document.getElementById(resultId);
        if (resEl) {
          resEl.style.display = "block";
          if (unanswered > 0) {
            resEl.className = "quiz-result-box has-warning";
            resEl.textContent = "Your Score: " + score + " / " + data.questions.length + " (" + unanswered + " question(s) not attempted)";
          } else {
            resEl.className = "quiz-result-box";
            resEl.textContent = "Your Score: " + score + " / " + data.questions.length + " (" + Math.round((score / data.questions.length) * 100) + "%)";
          }
        }
      });
    }

    if (resetQuizBtn) {
      resetQuizBtn.addEventListener("click", function () {
        renderQuiz(containerId, data, prefix, resultId);
      });
    }
  }

  renderQuiz("pretestContainer", PRETEST_DATA, "pre", "preResult");
  renderQuiz("posttestContainer", POSTTEST_DATA, "post", "postResult");

  var feedbackSubmit = document.getElementById("feedbackSubmit");
  if (feedbackSubmit) {
    feedbackSubmit.addEventListener("click", function () {
      var t = document.getElementById("feedbackText");
      var r = document.getElementById("feedbackResult");
      if (t && r) {
        r.textContent = t.value.trim() ? "Thank you for your feedback!" : "Please enter feedback first.";
      }
    });
  }

  var canvas = document.getElementById("dlaCanvas");
  if (canvas) {
    var ctx = canvas.getContext("2d");
    var canvasWrap = canvas.parentElement;
    var particleInput = document.getElementById("particleCount");
    var walkInput = document.getElementById("walkLimit");
    var startBtn = document.getElementById("startBtn");
    var pauseBtn = document.getElementById("pauseBtn");
    var resetBtn = document.getElementById("resetBtn");
    var dimensionBtn = document.getElementById("dimensionBtn");
    var statusEl = document.getElementById("status");
    var clusterCountEl = document.getElementById("clusterCount");
    var walkerCountEl = document.getElementById("walkerCount");
    var dimensionEl = document.getElementById("dimension");
    var SIZE = 150, CENTER = Math.floor(SIZE / 2);
    var grid, aggregate, running = false, timer = null, attempted = 0, target = 1000, maxRadius = 1;
    var viewSize = 600;

    function index(x, y) { return y * SIZE + x; }
    function inBounds(x, y) { return x >= 1 && y >= 1 && x < SIZE - 1 && y < SIZE - 1; }
    function occupied(x, y) { return !inBounds(x, y) || grid[index(x, y)] === 1; }
    function stop() { running = false; if (timer) clearTimeout(timer); timer = null; }

    function draw() {
      if (!aggregate) return;
      ctx.clearRect(0, 0, viewSize, viewSize);
      ctx.fillStyle = "#030b14";
      ctx.fillRect(0, 0, viewSize, viewSize);
      var cell = viewSize / SIZE;
      for (var i = 0; i < aggregate.length; i++) {
        var p = aggregate[i];
        var r = Math.hypot(p.x - CENTER, p.y - CENTER);
        ctx.fillStyle = p.x === CENTER && p.y === CENTER
          ? "#fff4a3"
          : "hsl(" + (195 - Math.min(35, r * 0.18)) + " 95% " + (60 + Math.min(15, r * 0.1)) + "%)";
        ctx.fillRect(p.x * cell, p.y * cell, Math.max(1, cell), Math.max(1, cell));
      }
    }

    function resizeCanvas() {
      var rect = canvasWrap ? canvasWrap.getBoundingClientRect() : canvas.getBoundingClientRect();
      var side = Math.max(180, Math.floor(rect.width || 600));
      var dpr = Math.min(window.devicePixelRatio || 1, 2);

      viewSize = side;
      canvas.width = Math.round(side * dpr);
      canvas.height = Math.round(side * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      draw();
      drawDimensionGraph(lastGraphData);
    }

    onSimulationResize = resizeCanvas;

    function reset() {
      stop();
      grid = new Uint8Array(SIZE * SIZE);
      aggregate = [];
      attempted = 0;
      maxRadius = 1;
      grid[index(CENTER, CENTER)] = 1;
      aggregate.push({ x: CENTER, y: CENTER });
      var pVal = particleInput ? Number(particleInput.value) : 1000;
      target = Math.max(100, Math.min(5000, pVal || 1000));
      if (clusterCountEl) clusterCountEl.textContent = "1";
      if (walkerCountEl) walkerCountEl.textContent = "0";
      if (dimensionEl) dimensionEl.textContent = "—";
      if (graphPointsCountEl) graphPointsCountEl.textContent = "0";
      if (graphSlopeValEl) graphSlopeValEl.textContent = "—";
      lastGraphData = null;
      drawDimensionGraph(null);
      if (statusEl) statusEl.textContent = "Ready";
      draw();
    }

    function touchesCluster(x, y) {
      return occupied(x + 1, y) || occupied(x - 1, y) || occupied(x, y + 1) || occupied(x, y - 1);
    }

    function addWalker() {
      var releaseRadius = Math.min(62, Math.max(12, maxRadius + 8));
      var angle = Math.random() * Math.PI * 2;
      var x = Math.round(CENTER + Math.cos(angle) * releaseRadius);
      var y = Math.round(CENTER + Math.sin(angle) * releaseRadius);
      var wVal = walkInput ? Number(walkInput.value) : 900;
      var limit = Math.max(100, Math.min(3000, wVal || 900));

      for (var step = 0; step < limit; step++) {
        if (!inBounds(x, y)) break;
        if (touchesCluster(x, y)) {
          grid[index(x, y)] = 1;
          aggregate.push({ x: x, y: y });
          maxRadius = Math.max(maxRadius, Math.hypot(x - CENTER, y - CENTER));
          return true;
        }
        var d = Math.floor(Math.random() * 4);
        if (d === 0) x++;
        else if (d === 1) x--;
        else if (d === 2) y++;
        else y--;

        if (Math.hypot(x - CENTER, y - CENTER) > releaseRadius + 15) {
          var a = Math.random() * Math.PI * 2;
          x = Math.round(CENTER + Math.cos(a) * releaseRadius);
          y = Math.round(CENTER + Math.sin(a) * releaseRadius);
        }
      }
      return false;
    }

    var graphCanvas = document.getElementById("dimensionGraphCanvas");
    var graphCtx = graphCanvas ? graphCanvas.getContext("2d") : null;
    var graphWrap = graphCanvas ? graphCanvas.parentElement : null;
    var graphPointsCountEl = document.getElementById("graphPointsCount");
    var graphSlopeValEl = document.getElementById("graphSlopeVal");
    var lastGraphData = null;

    function drawDimensionGraph(data) {
      if (!graphCanvas || !graphCtx) return;
      var gRect = graphWrap ? graphWrap.getBoundingClientRect() : graphCanvas.getBoundingClientRect();
      var gW = Math.max(180, Math.floor(gRect.width || 300));
      var gH = Math.max(120, Math.floor(gRect.height || 195));
      var gDpr = Math.min(window.devicePixelRatio || 1, 2);

      graphCanvas.width = Math.round(gW * gDpr);
      graphCanvas.height = Math.round(gH * gDpr);
      graphCtx.setTransform(gDpr, 0, 0, gDpr, 0, 0);

      graphCtx.clearRect(0, 0, gW, gH);
      graphCtx.fillStyle = "#f9fcfe";
      graphCtx.fillRect(0, 0, gW, gH);

      var padL = 38, padR = 14, padT = 14, padB = 28;
      var plotW = Math.max(40, gW - padL - padR);
      var plotH = Math.max(40, gH - padT - padB);

      // Grid lines
      graphCtx.strokeStyle = "#e6eef4";
      graphCtx.lineWidth = 1;
      for (var g = 0; g <= 4; g++) {
        var gy = padT + (plotH * g) / 4;
        graphCtx.beginPath();
        graphCtx.moveTo(padL, gy);
        graphCtx.lineTo(padL + plotW, gy);
        graphCtx.stroke();

        var gx = padL + (plotW * g) / 4;
        graphCtx.beginPath();
        graphCtx.moveTo(gx, padT);
        graphCtx.lineTo(gx, padT + plotH);
        graphCtx.stroke();
      }

      // Axes
      graphCtx.strokeStyle = "#7c93a5";
      graphCtx.lineWidth = 1.2;
      graphCtx.beginPath();
      graphCtx.moveTo(padL, padT);
      graphCtx.lineTo(padL, padT + plotH);
      graphCtx.lineTo(padL + plotW, padT + plotH);
      graphCtx.stroke();

      // Axis labels
      graphCtx.fillStyle = "#5c7080";
      graphCtx.font = "10px 'Segoe UI', Arial, sans-serif";
      graphCtx.textAlign = "center";
      graphCtx.fillText("log(1 / ε)", padL + plotW / 2, gH - 6);

      graphCtx.save();
      graphCtx.translate(11, padT + plotH / 2);
      graphCtx.rotate(-Math.PI / 2);
      graphCtx.fillText("log N(ε)", 0, 0);
      graphCtx.restore();

      if (!data || !data.xs || data.xs.length < 2) {
        graphCtx.fillStyle = "#8899a6";
        graphCtx.font = "11.5px 'Segoe UI', Arial, sans-serif";
        graphCtx.textAlign = "center";
        graphCtx.fillText("Run simulation to plot scaling", padL + plotW / 2, padT + plotH / 2);
        return;
      }

      var xs = data.xs;
      var ys = data.ys;
      var minX = Math.min.apply(null, xs);
      var maxX = Math.max.apply(null, xs);
      var minY = Math.min.apply(null, ys);
      var maxY = Math.max.apply(null, ys);

      var spanX = maxX - minX || 1;
      var spanY = maxY - minY || 1;

      function toPxX(x) { return padL + ((x - minX) / spanX) * plotW; }
      function toPxY(y) { return padT + plotH - ((y - minY) / spanY) * plotH; }

      // Fitted regression line
      if (isFinite(data.slope) && isFinite(data.intercept)) {
        var yStart = data.slope * minX + data.intercept;
        var yEnd = data.slope * maxX + data.intercept;
        graphCtx.strokeStyle = "#ff7900";
        graphCtx.lineWidth = 1.8;
        graphCtx.beginPath();
        graphCtx.moveTo(toPxX(minX), toPxY(yStart));
        graphCtx.lineTo(toPxX(maxX), toPxY(yEnd));
        graphCtx.stroke();
      }

      // Data points
      graphCtx.fillStyle = "#2995c4";
      for (var i = 0; i < xs.length; i++) {
        var px = toPxX(xs[i]);
        var py = toPxY(ys[i]);
        graphCtx.beginPath();
        graphCtx.arc(px, py, 3.2, 0, Math.PI * 2);
        graphCtx.fill();
      }
    }

    function calculateDimension() {
      var scales = [2, 3, 4, 5, 6, 8, 10, 12, 15, 20, 25, 30];
      var xs = [], ys = [];
      for (var s = 0; s < scales.length; s++) {
        var box = scales[s];
        var seen = {};
        var count = 0;
        for (var pIdx = 0; pIdx < aggregate.length; pIdx++) {
          var p = aggregate[pIdx];
          var key = Math.floor(p.x / box) + "," + Math.floor(p.y / box);
          if (!seen[key]) {
            seen[key] = true;
            count++;
          }
        }
        if (count > 0) {
          xs.push(Math.log(1 / box));
          ys.push(Math.log(count));
        }
      }
      var n = xs.length;
      if (n < 2) {
        if (dimensionEl) dimensionEl.textContent = "—";
        if (graphPointsCountEl) graphPointsCountEl.textContent = "0";
        if (graphSlopeValEl) graphSlopeValEl.textContent = "—";
        lastGraphData = null;
        drawDimensionGraph(null);
        return;
      }
      var sumX = 0, sumY = 0;
      for (var i = 0; i < n; i++) {
        sumX += xs[i];
        sumY += ys[i];
      }
      var mx = sumX / n, my = sumY / n;
      var num = 0, den = 0;
      for (var j = 0; j < n; j++) {
        num += (xs[j] - mx) * (ys[j] - my);
        den += Math.pow(xs[j] - mx, 2);
      }
      var slope = den ? num / den : NaN;
      var intercept = isFinite(slope) ? my - slope * mx : NaN;
      var formatted = isFinite(slope) ? slope.toFixed(2) : "—";

      if (dimensionEl) dimensionEl.textContent = formatted;
      if (graphPointsCountEl) graphPointsCountEl.textContent = String(n);
      if (graphSlopeValEl) graphSlopeValEl.textContent = formatted;

      lastGraphData = { xs: xs, ys: ys, slope: slope, intercept: intercept };
      drawDimensionGraph(lastGraphData);
    }

    function tick() {
      if (!running) return;
      var added = 0;
      for (var i = 0; i < 35 && attempted < target; i++) {
        attempted++;
        if (addWalker()) added++;
      }
      if (clusterCountEl) clusterCountEl.textContent = String(aggregate.length);
      if (walkerCountEl) walkerCountEl.textContent = String(attempted);
      draw();
      if (attempted >= target) {
        stop();
        if (statusEl) statusEl.textContent = "Complete";
        calculateDimension();
        return;
      }
      if (statusEl) statusEl.textContent = added ? "Growing…" : "Walking…";
      timer = setTimeout(tick, 10);
    }

    function start() {
      if (running) return;
      if (attempted >= target) reset();
      var pVal = particleInput ? Number(particleInput.value) : 1000;
      target = Math.max(100, Math.min(5000, pVal || 1000));
      running = true;
      if (statusEl) statusEl.textContent = "Growing…";
      tick();
    }

    if (startBtn) startBtn.addEventListener("click", start);
    if (pauseBtn) pauseBtn.addEventListener("click", function () { stop(); if (statusEl) statusEl.textContent = "Paused"; });
    if (resetBtn) resetBtn.addEventListener("click", reset);
    if (dimensionBtn) dimensionBtn.addEventListener("click", calculateDimension);

    window.addEventListener("resize", resizeCanvas);
    if (typeof ResizeObserver !== "undefined" && canvasWrap) {
      var ro = new ResizeObserver(function () {
        resizeCanvas();
      });
      ro.observe(canvasWrap);
    }

    reset();
    resizeCanvas();
  }


  (function () {
    var footerEl = document.querySelector(".site-footer");
    if (!footerEl) return;

    function checkFooterScroll() {
      var scrollTop = window.scrollY || window.pageYOffset || document.documentElement.scrollTop || 0;
      var docH = Math.max(document.body.scrollHeight, document.documentElement.scrollHeight);
      var winBottom = scrollTop + window.innerHeight;
      var rect = footerEl.getBoundingClientRect();

      var scrolledIntoFooterStrip = scrollTop > 4 && (rect.top <= window.innerHeight - 4 || winBottom >= docH - 6);
      if (scrolledIntoFooterStrip) {
        footerEl.classList.add("footer-expanded");
      } else if (scrollTop <= 4 && rect.top >= window.innerHeight - 16) {
        footerEl.classList.remove("footer-expanded");
      }
    }

    footerEl.addEventListener("wheel", function () {
      footerEl.classList.add("footer-expanded");
    }, { passive: true });

    footerEl.addEventListener("touchmove", function () {
      footerEl.classList.add("footer-expanded");
    }, { passive: true });

    window.addEventListener("scroll", checkFooterScroll, { passive: true });
    window.addEventListener("resize", checkFooterScroll, { passive: true });
  })();

  var initialHash = location.hash ? location.hash.slice(1) : "aim";
  showPage(initialHash);
})();
