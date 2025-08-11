function render(variables = {}) {
  console.log("These are the current variables: ", variables);

  let cover = `<div class="cover"><img src="${variables.background}" /></div>`;
  if (!variables.includeCover) cover = "<div class='cover'></div>";

  let twitter = variables.twitter
    ? `<li><a href="https://www.twitter.com/${variables.twitter}"><i class="fab fa-twitter"></i></a></li>`
    : "";
  let github = variables.github
    ? `<li><a href="https://www.github.com/${variables.github}"><i class="fab fa-github"></i></a></li>`
    : "";
  let linkedin = variables.linkedin
    ? `<li><a href="https://www.linkedin.com/in/${variables.linkedin}"><i class="fab fa-linkedin"></i></a></li>`
    : "";
  let instagram = variables.instagram
    ? `<li><a href="https://www.instagram.com/${variables.instagram}"><i class="fab fa-instagram"></i></a></li>`
    : "";

  document.querySelector("#widget_content").innerHTML = `
    <div class="widget">
      ${cover}
      <img src="${variables.avatarURL}" class="photo" />
      <h1>${variables.name || ""} ${variables.lastName || ""}</h1>
      <h2>${variables.role || ""}</h2>
      <h3>${variables.city || ""}, ${variables.country || ""}</h3>
      <ul class="${variables.socialMediaPosition}">
        ${twitter}${github}${linkedin}${instagram}
      </ul>
    </div>
  `;
}

window.onload = function () {
  window.variables = {
    includeCover: true,
    background: "https://images.unsplash.com/photo-1511974035430-5de47d3b95da",
    avatarURL: "https://randomuser.me/api/portraits/women/42.jpg",
    socialMediaPosition: "position-left",
    twitter: null,
    github: null,
    linkedin: null,
    instagram: null,
    name: null,
    lastName: null,
    role: null,
    country: null,
    city: null
  };

  render(window.variables);

  document.querySelectorAll(".picker").forEach(function (elm) {
    elm.addEventListener("change", function () {
      const attribute = this.name;
      let value = this.value;

      if (value === "true") value = true;
      else if (value === "false") value = false;
      else if (value === "" || value === "null") value = null;

      const updatedVars = {};
      updatedVars[attribute] = value;

      render(Object.assign(window.variables, updatedVars));
    });
  });
};
