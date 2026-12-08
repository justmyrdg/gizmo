/** @format */

import { computed, signal, ChangeDetectionStrategy, Component, OnInit, HostListener, inject } from '@angular/core';
import { DataService, errorMessage, NewSolve } from '../services/data.service';

@Component({
  standalone: false,
  changeDetection: ChangeDetectionStrategy.Eager,
  selector: 'app-tab1',
  templateUrl: 'tab1.page.html',
  styleUrls: ['tab1.page.scss'],
})
export class Tab1Page implements OnInit {
  private dataService = inject(DataService);


  scramble: string = '';

  cube: string[][] = [
    [' ', ' ', ' ', 'W', 'W', 'W', ' ', ' ', ' ', ' ', ' ', ' '],
    [' ', ' ', ' ', 'W', 'W', 'W', ' ', ' ', ' ', ' ', ' ', ' '],
    [' ', ' ', ' ', 'W', 'W', 'W', ' ', ' ', ' ', ' ', ' ', ' '],
    ['O', 'O', 'O', 'G', 'G', 'G', 'R', 'R', 'R', 'B', 'B', 'B'],
    ['O', 'O', 'O', 'G', 'G', 'G', 'R', 'R', 'R', 'B', 'B', 'B'],
    ['O', 'O', 'O', 'G', 'G', 'G', 'R', 'R', 'R', 'B', 'B', 'B'],
    [' ', ' ', ' ', 'Y', 'Y', 'Y', ' ', ' ', ' ', ' ', ' ', ' '],
    [' ', ' ', ' ', 'Y', 'Y', 'Y', ' ', ' ', ' ', ' ', ' ', ' '],
    [' ', ' ', ' ', 'Y', 'Y', 'Y', ' ', ' ', ' ', ' ', ' ', ' '],
  ];

  notation = ['F', 'B', 'U', 'D', 'L', 'R'];

  ngOnInit() {
    this.generateScramble();

  }

  resetCube() {
    this.cube = [
      [' ', ' ', ' ', 'W', 'W', 'W', ' ', ' ', ' ', ' ', ' ', ' '],
      [' ', ' ', ' ', 'W', 'W', 'W', ' ', ' ', ' ', ' ', ' ', ' '],
      [' ', ' ', ' ', 'W', 'W', 'W', ' ', ' ', ' ', ' ', ' ', ' '],
      ['O', 'O', 'O', 'G', 'G', 'G', 'R', 'R', 'R', 'B', 'B', 'B'],
      ['O', 'O', 'O', 'G', 'G', 'G', 'R', 'R', 'R', 'B', 'B', 'B'],
      ['O', 'O', 'O', 'G', 'G', 'G', 'R', 'R', 'R', 'B', 'B', 'B'],
      [' ', ' ', ' ', 'Y', 'Y', 'Y', ' ', ' ', ' ', ' ', ' ', ' '],
      [' ', ' ', ' ', 'Y', 'Y', 'Y', ' ', ' ', ' ', ' ', ' ', ' '],
      [' ', ' ', ' ', 'Y', 'Y', 'Y', ' ', ' ', ' ', ' ', ' ', ' '],
    ];
  }

  generateScramble() {
    this.resetCube();
    this.scramble = '';
    let num = Math.floor(Math.random() * 3) + 18;

    let last = '';

    const modifiers = ['2', "'"]; // Modifiers array without space

    for (let i = 0; i < num; i++) {
      let pick = Math.floor(Math.random() * 6);
      while (this.notation[pick] == last) {
        pick = Math.floor(Math.random() * 6);
      }
      last = this.notation[pick];

      // Select a random modifier from the modifiers array
      let modifier = modifiers[Math.floor(Math.random() * modifiers.length)];

      this.scramble += this.notation[pick] + modifier + ' ';
    }

    this.scrambleCube();
  }

