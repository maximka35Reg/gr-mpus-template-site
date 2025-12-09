Fancybox.bind("[data-fancybox]")
const form = document.querySelector('#feedback form');

form.addEventListener('submit', transition);

async function transition(event) {
    event.preventDefault(); 
    
    try
    {
        const response = await fetch('http://localhost:5270/save', { method: 'POST', body: new FormData(form)});
    } 
    catch
    {
        console.log('API недоступен');
    }
    
    Fancybox.close();
    Fancybox.show([{ src: "#success", type: "inline" }]);
    form.reset();
}