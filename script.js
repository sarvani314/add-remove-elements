var container = document.querySelector("#container")
var btn = document.querySelector("#btn")
var count = 1
btn.addEventListener('click', () => {
  let btnObj = document.createElement("button")
    btnObj.innerHTML = "Button " + count++
    container.appendChild(btnObj)

    // remove button when it is clicked
    btnObj.addEventListener('click', () => {
        btnObj.remove()
    })

})
