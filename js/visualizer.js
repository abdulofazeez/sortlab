/**
 * visualizer.js — Rendering & animation engine for SortLab
 *
 * Responsible for drawing bars and stepping through algorithm generators.
 */

class Visualizer {
  constructor(containerId) {
    this.container = document.getElementById(containerId);
    this.array = [];
    this.bars = [];
    this.generator = null;
    this.animationId = null;
    this.running = false;
    this.speed = 50;
    this.comparisons = 0;
    this.swapCount = 0;
    this.startTime = 0;
    this.timerInterval = null;

    // Callbacks
    this.onStatsUpdate = null;
    this.onComplete = null;
    this.onStart = null;
  }

  /**
   * Generate a shuffled array of given size and render bars.
   */
  generateArray(size) {
    this.stop();
    this.array = [];
    for (let i = 1; i <= size; i++) {
      this.array.push(i);
    }
    // Fisher-Yates shuffle
    for (let i = this.array.length - 1; i > 0; i--) {
      const j = Math.floor(Math.random() * (i + 1));
      [this.array[i], this.array[j]] = [this.array[j], this.array[i]];
    }
    this.renderBars();
    this.resetStats();
  }

  /**
   * Render the bar DOM elements from current array state.
   */
  renderBars() {
    this.container.innerHTML = '';
    this.bars = [];
    const maxVal = Math.max(...this.array);

    this.array.forEach((val) => {
      const bar = document.createElement('div');
      bar.className = 'bar';
      bar.style.height = `${(val / maxVal) * 100}%`;
      this.container.appendChild(bar);
      this.bars.push(bar);
    });
  }

  /**
   * Update bar heights from current array values.
   */
  updateBar(index) {
    const maxVal = this.array.length;
    this.bars[index].style.height = `${(this.array[index] / maxVal) * 100}%`;
  }

  /**
   * Clear all bar CSS states.
   */
  clearHighlights() {
    this.bars.forEach(bar => {
      bar.classList.remove('comparing', 'swapping', 'pivot');
    });
  }

  /**
   * Start sorting with the given algorithm generator function.
   */
  start(algorithmFn) {
    if (this.running) return;

    // Reset sorted state
    this.bars.forEach(bar => bar.classList.remove('sorted', 'comparing', 'swapping', 'pivot'));

    this.running = true;
    this.comparisons = 0;
    this.swapCount = 0;
    this.startTime = performance.now();

    // Start elapsed-time timer
    this.timerInterval = setInterval(() => {
      if (this.onStatsUpdate) {
        this.onStatsUpdate({
          comparisons: this.comparisons,
          swaps: this.swapCount,
          elapsed: ((performance.now() - this.startTime) / 1000).toFixed(2),
          status: 'Sorting...',
        });
      }
    }, 50);

    const arrCopy = [...this.array];
    this.generator = algorithmFn(arrCopy);
    this.array = arrCopy;

    if (this.onStart) this.onStart();
    this.step();
  }

  /**
   * Perform one step of the sorting animation.
   */
  step() {
    if (!this.running) return;

    const delay = Math.max(1, 101 - this.speed);

    const processAction = () => {
      if (!this.running) return;

      const result = this.generator.next();

      if (result.done) {
        this.finish();
        return;
      }

      const action = result.value;
      this.clearHighlights();

      switch (action.type) {
        case 'compare':
          this.comparisons++;
          action.indices.forEach(i => {
            if (this.bars[i]) this.bars[i].classList.add('comparing');
          });
          break;

        case 'swap':
          this.swapCount++;
          action.indices.forEach(i => {
            if (this.bars[i]) this.bars[i].classList.add('swapping');
          });
          // Swap visual heights
          const [a, b] = action.indices;
          const tempHeight = this.bars[a].style.height;
          this.bars[a].style.height = this.bars[b].style.height;
          this.bars[b].style.height = tempHeight;
          break;

        case 'overwrite':
          const maxVal = this.array.length;
          this.bars[action.index].style.height =
            `${(action.value / maxVal) * 100}%`;
          this.bars[action.index].classList.add('swapping');
          this.swapCount++;
          break;

        case 'sorted':
          if (this.bars[action.index]) {
            this.bars[action.index].classList.add('sorted');
          }
          break;

        case 'pivot':
          if (this.bars[action.index]) {
            this.bars[action.index].classList.add('pivot');
          }
          break;
      }

      this.animationId = setTimeout(processAction, delay);
    };

    processAction();
  }

  /**
   * Finish the sort — mark all bars sorted.
   */
  finish() {
    this.running = false;
    clearInterval(this.timerInterval);

    // Sweep animation — mark all sorted from left to right
    let i = 0;
    const sweep = () => {
      if (i < this.bars.length) {
        this.bars[i].classList.remove('comparing', 'swapping', 'pivot');
        this.bars[i].classList.add('sorted');
        i++;
        setTimeout(sweep, 8);
      } else {
        if (this.onStatsUpdate) {
          this.onStatsUpdate({
            comparisons: this.comparisons,
            swaps: this.swapCount,
            elapsed: ((performance.now() - this.startTime) / 1000).toFixed(2),
            status: 'Complete ✓',
          });
        }
        if (this.onComplete) this.onComplete();
      }
    };
    sweep();
  }

  /**
   * Stop the current sort animation.
   */
  stop() {
    this.running = false;
    if (this.animationId) {
      clearTimeout(this.animationId);
      this.animationId = null;
    }
    if (this.timerInterval) {
      clearInterval(this.timerInterval);
      this.timerInterval = null;
    }
  }

  /**
   * Reset stat counters.
   */
  resetStats() {
    this.comparisons = 0;
    this.swapCount = 0;
    if (this.onStatsUpdate) {
      this.onStatsUpdate({
        comparisons: 0,
        swaps: 0,
        elapsed: '0.00',
        status: 'Ready',
      });
    }
  }

  setSpeed(speed) {
    this.speed = speed;
  }
}
