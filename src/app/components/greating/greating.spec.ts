import { ComponentFixture, TestBed } from '@angular/core/testing';

import { Greating } from './greating';

describe('Greating', () => {
  let component: Greating;
  let fixture: ComponentFixture<Greating>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [Greating]
    })
    .compileComponents();

    fixture = TestBed.createComponent(Greating);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
