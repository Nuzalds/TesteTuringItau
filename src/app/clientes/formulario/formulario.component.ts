import { Cliente } from './../shared/cliente';
import { Component } from '@angular/core';
import { FormBuilder, FormGroup, Validators, AbstractControl } from '@angular/forms';
import { Transferencia } from '../shared/transferencia';

@Component({
  selector: 'app-formulario',
  templateUrl: './formulario.component.html',
  styleUrls: ['./formulario.component.css']
})
export class FormularioComponent {

  // Aqui damos um nome para nosso formulário
  // E ele precisa ser do tipo FormGroup
  formularioDeUsuario: FormGroup;
  formularioDeTransferencia: FormGroup;
  conta: string;
  contaTransferencia: string;
  mensagem: string;

  // Via DI, nós obtemos o FormBuilder.
  constructor(private fb: FormBuilder) { }

  ngOnInit(): void {
    this.criarFormularioDeUsuario();
    this.criarFormularioDeTranferencia();
    this.conta;
    this.contaTransferencia;
    this.mensagem;

  }

  enviarDados() {
    const dadosFormulario = this.formularioDeUsuario.value;
    const dadosTransferencia = this.formularioDeTransferencia.value

    const usuario = new Cliente(
      dadosFormulario.nome,
      dadosFormulario.conta,
      dadosFormulario.senha
    );

    const transferencia = new Transferencia(
      dadosTransferencia.contaTransferencia,
      dadosTransferencia.tipoTransferencia,
      dadosTransferencia.valor
    );

    alert(`Olá ${usuario.nome} sua transferencia foi realizada com sucesso. \n Dados: ${JSON.stringify(transferencia)}`);

    this.formularioDeUsuario.reset();
    this.formularioDeTransferencia.reset();

  }
  criarFormularioDeUsuario() {

    this.formularioDeUsuario = this.fb.group({
      nome: [
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(3),
          Validators.maxLength(100)
        ])
      ],
      conta: [
        '',
        Validators.compose([
          Validators.required,
          Validators.minLength(6),
          Validators.maxLength(6)
        ])
      ],

      senha: ['', [Validators.required, this.validarSenha]],
    });
  }

  criarFormularioDeTranferencia() {

    this.formularioDeTransferencia = this.fb.group({

      contaTransferencia: [
        '',
        Validators.compose([
          Validators.required
        ])
      ],

      tipoTransferencia: [
        '',
        Validators.compose([
          Validators.required
        ])
      ],

      valor: [
        0,
        Validators.compose([
          Validators.required
        ])
      ],
    });
  }

  validarSenha(senha: string) {
    const regex = /^(?=.*\d)(?=.*[a-z])(?=.*[A-Z])(?=.*[$*&@#])[0-9a-zA-Z$*&@#]{8,}$/;
    if (!regex.test(senha)) {
      // alert('Senha Inválida');
      return false;
    }
    return true;
  }

  isTransferValidPix() {
    const maxTransfer = 5000;
    const valor = this.formularioDeTransferencia.value.valor;
    return valor <= maxTransfer;
  }

  isTransferValidDoc() {
    const maxTransfer = 10000;
    const valor = this.formularioDeTransferencia.value.valor;
    return valor < maxTransfer;
  }

  isTransferValidTed() {
    const minTransfer = 5000;
    const maxTransfer = 10000;
    const valor = this.formularioDeTransferencia.value.valor;
    return valor >= minTransfer && valor <= maxTransfer;
  }

  // Propriedades do formulário que vamos utilizar para obter os erros
  getNome() {
    return this.formularioDeUsuario.get('nome');
  }

  getConta() {
    return this.formularioDeUsuario.get('email');
  }

  getSenha() {
    return this.formularioDeUsuario.get('senha');
  }

  getContaTransferencia() {
    return this.formularioDeTransferencia.get('contaTransferencia');
  }

  getTipoTransferencia() {
    return this.formularioDeTransferencia.get('tipoTransferencia');
  }

  getValor() {
    return this.formularioDeTransferencia.get('valor');
  }
}

