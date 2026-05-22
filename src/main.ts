// import { charmander } from './bases/04-injection';
// import { charmander } from './bases/05-decorators';
import { charmander } from './bases/06-deorators2';

import './style.css'

charmander

document.querySelector<HTMLDivElement>('#app')!.innerHTML = `

<h1>Hello Kitty ${charmander.name} ${charmander.id}</h1>
<h1> Hello Vitte!!! </h1>

`;


