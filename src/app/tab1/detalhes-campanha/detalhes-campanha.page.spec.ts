import { ComponentFixture, TestBed } from '@angular/core/testing';
import { DetalhesCampanhaPage } from './detalhes-campanha.page';

describe('DetalhesCampanhaPage', () => {
  let component: DetalhesCampanhaPage;
  let fixture: ComponentFixture<DetalhesCampanhaPage>;

  beforeEach(() => {
    fixture = TestBed.createComponent(DetalhesCampanhaPage);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });
});
