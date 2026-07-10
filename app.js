function saatDilimi() {

const simdi = new Date()

const saatJs =  simdi.getHours()
const  dakika =  simdi.getMinutes()
const saniye = simdi.getSeconds()
let gun = simdi.getDay()

if (gun == 1) {
    gun = "pazartesi"
} else if (gun == 2) {
    gun = "salı"
} else if (gun == 3) {
    gun = "çarşamba"
} else if (gun == 4) {
    gun = "perşembe"
} else if (gun == 5) {
    gun = "cuma"
} else if (gun == 6) {
    gun = "cumartesi"
} else if (gun == 7) {
    gun = "pazar"
}
document.getElementById("saat").innerHTML = `${saatJs}:${dakika}:${saniye} ${gun} `

}


saatDilimi();""

let dongu = setInterval(saatDilimi, 1000)

 function login() {

    

let kullanıcıAdı = prompt("lütfen kullanıcı adı giriniz")
let password = prompt("lütfen şifre giriniz")

if (password && kullanıcıAdı !="" ) {
 let basarılı = alert("başarıyla giriş yaptın")
 let ad = document.querySelector("#kullanıcı-bilgi")
ad.innerHTML = `Hoş geldiniz sayın ${kullanıcıAdı}!`

}

}

login()





