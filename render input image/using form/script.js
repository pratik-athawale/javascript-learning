
myForm.addEventListener('submit', function(event) {

    event.preventDefault(); 

    const imageInput = document.querySelector("input[type='file']");

    // Check if a file is selected
    if (imageInput.files.length === 0) {
        alert('Please select an image');
        return;
    }

    const imageFile = imageInput.files[0];
    console.log(imageFile);     // its an object 


    // Read the file as a data URL
    // When we call the readAsDataURL() method with our image file and the 
    // conversion (image to string) is finished, this method fires the load event.
    const reader = new FileReader();
    reader.addEventListener('load', (event) => {
        const imageData = event.target.result;
        localStorage.setItem('uploadedImage', imageData);
    });
    reader.readAsDataURL(imageFile);

    
    displayImage();
});

function displayImage()
{
    const imageData = localStorage.getItem('uploadedImage');
    const displayImage = document.getElementById('displayImage');
    

    if (imageData){
        displayImage.src = imageData;
    }
    else {
        console.log("some error");
    }
}

