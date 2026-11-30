var hora = 4
console.log(`Agora são ${hora}:00 horas!`)
if (hora >= 0 && hora <=5) {
    console.log('Boa madrugada!')
} else if (hora >= 6 && hora <= 12) {
    console.log('Bom dia!')
} else if (hora >= 13 && hora <= 18) {
    console.log('Boa tarde!')
} else {
    console.log('Boa noite')
}