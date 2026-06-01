document.addEventListener('DOMContentLoaded', function () {
  const closeModal = document.querySelector('.closeModal');
  const modal = document.querySelector('.custom-modal');
  const botoes = document.querySelectorAll('.viewMore');
  const sacola = document.querySelector('#sacola');
  const imgModal = document.querySelector('.image');
  const titleModal = document.querySelector('.title');
  const desc = document.querySelector('.desc');
  const price = document.querySelector('.price');
  const emailForm = document.querySelector('#emailForm');
  const emailInput = document.querySelector('#emailInput');
  const toastEl = document.getElementById('liveToast');
  const toastBootstrap = toastEl && window.bootstrap ? new bootstrap.Toast(toastEl) : null;
  const resultMessage = document.querySelector('#resultMessage');

  const products = {
    camiseta: {
      src: 'Bootstrap 5 _ Meteora (Community)/card/Card camiseta.png',
      title: 'Camiseta Conforto',
      desc: 'Multicores e tamanhos. Tecido de algodÃ£o 100%, fresquinho para o verÃ£o. Modelagem unissex.',
      price: 'R$ 79,90',
      width: '80%'
    },
    calca: {
      src: 'Bootstrap 5 _ Meteora (Community)/card/Card calÃ§a.png',
      title: 'CalÃ§a Alfaiataria',
      desc: 'Modelo Wide Leg alfaiataria em linho. Uma peÃ§a pra vida toda!',
      price: 'R$ 159,90',
      width: '100%'
    },
    tenis: {
      src: 'Bootstrap 5 _ Meteora (Community)/card/Card tenis.png',
      title: 'TÃªnis Street',
      desc: 'TÃªnis casual com solado mais alto e modelagem robusta. Modelo unissex.',
      price: 'R$ 189,90',
      width: '100%'
    },
    jaqueta: {
      src: 'Bootstrap 5 _ Meteora (Community)/card/Card jaqueta jeans.png',
      title: 'Jaqueta Jeans',
      desc: 'Modelo unissex oversized com gola de camurÃ§a. Atemporal e autÃªntica!',
      price: 'R$ 219,90',
      width: '100%'
    },
    oculos: {
      src: 'Bootstrap 5 _ Meteora (Community)/card/Card Ã³culos.png',
      title: 'Ã“culos Redondo',
      desc: 'ArmaÃ§Ã£o metÃ¡lica em grafite com lentes arredondadas. Sem erro!',
      price: 'R$ 120,90',
      width: '100%'
    },
    bolsa: {
      src: 'Bootstrap 5 _ Meteora (Community)/card/Card bolsa.png',
      title: 'Bolsa Coringa',
      desc: 'Bolsa camel em couro sintÃ©tico de alta duraÃ§Ã£o. Ideal para acompanhar vocÃª por uma vida!',
      price: 'R$ 149,90',
      width: '80%'
    }
  };

  function openModal(product) {
    if (!product) return;
    imgModal.src = product.src;
    imgModal.style.width = product.width;
    titleModal.textContent = product.title;
    desc.textContent = product.desc;
    price.textContent = product.price;
    modal.style.display = 'flex';
  }

  botoes.forEach((item) => {
    item.addEventListener('click', function (event) {
      event.preventDefault();
      const contexto = this.dataset.contexto;
      openModal(products[contexto]);
    });
  });

  closeModal && closeModal.addEventListener('click', () => {
    modal.style.display = 'none';
  });

  window.addEventListener('click', (event) => {
    if (event.target === modal) {
      modal.style.display = 'none';
    }
  });

  sacola && sacola.addEventListener('click', () => {
    Swal.fire({
      title: 'Item adicionado Ã  sacola',
      icon: 'success',
      toast: true,
      position: 'top-end',
      timer: 1800,
      showConfirmButton: false
    });
  });

  emailForm && emailForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const email = emailInput.value.trim();
    if (!email) {
      resultMessage.textContent = 'Digite um e-mail vÃ¡lido.';
      resultMessage.style.color = '#d9534f';
      return;
    }
    resultMessage.textContent = 'E-mail cadastrado com sucesso!';
    resultMessage.style.color = '#28a745';
    emailInput.value = '';
    if (toastBootstrap) {
      toastBootstrap.show();
    }
  });
});

