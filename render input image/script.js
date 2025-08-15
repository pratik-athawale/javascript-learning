const fileID = document.getElementById('fileID');

fileID.addEventListener('change', (event) => {
    const image = event.target.files[0];

    const reader = new FileReader();
    reader.readAsDataURL(image);

    reader.addEventListener('load', () => {
        localStorage.setItem('imgKey', reader.result);
    });

    const imgStr = localStorage.getItem('imgKey');

    const displayImgID = document.getElementById('displayImgID');

    if (imgStr) {
        displayImgID.setAttribute('src', imgStr);
    } else {
        // displayImgID.setAttribute('src', 'default.jpg');
    }
});

