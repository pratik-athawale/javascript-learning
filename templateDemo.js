// https://developer.mozilla.org/en-US/docs/Web/HTML/Element/template

function showTemplate()
{
    console.log("clicked");
    const template = document.getElementById("my-template"); 

    // Clone the content of the template
    const clone2 = template.content.cloneNode(true);
    // clone2 is a DocumentFragment is a type of node in the Document 
    // Object Model (DOM). Specifically, it is an instance of the 
    // DocumentFragment interface, which represents a lightweight,
    //  "virtual" document that can hold a collection of nodes.


    age = 23;
    mobile = 7448228857;

    // Manipulate the cloned content if needed

    // way1 
    clone2.querySelector("#name").textContent = "Pratik";

    // way2
    let p = clone2.querySelectorAll("p");
    p[0].innerText = `age: ${age}`;
    p[1].textContent = `mobile: ${mobile}`;

    // way3
    const college = document.createElement('p');
    college.textContent = "college: PCCOE";
    clone2.appendChild(college);

    // Append the cloned content to the document
    // document.getElementsByTagName("h3")[0].appendChild(clone2);
    document.body.appendChild(clone2);
}