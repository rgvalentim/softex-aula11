import { Pessoa } from "./pessoa";

export class Pf extends Pessoa{
    public cpf: String;

    constructor (cpf, nome, idade, endereco){
        super(nome, idade, endereco)
        this.cpf = cpf
    }

    votar(){
        
    }
}