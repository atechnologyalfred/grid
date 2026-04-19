const content = document.querySelector(".container");
import data from './data.js';

data.forEach(item=>{
  const detail = `
  <div  id="content">
<img src="${item.img}" alt="${item.title}"/>
   <h1>${item.title}</h1>
   <p>${item.desc}</p>
   </div>
  `
  content.insertAdjacentHTML("afterbegin", detail)
}); 

