import { ViewportScroller } from '@angular/common';
import { Component } from '@angular/core';

@Component({
  selector: 'app-to-top-nav',
  templateUrl: './to-top-nav.component.html',
  styleUrls: ['./to-top-nav.component.scss']
})
export class ToTopNavComponent {
  constructor(private readonly viewportScroller: ViewportScroller) {}

  scrollToTop(): void {
    this.viewportScroller.scrollToPosition([0, 0]);
  }
}
