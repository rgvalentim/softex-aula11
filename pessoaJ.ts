import { Pessoa } from "./pessoa";

export class Pj extends Pessoa{
    public cnpj: String;

    constructor (cnpj, nome, idade, endereco){
        super(nome, idade, endereco)
        this.cnpj = cnpj
    }

    associar(){
        
    }
}