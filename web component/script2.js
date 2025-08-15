class UsersList extends HTMLElement {

    constructor() 
    { 
        super();
        this.attachShadow({ mode: 'open' });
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
            </template>
        `;
    }

    // async getUsersList()
    // {
    //     const URL = this.getAttribute('url');
    //     const response = await fetch(URL);

    //     const userList = await response.json();
    //     return userList;
    // }

    async connectedCallback() 
    {
        try {
            // const userList = this.getUsersList();

            const URL = this.getAttribute('url');
            const response = await fetch(URL);

            const userList = await response.json();

            const userListtemplate = this.shadowRoot.getElementById('card-template');

            userList.forEach(user => {

                const card = document.createElement('my-card');
                card.id = user.id;        
                this.shadowRoot.appendChild(card);         
              });

        } catch (error) {
                console.log(error);   
        }
    }
        
    disconnectedCallback() {
        
    }
}
customElements.define("users-list", UsersList);
