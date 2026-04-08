// alert("Script file successfully accessed!");
// event listeners
let authorLinks = document.querySelectorAll("a");
for (authorLink of authorLinks) {
    authorLink.addEventListener("click", getAuthorInfo);
}

async function getAuthorInfo() {
    var myModal = new bootstrap.Modal(document.getElementById('authorModal'));
    myModal.show();
    let url = `/api/author/${this.id}`;
    let response = await fetch(url);
    let data = await response.json();
    let authorInfo = document.querySelector("#authorInfo");
    authorInfo.innerHTML = `<h1> ${data[0].firstName}
                                 ${data[0].lastName} </h1>`;
                                 authorInfo.innerHTML += `<img src="${data[0].portrait}" width="200" class="d-block mx-auto"><br>`;
    authorInfo.innerHTML += `<p> ${data[0].biography} </p>`;
    authorInfo.innerHTML += `<p> <strong> Country:</strong> ${data[0].country} </p>`;
    authorInfo.innerHTML += `<p> <strong> DOB: </strong> ${data[0].dob} </p>`;
    authorInfo.innerHTML += `<p> <strong> DOD: </strong> ${data[0].dod} </p>`;
}