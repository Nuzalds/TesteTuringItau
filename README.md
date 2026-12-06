
Prazer me chamo Vanuza Luis dos Santos, venho apresentar a vocês meu projeto desenvolvido em Angular.

Nele ao colocar o nome, conta (aceitando apenas números com um limite de 6 caracteres), e senha númerica (limitando a 8 caracteres) será feita uma validação com todos os campos validos e autenticados.

Na sequência e possivel colocar uma conta de transferência que obrigatoriamente não e permitido ser um número igual a conta autenticada, e escolher um meio de pagamento onde Pix só é permitido até o valor de 5mil reais, Ted entre 5mil e 10mil reais e DOC acima de 10mil com todos os campos validos o botão para transferência ira habilitar e em caso de um valor estar errado uma mensagem de erro irá aparecer. 


O projeto está disponivel no github sendo possivel baixar o arquivo. 
Após baixar o arquivo é necessario dar um: 

npm install 

e para o projeto ser compilado é necessario dar um: 

 ng serve 
 
 em caso de erro faça o build usando o: 
 
 npm start
 
 Muito obrigada. 

Grata Vanuza L dos Santos
# Vanuza

This project was generated with [Angular CLI](https://github.com/angular/angular-cli) version 15.2.1.

## Development server

Run `ng serve` for a dev server. Navigate to `http://localhost:4200/`. The application will automatically reload if you change any of the source files.

## Code scaffolding

Run `ng generate component component-name` to generate a new component. You can also use `ng generate directive|pipe|service|class|guard|interface|enum|module`.

## Build

Run `ng build` to build the project. The build artifacts will be stored in the `dist/` directory.

## Running unit tests

Run `ng test` to execute the unit tests via [Karma](https://karma-runner.github.io).

## Running end-to-end tests

Run `ng e2e` to execute the end-to-end tests via a platform of your choice. To use this command, you need to first add a package that implements end-to-end testing capabilities.

## Further help


## Como testar

- **Nome:** de 3 a 100 caracteres (obrigatório).
- **Conta:** exatamente 6 números (obrigatória).
- **Senha:** obrigatória, até 8 caracteres (qualquer senha é aceita).
- **Conta de transferência:** 6 números, obrigatória, e tem que ser diferente da conta de login.
- **PIX:** até R$ 5.000 • **TED:** de R$ 5.000 a R$ 10.000 • **DOC:** a partir de R$ 10.000.

**Exemplo que funciona:** Nome Vanuza • Conta 123456 • Senha senha123 • Conta de transferência 654321 • PIX R$ 1.000.
