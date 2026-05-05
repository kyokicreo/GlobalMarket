async function run() {
    const v1 = document.getElementById("v1")
    const v2 = document.getElementById("v2")
    const v3 = document.getElementById("v3")
    const v4 = document.getElementById("v4")
    const result = document.getElementById("result")
    if(!v1.value || !v2.value || !v4.value){
        result.textContent = "Заполни поля"
        result.style.color = "red"
        return
    }
    await fetch('https://69f46881bd2396bf5310d671.mockapi.io/tovar', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
            shop: v3.value,
            name: v1.value,
            price: v2.value,
            image: v4.value
        })
    });
    result.textContent = "Товар успешно загружен на сайт"
    result.style.color = "green"

}