  rNotation() {
    var temp = this.cube[0][5];
    this.cube[0][5] = this.cube[3][5];
    this.cube[3][5] = this.cube[6][5];
    this.cube[6][5] = this.cube[5][9];
    this.cube[5][9] = temp;
    var temp2 = this.cube[1][5];
    this.cube[1][5] = this.cube[4][5];
    this.cube[4][5] = this.cube[7][5];
    this.cube[7][5] = this.cube[4][9];
    this.cube[4][9] = temp2;
    var temp3 = this.cube[2][5];
    this.cube[2][5] = this.cube[5][5];
    this.cube[5][5] = this.cube[8][5];
    this.cube[8][5] = this.cube[3][9];
    this.cube[3][9] = temp3;
    var temp4 = this.cube[3][6];
    this.cube[3][6] = this.cube[5][6];
    this.cube[5][6] = this.cube[5][8];
    this.cube[5][8] = this.cube[3][8];
    this.cube[3][8] = temp4;
    var temp5 = this.cube[3][7];
    this.cube[3][7] = this.cube[4][6];
    this.cube[4][6] = this.cube[5][7];
    this.cube[5][7] = this.cube[4][8];
    this.cube[4][8] = temp5;
  }
  lNotation() {
    // Swap algorithm for the L move
    var temp1 = this.cube[5][11];
    this.cube[5][11] = this.cube[6][3];
    this.cube[6][3] = this.cube[3][3];
    this.cube[3][3] = this.cube[0][3];
    this.cube[0][3] = temp1;
    var temp2 = this.cube[4][11];
    this.cube[4][11] = this.cube[7][3];
    this.cube[7][3] = this.cube[4][3];
    this.cube[4][3] = this.cube[1][3];
    this.cube[1][3] = temp2;
    var temp3 = this.cube[3][11];
    this.cube[3][11] = this.cube[8][3];
    this.cube[8][3] = this.cube[5][3];
    this.cube[5][3] = this.cube[2][3];
    this.cube[2][3] = temp3;
    var temp4 = this.cube[3][0];
    this.cube[3][0] = this.cube[5][0];
    this.cube[5][0] = this.cube[5][2];
    this.cube[5][2] = this.cube[3][2];
    this.cube[3][2] = temp4;
    var temp5 = this.cube[3][1];
    this.cube[3][1] = this.cube[4][0];
    this.cube[4][0] = this.cube[5][1];
    this.cube[5][1] = this.cube[4][2];
    this.cube[4][2] = temp5;
  }
  uNotation() {
    var temp1 = this.cube[3][0];
    this.cube[3][0] = this.cube[3][3];
    this.cube[3][3] = this.cube[3][6];
    this.cube[3][6] = this.cube[3][9];
    this.cube[3][9] = temp1;
    var temp2 = this.cube[3][1];
    this.cube[3][1] = this.cube[3][4];
    this.cube[3][4] = this.cube[3][7];
    this.cube[3][7] = this.cube[3][10];
    this.cube[3][10] = temp2;
    var temp3 = this.cube[3][2];
    this.cube[3][2] = this.cube[3][5];
    this.cube[3][5] = this.cube[3][8];
    this.cube[3][8] = this.cube[3][11];
    this.cube[3][11] = temp3;
    var temp4 = this.cube[2][5];
    this.cube[2][5] = this.cube[0][5];
    this.cube[0][5] = this.cube[0][3];
    this.cube[0][3] = this.cube[2][3];
    this.cube[2][3] = temp4;
    var temp5 = this.cube[2][4];
    this.cube[2][4] = this.cube[1][5];
    this.cube[1][5] = this.cube[0][4];
    this.cube[0][4] = this.cube[1][3];
    this.cube[1][3] = temp5;
  }
  dNotation() {
    //50 to 53 to 56 59 in reerser order
    var temp1 = this.cube[5][9];
    this.cube[5][9] = this.cube[5][6];
    this.cube[5][6] = this.cube[5][3];
    this.cube[5][3] = this.cube[5][0];
    this.cube[5][0] = temp1;
    var temp2 = this.cube[5][10];
    this.cube[5][10] = this.cube[5][7];
    this.cube[5][7] = this.cube[5][4];
    this.cube[5][4] = this.cube[5][1];
    this.cube[5][1] = temp2;
    var temp3 = this.cube[5][11];
    this.cube[5][11] = this.cube[5][8];
    this.cube[5][8] = this.cube[5][5];
    this.cube[5][5] = this.cube[5][2];
    this.cube[5][2] = temp3;
    var temp4 = this.cube[6][3];
    this.cube[6][3] = this.cube[8][3];
    this.cube[8][3] = this.cube[8][5];
    this.cube[8][5] = this.cube[6][5];
    this.cube[6][5] = temp4;
    var temp5 = this.cube[7][3];
    this.cube[7][3] = this.cube[8][4];
    this.cube[8][4] = this.cube[7][5];
    this.cube[7][5] = this.cube[6][4];
    this.cube[6][4] = temp5;
  }
  fNotation() {
    var temp1 = this.cube[3][2];
    this.cube[3][2] = this.cube[6][3];
    this.cube[6][3] = this.cube[5][6];
    this.cube[5][6] = this.cube[2][5];
    this.cube[2][5] = temp1;
    var temp2 = this.cube[2][4];
    this.cube[2][4] = this.cube[4][2];
    this.cube[4][2] = this.cube[6][4];
    this.cube[6][4] = this.cube[4][6];
    this.cube[4][6] = temp2;
    var temp3 = this.cube[2][3];
    this.cube[2][3] = this.cube[5][2];
    this.cube[5][2] = this.cube[6][5];
    this.cube[6][5] = this.cube[3][6];
    this.cube[3][6] = temp3;
    var temp4 = this.cube[3][3];
    this.cube[3][3] = this.cube[5][3];
    this.cube[5][3] = this.cube[5][5];
    this.cube[5][5] = this.cube[3][5];
    this.cube[3][5] = temp4;
    var temp5 = this.cube[3][4];
    this.cube[3][4] = this.cube[4][3];
    this.cube[4][3] = this.cube[5][4];
    this.cube[5][4] = this.cube[4][5];
    this.cube[4][5] = temp5;
  }
  bNotation() {
    var temp1 = this.cube[3][9];
    this.cube[3][9] = this.cube[5][9];
    this.cube[5][9] = this.cube[5][11];
    this.cube[5][11] = this.cube[3][11];
    this.cube[3][11] = temp1;
    var temp2 = this.cube[3][10];
    this.cube[3][10] = this.cube[4][9];
    this.cube[4][9] = this.cube[5][10];
    this.cube[5][10] = this.cube[4][11];
    this.cube[4][11] = temp2;
    var temp3 = this.cube[3][8];
    this.cube[3][8] = this.cube[8][5];
    this.cube[8][5] = this.cube[5][0];
    this.cube[5][0] = this.cube[0][3];
    this.cube[0][3] = temp3;
    var temp4 = this.cube[4][8];
    this.cube[4][8] = this.cube[8][4];
    this.cube[8][4] = this.cube[4][0];
    this.cube[4][0] = this.cube[0][4];
    this.cube[0][4] = temp4;
    var temp5 = this.cube[5][8];
    this.cube[5][8] = this.cube[8][3];
    this.cube[8][3] = this.cube[3][0];
    this.cube[3][0] = this.cube[0][5];
    this.cube[0][5] = temp5;
  }

