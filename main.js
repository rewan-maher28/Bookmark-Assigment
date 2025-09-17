var bookmarkname = document.getElementById("bookmarkname");
var wesiteurl    = document.getElementById("wesiteurl");
var globalmsg    = document.getElementById("globalmsg");
var webarray     = [];   



if (localStorage.getItem("webarray") !== null) {
    webarray = JSON.parse(localStorage.getItem("webarray"));
    dispalyelement();
}

function addUrl() {
    if (urlregex()) {
        var website = {
            bookmarkname: bookmarkname.value,
            wesiteurl: wesiteurl.value
        };

        webarray.push(website);
        localStorage.setItem("webarray", JSON.stringify(webarray));
        dispalyelement();
        clearinputs();
        clearValidation();
    } else {
        showValidationModal();
    }
}
  

function dispalyelement() {
    var cartona = ``;
    for (var i = 0; i < webarray.length; i++) {
        cartona += `
          <tr>
            <td class="fw-lighter">${i + 1}</td>
            <td class="fw-lighter">${webarray[i].bookmarkname}</td>
             <td>
               <button class="btn btn-green d-inline-flex align-items-center justify-content-center "
               onclick="visitSite('${webarray[i].wesiteurl}')">
              <i class="fa-solid fa-eye me-1"></i> Visit
               </button>
           </td>
         <td>
               <button class="btn color d-inline-flex align-items-center justify-content-center   bg-danger"
               onclick="deletepadge(${i})">
               <i class="fa-solid fa-trash-can me-1"></i> delete
               </button>
           </td>

          </tr>
        `;
    }
    document.getElementById("rowdata").innerHTML = cartona;
}


function visitSite(url) {
    var fullUrl = url.startsWith("http") ? url : "https://" + url;
    window.open(fullUrl, "_blank");
}

function clearinputs() {
    bookmarkname.value = "";
    wesiteurl.value = "";
    bookmarkname.classList.remove("is-valid");
    wesiteurl.classList.remove("is-valid");
}

function deletepadge(index) {
    webarray.splice(index, 1);
    localStorage.setItem("webarray", JSON.stringify(webarray));
    dispalyelement();
}

function nameregex() {
    var text = bookmarkname.value;
    var regex = /^\w{2,}$/;
    if (regex.test(text)) {
        bookmarkname.classList.remove("is-invalid");
        bookmarkname.classList.add("is-valid");
        return true;
    } else {
        bookmarkname.classList.remove("is-valid");
        bookmarkname.classList.add("is-invalid");
        return false;
    }
}

function urlregex() {
    var url = wesiteurl.value.trim();
    var regex = /^[a-zA-Z]{4,20}\.com$/;
    if (regex.test(url)) {
        wesiteurl.classList.remove("is-invalid");
        wesiteurl.classList.add("is-valid");
        return true;
    } else {
        wesiteurl.classList.remove("is-valid");
        wesiteurl.classList.add("is-invalid");
        return false;
    }
}

function showValidationModal() {
    var myModal = new bootstrap.Modal(document.getElementById("validationModal"));
    myModal.show();
}

