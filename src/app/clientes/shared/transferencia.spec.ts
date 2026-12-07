import { Transferencia } from './transferencia';

describe('Transferencia', () => {
  it('should create an instance', () => {
    expect(new Transferencia('654321', '1', 1000)).toBeTruthy();
  });

  it('should store contaTransferencia, tipoTransferencia and valor', () => {
    const transferencia = new Transferencia('654321', '1', 1000);
    expect(transferencia.contaTransferencia).toBe('654321');
    expect(transferencia.tipoTransferencia).toBe('1');
    expect(transferencia.valor).toBe(1000);
  });
});
