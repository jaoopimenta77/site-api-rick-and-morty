const content = document.getElementById('detail');
let id = Number(window.location.hash.replace("#", ""))


async function idPersonagem() {
    const response = await fetch(`https://rickandmortyapi.com/api/character/${id}`);
    const data = await response.json();
    console.log(data)
    
    content.innerHTML = `
    <img src=${data.image} alt=${data.name}>
    <p>Nome: ${data.name}</p>
    <p>Especie: ${data.species}
    <p>Genero : ${data.gender}
    <p>Mundo : ${data.origin}
    <p>Status : ${data.status}
    `
}

idPersonagem()