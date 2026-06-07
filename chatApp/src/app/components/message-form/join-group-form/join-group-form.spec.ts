import { ComponentFixture, TestBed } from '@angular/core/testing';

import { JoinGroupForm } from './join-group-form';

describe('JoinGroupForm', () => {
  let component: JoinGroupForm;
  let fixture: ComponentFixture<JoinGroupForm>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [JoinGroupForm],
    }).compileComponents();

    fixture = TestBed.createComponent(JoinGroupForm);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
