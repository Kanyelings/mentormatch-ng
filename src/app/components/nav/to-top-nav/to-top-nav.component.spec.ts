import { ViewportScroller } from '@angular/common';
import { ComponentFixture, TestBed } from '@angular/core/testing';

import { ToTopNavComponent } from './to-top-nav.component';

describe('ToTopNavComponent', () => {
  let component: ToTopNavComponent;
  let fixture: ComponentFixture<ToTopNavComponent>;
  let viewportScroller: jasmine.SpyObj<ViewportScroller>;

  beforeEach(async () => {
    viewportScroller = jasmine.createSpyObj('ViewportScroller', ['scrollToPosition']);
    await TestBed.configureTestingModule({
      declarations: [ ToTopNavComponent ],
      providers: [{ provide: ViewportScroller, useValue: viewportScroller }]
    })
    .compileComponents();
  });

  beforeEach(() => {
    fixture = TestBed.createComponent(ToTopNavComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('scrolls through a button without navigating to the document base', () => {
    const button = (fixture.nativeElement as HTMLElement).querySelector<HTMLButtonElement>('button');
    expect(button?.type).toBe('button');
    expect(button?.getAttribute('aria-label')).toBe('Back to top');
    button?.click();
    expect(viewportScroller.scrollToPosition).toHaveBeenCalledOnceWith([0, 0]);
  });
});
