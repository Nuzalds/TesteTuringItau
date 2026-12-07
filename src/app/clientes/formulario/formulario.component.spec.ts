import { ComponentFixture, TestBed } from '@angular/core/testing';
import { ReactiveFormsModule } from '@angular/forms';
import { FormularioComponent } from './formulario.component';

describe('FormularioComponent', () => {
  let component: FormularioComponent;
  let fixture: ComponentFixture<FormularioComponent>;

  beforeEach(async () => {
    await TestBed.configureTestingModule({
      imports: [ReactiveFormsModule],
      declarations: [FormularioComponent]
    }).compileComponents();

    fixture = TestBed.createComponent(FormularioComponent);
    component = fixture.componentInstance;
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  function preencherLoginValido(): void {
    component.formularioDeUsuario.setValue({ nome: 'Vanuza', conta: '123456', senha: 'senha123' });
    fixture.detectChanges();
  }

  function textosDaTela(): string {
    return fixture.nativeElement.textContent as string;
  }

  describe('login', () => {
    it('nome é obrigatório e precisa de ao menos 3 letras', () => {
      const nome = component.formularioDeUsuario.get('nome')!;
      nome.setValue('');
      expect(nome.valid).toBeFalse();
      nome.setValue('An');
      expect(nome.valid).toBeFalse();
      nome.setValue('Vanuza');
      expect(nome.valid).toBeTrue();
    });

    it('conta precisa ter exatamente 6 caracteres', () => {
      const conta = component.formularioDeUsuario.get('conta')!;
      conta.setValue('12345');
      expect(conta.valid).toBeFalse();
      conta.setValue('1234567');
      expect(conta.valid).toBeFalse();
      conta.setValue('123456');
      expect(conta.valid).toBeTrue();
    });

    it('senha é obrigatória', () => {
      const senha = component.formularioDeUsuario.get('senha')!;
      senha.setValue('');
      expect(senha.valid).toBeFalse();
      senha.setValue('senha123');
      expect(senha.valid).toBeTrue();
    });

    it('login válido com os dados do exemplo', () => {
      preencherLoginValido();
      expect(component.formularioDeUsuario.valid).toBeTrue();
      expect(textosDaTela()).toContain('Conta autenticada com sucesso');
    });
  });

  describe('transferência', () => {
    beforeEach(() => {
      preencherLoginValido();
    });

    function preencherTransferencia(contaTransferencia: string, tipo: number, valor: number): void {
      component.formularioDeTransferencia.setValue({ contaTransferencia, tipoTransferencia: tipo, valor });
      fixture.detectChanges();
    }

    it('avisa quando a conta de transferência é igual à conta de login', () => {
      preencherTransferencia('123456', 1, 1000);
      expect(textosDaTela()).toContain('Conta invalida');
      preencherTransferencia('654321', 1, 1000);
      expect(textosDaTela()).not.toContain('Conta invalida');
    });

    it('PIX só permite até R$ 5.000', () => {
      preencherTransferencia('654321', 1, 5000);
      expect(component.isTransferValidPix()).toBeTrue();
      expect(textosDaTela()).not.toContain('superior que o permitido para pix');
      preencherTransferencia('654321', 1, 5001);
      expect(component.isTransferValidPix()).toBeFalse();
      expect(textosDaTela()).toContain('superior que o permitido para pix');
    });

    it('TED só permite de R$ 5.000 a R$ 10.000', () => {
      const valor = component.formularioDeTransferencia.get('valor')!;
      valor.setValue(4999);
      expect(component.isTransferValidTed()).toBeFalse();
      valor.setValue(5000);
      expect(component.isTransferValidTed()).toBeTrue();
      valor.setValue(10000);
      expect(component.isTransferValidTed()).toBeTrue();
      valor.setValue(10001);
      expect(component.isTransferValidTed()).toBeFalse();
    });

    it('TED não avisa nada com o valor em 0 e distingue valor abaixo e acima do permitido', () => {
      preencherTransferencia('654321', 2, 0);
      expect(textosDaTela()).not.toContain('permitido para TED');
      preencherTransferencia('654321', 2, 4999);
      expect(textosDaTela()).toContain('inferior ao permitido para TED');
      preencherTransferencia('654321', 2, 10001);
      expect(textosDaTela()).toContain('superior ao permitido para TED');
      preencherTransferencia('654321', 2, 7000);
      expect(textosDaTela()).not.toContain('permitido para TED');
    });

    it('DOC exige valor a partir de R$ 10.000 e não avisa com o valor em 0', () => {
      preencherTransferencia('654321', 3, 0);
      expect(textosDaTela()).not.toContain('permitido para DOC');
      preencherTransferencia('654321', 3, 9999);
      expect(textosDaTela()).toContain('inferior que o permitido para DOC');
      preencherTransferencia('654321', 3, 10000);
      expect(textosDaTela()).not.toContain('permitido para DOC');
    });

    it('enviar dados mostra o aviso de sucesso e limpa os formulários', () => {
      spyOn(window, 'alert');
      preencherTransferencia('654321', 1, 1000);
      component.enviarDados();
      expect(window.alert).toHaveBeenCalledWith(jasmine.stringMatching('transferencia foi realizada com sucesso'));
      expect(component.formularioDeUsuario.get('nome')!.value).toBeNull();
      expect(component.formularioDeTransferencia.get('contaTransferencia')!.value).toBeNull();
    });
  });
});
