import { ComponentFixture, TestBed } from '@angular/core/testing';
import { By } from '@angular/platform-browser';
import { ClienteService } from '../cliente.service';
import { Cadastro } from './cadastro';

describe('Cadastro', () => {
  let component: Cadastro;
  let fixture: ComponentFixture<Cadastro>;

  beforeEach(async () => {
    localStorage.removeItem(ClienteService.REPO_CLIENTES);

    await TestBed.configureTestingModule({
      imports: [Cadastro],
    }).compileComponents();

    fixture = TestBed.createComponent(Cadastro);
    component = fixture.componentInstance;
    await fixture.whenStable();
  });

  afterEach(() => {
    localStorage.removeItem(ClienteService.REPO_CLIENTES);
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('should save the cliente to localStorage when clicking save', () => {
    const saveButton = fixture.debugElement.query(
      By.css('button[type="submit"]'),
    );

    saveButton.nativeElement.click();

    const savedClientes = JSON.parse(
      localStorage.getItem(ClienteService.REPO_CLIENTES) ?? '[]',
    );
    expect(savedClientes).toContainEqual(component.cliente);
  });
});
