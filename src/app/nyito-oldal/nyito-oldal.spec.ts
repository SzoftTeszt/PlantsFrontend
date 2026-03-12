import { ComponentFixture, TestBed } from '@angular/core/testing';

import { NyitoOldal } from './nyito-oldal';

describe('NyitoOldal', () => {
  let component: NyitoOldal;
  let fixture: ComponentFixture<NyitoOldal>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [NyitoOldal]
    })
    .compileComponents();

    fixture = TestBed.createComponent(NyitoOldal);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
