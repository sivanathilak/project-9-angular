import { ComponentFixture, TestBed } from '@angular/core/testing';
import { P6Crud } from './p6-crud';

describe('P6Crud', () => {
  let component: P6Crud;
  let fixture: ComponentFixture<P6Crud>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [P6Crud],
    }).compileComponents();

    fixture = TestBed.createComponent(P6Crud);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
