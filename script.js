function changeText() {
    document.getElementById("title").textContent = "Текст змінено!";
    document.getElementById("title").style.color = "blue";
    document.getElementById("title").style.fontSize = "30px";
}

function hello() {
    let name = document.getElementById("name").value.trim();
    let result = document.getElementById("result");

    if (name == "") {
        result.textContent = "Введіть ім'я!";
        result.style.color = "red";
    } else {
        result.textContent = "Привіт, " + name + "!";
        result.style.color = "green";
    }
}

function clearText() {
    document.getElementById("name").value = "";
    document.getElementById("result").textContent = "";
}
