const formNewsletter = document.getElementById('form-newsletter');

if (formNewsletter) {
    formNewsletter.addEventListener('submit', function(event) {
        event.preventDefault(); // Impede a página de recarregar

        const emailInput = document.getElementById('email-newsletter').value;

        if (emailInput) {
            alert('Obrigado por subscrever a newsletter da Florentia Flowers! Em breve receberá as nossas novidades.');
            formNewsletter.reset(); // Limpa o campo do e-mail
        }
    });
}