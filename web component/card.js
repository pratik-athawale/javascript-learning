const template = document.createElement('template');
template.innerHTML = 
`
    <style>
        .card {
            border: 1px solid black;
            display: flex;
            justify-content: left;
            padding: 10px;
            margin: 20px 0;
            border-radius: 5px;
            box-shadow: 0 0 5px 5px green;
        }

        .info {
            // border: 1px solid blue;
            margin-left: 20px;
            display: flex;
            flex-direction: column;
        }

        p {
            margin: 10px 0;
        }

        @media screen and (max-width: 600px) {
            .card {
                flex-direction: column;
            }
        }
    </style>

    <div class="card">
        <img src="" alt="">
        <div class="info">
            <p></p>
            <p></p>
            <p></p>
            <p></p>
            <p></p>
            <p></p>
            <p></p>
        </div>
    </div>
`;
class Card extends HTMLElement {
    constructor() { 
        // console.log("reached card constructor");
        super();
        this.attachShadow({ mode: 'open' });
        this.shadowRoot.appendChild(template.content.cloneNode(true));
    }
    async connectedCallback() {
        try {
            const id = this.getAttribute("id");

            // console.log("card got id : " + id);

            const resp = await fetch(`https://jsonplaceholder.typicode.com/users/${id}`);
            const user = await resp.json();
            // console.log("user in card");
            // console.log(user);

            let img = this.shadowRoot.querySelector('.card img');
            img.src = `https://xsgames.co/randomusers/assets/avatars/male/${id}.jpg`;

            const paras = this.shadowRoot.querySelectorAll('.info p');

            paras[0].innerHTML = `<b>id: </b>${user.id}`;

            paras[1].innerHTML = `<b>name: </b>${user.name}`;

            paras[2].innerHTML = `<b>username: </b>${user.username}`;

            paras[3].innerHTML = `<b>address: </b>${user.address.street} ${user.address.city} ${user.address.zipcode}`;

            paras[4].innerHTML = `<b>phone: </b>${user.phone}`;

            paras[5].innerHTML = `<b>website: </b>${user.website}`;

            paras[6].innerHTML = `<b>company: </b>${user.company.name}`;
        } catch (error) {
            console.log(error);   
        }
    }
    disconnectedCallback() {
        
    }
}
customElements.define("my-card", Card);
