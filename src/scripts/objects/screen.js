const screen = {
    userProfile: document.querySelector('.profile-data'),
    renderUser(user) {
        this.userProfile.innerHTML = `<div class="info">
                             <img src="${user.avatarUrl}" alt="foto do perfil do usuário"/>
                             <div class="data">
                                <h1>${user.name ?? 'Não possui nome cadastrado 😥'}</h1>
                                <p>${user.bio ?? 'Não possui bio cadastrada 😥'}</p>
                                <p>${user.followers} Seguidores 🙋‍♂️</p>
                                <p>${user.following} Seguindo 💁‍♂️</p>
                             </div>                   
                      </div> `
        let repositoriesItens = ''
        user.repositories.forEach(repo => {
            repositoriesItens += `<li>
                                    <a href="${repo.html_url}" target="_blank">${repo.name}</a>
                                        <p> Forks: ${repo.forks_count} 🔄</p>
                                        <p> Stars: ${repo.stargazers_count} ⭐</p>
                                        <p> Watchers: ${repo.watchers_count} 🕵️‍♂️</p>
                                        <p> Linguagem: ${repo.language ?? 'Não possui definição'} 👅</p>
                                </li>`
        })

        if (user.repositories.length > 0) {
            this.userProfile.innerHTML += `<div class="repositories section">
                                                <h2>Repositórios</h2>
                                                <ul>${repositoriesItens}</ul>
                                            </div>`
        }

        let eventsItens = ''
        user.events.forEach(ev => {
            if (ev.type === 'CreateEvent') {
                eventsItens += `<p>Create Event: Sem mensagem de commit</p>`
            }
            if (ev.type === 'PushEvent' && ev.payload) {
                const commit = ev.payload.commits[0]
                eventsItens += `<p>Push Event: <a href="${ev.repo.name}/commit/${commit}" target="_blank">${commit.message}</a></p>`

            }
        })
        if (eventsItens) {
            this.userProfile.innerHTML += `<div class="events section">
                                                <h2>Eventos</h2>
                                                ${eventsItens}
                                            </div>`
        }
    },
    renderNotFound() {
        this.userProfile.innerHTML = "<h3>Usuário não encontrado</h3>"
    }
}

export { screen }