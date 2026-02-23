/*(function(){
      emailjs.init({
        publicKey: "2KXalEngxWRqbsMrY",
      });
});

document.getElementById("formulario").addEventListener("submit", function (event){
    event.preventDefault();

    const formData = {
        nome: document.getElementById("nome").value,
        abreviado: document.getElementById("abreviado").value,
        cidade: document.getElementById("cidade").value,
        cpf: document.getElementById("cpf").value,
        email: document.getElementById("email").value
    }

});*/

class FormSubmit{
    constructor(settings){
        this.settings = settings;
        this.form = document.querySelector(settings.form);
        this.formButton = document.querySelector(settings.button);

        if (this.form){
            this.url = this.form.getAttribute("action");
        }
        
    }

    displaySucess(){
        this.form.innerHTML = this.settings.sucess;
    }

     displayError(){
        this.form.innerHTML = this.settings.error;
    }

    init(){
        if(this.form) this.formButton.addEventListener("click", ()=> this.displaySucess());
        return this;
        
    }
};

const formSubmit = new FormSubmit({
    form: "[data-form]",
    button: "[data-button]",
    sucess: "<h1 class='sucess'>Mensagem enviada com sucesso</h1>",
    error: "<h1 class='error'>Não foi possível enviar a mensagem</h1>",
})
FormSubmit.init()
