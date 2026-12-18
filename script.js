class User {
  constructor(level, imageURL, points, name, description, color, linkedInURL) {
    this.level = level;
    this.imageURL = imageURL;
    this.points = points;
    this.name = name;
    this.description = description;
    this.color = color;
    this.linkedInURL = linkedInURL;
  }
}

const eliza = new User(
  22,
  "https://cdn-icons-png.flaticon.com/512/6997/6997662.png",
  13232,
  "Eliza",
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
  "#f2c6B4",
  "https://www.linkedin.com/",
);

const chia = new User(
  24,
  "https://cdn-icons-png.flaticon.com/512/11498/11498793.png",
  14567,
  "Chia",
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
  "#8c0a91",
  "https://www.linkedin.com/",
);

const simin = new User(
  21,
  "https://cdn-icons-png.flaticon.com/512/6997/6997668.png",
  13456,
  "Simin",
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
  "#df4205",
  "https://www.linkedin.com/",
);
const ikram = new User(
  25,
  "https://cdn-icons-png.flaticon.com/512/6997/6997551.png",
  13876,
  "Ikram",
  "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Fusce a volutpat mauris, at molestie lacus. Nam vestibulum sodales odio ut pulvinar.",
  "#8f5e03",
  "https://www.linkedin.com/",
);

const allUsers = [];
allUsers.push(eliza);
allUsers.push(chia);
allUsers.push(simin);
allUsers.push(ikram);
console.log(allUsers);

// append one user card to the dom (level, imageURL, points, name, description, color, linkedInURL)
function addUserCardToDOM(user) {
  // const cardContainer = document.getElementById("card-container");
  const $cardContainer = $("#card-container");
  // cardContainer.innerHTML +=
  $cardContainer.append(
    `
      <!-- Card 1 -->
      <div class="card">
        <div class="left-info first" style="background-color: ${user.color}">
          <p id="user-level">Level ${user.level}</p>
          <img
            src="${user.imageURL}"
            alt="${user.name}"
          />
          <p id="user-point-${user.name}" class="user-point" data-name="${user.name}">${user.points} points</p>
          <div class="flex-wrap">
            <button class="plus-minus-button" onclick="decrementPoints('${user.name}')">-</button>
            <button class="plus-minus-button" onclick="incrementPoints('${user.name}')">+</button>
          </div>
        </div>
        <div class="right-info">
          <header>
            <h1>${user.name}</h1>
          </header>
          <p id="user-description">
            ${user.description}
          </p>
          <div class="linkedin-link">
            <a href="${user.linkedInURL}" target="_blank">
              <i class="fa fa-linkedin-square"></i>
            </a>
          </div>
        </div>
      </div>
  `,
  );
}

// clear container and render all users
function renderUsersToDOM(userList) {
  // clear first so re-rendering after won't duplicate cards
  // document.getElementById("card-container").innerHTML = "";
  $("#card-container").empty();

  for (const user of userList) {
    addUserCardToDOM(user);
  }
  //   option 2
  //   userList.forEach((user) => addUserCardToDOM(user));
}

renderUsersToDOM(allUsers);

// increment and decrement functions
function incrementPoints(name) {
  const user = allUsers.find((user) => user.name === name);
  user.points += 1;
  // document.getElementById(`user-point-${user.name}`).textContent =
  // `${user.points} points`;
  // $(`#user-point-${user.name}`).text(`${user.points} points`) // this works
  $(`.user-point[data-name="${user.name}"]`).text(`${user.points} points`); // this works when data-name is included in the
}

function decrementPoints(name) {
  const user = allUsers.find((user) => user.name === name);
  user.points -= 1;
  // document.getElementById(`user-point-${user.name}`).textContent =
  //   `${user.points} points`;
  // $(`#user-point-${user.name}`).text(`${user.points} points`);
  // $(`#user-point-${user.name}`).text(`${user.points} points`) // this works
  $(`.user-point[data-name="${user.name}"]`).text(`${user.points} points`); // this works when data-name is included in the
}

function sortUsers() {
  // const property = document.getElementById("sortBy").value;
  const $property = $("#sortBy").val();
  allUsers.sort((a, b) => {
    // bigger one goes to back
    // if (a[property] > b[property]) return 1;
    if (a[$property] > b[$property]) return 1;
    // not moving it stays in front
    // if (a[property] < b[property]) return -1;
    if (a[$property] < b[$property]) return -1;
    // when they are same remain in same position
    return 0;
  });
  renderUsersToDOM(allUsers);
}
