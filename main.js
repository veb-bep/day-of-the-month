const elForm = document.querySelector('.form')
const elInput = document.querySelector('.input')
const elBox = document.querySelector('.box')
const elText = document.querySelector('.text')

elForm.addEventListener('submit', e => {
    e.preventDefault()

    let t = elInput.value.trim().toLowerCase()
    elInput.value = ""
    elInput.focus()

    if(t === "yanvar"){
        elText.textContent = "YANVAR oyida 31 kun bor"
        elText.style.color = "white"
        elBox.style.background = "linear-gradient(145deg, rgba(0, 166, 255, 1) 0%, rgba(0, 65, 217, 1) 100%)"
    } else if(t === "fevral"){
        elText.textContent = "FEVRAL oyida 28/29 kun bor"
        elText.style.color = "white"
        elBox.style.background = "linear-gradient(145deg, rgba(0, 166, 255, 1) 0%, rgba(0, 65, 217, 1) 100%)"
    } else if(t === "mart"){
        elText.textContent = "MART oyida 31 kun bor"
        elText.style.color = "darkred"
        elBox.style.background = "linear-gradient(145deg, rgba(0, 255, 144, 1) 0%, rgba(84, 199, 132, 1) 50%, rgba(0, 153, 255, 1) 100%)"
    } else if(t === "aprel"){
        elText.textContent = "APREL oyida 30 kun bor"
        elText.style.color = "darkred"
        elBox.style.background = "linear-gradient(145deg, rgba(0, 255, 144, 1) 0%, rgba(84, 199, 132, 1) 50%, rgba(0, 153, 255, 1) 100%)"
    } else if(t === "may"){
        elText.textContent = "MAY oyida 31 kun bor"
        elText.style.color = "darkred"
        elBox.style.background = "linear-gradient(145deg, rgba(0, 255, 144, 1) 0%, rgba(84, 199, 132, 1) 50%, rgba(0, 153, 255, 1) 100%)"
    } else if(t === "iyun"){
        elText.textContent = "IYUN oyida 30 kun bor"
        elText.style.color = "darkred"
        elBox.style.background = "linear-gradient(145deg, rgba(0, 255, 144, 1) 0%, rgba(57, 179, 0, 1) 100%)"
    } else if(t === "iyul"){
        elText.textContent = "IYUL oyida 31 kun bor"
        elText.style.color = "darkred"
        elBox.style.background = "linear-gradient(145deg, rgba(0, 255, 144, 1) 0%, rgba(57, 179, 0, 1) 100%)"
    } else if(t === "avgust"){
        elText.textContent = "AVGUST oyida 31 kun bor"
        elText.style.color = "darkred"
        elBox.style.background = "linear-gradient(145deg, rgba(0, 255, 144, 1) 0%, rgba(57, 179, 0, 1) 100%)"
    } else if(t === "sentabr"){
        elText.textContent = "SENTABR oyida 30 kun bor"
        elText.style.color = "black"
        elBox.style.background = "linear-gradient(145deg, rgba(255, 106, 0, 1) 0%, rgba(196, 75, 0, 1) 100%)"
    } else if(t === "oktabr"){
        elText.textContent = "OKTABR oyida 31 kun bor"
        elText.style.color = "black"
        elBox.style.background = "linear-gradient(145deg, rgba(255, 106, 0, 1) 0%, rgba(196, 75, 0, 1) 100%)"
    } else if(t === "noyabr"){
        elText.textContent = "NOYABR oyida 30 kun bor"
        elText.style.color = "black"
        elBox.style.background = "linear-gradient(145deg, rgba(255, 106, 0, 1) 0%, rgba(196, 75, 0, 1) 100%)"
    } else if(t === "dekabr"){
        elText.textContent = "DEKABR oyida 31 kun bor"
        elText.style.color = "white"
        elBox.style.background = "linear-gradient(145deg, rgba(0, 166, 255, 1) 0%, rgba(0, 65, 217, 1) 100%)"
    } else {
        elText.textContent = "❌Xato! Bunday oy yo'q."
    }
})