import { Cliente } from './cliente';

describe('Cliente', () => {
  it('should create an instance', () => {
    expect(new Cliente('Vanuza', '123456', 'senha123')).toBeTruthy();
  });

  it('should store nome, conta and senha', () => {
    const cliente = new Cliente('Vanuza', '123456', 'senha123');
    expect(cliente.nome).toBe('Vanuza');
    expect(cliente.conta).toBe('123456');
    expect(cliente.senha).toBe('senha123');
  });
});
