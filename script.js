document.addEventListener("DOMContentLoaded", () => {
  initReveal();
  initModal();
  initCursor();
  initHeader();
  initParallax();
});

function initReveal() {
  const elements = document.querySelectorAll(".reveal");

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("active");
      }
    });
  });

  elements.forEach((el) => observer.observe(el));
}

function initModal() {
  const modal = document.getElementById("priceModal");
  const title = document.getElementById("modalTitle");
  const text = document.getElementById("modalText");

  const data = {
    landing: {
      title: "Landing Page",
      text: "Uma landing page é uma página web independente, focada em conversão, criada para uma campanha específica de marketing. Diferente de sites institucionais, ela possui poucas distrações e um objetivo único (CTA), como captar leads, vender um produto ou registrar inscrições.",
    },

    simple: {
      title: "Site institucional",
      text: "Um site institucional é a 'porta de entrada' digital de uma empresa, funcionando como um cartão de visita virtual para apresentar marca, produtos, serviços, história, missão e contatos. Ele é essencial para aumentar a credibilidade, transmitir profissionalismo, fortalecer a marca (branding) e facilitar que novos clientes encontrem o negócio.",
    },

    full: {
      title: "Sistema completo",
      text: "Um sistema completo com backend envolve criar uma API robusta (Python) que gerencia regras de negócio, autenticação e conexão com banco de dados. Ele processa dados enviados pelo frontend, realiza validações e garante a segurança, escalabilidade e a persistência de informações, agindo como o 'motor' da aplicação.",
    },
  };

  window.openPrice = (type) => {
    const item = data[type];
    if (!item) return;

    title.textContent = item.title;
    text.textContent = item.text;

    modal.classList.add("open");
  };

  window.closePrice = () => {
    modal.classList.remove("open");
  };

  modal.addEventListener("click", (e) => {
    if (e.target === modal) closePrice();
  });
}

function initCursor() {
  if (window.matchMedia("(pointer:coarse)").matches) return;

  const cursor = document.createElement("div");
  cursor.className = "cursor";
  document.body.appendChild(cursor);

  let mouseX = 0;
  let mouseY = 0;

  document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
  });

  function animate() {
    cursor.style.transform = `translate(${mouseX}px,${mouseY}px)`;
    requestAnimationFrame(animate);
  }

  animate();
}

function initHeader() {
  const header = document.querySelector("header");

  window.addEventListener("scroll", () => {
    if (window.scrollY > 40) {
      header.style.boxShadow = "0 6px 20px rgba(0,0,0,0.08)";
    } else {
      header.style.boxShadow = "none";
    }
  });
}

function initParallax() {
  const bg = document.querySelector(".background");

  if (!bg) return;

  window.addEventListener("mousemove", (e) => {
    const x = (e.clientX / window.innerWidth - 0.5) * 20;
    const y = (e.clientY / window.innerHeight - 0.5) * 20;

    bg.style.transform = `translate(${x}px,${y}px)`;
  });
}

window.addEventListener("load", () => {
  const loader = document.getElementById("loader");

  setTimeout(() => {
    loader.classList.add("hidden");
  }, 1200);
});
