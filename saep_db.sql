
CREATE DATABASE sistema_estoque;
USE sistema_estoque;


CREATE TABLE usuario (
    id_usuario INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    email VARCHAR(100) NOT NULL,
    senha VARCHAR(45) NOT NULL,
    tipo VARCHAR(45) NOT NULL,
    PRIMARY KEY (id_usuario)
);

CREATE TABLE produto (
    id_produto INT NOT NULL AUTO_INCREMENT,
    nome VARCHAR(100) NOT NULL,
    tipo VARCHAR(45) NOT NULL,
    material VARCHAR(45),
    tamanho VARCHAR(45),
    peso VARCHAR(45),
    produtocool VARCHAR(45),
    quantidade VARCHAR(45),
    PRIMARY KEY (id_produto)
);

CREATE TABLE movimentacao (
    id_movimentacao INT NOT NULL AUTO_INCREMENT,
    produto_id_produto INT NOT NULL,
    usuario_id_usuario INT NOT NULL,
    tipo VARCHAR(45) NOT NULL,
    quantidade INT NOT NULL,
    data_hora DATETIME NOT NULL,
    observação VARCHAR(100),

    PRIMARY KEY (id_movimentacao),

    -- FOREIGN KEYS
    CONSTRAINT fk_produto_movimentacao
        FOREIGN KEY (produto_id_produto)
        REFERENCES produto (id_produto)
        ON DELETE NO ACTION
        ON UPDATE NO ACTION,

    CONSTRAINT fk_usuario_movimentacao
        FOREIGN KEY (usuario_id_usuario)
        REFERENCES usuario (id_usuario)
        ON DELETE NO ACTION
        ON UPDATE NO ACTION
);