  scrambleCube() {
    let scramble: string[] = this.scramble.split(' ');
    for (let i = 0; i < scramble.length; i++) {
      switch (scramble[i]) {
        case 'R':
          this.rNotation();
          break;
        case 'R2':
          this.rNotation();
          this.rNotation();
          break;
        case "R'":
          this.rNotation();
          this.rNotation();
          this.rNotation();
          break;
        case 'L':
          this.lNotation();
          break;
        case 'L2':
          this.lNotation();
          this.lNotation();
          break;
        case "L'":
          this.lNotation();
          this.lNotation();
          this.lNotation();
          break;
        case 'U':
          this.uNotation();
          break;
        case 'U2':
          this.uNotation();
          this.uNotation();

          break;
        case "U'":
          this.uNotation();
          this.uNotation();
          this.uNotation();
          break;
        case 'D':
          this.dNotation();
          break;
        case 'D2':
          this.dNotation();
          this.dNotation();
          break;
        case "D'":
          this.dNotation();
          this.dNotation();
          this.dNotation();
          break;
        case 'F':
          this.fNotation();
          break;
        case 'F2':
          this.fNotation();
          this.fNotation();
          break;
        case "F'":
          this.fNotation();

          this.fNotation();
          this.fNotation();
          break;
        case 'B':
          this.bNotation();
          break;
        case 'B2':
          this.bNotation();
          this.bNotation();
          break;
        case "B'":
          this.bNotation();
          this.bNotation();
          this.bNotation();
          break;
      }
    }
  }

