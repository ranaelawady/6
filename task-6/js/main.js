fetch("https://forkify-api.jonas.io/api/v2/recipes?search=pizza")
    .then(function (element) {
        return element.json();
    })
    .then(function (rana) {

        var data = rana.data.recipes;
        var myText = "";

        for (var i = 0; i < data.length; i++) {

            var cartoona = `
            <div class="col-md-4 mb-4 text-center">
                <img src="${data[i].image_url}" style="height:300px" class="img-fluid">
                <h2>${data[i].title}</h2>
                <h5>${data[i].category}</h5>
                <h5>${data[i].publisher}$</h5>
            </div>
            `;

            myText = myText + cartoona;
        }

        document.querySelector(".test").innerHTML = myText;
    });