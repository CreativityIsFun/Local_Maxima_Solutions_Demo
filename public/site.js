// Add a new page to this list and it appears in every menu
const pages=[['/','Home'],['/about','About'],['/healthcare','Healthcare']];
document.body.insertAdjacentHTML('afterbegin',`<header><nav><a class="brand" href="/"><img src="/logo.png" alt="">Local Maxima Solutions</a>${pages.map(p=>`<a href="${p[0]}">${p[1]}</a>`).join('')}</nav></header>`);
document.body.insertAdjacentHTML('beforeend',`<footer><div>Intelligence. Innovation. Impact.<br>Bengaluru · <a href="mailto:localmaximasolutions@gmail.com">localmaximasolutions@gmail.com</a> · <a href="tel:+917795475638">+91 77954 75638</a></div></footer>`);
