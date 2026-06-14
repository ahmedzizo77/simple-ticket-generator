const form = document.getElementById("form");
const imageupload = document.getElementById("image_upload");
const message = document.getElementById("upload_error");

const avatar = document.getElementById("avatar");

const generate_button = document.getElementById("gener_tick");

const form_sec = document.getElementById("form_section");

const ticket_sec = document.getElementById("ticket_section");

const ticketNumber = Math.floor(Math.random() * 90000) + 10000;

const user_nameInput = document.getElementById("user_name");

const mail_input = document.getElementById("email");

const git_userInput = document.getElementById("github_username");

const upload_text = document.querySelector(".icon");

const update_status = document.querySelector(".change-status-btn");
const change_btn = document.getElementById("change_btn");
const remove_btn = document.getElementById("remove_btn");

// create image upload
imageupload.addEventListener("change", function () {
  const file = this.files[0];
  check_image(file);

  if (!check_image(file)) {
    return;
  }
  if (!file) return;
  const imageUrl = URL.createObjectURL(file);
  avatar.src = imageUrl;
  update_upload();
});
//create ticket section
function create_ticket(the_user_name, email, git_username) {
  ticket_sec.innerHTML = "";
  //create ticket section text
  const text_div = document.createElement("div");
  text_div.className = "ticket-header";

  const h1_text = document.createElement("h1");
  h1_text.textContent = `congrats, ${the_user_name}!`;

  const h2_text = document.createElement("h2");
  h2_text.textContent = "your ticket is ready.";

  const h3_text = document.createElement("h3");
  h3_text.innerHTML = `
  we've emailed your ticket to <br>
  <span class="mail">${email}</span>
  and will send an update in <br>
  the run up to the event
`;
  //end of ticket section text
  text_div.append(h1_text, h2_text, h3_text);

  //create ticket desgin section
  const ticket = document.createElement("div");
  ticket.className = "ticket_design";

  //date and logo
  const tic_date = document.createElement("div");
  tic_date.className = "date";
  const tic_img = document.createElement("img");
  tic_img.className = "logo";
  tic_img.src = "./images/logo-mark.svg";
  tic_img.alt = "logo";

  //ticket details
  const tic_details = document.createElement("div");
  tic_details.className = "ticket-details";
  const tic_h1 = document.createElement("h1");
  tic_h1.textContent = "coding conf";
  const tic_h3 = document.createElement("h3");
  tic_h3.textContent = "31 april,2026 / cairo,egypt";
  tic_details.append(tic_h1, tic_h3);
  tic_date.append(tic_img, tic_details);

  //ticlet info details

  //the avatar
  const tic_info = document.createElement("div");
  tic_info.className = "info";
  const tic_avatar = document.createElement("img");
  tic_avatar.src = avatar.src;
  tic_avatar.className = "avatar";
  tic_avatar.alt = "avatar";
  //ticket holder's name
  const holder_name = document.createElement("div");
  holder_name.className = "ticket-user-info";
  const user_name = document.createElement("h2");
  user_name.textContent = `${the_user_name}`;
  //ticket holder github &mail
  const git_info = document.createElement("h2");
  git_info.innerHTML = `<img src="./images/icon-github.svg" alt="" /> ${git_username}`;

  //ticket number
  const tic_num = document.createElement("div");
  tic_num.className = "ticket_number";
  tic_num.textContent = `#${ticketNumber}`;

  holder_name.append(user_name, git_info);
  tic_info.append(tic_avatar, holder_name);

  ticket.append(tic_date, tic_info, tic_num);

  ticket_sec.append(text_div, ticket);
}
//create the button
generate_button.addEventListener("click", function (e) {
  e.preventDefault();
  if (!check_validity()) {
    return;
  }

  const the_user_name = user_nameInput.value;
  const email = mail_input.value;
  const git_username = git_userInput.value;
  create_ticket(the_user_name, email, git_username);
  form_sec.style.display = "none";
  ticket_sec.style.display = "block";
});
// image control
function update_upload() {
  update_status.style.display = "block";
  upload_text.style.display = "none";
}
remove_btn.addEventListener("click", remove_image);

change_btn.addEventListener("click", function () {
  imageupload.click();
});

// remove the chosen pic
function remove_image() {
  if (imageupload) {
    imageupload.value = "";
    avatar.src = "";
    update_status.style.display = "none";
    upload_text.style.display = "block";
  }
}
//check form validity
function check_validity() {
  if (!form.checkValidity()) {
    form.reportValidity();
    return false;
  }
  return true;
}
//check image size
function check_image(file) {
  const maxSize = 500 * 1024;

  if (file.size > maxSize) {
    message.style.display = "block";
    imageupload.value = "";
    avatar.src = "";
    return false;
  }
  return true;
}
