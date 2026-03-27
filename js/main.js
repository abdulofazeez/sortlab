/**
 * main.js — DOM setup, controls, and app initialization for SortLab
 */

(function () {
  'use strict';

  // ─── DOM Elements ─────────────────────────────────────────
  const algorithmSelect = document.getElementById('algorithm-select');
  const sizeSlider = document.getElementById('size-slider');
  const sizeValue = document.getElementById('size-value');
  const speedSlider = document.getElementById('speed-slider');
  const speedValue = document.getElementById('speed-value');
  const shuffleBtn = document.getElementById('shuffle-btn');
  const startBtn = document.getElementById('start-btn');
  const stopBtn = document.getElementById('stop-btn');
  const comparisonsEl = document.getElementById('comparisons');
  const swapsEl = document.getElementById('swaps');
  const elapsedEl = document.getElementById('elapsed-time');
  const statusEl = document.getElementById('status');

  // ─── Visualizer Instance ──────────────────────────────────
  const viz = new Visualizer('bars-container');

  // Stats callback
  viz.onStatsUpdate = (stats) => {
    comparisonsEl.textContent = stats.comparisons.toLocaleString();
    swapsEl.textContent = stats.swaps.toLocaleString();
    elapsedEl.textContent = `${stats.elapsed}s`;
    statusEl.textContent = stats.status;
  };

  // When sort starts
  viz.onStart = () => {
    startBtn.disabled = true;
    stopBtn.disabled = false;
    shuffleBtn.disabled = true;
    sizeSlider.disabled = true;
    algorithmSelect.disabled = true;
  };

  // When sort completes
  viz.onComplete = () => {
    startBtn.disabled = false;
    stopBtn.disabled = true;
    shuffleBtn.disabled = false;
    sizeSlider.disabled = false;
    algorithmSelect.disabled = false;
  };

  // ─── Controls ─────────────────────────────────────────────
  sizeSlider.addEventListener('input', () => {
    sizeValue.textContent = sizeSlider.value;
    viz.generateArray(parseInt(sizeSlider.value));
  });

  speedSlider.addEventListener('input', () => {
    speedValue.textContent = speedSlider.value;
    viz.setSpeed(parseInt(speedSlider.value));
  });

  shuffleBtn.addEventListener('click', () => {
    viz.generateArray(parseInt(sizeSlider.value));
  });

  startBtn.addEventListener('click', () => {
    const algo = algorithmSelect.value;
    const algorithmFn = SortAlgorithms[algo];
    if (algorithmFn) {
      viz.start(algorithmFn);
    }
  });

  stopBtn.addEventListener('click', () => {
    viz.stop();
    statusEl.textContent = 'Stopped';
    startBtn.disabled = false;
    stopBtn.disabled = true;
    shuffleBtn.disabled = false;
    sizeSlider.disabled = false;
    algorithmSelect.disabled = false;
  });

  // ─── Initialize ───────────────────────────────────────────
  viz.setSpeed(parseInt(speedSlider.value));
  viz.generateArray(parseInt(sizeSlider.value));

})();
