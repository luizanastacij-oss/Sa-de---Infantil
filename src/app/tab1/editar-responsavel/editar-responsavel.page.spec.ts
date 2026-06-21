import { ComponentFixture, TestBed } from '@angular/core/testing';
import { EditarResponsavelPage } from './editar-responsavel.page';

describe('EditarResponsavelPage', () => {
  let component: EditarResponsavelPage;
  let fixture: ComponentFixture<EditarResponsavelPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(EditarResponsavelPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
