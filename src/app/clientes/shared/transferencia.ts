export class Transferencia {

    constructor(contaTransferencia: string, tipoTransferencia: string, valor: number) {
        this.tipoTransferencia = tipoTransferencia;
        this.contaTransferencia = contaTransferencia;
        this.valor = valor
      }
    
      tipoTransferencia: string;
      contaTransferencia: string;
      valor: number;
}
