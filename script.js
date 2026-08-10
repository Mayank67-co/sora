const SORA = {
  clientId: "1535730534393577573",
  supportServer: "https://discord.gg/9nuXKmbYjD",
  permissions: "8",
  scopes: "bot%20applications.commands"
};

const invite = `https://discord.com/oauth2/authorize?client_id=${SORA.clientId}&permissions=${SORA.permissions}&scope=${SORA.scopes}`;

document.querySelectorAll("[data-invite]").forEach(a => {
  a.href = invite;
});

document.querySelectorAll("[data-support]").forEach(a => {
  a.href = SORA.supportServer;
});

document.getElementById("year").textContent = new Date().getFullYear();

const observer = new IntersectionObserver(
  entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.style.opacity = "1";
        entry.target.style.transform = "translateY(0)";
        observer.unobserve(entry.target);
      }
    });
  },
  { threshold: 0.08 }
);

document
  .querySelectorAll(".feature,.showcase,.premium,.intro,.cta")
  .forEach(el => {
    el.style.opacity = "0";
    el.style.transform = "translateY(18px)";
    el.style.transition =
      "opacity .7s ease, transform .7s ease";
    observer.observe(el);
  });