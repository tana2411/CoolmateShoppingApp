import { ComponentFixture, TestBed } from '@angular/core/testing';

import { WearingComponent } from './wearing.component';

describe('WearingComponent', () => {
  let component: WearingComponent;
  let fixture: ComponentFixture<WearingComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [WearingComponent]
    })
    .compileComponents();

    fixture = TestBed.createComponent(WearingComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
