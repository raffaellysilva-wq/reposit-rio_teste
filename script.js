// Função para curtir um post
function likePost(button) {
    const likeCountElement = button.querySelector('.like-count');
    let currentLikes = parseInt(likeCountElement.textContent);
    
    // Incrementa a contagem de curtidas
    currentLikes++;
    likeCountElement.textContent = currentLikes;

    // Efeito visual simples no botão
    button.style.transform = 'scale(1.2)';
    setTimeout(() => {
        button.style.transform = 'scale(1)';
    }, 150);
}

// Função para filtrar os posts por categoria
function filterPosts(category) {
    const posts = document.querySelectorAll('.post');
    const buttons = document.querySelectorAll('.filter-btn');

    // Atualiza a classe ativa do botão
    buttons.forEach(btn => btn.classList.remove('active'));
    event.target.classList.add('active');

    // Exibe ou oculta os posts
    posts.forEach(post => {
        if (category === 'all' || post.classList.contains(category)) {
            post.style.display = 'flex';
        } else {
            post.style.display = 'none';
        }
    });
}