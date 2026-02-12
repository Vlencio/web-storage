import sqlite3

def table():
    import sqlite3
    conn = sqlite3.connect('banco.db')
    cursor = conn.cursor()
    cursor.execute('''
                CREATE TABLE IF NOT EXISTS sig(
                   nfe BIGINT PRIMARY KEY NOT NULL,
                   emissao DATETIME NOT NULL,
                   modelo TEXT NOT NULL,
                   cor VARCHAR(15) NOT NULL,
                   pedido VARCHAR(15) NOT NULL,
                   valor REAL NOT NULL,
                   forma_pagamento TEXT NOT NULL,
                   cliente TEXT NOT NULL,
                   vendedor TEXT NOT NULL,
                   modelo_ajustado VARCHAR(15)
                   )  
''')
    conn.commit()

class Banco():
    def __init__(self):
        self.conn = None
        self.cursor = None

    def __enter__(self):
        self.conn = sqlite3.connect('./banco.db')
        self.cursor = self.conn.cursor()
        return self
    
    def __exit__(self, exc_type, exc_val, exc_tb):
        if self.cursor:
            self.cursor.close()
        
        if self.conn:
            self.conn.close()

    def cadastrar(self, email, usuario, senha):
        try:
            self.cursor.execute('INSERT INTO usuarios (usuario, email, senha) VALUES (?, ?, ?)', (usuario, email, senha))
            self.conn.commit()
        
        except Exception as e:
            self.conn.rollback()
            return print(f'Algo deu errado.\n{e}')       

        return print('cadastrado com sucesso')

    def login(self, email, senha):
        try:
            self.cursor.execute('SELECT email, senha, usuario FROM usuarios WHERE email = ?', (email,))
            dados = self.cursor.fetchone()
            if not dados or dados[1] != senha:
                return False
            
            return True

        except Exception as e:
            self.conn.rollback()
            return print(f'Algo deu errado.\n{e}')       

    def dashboard(self):
        self.cursor.execute('SELECT valor FROM sig DESC LIMIT 50;')
        tuplas = self.cursor.fetchall()
        lucro = 0
        for tupla in tuplas:
            lucro += tupla[0]
        lucro = round(lucro, 2)
        lucro = "{:,.2f}".format(lucro)
        return [lucro]

    def consultar_vendas(self, params: tuple = None, keys: tuple = None, method: str = None):
        allowed_columns = ['nfe', 'emissao', 'modelo', 'chassi', 'pagamento', 'cliente', 'vendedor']

        if not params:
            match method:
                case '50 DESC':
                    self.cursor.execute('SELECT * FROM sig ORDER BY Emissão DESC LIMIT 50;')

                case None:
                    self.cursor.execute('SELECT * FROM sig ORDER BY Emissão DESC;')


            tuplas = self.cursor.fetchall()
        
        elif params and keys:
            for param in params:
                if param not in allowed_columns:
                    print(f"Tentativa de query invalida: {param}")
                    return []

            conditions = [f"{col} = ?" for col in params]

            where_string = " AND ".join(conditions)

            query = f'SELECT * FROM sig WHERE {where_string};'
            
            self.cursor.execute(query, keys)
            tuplas = self.cursor.fetchall()
        
        else:
            return 0
        
        return tuplas