  private interval?: ReturnType<typeof setInterval>;
  private active = false;
  private startedAt = 0;
  pending?: NewSolve;
  saving = false;
  saveError = '';
  readonly phase = signal<'ready' | 'inspection' | 'timing'>('ready');
  readonly inspectionTime = signal<number | string>(15);
  readonly elapsed = signal(0);
  readonly message = computed(() => {
    switch (this.phase()) {
      case 'ready': return 'Click or tap to start inspection';
      case 'inspection': return 'Click or tap to start the timer';
      case 'timing': return 'Click or tap to stop the timer';
    }
  });

  ionViewDidEnter() { this.active = true; }
  ionViewWillLeave() {
    this.active = false;
    clearInterval(this.interval);
    this.phase.set('ready');
    this.inspectionTime.set(15);

  }

  @HostListener('document:keyup', ['$event'])
  handleKeyUp(event: KeyboardEvent) {
    const fromControl = event.composedPath().some(node => node instanceof Element && node.matches('button, a, input, ion-tab-button'));
    if (this.active && !fromControl && event.code === 'Space') this.handleTimerClick();
  }

  handleTimerClick() {
    if (this.pending) return;
    clearInterval(this.interval);
    const now = performance.now();
    if (this.phase() === 'ready') {
      this.phase.set('inspection');
      this.inspectionTime.set(15);
      this.startedAt = now;

      this.interval = setInterval(() => {
        const remaining = 15 - Math.floor((performance.now() - this.startedAt) / 1000);
        if (remaining <= 0) this.finish(null);
        else this.inspectionTime.set(remaining);
      }, 100);
    } else if (this.phase() === 'inspection') {
      if (now - this.startedAt >= 15000) {
        this.finish(null);
        return;
      }
      this.phase.set('timing');
      this.startedAt = now;
      this.elapsed.set(0);

      this.interval = setInterval(() => {
        this.elapsed.set(Math.floor((performance.now() - this.startedAt) / 10));
      }, 10);
    } else {
      this.finish(Math.floor((now - this.startedAt) / 10));
    }
  }

  private finish(centiseconds: number | null) {
    clearInterval(this.interval);
    this.phase.set('ready');
    this.inspectionTime.set(centiseconds === null ? 'DNF' : (centiseconds / 100).toFixed(2));
    this.pending = { id: crypto.randomUUID(), category: '3x3', centiseconds, scramble: this.scramble.trim() };

    this.generateScramble();
    void this.savePending();
  }

  async savePending() {
    if (!this.pending || this.saving) return;
    this.saving = true;
    this.saveError = '';
    try {
      await this.dataService.save(this.pending);
      this.pending = undefined;
    } catch (err) {
      this.saveError = errorMessage(err);
    } finally {
      this.saving = false;
    }
  }
}
