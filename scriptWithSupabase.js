const supabaseURL = "https://lplkocdtryksnnrsvsht.supabase.co";
const supabaseKey = "sb_publishable_3IqbhDiymjsYkPBJg7Xg3g_Et7qW7Zm";
const { createClient } = window.supabase; // it is similar to import a function. Think of a whole toolbox.
// Out of big toolbob window.supabase, we just want create client tools.
const client = createClient(supabaseURL, supabaseKey);

let allUser = [];
async function fetchUsers() {
  const { data, error } = await client.from("students").select("*");

  console.log(data);

  // handle error
  if (error) {
    console.log(error);
  }
  // check if the table is empty
  if (!data || data.length === 0) {
    console.log("No data available");
    return;
  }

  allUser = data;
  renderUsersToDom(allUser);
}

fetchUsers();

function addUserCardToDom(user) {
  const cardContainer = document.getElementById("card-container");
  cardContainer.innerHTML += `
        <div class ="card">
            <div class="left-info" style="background-color: ${user._color};">
                <p id="user-level">Level ${user._level}</p>
                <img src="${user._image_url}" alt="${user._name}">
                <p id="user-point-${user._id}" class = "user-point">${user._points.toLocaleString("en-US")} points</p>
                <!--  we use toLocalString("en-US) to format the number according to the special local, english US
                readability: eg 100000000 -> 10,000,000
                consistency and localization -->                
                <div class="flex-wrap">
                    <button class = "plus-minus-button" onclick = "updatePoints('${user._id}', -1)">-</button>
                    <button class = "plus-minus-button" onclick = "updatePoints('${user._id}', 1)">+</button>
                </div>
            </div>
            <div class="right-info">
                <header>
                    <h1>${user._name}</h1>
                </header>
                <p id="user-description">
                    ${user._description}
                </p>
                <div class="linkedin-link">
                    <a href="${user._linkedInURL}" target="_blank">
                        <i class="fa fa-linkedin-square"></i>
                    </a>
                </div>
            </div>
        </div>
    `;
}

// clear container and render all users
function renderUsersToDom(userList) {
  document.getElementById("card-container").innerHTML = "";

  // user of userlist because we want value. user in userList will give us index

  for (const user of userList) {
    addUserCardToDom(user);
  }
  // option 2
  // userList.forEach(user) => addUserCardToDom(user)
}

renderUsersToDom(allUser);

// here we will replace these two functions with one single implementation because the functionality is same just plus or minus is different

// increment and decrement functions

// function incrementPoints(name) {
//     const user = allUser.find((user) => user._name === name);
//     user._points +=1;
//     document.getElementById(`user-point-${user._name}`).textContent = `${user._points} points`
// }

// function decrementPoints(name) {
//     const user = allUser.find((user) => user._name === name);
//     user._points -=1;
//     document.getElementById(`user-point-${user._name}`).textContent = `${user._points} points`
// }

// update user point
async function updatePoints(userId, changePoint) {
  const user = allUser.find((user) => user._id == userId);
  if (!user) return; // early return if we cant find any user

  const newPoint = user._points + changePoint;
  const { error } = await client
    .from("students")
    .update({ _points: newPoint })
    .eq("_id", userId); // where id = userId
  if (error) {
    console.log(error);
    return;
  }

  user._points = newPoint;
  document.getElementById(`user-point-${user._id}`).textContent =
    `${newPoint.toLocaleString("en-US")} points`;
}

// do plus minus button styling

function sortUsers() {
  const property = document.getElementById("sortBy").value;
  console.log(property);
  allUser.sort((a, b) => {
    if (a[property] > b[property]) return 1;
    if (a[property] < b[property]) return -1;
    return 0;
  });
  console.log(allUser);

  renderUsersToDom(allUser);
}
