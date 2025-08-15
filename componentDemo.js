const template = document.createElement('template');
template.innerHTML = `
<style>
</style>
`;


class TodoList extends HTMLElement {
    constructor() { 
        super();
        this.attachShadow({ mode: 'open' });
        
    }
    async connectedCallback() {
        try {
            const URL = this.getAttribute('url');
          
            const response = await fetch(URL);
            // console.log(typeof response);
            // console.log(response)

            const data = await response.json();
            // console.log(typeof data);
            console.log(data);

            const content = document.createElement('div');
            content.textContent = `Title: ${data.title}`;
            this.shadowRoot.appendChild(content);
        } catch (error) {
            console.log(error);   
        }
    }
    disconnectedCallback() {
        
    }
}
// let the browser know that <my-element> is served by our new class
customElements.define("todo-list", TodoList);

// HTML Usage : 
//   <todo-list url="https://jsonplaceholder.typicode.com/todos/1"></todo-list>

/*
<table id="producttable">
  <thead>
    <tr>
      <td>UPC_Code</td>
      <td>Product_Name</td>
    </tr>
  </thead>
  <tbody>
    <!-- existing data could optionally be included here -->
  </tbody>
</table>

<template id="productrow">
  <tr>
    <td class="record"></td>
    <td></td>
  </tr>
</template>
*/