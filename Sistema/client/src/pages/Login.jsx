//Importação dos componentes do bootstrap
import Container from "react-bootstrap/Container";
import FloatingLabel from "react-bootstrap/FloatingLabel";
import Row from "react-bootstrap/Row";
import Col from "react-bootstrap/Col";
import Form from "react-bootstrap/Form";
import Button from "react-bootstrap/Button";
import Alert from "react-bootstrap/Alert";
import styles from "./Login.module.css";

// Importaçãp do icone de login
import { BsBoxArrowInRight } from "react-icons/bs";
import { BiLogInCircle } from "react-icons/bi";

// Importando o hook para verificar o login, vindo do useUsuarios
import { useVerificaLogin } from "../hooks/useUsuarios"

// Importando a função useform do pacote hook-form
import { useForm } from "react-hook-form"

// Importando o useState para tratar de variáveis
import { useState } from "react"

// Importação do Navigate para transitar entre as páginas
import { useNavigate } from "react-router-dom"

const Login = () => {

  //register = cria um objeto com os valores retirados dos inputs
  //handleSubmit = envia os dados formulário, caso dê erro ou sucesso
  //formState { erros } = objeto que guarda uma lista de erros que aconteceram na tentativa do envio
  const { register, handleSubmit, formState: {errors} } = useForm()

  //Váriavel para classes do Alert
  const [alertaClasse, setAlertaClasse] = useState("d-none")

  // Usando apenas a função verificaLogin, que importei do hook
  const { verificaLogin } = useVerificaLogin()

  // Criando o navigate
  const navigate = useNavigate()

  //Caso o envio dê certo
  // data = objeto com todas as informações preenchidas nos campos do formulário
  const onSubmit = (data) => {
    console.log("Dados enviados:", data);

  // Cria uma variável para armazenar a resposta completa que veio da função
    const resposta = verificaLogin(data)

    // Caso a resposta seja positiva mostra o alerta e leva ele para home
    if(resposta === "Login efetuado com sucesso"){
      alert("Usuário cadastrado com sucesso")
      navigate("/home")
    }
    // Se não, avita o alerta
    else{
      setAlertaClasse("my-3 w-75 mx-auto")
    }
  };

  //Caso o envio dê errado
  //errors = objeto com todos os erros do envio
  const onError = (errors) => {
    console.log("Errors:", errors);

  };

  
  return (
    <div className={styles.pagelogin}>
      <Container className="justify-content-center align-content-center min-vh-100">
        {/* Linha para os campos de login e icone */}
        <Row className={styles.rowcss}>
          {/* Coluna com o icone da página */}
          <Col>
            {/* Icone de Login */}
            <BiLogInCircle style={{ fontSize: "350px", color: "#6c757d" }} />
          </Col>
          {/* Coluna com os campos de login */}
          <Col className="d-flex flex-column">
            <Form style={{ width: "75%", margin: "auto", textAlign: "center" }}
            // Utilizar o evento onSubmit para envio do formulário
            // e o HandleSubmit vindo do hookForm
            onSubmit={handleSubmit(onSubmit,onError)}>


              {/* Caixinha de email */}
              <FloatingLabel
                controlId="inputEmail"
                label="Email"
                className="mb-5"
              >               
                <Form.Control type="email" 
                 {...register("email", {
                  required: "O email é obrigatório",
                  pattern: {
                    value: /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/,
                    message: "Email inválido"
                  },
                  validate: (value) => value.includes("@") || "Email deve possuir um @"
                })}/>
                {errors.email && (<p className="error">{errors.email.message}</p>) }
              </FloatingLabel>
              {/* Fim de caixinha de email */}

              {/* Caixinha de senha */}
              <FloatingLabel
                controlId="inputSenha"
                label="Senha"
                className="mb-5"
              >
                <Form.Control type="password"
                {...register("senha", {
                  required: "A senha é obrigatória"
                })}/>
                {errors.senha && (<p className="error">{errors.senha.message}</p>) }
              </FloatingLabel>
              {/* Fim da senha */}

              {/* Botão para envio */}
              <Button
                style={{ backgroundColor: "#344250" }}
                variant="primary"
                type="submit"
                className="mb-5"
                size="lg"
                
              >
                Login
              </Button>

              {/* Alerta, caso aja algum erro */}
              <Alert variant="danger" className={alertaClasse}>
                Usuário ou senha inválidos
              </Alert>
            </Form>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Login;
