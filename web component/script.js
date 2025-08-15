// const userListtemplate = document.createElement('template');
// userListtemplate.innerHTML = ``;

class UsersList extends HTMLElement {
    constructor() { 
        super();
        this.attachShadow({ mode: 'open' });
        console.log("reached card constructor");
        this.shadowRoot.innerHTML = 
        `
            <template id="card-template">
                <style>
                    @media screen and (max-width: 600px) {
                    my-card {
                        flex-direction: column;
                    }
                    }
                </style>
                    
                <my-card id=""></my-card>
            </template>
        `;
    }
    async connectedCallback() {
        try {

            const URL = this.getAttribute('url');
            const response = await fetch(URL);
            // console.log(typeof response);
            // console.log(response)


            const userList = await response.json();
            // console.log(typeof userList)
            // console.log(userList)

            const userListtemplate = this.shadowRoot.getElementById('card-template');

            userList.forEach(user => {
                const cardClone = userListtemplate.content.cloneNode(true);     // creating clone
                const card = cardClone.querySelector('my-card');
                card.id = user.id;
                // console.log("Card's id: " + card.id);
        
                this.shadowRoot.appendChild(cardClone);         // appending clone 
              });

        } catch (error) {
            console.log(error);   
        }
    }

    disconnectedCallback() {
        
    }
}
customElements.define("users-list", UsersList);
